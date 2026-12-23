// 858 bootstrap.fk (module 327)
import { Packet } from '../../bytepacking/Packet';
import { StringTools } from '../../core/stringtools/StringTools';
import type { ArchiveMetadata } from './Js5MasterIndex';

type IndexSource = Pick<ArchiveMetadata, 'checksum' | 'digest' | 'version'> & { packet: Packet };

const PROTOCOL = 7;
const HAS_NAMES = 1;
const HAS_WHIRLPOOL = 2;
const HAS_SIZES = 4;
const HAS_DECOMPRESSED_CRC = 8;

/**
 * A protocol 7 archive index stores each column in group order. Group and file
 * ids are delta-encoded and can contain gaps, so counts and array lengths differ.
 */
export class Js5Index {
    checksum!: number;
    digest!: Packet;
    version!: number;
    groupCount!: number;
    groupIds!: Uint32Array;
    highestGroupId = -1;
    groupNamesLookup: Record<number, number> | null = null;
    groupsCompressedCrc!: Int32Array;
    groupsDecompressedCrc: Int32Array | null = null;
    groupsWhirlpool: Packet[] | null = null;
    groupsVersion!: Int32Array;
    groupsDecompressedSize: Int32Array | null = null;
    groupsCompressedSize: Int32Array | null = null;
    groupsFileCount!: Int32Array;
    groupsFileArrayLength!: Int32Array;
    groupFileIds: Int32Array[] | null = null;
    groupFileExists: number[][] | null = null;

    constructor(source: IndexSource) {
        this.init(source);
    }

    init({ checksum, digest, version, packet }: IndexSource): void {
        if (checksum === undefined || digest === undefined || version === undefined || packet === undefined) {
            throw new Error('1400 ');
        }
        this.checksum = checksum;
        this.digest = digest;
        packet.setPos(0);
        const protocol = packet.g1();
        if (protocol !== PROTOCOL) {
            throw new Error('1398 ' + protocol);
        }
        this.version = packet.g4s();
        const flags = packet.g1();
        this.groupCount = packet.gSmart2or4();
        this.requireBytes(packet, this.groupCount * 2);
        this.groupIds = new Uint32Array(this.groupCount);
        this.highestGroupId = -1;
        let id = 0;
        for (let i = 0; i < this.groupCount; i++) {
            id += packet.gSmart2or4();
            this.groupIds[i] = id;
            this.highestGroupId = id;
        }

        const capacity = this.highestGroupId + 1;
        this.groupNamesLookup = null;
        if (flags & HAS_NAMES) {
            this.groupNamesLookup = {};
            for (const group of this.groupIds) {
                this.groupNamesLookup[packet.g4s()] = group;
            }
        }
        this.requireBytes(packet, this.groupCount * 4);
        this.groupsCompressedCrc = this.readChecksums(packet);
        this.groupsDecompressedCrc = flags & HAS_DECOMPRESSED_CRC ? this.readChecksums(packet) : null;
        this.groupsWhirlpool = null;
        if (flags & HAS_WHIRLPOOL) {
            this.requireBytes(packet, this.groupCount * 64);
            this.groupsWhirlpool = new Array(capacity);
            for (const group of this.groupIds) {
                const digest = new Packet(64);
                packet.gArrayBuffer(digest.getData(), 0, 64);
                this.groupsWhirlpool[group] = digest;
            }
        }

        this.groupsDecompressedSize = null;
        this.groupsCompressedSize = null;
        if (flags & HAS_SIZES) {
            this.groupsDecompressedSize = new Int32Array(capacity);
            this.groupsCompressedSize = new Int32Array(capacity);
            for (const group of this.groupIds) {
                this.groupsDecompressedSize[group] = packet.g4s();
                this.groupsCompressedSize[group] = packet.g4s();
            }
        }

        this.groupsVersion = new Int32Array(capacity).fill(-1);
        for (const group of this.groupIds) {
            this.groupsVersion[group] = packet.g4s();
        }
        this.groupsFileCount = new Int32Array(capacity);
        for (const group of this.groupIds) {
            this.groupsFileCount[group] = packet.gSmart2or4();
        }

        this.groupsFileArrayLength = new Int32Array(capacity);
        this.groupFileIds = null;
        this.groupFileExists = null;
        for (const group of this.groupIds) {
            this.readFileIds(packet, group);
        }
        this.requireBytes(packet, 0);
    }

    private requireBytes(packet: Packet, count: number): void {
        if (packet.getPos() + count > packet.getSize()) {
            throw new Error('Truncated JS5 archive index');
        }
    }

    private readChecksums(packet: Packet): Int32Array {
        const values = new Int32Array(this.highestGroupId + 1);
        for (const group of this.groupIds) {
            values[group] = packet.g4s();
        }
        return values;
    }

    private readFileIds(packet: Packet, group: number): void {
        const count = this.groupsFileCount[group];
        this.requireBytes(packet, count * 2);
        const ids = new Int32Array(count);
        const exists = new Array<number>(count);
        let id = 0;
        for (let i = 0; i < count; i++) {
            id += packet.gSmart2or4();
            ids[i] = id;
            exists[id] = 1;
        }
        const length = count === 0 ? 0 : id + 1;
        this.groupsFileArrayLength[group] = length;
        if (length === count) {
            return;
        }

        // Dense groups use their file id directly as the offset-table index.
        this.groupFileIds ??= new Array(this.highestGroupId + 1);
        this.groupFileExists ??= new Array(this.highestGroupId + 1);
        this.groupFileIds[group] = ids;
        this.groupFileExists[group] = exists;
    }

    getIndexVersion(): number {
        return this.version;
    }

    getIndexChecksum(): number {
        return this.checksum;
    }

    getGroupCount(): number {
        return this.groupCount;
    }

    getGroupIds(): Uint32Array {
        return this.groupIds;
    }

    getHighestGroupId(): number {
        return this.highestGroupId;
    }

    getGroupFileCount(groupId: number): number {
        return this.groupsFileCount[groupId];
    }

    getGroupFileArrayLength(groupId: number): number {
        return this.groupsFileArrayLength[groupId];
    }

    getCRC(groupId: number): number {
        return this.groupsCompressedCrc[groupId];
    }

    getVersion(groupId: number): number {
        return this.groupsVersion[groupId];
    }

    getGroupDigest(groupId: number): Packet | null {
        return this.groupsWhirlpool?.[groupId] ?? null;
    }

    getGroupId(name: string): number | undefined {
        return this.getGroupNamesLookup(StringTools.hash32(name));
    }

    getGroupNamesLookup(hash: number): number | undefined {
        return this.groupNamesLookup![hash];
    }

    discardNames(): void {
        this.groupNamesLookup = null;
    }

    getFileIds(groupId: number): Int32Array | Uint32Array | undefined {
        if (!this.doesGroupExist(groupId)) {
            return undefined;
        }
        const sparse = this.groupFileIds?.[groupId];
        if (sparse) {
            return sparse;
        }
        const ids = new Uint32Array(this.groupsFileCount[groupId]);
        for (let id = 0; id < ids.length; id++) {
            ids[id] = id;
        }
        return ids;
    }

    hasSequentialFileIds(groupId: number): boolean {
        if (!this.doesGroupExist(groupId)) {
            throw new Error('1401 ');
        }
        return this.groupFileIds?.[groupId] == null;
    }

    doesGroupExist(groupId: number): boolean {
        return groupId !== undefined && groupId >= 0 && groupId <= this.highestGroupId && this.groupsVersion[groupId] !== -1;
    }

    doesFileExist(groupId: number, fileId: number): boolean {
        if (!this.doesGroupExist(groupId) || fileId === undefined) {
            return false;
        }
        const exists = this.groupFileExists?.[groupId];
        return exists ? exists[fileId] === 1 : fileId >= 0 && fileId < this.groupsFileArrayLength[groupId];
    }
}
