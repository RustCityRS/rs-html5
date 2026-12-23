// 858 bootstrap.bqs (module 352)
import type { Js5ArchiveSet } from '../Js5ArchiveSet';
import type { Js5ArchiveSettings } from '../Js5ArchiveSettings';
import type { CacheStorage } from '../../hal/file/CacheStorage';
import { Js5DiskFileFormat } from './Js5DiskFileFormat';
import { DiskCache } from './DiskCache';
import { Packet } from '../../bytepacking/Packet';
import { Js5CacheStatus } from './Js5CacheStatus';

const v = 1;
const k = 4294967295;
const u = k - v;

const INDEX_FLUSH_DELAY_MS = 1500;
const t = 1000;
const s = 5 * 1024 * 1024;
const n = 300;
const b = 2;
const o = 'version';

const a = 0;

const e = 3;
const h = 4;
const j = 5;
const r = 6;
interface DiskMetadata {
    getCRC(groupId: number): number;
    getVersion(groupId: number): number;
    getHighestGroupId?(): number;
}

interface DiskCacheOptions {
    member3962: CacheStorage;
    member3963: { code: string };
    member3964: Js5ArchiveSet;
}

type DiskRecords = Record<number, { crc: number; version: number; data: ArrayBuffer }>;
type ReadGroups = (archive: Js5ArchiveSettings, group: number, records: DiskRecords) => void;
type ReadFailure = (archive: Js5ArchiveSettings, group: number) => void;

export class Js5DiskCache {
    static readonly member3967 = k;

    private disk: DiskCache | undefined;

    private readonly storage: CacheStorage;
    private readonly language: { code: string };

    private indexes: (Js5DiskFileFormat | undefined)[];
    private outstandingReads: number;
    private loaded = false;

    private readonly archives: Js5ArchiveSet;
    private readonly dirtyIndexes = new Set<number>();

    private flushIndexesAt = Infinity;
    private lastCleanup = 0;
    private stage = a;
    private version: number;

    constructor(options: DiskCacheOptions) {
        this.storage = options.member3962;
        this.language = options.member3963;
        this.archives = options.member3964;
    }

    getStatus() {
        if (this.disk === undefined) {
            return 'No filesystem';
        } else {
            return this.disk.getStatus();
        }
    }

    refreshDiskCacheIndexes() {
        for (let ap = this.archives.getFirst(); ap !== undefined; ap = this.archives.getNext()) {
            const ar = ap.getID();
            const aq = this.indexes[ar];
            if (aq === undefined) {
                continue;
            }
            if (this.indexCapacity(ar) > aq.getGroupCount()) {
                this.decodeIndex(ap, aq.serialize());
            }
        }
    }

    ready() {
        return this.loaded && this.disk.ready();
    }

    service() {
        if (this.loaded) {
            const ar = Date.now();
            if (ar >= this.flushIndexesAt) {
                this.resetPool();
            }
            if (ar - this.lastCleanup > t) {
                this.lastCleanup = ar;
                let au = s;
                for (let at = this.archives.getFirst(); at !== undefined && au > 0; at = this.archives.getNext()) {
                    const aq = this.indexes[at.getID()];
                    if (aq === undefined) {
                        continue;
                    }
                    au -= this.evict(at, aq, au);
                }
                if (this.disk !== undefined) {
                    this.disk.member3558();
                }
            }
            return;
        }
        if (this.stage === a) {
            this.disk = new DiskCache(this.storage);
            this.version = 0;
            this.disk.readFile(
                o,
                (av, aw) => {
                    if (aw !== null && aw.byteLength > 0) {
                        this.version = new Uint8Array(aw)[0];
                    }
                    this.stage = h;
                },
                (av, aw) => {
                    this.stage = h;
                }
            );
            this.stage = e;
        }
        if (this.stage === e) {
            return;
        }
        if (this.stage === h) {
            const ap = false;
            if (this.version > b) {
                throw new Error('1299 ' + this.version);
            }
            if (this.version < 2) {
                this.clear();
                this.version = 2;
            }
            if (ap) {
                this.writeVersion();
            }
            this.stage = j;
        }
        if (this.stage === j) {
            this.loadIndexes();
            this.stage = r;
        }
        if (this.stage === r) {
            if (this.outstandingReads === 0) {
                this.refreshDiskCacheIndexes();
                this.loaded = true;
            }
        }
    }

    member3228(au: Js5ArchiveSettings, ay: number, aq: ArrayBuffer, aw: number, ax: number) {
        const av = au.getID();
        const at = 16 + aq.byteLength + 8;
        this.groupFilename(au, ay);
        const ar = new Packet(at);
        ar.p4(ay);
        ar.p4(aq.byteLength);
        ar.p4(aw);
        ar.p4(ax);
        ar.pArrayBuffer(aq, 0, aq.byteLength);
        ar.p4(aw);
        ar.p4(ax);
        this.disk.writeFile(
            this.groupFilename(au, ay),
            ar.getData(),
            au.getCacheSize() !== undefined,
            (az) => {
                this.putRecord(av, ay, aw, ax, at);
                this.markIndexDirty(av);
            },
            this.ignoreWriteError.bind(this)
        );
    }

    member3965(ar: Js5ArchiveSettings, at: number, av: DiskMetadata) {
        const au = ar.getID();
        const aq = this.disk.getFileStatus(this.groupFilename(ar, at));
        if (aq !== undefined) {
            return Js5CacheStatus.member3961;
        }
        const ap = this.getRecord(au, at);
        if (ap === undefined) {
            return Js5CacheStatus.member3960;
        }
        if (ap.crc !== av.getCRC(at) || ap.version !== av.getVersion(at)) {
            this.member3232(ar, at, av);
            return Js5CacheStatus.member3960;
        }
        return Js5CacheStatus.member3959;
    }

    member3966(at: Js5ArchiveSettings, au: number, ax: DiskMetadata, aw: ReadGroups, ar: ReadFailure) {
        const av = at.getID();
        const aq = () => {
            this.removeRecord(av, au);
            this.markIndexDirty(av);
            ar(at, au);
        };
        const ap = (ay: string, aA: ArrayBuffer | null) => {
            if (aA === null || aA.byteLength <= 0) {
                aq();
                return;
            }
            const az = new Packet(undefined, aA);
            const aC: DiskRecords = {};
            while (az.getPos() < az.getSize()) {
                try {
                    if (!this.decodeRecord(at, au, ax, aw, ar, az, aC, ay)) {
                        return;
                    }
                } catch (aB) {
                    this.member3232(at, au, ax);
                    ar(at, au);
                    return;
                }
                if (at.getCacheSize() === undefined) {
                    break;
                }
            }
            this.discardMissing(at, au, ax, aC);
            aw(at, au, aC);
        };
        if (this.disk.member3562(this.groupFilename(at, au), DiskCache.member3563)) {
            ar(at, au);
            return;
        }
        this.disk.readFile(this.groupFilename(at, au), ap, aq);
    }

    member3232(at: Js5ArchiveSettings, av: number, ax: DiskMetadata | Js5DiskFileFormat) {
        const aw = at.getID();
        if (at.getCacheSize() === undefined || av > u) {
            this.removeRecord(aw, av);
        } else {
            const ar = this.fileId(at, av);
            const au = at.getCacheSize();
            const end = ax instanceof Js5DiskFileFormat ? ax.getGroupCount() - 1 : ax.getHighestGroupId() + 1;
            const aq = Math.min((ar + 1) * au, end);
            for (let ap = ar * au; ap < aq; ap++) {
                this.removeRecord(aw, ap);
            }
        }
        this.markIndexDirty(aw);
        this.disk.deleteFile(this.groupFilename(at, av), this.ignoreDelete.bind(this), this.ignoreDeleteError.bind(this));
    }

    member3237() {
        this.clear();
    }

    member9() {
        DiskCache.printStacks();
    }

    private indexCapacity(aq: number) {
        let ap = this.archives.getByID(aq).getGroupCount();
        if (ap === undefined) {
            ap = 0;
        }
        return ap + v;
    }

    private fileId(ap: Js5ArchiveSettings, aq: number) {
        return Math.floor(aq / ap.getCacheSize());
    }

    private groupFilename(aq: Js5ArchiveSettings, ar: number) {
        let ap = aq.getID() + '-';
        if (aq.getCacheSize() !== undefined) {
            ap += this.fileId(aq, ar) + '-' + aq.getCacheSize();
        } else {
            ap += ar + '-1';
        }
        if (aq.isLocalised()) {
            ap += '-' + this.language.code;
        }
        return ap;
    }

    private indexFilename(aq: Js5ArchiveSettings) {
        let ap = aq.getID() + '-index';
        if (aq.isLocalised()) {
            ap += '-' + this.language.code;
        }
        return ap;
    }

    private resetIndexes() {
        this.indexes = new Array(this.archives.getMaxId() + 1);
        this.dirtyIndexes.clear();
        this.flushIndexesAt = Infinity;
    }

    private indexSlot(aq: number, ap: number) {
        if (ap > u) {
            return this.indexCapacity(aq) - 1 + (ap - k);
        }
        return ap;
    }

    private putRecord(av: number, at: number, au: number, ar: number, aq: number) {
        let ap = this.indexes[av];
        if (ap === undefined) {
            this.createIndex(this.archives.getByID(av));
            ap = this.indexes[av];
        }
        at = this.indexSlot(av, at);
        ap.member3713(at, au, ar, aq);
    }

    private getRecord(ar: number, aq: number) {
        const ap = this.indexes[ar];
        if (ap === undefined) {
            return undefined;
        }
        aq = this.indexSlot(ar, aq);
        return ap.member3712(aq);
    }

    private removeRecord(ar: number, aq: number) {
        const ap = this.indexes[ar];
        if (ap !== undefined) {
            aq = this.indexSlot(ar, aq);
            ap.member3714(aq);
        }
    }

    // A group is discoverable on the next page load only once its index is saved.
    // Start the batch on the first change so a busy download cannot postpone it.
    private markIndexDirty(archiveId: number): void {
        if (this.dirtyIndexes.size === 0) {
            this.flushIndexesAt = Date.now() + INDEX_FLUSH_DELAY_MS;
        }
        this.dirtyIndexes.add(archiveId);
    }

    private createIndex(ap: Js5ArchiveSettings) {
        const aq = ap.getID();
        this.indexes[aq] = new Js5DiskFileFormat(undefined, this.indexCapacity(aq));
        this.markIndexDirty(aq);
    }

    private decodeIndex(aq: Js5ArchiveSettings, av: ArrayBuffer | null | undefined) {
        let at: Js5DiskFileFormat;

        const ar = aq.getID();
        if (av === undefined || av === null || av.byteLength === 0) {
            return;
        }
        at = this.indexes[ar] = new Js5DiskFileFormat(av);
        if (at === undefined) {
            throw new Error('1297 ');
        }
        const ax = at.getGroupCount();
        const ap = this.indexCapacity(ar);
        if (ax < ap) {
            at = this.indexes[ar] = new Js5DiskFileFormat(av, ap);
            for (let aw = 0; aw < v; aw++) {
                const au = at.member3712(ax - 1 - aw);
                if (au !== undefined) {
                    at.member3714(ax - 1 - aw);
                    const ay = this.indexSlot(ar, k - aw);
                    at.member3713(ay, au.crc, au.version, au.bytes);
                }
            }
            this.markIndexDirty(ar);
        }
    }

    private loadIndex(ap: Js5ArchiveSettings) {
        this.disk.readFile(
            this.indexFilename(ap),
            (aq, ar) => {
                try {
                    this.decodeIndex(ap, ar);
                } catch (at) {
                    this.disk.deleteFile(this.indexFilename(ap));
                    this.createIndex(ap);
                }
                this.outstandingReads--;
            },
            (aq) => {
                this.outstandingReads--;
            }
        );
    }

    private loadIndexes() {
        this.resetIndexes();
        this.outstandingReads = 0;
        for (let ap = this.archives.getFirst(); ap !== undefined; ap = this.archives.getNext()) {
            this.outstandingReads++;
            this.loadIndex(ap);
        }
    }

    private evict(at: Js5ArchiveSettings, av: Js5DiskFileFormat, aq: number) {
        const au = at.getDiskSize();
        if (au === undefined) {
            return 0;
        }
        let ar = av.getSize();
        let ap = 0;
        for (let aw = av.getFirst(); aw !== undefined; aw = av.getNext()) {
            if (this.disk.member3559() >= n || ar <= au || (aq !== undefined && ap >= aq)) {
                break;
            }
            this.member3232(at, aw.id, av);
            ar -= aw.bytes;
            ap += aw.bytes;
        }
        return ap;
    }

    private writeVersion() {
        const ap = new ArrayBuffer(1);
        new Uint8Array(ap)[0] = b;
        this.disk.writeFile(o, ap, false);
    }

    private clear() {
        this.disk.reset(undefined, () => {});
        this.resetIndexes();
        this.writeVersion();
    }

    resetPool(): void {
        const pending = [...this.dirtyIndexes];
        this.dirtyIndexes.clear();
        this.flushIndexesAt = Infinity;
        for (const archiveId of pending) {
            const index = this.indexes[archiveId];
            if (!index) {
                continue;
            }
            this.disk.writeFile(this.indexFilename(this.archives.getByID(archiveId)), index.serialize(), false, undefined, () => {
                // A cache reset or index resize can replace the failed snapshot.
                if (this.indexes[archiveId] === index) {
                    this.markIndexDirty(archiveId);
                }
            });
        }
    }

    private ignoreWriteError(ap: string, aq: string) {}

    private decodeRecord(
        az: Js5ArchiveSettings,
        ar: number,
        aB: DiskMetadata,
        aI: ReadGroups,
        av: ReadFailure,
        aD: Packet,
        aG: DiskRecords,
        aF: string
    ) {
        const ap = az.getID();
        const at = aD.g4();
        const ax = aD.g4();
        const aw = aD.g4s();
        const au = aD.g4s();
        const aK = aD.getPos();
        aD.setPos(aK + ax);
        const ay = aD.g4s();
        const aH = aD.g4s();
        if (aw !== ay || au !== aH) {
            this.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }
        if (aw !== aB.getCRC(at)) {
            this.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }
        if (au !== aB.getVersion(at)) {
            this.member3232(az, ar, aB);
            av(az, ar);
            return false;
        }

        const aq = aD.getPos();
        const aC = new Packet(ax);
        aD.setPos(aK);
        aD.gArrayBuffer(aC.getData(), 0, ax);
        aC.setPos(0);
        aD.setPos(aq);
        aG[at] = {
            crc: aw,
            version: au,
            data: aC.getData().slice(0)
        };
        const aE = this.getRecord(ap, at);
        const aA = 16 + ax + 8;
        if (aE === undefined) {
            this.putRecord(ap, at, aw, au, aA);
            this.markIndexDirty(ap);
        } else if (aE.crc !== aw || aE.version !== au || aE.bytes !== aA) {
            this.putRecord(ap, at, aw, au, aA);
            this.markIndexDirty(ap);
        }
        return true;
    }

    private discardMissing(aq: Js5ArchiveSettings, ax: number, aw: DiskMetadata, ap: DiskRecords) {
        if (aq.getCacheSize() !== undefined && ap[ax] === undefined) {
            const ar = aq.getID();
            if (ax > u) {
                this.removeRecord(ar, ax);
            } else {
                const ay = this.fileId(aq, ax);
                const au = aq.getCacheSize();
                const av = Math.min((ay + 1) * au, aw.getHighestGroupId() + 1);
                for (let at = ay * au; at < av; at++) {
                    if (ap[at] === undefined) {
                        this.removeRecord(ar, at);
                    }
                }
            }
            this.markIndexDirty(ar);
        }
    }

    private ignoreDelete(ap: string) {}

    private ignoreDeleteError(ap: string, aq: string) {}
}
