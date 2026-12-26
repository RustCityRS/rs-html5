import { Packet } from '../bytepacking/Packet';

// 822 obf: i.bxp
export class class_79 {
    // 822 obf: i.bxp._ol
    readonly field_9803: unknown;
    // 822 obf: i.bxp._by
    readonly field_9804: unknown;
    // 822 obf: i.bxp._oo
    readonly field_9805: unknown;
    // 822 obf: i.bxp._om
    readonly field_9806: number;
    // 822 obf: i.bxp._or
    readonly method_7412: unknown;
    // 822 obf: i.bxp._ot
    readonly field_9807: unknown;
    // 822 obf: i.bxp.priority
    readonly priority: number;
    // 822 obf: i.bxp._ehr
    private field_9808: Packet | null;

    // 822 obf: i.bxp.<init>
    constructor(arg0: {
        // 822 obf: i._ol
        field_9803: unknown;
        // 822 obf: i._by
        field_9804: unknown;
        // 822 obf: i._oo
        field_9805: unknown;
        // 822 obf: i._om
        field_9806: number;
        // 822 obf: i._or
        method_7412: unknown;
        // 822 obf: i._ot
        field_9807: unknown;
        // 822 obf: i.priority
        priority: number;
    });
    // 822 obf: i.bxp.<init>
    constructor(arg0?: {
        // 822 obf: i._ol
        field_9803: unknown;
        // 822 obf: i._by
        field_9804: unknown;
        // 822 obf: i._oo
        field_9805: unknown;
        // 822 obf: i._om
        field_9806: number;
        // 822 obf: i._or
        method_7412: unknown;
        // 822 obf: i._ot
        field_9807: unknown;
        // 822 obf: i.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9803 === undefined || arg0.field_9804 === undefined || arg0.field_9805 === undefined || arg0.field_9806 === undefined || arg0.method_7412 === undefined) {
            throw new Error('866 ');
        }
        this.field_9803 = arg0.field_9803;
        this.field_9804 = arg0.field_9804;
        this.field_9805 = arg0.field_9805;
        this.field_9806 = arg0.field_9806;
        this.method_7412 = arg0.method_7412;
        this.field_9807 = arg0.field_9807;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9808 = null;
    }

    // 822 obf: i.bxp._emc
    method_7413(): unknown {
        return this.field_9803;
    }

    // 822 obf: i.bxp._eme
    method_7414(): unknown {
        return this.field_9804;
    }

    // 822 obf: i.bxp._emf
    method_7415(): unknown {
        return this.field_9805;
    }

    // 822 obf: i.bxp._emh
    method_7416(): number {
        return this.field_9806;
    }

    // 822 obf: i.bxp._dro
    method_7417(): number {
        return this.priority;
    }

    // 822 obf: i.bxp._emi
    method_7418(): Packet | null {
        return this.field_9808;
    }

    // 822 obf: i.bxp._emj
    method_7419(arg0: number): void {
        this.field_9808 = Packet(arg0);
    }

    // 822 obf: i.bxp._emk
    method_7420(): void {
        this.field_9808 = null;
    }

    // 822 obf: i.bxp._emm
    method_7421(): void {
        (this.method_7412 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9803,
            this.field_9804,
            this.field_9808,
            this.field_9805,
            this.field_9807
        );
    }

    // 822 obf: i.bxp._emo
    method_7422(): number {
        if (this.field_9808 === null) {
            return 0;
        } else {
            return (this.field_9808.getPos() * 100) / (this.field_9808.getSize() - this.field_9806);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
