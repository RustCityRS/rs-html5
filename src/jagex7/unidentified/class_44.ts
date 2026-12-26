// 780 obf: bootstrap.bju
export class class_44 {
    // 780 obf: bootstrap.bju._bla
    readonly field_933: number;
    // 780 obf: bootstrap.bju._ccd
    field_506: unknown;
    // 780 obf: bootstrap.bju._ccf
    private field_934: boolean;
    // 780 obf: bootstrap.bju.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('670 ');
        }
        this.field_933 = arg0;
        this.field_506 = arg1;
        this.field_934 = true;
    }

    // 780 obf: bootstrap.bju._cch
    method_260(): number {
        return this.field_933;
    }

    // 780 obf: bootstrap.bju._ccj
    method_261(): unknown {
        if (this.field_934) {
            return this.field_506;
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.bju._cck
    method_776(arg0: unknown): void {
        this.field_506 = arg0;
    }

    // 780 obf: bootstrap.bju._ccl
    method_777(arg0: boolean): void {
        this.field_934 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
