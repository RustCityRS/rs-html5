// 858 bootstrap.rx (module 719)
import type { Packet } from '../../bytepacking/Packet';
import type { Js5ArchiveSettings } from '../../js5/Js5ArchiveSettings';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../constants/Js5FetchPriority';
import { AnimBase } from './AnimBase';
import { AnimFrame } from './AnimFrame';

export class AnimFrameset {
    lastLoadAttempt?: number;

    readonly groupId: number;
    readonly js5ResourceProvider: typeof Js5ResourceProvider;
    readonly basesJs5: Js5ArchiveSettings;
    readonly animsJs5: Js5ArchiveSettings;

    member10046?: Record<number, AnimBase> = {};
    member10047: number = 0;
    member10048?: number[] | Int32Array | Uint32Array | null = null;
    member10049?: Packet[] | null = null;
    member10050: boolean = false;
    member1995: AnimFrame[] | null = null;

    constructor(groupId: number, provider: typeof Js5ResourceProvider, bases: Js5ArchiveSettings, anims: Js5ArchiveSettings) {
        this.groupId = groupId;
        this.js5ResourceProvider = provider;
        this.basesJs5 = bases;
        this.animsJs5 = anims;
    }

    member2889() {
        return this.member1995;
    }

    member3224() {
        if (this.member1995 !== null) {
            return true;
        }
        if (!this.member10050) {
            if (this.member10048 === null) {
                const index = this.js5ResourceProvider.getIndex(this.animsJs5);
                if (index === null) {
                    return false;
                }
                if (index !== undefined) {
                    this.member10048 = index.getFileIds(this.groupId);
                }
                if (this.member10048 === undefined) {
                    this.member10048 = [];
                }
                this.member10049 = new Array(this.member10048.length);
            }
            let framesReady = true;
            for (let file = 0; file < this.member10048.length; file++) {
                if (!this.js5ResourceProvider.fileReady(this.animsJs5, this.groupId, this.member10048[file])) {
                    framesReady = false;
                }
            }
            if (!framesReady) {
                return false;
            }
            for (let file = 0; file < this.member10048.length; file++) {
                this.member10049[file] = this.js5ResourceProvider.getFile(
                    this.animsJs5,
                    this.groupId,
                    this.member10048[file],
                    Js5FetchPriority.COPY
                );
                if (this.member10048[file] > this.member10047) {
                    this.member10047 = this.member10048[file];
                }
            }
            this.member10050 = true;
        }
        let basesReady = true;
        for (let file = 0; file < this.member10048.length; file++) {
            const packet = this.member10049[file];
            packet.setPos(1);
            const baseId = packet.g2();
            if (!this.js5ResourceProvider.fileReady(this.basesJs5, baseId, 0)) {
                basesReady = false;
            }
        }
        if (!basesReady) {
            return false;
        }
        this.member1995 = new Array(this.member10047);
        for (let file = 0; file < this.member10048.length; file++) {
            const packet = this.member10049[file];
            packet.setPos(1);
            const baseId = packet.g2();
            if (this.member10046[baseId] === undefined) {
                this.member10046[baseId] = new AnimBase(
                    baseId,
                    this.js5ResourceProvider.getFile(this.basesJs5, baseId, 0, Js5FetchPriority.COPY)
                );
            }
            packet.setPos(0);
            this.member1995[this.member10048[file]] = new AnimFrame(this.member10046[baseId], packet);
        }
        this.member10046 = undefined;
        this.member10048 = undefined;
        this.member10049 = undefined;
        return true;
    }
}
