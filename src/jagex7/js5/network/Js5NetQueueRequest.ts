import { Packet } from '../../bytepacking/Packet';

// 858 obf: bootstrap.byu
export class Js5NetQueueRequest {
    // 858 obf: bootstrap.byu._om
    readonly archiveId: number;
    // 858 obf: bootstrap.byu._ca
    groupId: number;
    // 858 obf: bootstrap.byu._oo
    readonly isUrgent: unknown;
    // 858 obf: bootstrap.byu._on
    readonly field_857: number;
    // 858 obf: bootstrap.byu._oq
    readonly method_828: unknown;
    // 858 obf: bootstrap.byu._or
    readonly _or: unknown;
    // 858 obf: bootstrap.byu.priority
    priority: number;
    // 858 obf: bootstrap.byu._efb
    packet: Packet | null;

    // 858 obf: bootstrap.byu.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._om
        archiveId: number;
        // 858 obf: bootstrap._ca
        groupId: number;
        // 858 obf: bootstrap._oo
        isUrgent: unknown;
        // 858 obf: bootstrap._on
        field_857: number;
        // 858 obf: bootstrap._oq
        method_828: unknown;
        // 858 obf: bootstrap._or
        _or: unknown;
        // 858 obf: bootstrap.priority
        priority: number;
    });
    // 858 obf: bootstrap.byu.<init>
    constructor(arg0?: {
        // 858 obf: bootstrap._om
        archiveId: number;
        // 858 obf: bootstrap._ca
        groupId: number;
        // 858 obf: bootstrap._oo
        isUrgent: unknown;
        // 858 obf: bootstrap._on
        field_857: number;
        // 858 obf: bootstrap._oq
        method_828: unknown;
        // 858 obf: bootstrap._or
        _or: unknown;
        // 858 obf: bootstrap.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.archiveId === undefined || arg0.groupId === undefined || arg0.isUrgent === undefined || arg0.field_857 === undefined || arg0.method_828 === undefined) {
            throw new Error('993 ');
        }
        this.archiveId = arg0.archiveId;
        this.groupId = arg0.groupId;
        this.isUrgent = arg0.isUrgent;
        this.field_857 = arg0.field_857;
        this.method_828 = arg0.method_828;
        this._or = arg0._or;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 858 obf: bootstrap.byu._ejk
    getArchiveId(): number {
        return this.archiveId;
    }

    // 858 obf: bootstrap.byu._ejl
    getGroupId(): number {
        return this.groupId;
    }

    // 858 obf: bootstrap.byu._ejm
    method_829(): unknown {
        return this.isUrgent;
    }

    // 858 obf: bootstrap.byu._ejn
    method_830(): number {
        return this.field_857;
    }

    // 858 obf: bootstrap.byu._dpn
    getPriority(): number {
        return this.priority;
    }

    // 858 obf: bootstrap.byu._ejo
    method_831(): Packet | null {
        return this.packet;
    }

    // 858 obf: bootstrap.byu._ejq
    method_832(arg0: number): void {
        this.packet = new Packet(arg0);
    }

    // 858 obf: bootstrap.byu._ejs
    method_833(): void {
        this.packet = null;
    }

    // 858 obf: bootstrap.byu._ejt
    method_834(): void {
        (this.method_828 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.archiveId,
            this.groupId,
            this.packet,
            this.isUrgent,
            this._or
        );
    }

    // 858 obf: bootstrap.byu._ejv
    method_835(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_857);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
