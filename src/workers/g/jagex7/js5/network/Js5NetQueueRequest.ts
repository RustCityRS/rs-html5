import { Packet } from '../../bytepacking/Packet';

// 789 obf: g.bxp
export class Js5NetQueueRequest {
    // 789 obf: g.bxp._ol
    readonly field_9574: unknown;
    // 789 obf: g.bxp._by
    readonly field_9575: unknown;
    // 789 obf: g.bxp._oo
    readonly field_9576: unknown;
    // 789 obf: g.bxp._om
    readonly field_9577: number;
    // 789 obf: g.bxp._or
    readonly method_7257: unknown;
    // 789 obf: g.bxp._ot
    readonly field_9578: unknown;
    // 789 obf: g.bxp.priority
    readonly priority: number;
    // 789 obf: g.bxp._ehr
    private field_9579: Packet | null;

    // 789 obf: g.bxp.<init>
    constructor(arg0: {
        // 789 obf: g._ol
        field_9574: unknown;
        // 789 obf: g._by
        field_9575: unknown;
        // 789 obf: g._oo
        field_9576: unknown;
        // 789 obf: g._om
        field_9577: number;
        // 789 obf: g._or
        method_7257: unknown;
        // 789 obf: g._ot
        field_9578: unknown;
        // 789 obf: g.priority
        priority: number;
    });
    // 789 obf: g.bxp.<init>
    constructor(arg0?: {
        // 789 obf: g._ol
        field_9574: unknown;
        // 789 obf: g._by
        field_9575: unknown;
        // 789 obf: g._oo
        field_9576: unknown;
        // 789 obf: g._om
        field_9577: number;
        // 789 obf: g._or
        method_7257: unknown;
        // 789 obf: g._ot
        field_9578: unknown;
        // 789 obf: g.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9574 === undefined || arg0.field_9575 === undefined || arg0.field_9576 === undefined || arg0.field_9577 === undefined || arg0.method_7257 === undefined) {
            throw new Error('866 ');
        }
        this.field_9574 = arg0.field_9574;
        this.field_9575 = arg0.field_9575;
        this.field_9576 = arg0.field_9576;
        this.field_9577 = arg0.field_9577;
        this.method_7257 = arg0.method_7257;
        this.field_9578 = arg0.field_9578;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9579 = null;
    }

    // 789 obf: g.bxp._emc
    method_7258(): unknown {
        return this.field_9574;
    }

    // 789 obf: g.bxp._eme
    method_7259(): unknown {
        return this.field_9575;
    }

    // 789 obf: g.bxp._emf
    method_7260(): unknown {
        return this.field_9576;
    }

    // 789 obf: g.bxp._emh
    method_7261(): number {
        return this.field_9577;
    }

    // 789 obf: g.bxp._dro
    method_7262(): number {
        return this.priority;
    }

    // 789 obf: g.bxp._emi
    method_7263(): Packet | null {
        return this.field_9579;
    }

    // 789 obf: g.bxp._emj
    method_7264(arg0: number): void {
        this.field_9579 = Packet(arg0);
    }

    // 789 obf: g.bxp._emk
    method_7265(): void {
        this.field_9579 = null;
    }

    // 789 obf: g.bxp._emm
    method_7266(): void {
        (this.method_7257 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9574,
            this.field_9575,
            this.field_9579,
            this.field_9576,
            this.field_9578
        );
    }

    // 789 obf: g.bxp._emo
    method_7267(): number {
        if (this.field_9579 === null) {
            return 0;
        } else {
            return (this.field_9579.getPos() * 100) / (this.field_9579.getSize() - this.field_9577);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
