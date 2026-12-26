// 822 obf: bootstrap.hk
export class class_106 {
    // 822 obf: bootstrap.hk._blc
    readonly field_1475: number;
    // 822 obf: bootstrap.hk._cbz
    field_1154: unknown;
    // 822 obf: bootstrap.hk._cca
    private field_1476: boolean;
    // 822 obf: bootstrap.hk.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('779 ');
        }
        this.field_1475 = arg0;
        this.field_1154 = arg1;
        this.field_1476 = true;
    }

    // 822 obf: bootstrap.hk._ccb
    method_1156(): number {
        return this.field_1475;
    }

    // 822 obf: bootstrap.hk._ccd
    method_1157(): unknown {
        if (this.field_1476) {
            return this.field_1154;
        } else {
            return undefined;
        }
    }

    // 822 obf: bootstrap.hk._cce
    method_1502(arg0: unknown): void {
        this.field_1154 = arg0;
    }

    // 822 obf: bootstrap.hk._ccf
    method_1503(arg0: boolean): void {
        this.field_1476 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
