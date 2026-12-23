// 858 f.dui, g.fcm, bootstrap.bof (module 91)
import { EncodeType } from '../constants/EncodeType';

export class Js5ArchiveSettings {
    private groupCount: number | undefined;
    private diskSize: number | undefined;
    private minDiskSize: number | undefined;
    private httpReady = false;

    constructor(
        private readonly id: number,
        private readonly priority?: number,
        private readonly localised = false,
        private readonly encodeType: number = EncodeType.NONE,
        private readonly http = false,
        private readonly cacheSize?: number
    ) {}

    getID() {
        return this.id;
    }

    getArchivePriority() {
        return this.priority;
    }

    isLocalised() {
        return this.localised;
    }

    getEncodeType() {
        return this.encodeType;
    }

    member783() {
        return this.http;
    }

    member784() {
        return this.cacheSize;
    }

    member785() {
        return this.groupCount;
    }

    member786(v: number) {
        this.groupCount = v;
    }

    member775() {
        return this.diskSize;
    }

    member774(v: number | undefined) {
        this.diskSize = v;
    }

    getMinDiskSize() {
        return this.minDiskSize;
    }

    setMinDiskSize(v: number) {
        this.minDiskSize = v;
    }

    member789(v: boolean) {
        this.httpReady = v;
    }

    member790() {
        return this.httpReady;
    }

    member791() {
        if (this.minDiskSize === undefined) {
            return 0;
        }
        if (this.diskSize === undefined) {
            return this.minDiskSize;
        }
        if (this.diskSize < this.minDiskSize) {
            return 0;
        }
        return this.diskSize;
    }
}
