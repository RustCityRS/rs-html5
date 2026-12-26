import { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.bsz
export class class_44 {
    // 855 obf: bootstrap.bsz._or
    readonly _or: unknown;
    // 855 obf: bootstrap.bsz._cb
    field_330: unknown;
    // 855 obf: bootstrap.bsz._ot
    readonly field_1724: unknown;
    // 855 obf: bootstrap.bsz._os
    readonly field_1781: number;
    // 855 obf: bootstrap.bsz._ov
    readonly method_1528: unknown;
    // 855 obf: bootstrap.bsz._ow
    readonly field_1725: unknown;
    // 855 obf: bootstrap.bsz.priority
    priority: number;
    // 855 obf: bootstrap.bsz._eem
    packet: Packet | null;

    // 855 obf: bootstrap.bsz.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._or
        _or: unknown;
        // 855 obf: bootstrap._cb
        field_330: unknown;
        // 855 obf: bootstrap._ot
        field_1724: unknown;
        // 855 obf: bootstrap._os
        field_1781: number;
        // 855 obf: bootstrap._ov
        method_1528: unknown;
        // 855 obf: bootstrap._ow
        field_1725: unknown;
        // 855 obf: bootstrap.priority
        priority: number;
    });
    // 855 obf: bootstrap.bsz.<init>
    constructor(arg0?: {
        // 855 obf: bootstrap._or
        _or: unknown;
        // 855 obf: bootstrap._cb
        field_330: unknown;
        // 855 obf: bootstrap._ot
        field_1724: unknown;
        // 855 obf: bootstrap._os
        field_1781: number;
        // 855 obf: bootstrap._ov
        method_1528: unknown;
        // 855 obf: bootstrap._ow
        field_1725: unknown;
        // 855 obf: bootstrap.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0._or === undefined || arg0.field_330 === undefined || arg0.field_1724 === undefined || arg0.field_1781 === undefined || arg0.method_1528 === undefined) {
            throw new Error('920 ');
        }
        this._or = arg0._or;
        this.field_330 = arg0.field_330;
        this.field_1724 = arg0.field_1724;
        this.field_1781 = arg0.field_1781;
        this.method_1528 = arg0.method_1528;
        this.field_1725 = arg0.field_1725;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 855 obf: bootstrap.bsz._eiv
    method_1553(): unknown {
        return this._or;
    }

    // 855 obf: bootstrap.bsz._eiw
    method_1554(): unknown {
        return this.field_330;
    }

    // 855 obf: bootstrap.bsz._eiy
    method_1555(): unknown {
        return this.field_1724;
    }

    // 855 obf: bootstrap.bsz._eiz
    method_1556(): number {
        return this.field_1781;
    }

    // 855 obf: bootstrap.bsz._dos
    method_235(): number {
        return this.priority;
    }

    // 855 obf: bootstrap.bsz._eja
    method_1557(): Packet | null {
        return this.packet;
    }

    // 855 obf: bootstrap.bsz._ejc
    method_1558(arg0: number): void {
        this.packet = Packet(arg0);
    }

    // 855 obf: bootstrap.bsz._ejd
    method_1559(): void {
        this.packet = null;
    }

    // 855 obf: bootstrap.bsz._eje
    method_1560(): void {
        (this.method_1528 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this._or,
            this.field_330,
            this.packet,
            this.field_1724,
            this.field_1725
        );
    }

    // 855 obf: bootstrap.bsz._ejf
    method_1561(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_1781);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
