import { Packet } from '../../bytepacking/Packet';

// 783 obf: h.bxp
export class Js5NetQueueRequest {
    // 783 obf: h.bxp._ol
    readonly field_9463: unknown;
    // 783 obf: h.bxp._by
    readonly field_9464: unknown;
    // 783 obf: h.bxp._oo
    readonly field_9465: unknown;
    // 783 obf: h.bxp._om
    readonly field_9466: number;
    // 783 obf: h.bxp._or
    readonly method_7173: unknown;
    // 783 obf: h.bxp._ot
    readonly field_9467: unknown;
    // 783 obf: h.bxp.priority
    readonly priority: number;
    // 783 obf: h.bxp._ehr
    private field_9468: Packet | null;

    // 783 obf: h.bxp.<init>
    constructor(arg0: {
        // 783 obf: h._ol
        field_9463: unknown;
        // 783 obf: h._by
        field_9464: unknown;
        // 783 obf: h._oo
        field_9465: unknown;
        // 783 obf: h._om
        field_9466: number;
        // 783 obf: h._or
        method_7173: unknown;
        // 783 obf: h._ot
        field_9467: unknown;
        // 783 obf: h.priority
        priority: number;
    });
    // 783 obf: h.bxp.<init>
    constructor(arg0?: {
        // 783 obf: h._ol
        field_9463: unknown;
        // 783 obf: h._by
        field_9464: unknown;
        // 783 obf: h._oo
        field_9465: unknown;
        // 783 obf: h._om
        field_9466: number;
        // 783 obf: h._or
        method_7173: unknown;
        // 783 obf: h._ot
        field_9467: unknown;
        // 783 obf: h.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9463 === undefined || arg0.field_9464 === undefined || arg0.field_9465 === undefined || arg0.field_9466 === undefined || arg0.method_7173 === undefined) {
            throw new Error('866 ');
        }
        this.field_9463 = arg0.field_9463;
        this.field_9464 = arg0.field_9464;
        this.field_9465 = arg0.field_9465;
        this.field_9466 = arg0.field_9466;
        this.method_7173 = arg0.method_7173;
        this.field_9467 = arg0.field_9467;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9468 = null;
    }

    // 783 obf: h.bxp._emc
    method_7174(): unknown {
        return this.field_9463;
    }

    // 783 obf: h.bxp._eme
    method_7175(): unknown {
        return this.field_9464;
    }

    // 783 obf: h.bxp._emf
    method_7176(): unknown {
        return this.field_9465;
    }

    // 783 obf: h.bxp._emh
    method_7177(): number {
        return this.field_9466;
    }

    // 783 obf: h.bxp._dro
    method_7178(): number {
        return this.priority;
    }

    // 783 obf: h.bxp._emi
    method_7179(): Packet | null {
        return this.field_9468;
    }

    // 783 obf: h.bxp._emj
    method_7180(arg0: number): void {
        this.field_9468 = Packet(arg0);
    }

    // 783 obf: h.bxp._emk
    method_7181(): void {
        this.field_9468 = null;
    }

    // 783 obf: h.bxp._emm
    method_7182(): void {
        (this.method_7173 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9463,
            this.field_9464,
            this.field_9468,
            this.field_9465,
            this.field_9467
        );
    }

    // 783 obf: h.bxp._emo
    method_7183(): number {
        if (this.field_9468 === null) {
            return 0;
        } else {
            return (this.field_9468.getPos() * 100) / (this.field_9468.getSize() - this.field_9466);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
