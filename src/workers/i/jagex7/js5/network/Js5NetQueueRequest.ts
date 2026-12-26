import { Packet } from '../../bytepacking/Packet';

// 780 obf: i.bxp
export class Js5NetQueueRequest {
    // 780 obf: i.bxp._ol
    readonly field_9434: unknown;
    // 780 obf: i.bxp._by
    readonly field_9435: unknown;
    // 780 obf: i.bxp._oo
    readonly field_9436: unknown;
    // 780 obf: i.bxp._om
    readonly field_9437: number;
    // 780 obf: i.bxp._or
    readonly method_7146: unknown;
    // 780 obf: i.bxp._ot
    readonly field_9438: unknown;
    // 780 obf: i.bxp.priority
    readonly priority: number;
    // 780 obf: i.bxp._ehr
    private field_9439: Packet | null;

    // 780 obf: i.bxp.<init>
    constructor(arg0: {
        // 780 obf: i._ol
        field_9434: unknown;
        // 780 obf: i._by
        field_9435: unknown;
        // 780 obf: i._oo
        field_9436: unknown;
        // 780 obf: i._om
        field_9437: number;
        // 780 obf: i._or
        method_7146: unknown;
        // 780 obf: i._ot
        field_9438: unknown;
        // 780 obf: i.priority
        priority: number;
    });
    // 780 obf: i.bxp.<init>
    constructor(arg0?: {
        // 780 obf: i._ol
        field_9434: unknown;
        // 780 obf: i._by
        field_9435: unknown;
        // 780 obf: i._oo
        field_9436: unknown;
        // 780 obf: i._om
        field_9437: number;
        // 780 obf: i._or
        method_7146: unknown;
        // 780 obf: i._ot
        field_9438: unknown;
        // 780 obf: i.priority
        priority: number;
    }) {
        if (arg0 === undefined || arg0.field_9434 === undefined || arg0.field_9435 === undefined || arg0.field_9436 === undefined || arg0.field_9437 === undefined || arg0.method_7146 === undefined) {
            throw new Error('866 ');
        }
        this.field_9434 = arg0.field_9434;
        this.field_9435 = arg0.field_9435;
        this.field_9436 = arg0.field_9436;
        this.field_9437 = arg0.field_9437;
        this.method_7146 = arg0.method_7146;
        this.field_9438 = arg0.field_9438;
        this.priority = arg0.priority;
        if (this.priority === undefined) {
            this.priority = 0;
        }
        this.field_9439 = null;
    }

    // 780 obf: i.bxp._emc
    method_7147(): unknown {
        return this.field_9434;
    }

    // 780 obf: i.bxp._eme
    method_7148(): unknown {
        return this.field_9435;
    }

    // 780 obf: i.bxp._emf
    method_7149(): unknown {
        return this.field_9436;
    }

    // 780 obf: i.bxp._emh
    method_7150(): number {
        return this.field_9437;
    }

    // 780 obf: i.bxp._dro
    method_7151(): number {
        return this.priority;
    }

    // 780 obf: i.bxp._emi
    method_7152(): Packet | null {
        return this.field_9439;
    }

    // 780 obf: i.bxp._emj
    method_7153(arg0: number): void {
        this.field_9439 = Packet(arg0);
    }

    // 780 obf: i.bxp._emk
    method_7154(): void {
        this.field_9439 = null;
    }

    // 780 obf: i.bxp._emm
    method_7155(): void {
        (this.method_7146 as (arg0: unknown, arg1: unknown, arg2: Packet | null, arg3: unknown, arg4: unknown) => void)(
            this.field_9434,
            this.field_9435,
            this.field_9439,
            this.field_9436,
            this.field_9438
        );
    }

    // 780 obf: i.bxp._emo
    method_7156(): number {
        if (this.field_9439 === null) {
            return 0;
        } else {
            return (this.field_9439.getPos() * 100) / (this.field_9439.getSize() - this.field_9437);
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
