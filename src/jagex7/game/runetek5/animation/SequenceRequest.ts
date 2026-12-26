// 858 obf: bootstrap.bfg
export class SequenceRequest {
    // 858 obf: bootstrap.bfg._blu
    readonly field_1154: number;
    // 858 obf: bootstrap.bfg._cdd
    field_1155: unknown;
    // 858 obf: bootstrap.bfg._cde
    private field_1156: boolean;
    // 858 obf: bootstrap.bfg.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('901 ');
        }
        this.field_1154 = arg0;
        this.field_1155 = arg1;
        this.field_1156 = true;
    }

    // 858 obf: bootstrap.bfg._cdg
    method_1201(): number {
        return this.field_1154;
    }

    // 858 obf: bootstrap.bfg._cdh
    method_617(): unknown {
        if (this.field_1156) {
            return this.field_1155;
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.bfg._cdi
    method_1202(arg0: unknown): void {
        this.field_1155 = arg0;
    }

    // 858 obf: bootstrap.bfg._cdk
    method_1203(arg0: boolean): void {
        this.field_1156 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
