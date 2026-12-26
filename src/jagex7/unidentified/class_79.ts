import { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.bxp
export class class_79 {
    // 822 obf: bootstrap.bxp._ol
    readonly field_1068: unknown;
    // 822 obf: bootstrap.bxp._by
    field_614: unknown;
    // 822 obf: bootstrap.bxp._oo
    readonly field_1069: unknown;
    // 822 obf: bootstrap.bxp._om
    readonly field_1070: number;
    // 822 obf: bootstrap.bxp._or
    readonly _or: unknown;
    // 822 obf: bootstrap.bxp._ot
    readonly field_1071: unknown;
    // 822 obf: bootstrap.bxp.priority
    priority: number;
    // 822 obf: bootstrap.bxp._ehr
    packet: Packet | null;

    // 822 obf: bootstrap.bxp.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ol
        field_1068: unknown;
        // 822 obf: bootstrap._by
        field_614: unknown;
        // 822 obf: bootstrap._oo
        field_1069: unknown;
        // 822 obf: bootstrap._om
        field_1070: number;
        // 822 obf: bootstrap._or
        _or: unknown;
        // 822 obf: bootstrap._ot
        field_1071: unknown;
        // 822 obf: bootstrap.priority
        priority: number;
    });
    // 822 obf: bootstrap.bxp.<init>
    constructor(arg0?: {
        // 822 obf: bootstrap._ol
        field_1068: unknown;
        // 822 obf: bootstrap._by
        field_614: unknown;
        // 822 obf: bootstrap._oo
        field_1069: unknown;
        // 822 obf: bootstrap._om
        field_1070: number;
        // 822 obf: bootstrap._or
        _or: unknown;
        // 822 obf: bootstrap._ot
        field_1071: unknown;
        // 822 obf: bootstrap.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_1068 === undefined || arg0.field_614 === undefined || arg0.field_1069 === undefined || arg0.field_1070 === undefined || arg0._or === undefined) {
            throw new Error('866 ');
        }
        this.field_1068 = arg0.field_1068;
        this.field_614 = arg0.field_614;
        this.field_1069 = arg0.field_1069;
        this.field_1070 = arg0.field_1070;
        this._or = arg0._or;
        this.field_1071 = arg0.field_1071;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.packet = null;
    }

    // 822 obf: bootstrap.bxp._emc
    method_1054(): unknown {
        return this.field_1068;
    }

    // 822 obf: bootstrap.bxp._eme
    method_1055(): unknown {
        return this.field_614;
    }

    // 822 obf: bootstrap.bxp._emf
    method_1056(): unknown {
        return this.field_1069;
    }

    // 822 obf: bootstrap.bxp._emh
    method_1057(): number {
        return this.field_1070;
    }

    // 822 obf: bootstrap.bxp._dro
    method_1058(): number {
        return this.priority;
    }

    // 822 obf: bootstrap.bxp._emi
    method_1059(): Packet | null {
        return this.packet;
    }

    // 822 obf: bootstrap.bxp._emj
    method_1060(arg0: number): void {
        this.packet = new Packet(arg0);
    }

    // 822 obf: bootstrap.bxp._emk
    method_1061(): void {
        this.packet = null;
    }

    // 822 obf: bootstrap.bxp._emm
    method_1062(): void {
        (this._or as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_1068,
            this.field_614,
            this.packet,
            this.field_1069,
            this.field_1071
        );
    }

    // 822 obf: bootstrap.bxp._emo
    method_1063(): number {
        if (this.packet === null) {
            return 0;
        } else {
            return (this.packet.getPos() * 100) / (this.packet.getSize() - this.field_1070);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
