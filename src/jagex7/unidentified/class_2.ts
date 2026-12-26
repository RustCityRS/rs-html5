// 854 obf: bootstrap.bag
export class class_2 {
    // 854 obf: bootstrap.bag._bkz
    readonly field_1651: number;
    // 854 obf: bootstrap.bag._ccj
    field_1648: unknown;
    // 854 obf: bootstrap.bag._cck
    private field_1652: boolean;
    // 854 obf: bootstrap.bag.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('1037 ');
        }
        this.field_1651 = arg0;
        this.field_1648 = arg1;
        this.field_1652 = true;
    }

    // 854 obf: bootstrap.bag._ccm
    method_1583(): number {
        return this.field_1651;
    }

    // 854 obf: bootstrap.bag._ccn
    method_1584(): unknown {
        if (this.field_1652) {
            return this.field_1648;
        } else {
            return undefined;
        }
    }

    // 854 obf: bootstrap.bag._cco
    method_1585(arg0: unknown): void {
        this.field_1648 = arg0;
    }

    // 854 obf: bootstrap.bag._ccq
    method_1586(arg0: boolean): void {
        this.field_1652 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
