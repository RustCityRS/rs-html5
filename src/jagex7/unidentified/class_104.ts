import { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.qv
export class class_104 {
    // 854 obf: bootstrap.qv._os
    readonly field_1147: unknown;
    // 854 obf: bootstrap.qv._by
    field_587: unknown;
    // 854 obf: bootstrap.qv._ow
    readonly field_1148: unknown;
    // 854 obf: bootstrap.qv._ou
    readonly field_1149: number;
    // 854 obf: bootstrap.qv._oy
    readonly method_1114: unknown;
    // 854 obf: bootstrap.qv._oz
    readonly field_1150: unknown;
    // 854 obf: bootstrap.qv.priority
    priority: number;
    // 854 obf: bootstrap.qv._efe
    packet: Packet | null;

    // 854 obf: bootstrap.qv.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._os
        field_1147: unknown;
        // 854 obf: bootstrap._by
        field_587: unknown;
        // 854 obf: bootstrap._ow
        field_1148: unknown;
        // 854 obf: bootstrap._ou
        field_1149: number;
        // 854 obf: bootstrap._oy
        method_1114: unknown;
        // 854 obf: bootstrap._oz
        field_1150: unknown;
        // 854 obf: bootstrap.priority
        priority: number;
    });
    // 854 obf: bootstrap.qv.<init>
    constructor(arg0?: {
        // 854 obf: bootstrap._os
        field_1147: unknown;
        // 854 obf: bootstrap._by
        field_587: unknown;
        // 854 obf: bootstrap._ow
        field_1148: unknown;
        // 854 obf: bootstrap._ou
        field_1149: number;
        // 854 obf: bootstrap._oy
        method_1114: unknown;
        // 854 obf: bootstrap._oz
        field_1150: unknown;
        // 854 obf: bootstrap.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_1147 === undefined || arg0.field_587 === undefined || arg0.field_1148 === undefined || arg0.field_1149 === undefined || arg0.method_1114 === undefined) {
            throw new Error('1129 ');
        }
        this.field_1147 = arg0.field_1147;
        this.field_587 = arg0.field_587;
        this.field_1148 = arg0.field_1148;
        this.field_1149 = arg0.field_1149;
        this.method_1114 = arg0.method_1114;
        this.field_1150 = arg0.field_1150;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 854 obf: bootstrap.qv._ejw
    method_1115(): unknown {
        return this.field_1147;
    }

    // 854 obf: bootstrap.qv._ejy
    method_1013(): unknown {
        return this.field_587;
    }

    // 854 obf: bootstrap.qv._ejz
    method_1116(): unknown {
        return this.field_1148;
    }

    // 854 obf: bootstrap.qv._ekb
    method_1117(): number {
        return this.field_1149;
    }

    // 854 obf: bootstrap.qv._dpn
    method_976(): number {
        return this.priority;
    }

    // 854 obf: bootstrap.qv._ekd
    method_1118(): Packet | null {
        return this.packet;
    }

    // 854 obf: bootstrap.qv._eke
    method_1119(arg0: number): void {
        this.packet = Packet(arg0);
    }

    // 854 obf: bootstrap.qv._ekg
    method_1120(): void {
        this.packet = null;
    }

    // 854 obf: bootstrap.qv._ekh
    method_1121(): void {
        (this.method_1114 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_1147,
            this.field_587,
            this.packet,
            this.field_1148,
            this.field_1150
        );
    }

    // 854 obf: bootstrap.qv._ekj
    method_1122(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_1149);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
