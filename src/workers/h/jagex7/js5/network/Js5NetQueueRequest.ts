import { Packet } from '../../bytepacking/Packet';

// 858 obf: h.gim
export class Js5NetQueueRequest {
    // 858 obf: h.gim._pf
    readonly archiveId: unknown;
    // 858 obf: h.gim._cy
    readonly groupId: unknown;
    // 858 obf: h.gim._ph
    readonly isUrgent: unknown;
    // 858 obf: h.gim._pg
    readonly field_8126: number;
    // 858 obf: h.gim._pi
    readonly method_6126: unknown;
    // 858 obf: h.gim._pk
    readonly field_8127: unknown;
    // 858 obf: h.gim.priority
    priority: number;
    // 858 obf: h.gim._fyc
    private packet: Packet | null;

    // 858 obf: h.gim.<init>
    constructor(arg0: {
        // 858 obf: h._pf
        archiveId: unknown;
        // 858 obf: h._cy
        groupId: unknown;
        // 858 obf: h._ph
        isUrgent: unknown;
        // 858 obf: h._pg
        field_8126: number;
        // 858 obf: h._pi
        method_6126: unknown;
        // 858 obf: h._pk
        field_8127: unknown;
        // 858 obf: h.priority
        priority: number;
    });
    // 858 obf: h.gim.<init>
    constructor(arg0?: {
        // 858 obf: h._pf
        archiveId: unknown;
        // 858 obf: h._cy
        groupId: unknown;
        // 858 obf: h._ph
        isUrgent: unknown;
        // 858 obf: h._pg
        field_8126: number;
        // 858 obf: h._pi
        method_6126: unknown;
        // 858 obf: h._pk
        field_8127: unknown;
        // 858 obf: h.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.archiveId === undefined || arg0.groupId === undefined || arg0.isUrgent === undefined || arg0.field_8126 === undefined || arg0.method_6126 === undefined) {
            throw new Error('3235 ');
        }
        this.archiveId = arg0.archiveId;
        this.groupId = arg0.groupId;
        this.isUrgent = arg0.isUrgent;
        this.field_8126 = arg0.field_8126;
        this.method_6126 = arg0.method_6126;
        this.field_8127 = arg0.field_8127;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 858 obf: h.gim._ggz
    getArchiveId(): unknown {
        return this.archiveId;
    }

    // 858 obf: h.gim._cqp
    getGroupId(): unknown {
        return this.groupId;
    }

    // 858 obf: h.gim._gha
    method_6127(): unknown {
        return this.isUrgent;
    }

    // 858 obf: h.gim._ghb
    method_6128(): number {
        return this.field_8126;
    }

    // 858 obf: h.gim._eib
    getPriority(): number {
        return this.priority;
    }

    // 858 obf: h.gim._ghd
    method_6129(): Packet | null {
        return this.packet;
    }

    // 858 obf: h.gim._ghf
    method_6130(arg0: number): void {
        this.packet = new Packet(arg0);
    }

    // 858 obf: h.gim._ghh
    method_6131(): void {
        this.packet = null;
    }

    // 858 obf: h.gim._ghj
    method_6132(): void {
        (this.method_6126 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.archiveId,
            this.groupId,
            this.packet,
            this.isUrgent,
            this.field_8127
        );
    }

    // 858 obf: h.gim._ghk
    method_6133(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_8126);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
