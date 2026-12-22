// 858 h.gim, bootstrap.byu (module 210)
import { Packet } from '../../bytepacking/Packet';

export interface Js5GroupOptions {
    fileCount: number;
    encodeType: number;
    useHttp: boolean;
    expectedDigest?: Uint8Array;
}

export type Js5GroupCallback = (
    archiveId: number,
    groupId: number,
    data: Packet | null,
    isUrgent: boolean,
    options?: Js5GroupOptions
) => void;

interface RequestOptions {
    archiveId: number;
    groupId: number;
    isUrgent: boolean;
    footerLength: number;
    callback: Js5GroupCallback;
    options?: Js5GroupOptions;
    priority?: number;
}

export class Js5NetQueueRequest {
    readonly archiveId: number;
    readonly groupId: number;
    readonly isUrgent: boolean;
    readonly priority: number;
    readonly footerLength: number;
    readonly callback: Js5GroupCallback;
    readonly options?: Js5GroupOptions;
    packet: Packet | null = null;

    constructor(request: RequestOptions) {
        if (
            request === undefined ||
            request.archiveId === undefined ||
            request.groupId === undefined ||
            request.isUrgent === undefined ||
            request.footerLength === undefined ||
            request.callback === undefined
        ) {
            throw new Error('993 ');
        }
        this.archiveId = request.archiveId;
        this.groupId = request.groupId;
        this.isUrgent = request.isUrgent;
        this.footerLength = request.footerLength;
        this.callback = request.callback;
        this.options = request.options;
        this.priority = request.priority === undefined ? 0 : request.priority;
    }

    getArchiveId(): number {
        return this.archiveId;
    }
    getGroupId(): number {
        return this.groupId;
    }
    getUrgent(): boolean {
        return this.isUrgent;
    }
    getFooterLength(): number {
        return this.footerLength;
    }
    getPriority(): number {
        return this.priority;
    }
    getPacket(): Packet | null {
        return this.packet;
    }

    allocate(size: number): void {
        this.packet = new Packet(size);
    }

    reset(): void {
        this.packet = null;
    }

    complete(): void {
        this.callback(this.archiveId, this.groupId, this.packet, this.isUrgent, this.options);
    }

    getPercentage(): number {
        if (this.packet === null) return 0;
        return (this.packet.getPos() * 100) / (this.packet.getSize() - this.footerLength);
    }
}
