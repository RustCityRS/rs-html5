// 789 obf: bootstrap.zr
export class class_186 {
    // 789 obf: bootstrap.zr._bkr
    readonly field_589: number;
    // 789 obf: bootstrap.zr._cci
    field_590: unknown;
    // 789 obf: bootstrap.zr._cck
    private field_591: boolean;
    // 789 obf: bootstrap.zr.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('484 ');
        }
        this.field_589 = arg0;
        this.field_590 = arg1;
        this.field_591 = true;
    }

    // 789 obf: bootstrap.zr._ccm
    method_440(): number {
        return this.field_589;
    }

    // 789 obf: bootstrap.zr._cco
    method_441(): unknown {
        if (this.field_591) {
            return this.field_590;
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.zr._ccq
    method_442(arg0: unknown): void {
        this.field_590 = arg0;
    }

    // 789 obf: bootstrap.zr._ccs
    method_443(arg0: boolean): void {
        this.field_591 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
