// 855 obf: bootstrap.cbz
export class class_64 {
    // 855 obf: bootstrap.cbz._bku
    readonly field_1930: number;
    // 855 obf: bootstrap.cbz._cbx
    field_1877: unknown;
    // 855 obf: bootstrap.cbz._cbz
    private field_1931: boolean;
    // 855 obf: bootstrap.cbz.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('828 ');
        }
        this.field_1930 = arg0;
        this.field_1877 = arg1;
        this.field_1931 = true;
    }

    // 855 obf: bootstrap.cbz._cca
    method_1623(): number {
        return this.field_1930;
    }

    // 855 obf: bootstrap.cbz._ccc
    method_1624(): unknown {
        if (this.field_1931) {
            return this.field_1877;
        } else {
            return undefined;
        }
    }

    // 855 obf: bootstrap.cbz._cce
    method_1653(arg0: unknown): void {
        this.field_1877 = arg0;
    }

    // 855 obf: bootstrap.cbz._ccf
    method_1654(arg0: boolean): void {
        this.field_1931 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
