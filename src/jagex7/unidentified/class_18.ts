import { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.bgi
export class class_18 {
    // 831 obf: bootstrap.bgi._ou
    readonly field_1613: unknown;
    // 831 obf: bootstrap.bgi._bz
    field_1267: unknown;
    // 831 obf: bootstrap.bgi._ox
    readonly field_1614: unknown;
    // 831 obf: bootstrap.bgi._ov
    readonly field_1727: number;
    // 831 obf: bootstrap.bgi._oz
    readonly method_1182: unknown;
    // 831 obf: bootstrap.bgi._pg
    readonly field_1615: unknown;
    // 831 obf: bootstrap.bgi.priority
    priority: number;
    // 831 obf: bootstrap.bgi._eib
    packet: Packet | null;

    // 831 obf: bootstrap.bgi.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._ou
        field_1613: unknown;
        // 831 obf: bootstrap._bz
        field_1267: unknown;
        // 831 obf: bootstrap._ox
        field_1614: unknown;
        // 831 obf: bootstrap._ov
        field_1727: number;
        // 831 obf: bootstrap._oz
        method_1182: unknown;
        // 831 obf: bootstrap._pg
        field_1615: unknown;
        // 831 obf: bootstrap.priority
        priority: number;
    });
    // 831 obf: bootstrap.bgi.<init>
    constructor(arg0?: {
        // 831 obf: bootstrap._ou
        field_1613: unknown;
        // 831 obf: bootstrap._bz
        field_1267: unknown;
        // 831 obf: bootstrap._ox
        field_1614: unknown;
        // 831 obf: bootstrap._ov
        field_1727: number;
        // 831 obf: bootstrap._oz
        method_1182: unknown;
        // 831 obf: bootstrap._pg
        field_1615: unknown;
        // 831 obf: bootstrap.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_1613 === undefined || arg0.field_1267 === undefined || arg0.field_1614 === undefined || arg0.field_1727 === undefined || arg0.method_1182 === undefined) {
            throw new Error('129 ');
        }
        this.field_1613 = arg0.field_1613;
        this.field_1267 = arg0.field_1267;
        this.field_1614 = arg0.field_1614;
        this.field_1727 = arg0.field_1727;
        this.method_1182 = arg0.method_1182;
        this.field_1615 = arg0.field_1615;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 831 obf: bootstrap.bgi._emo
    method_1258(): unknown {
        return this.field_1613;
    }

    // 831 obf: bootstrap.bgi._emp
    method_1252(): unknown {
        return this.field_1267;
    }

    // 831 obf: bootstrap.bgi._emr
    method_1259(): unknown {
        return this.field_1614;
    }

    // 831 obf: bootstrap.bgi._ems
    method_1260(): number {
        return this.field_1727;
    }

    // 831 obf: bootstrap.bgi._drr
    method_1227(): number {
        return this.priority;
    }

    // 831 obf: bootstrap.bgi._emu
    method_1261(): Packet | null {
        return this.packet;
    }

    // 831 obf: bootstrap.bgi._emv
    method_1262(arg0: number): void {
        this.packet = new Packet(arg0);
    }

    // 831 obf: bootstrap.bgi._emw
    method_1263(): void {
        this.packet = null;
    }

    // 831 obf: bootstrap.bgi._emx
    method_1264(): void {
        (this.method_1182 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_1613,
            this.field_1267,
            this.packet,
            this.field_1614,
            this.field_1615
        );
    }

    // 831 obf: bootstrap.bgi._emz
    method_1265(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_1727);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
