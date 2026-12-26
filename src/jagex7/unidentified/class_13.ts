// 831 obf: bootstrap.bck
export class class_13 {
    // 831 obf: bootstrap.bck._blv
    readonly field_1617: number;
    // 831 obf: bootstrap.bck._cdd
    field_1618: unknown;
    // 831 obf: bootstrap.bck._cde
    private field_1619: boolean;
    // 831 obf: bootstrap.bck.<init>
    constructor(arg0: number, arg1?: unknown) {
        if (arg0 === undefined) {
            throw new Error('42 ');
        }
        this.field_1617 = arg0;
        this.field_1618 = arg1;
        this.field_1619 = true;
    }

    // 831 obf: bootstrap.bck._cdf
    method_1186(): number {
        return this.field_1617;
    }

    // 831 obf: bootstrap.bck._cdg
    method_1187(): unknown {
        if (this.field_1619) {
            return this.field_1618;
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.bck._cdi
    method_1188(arg0: unknown): void {
        this.field_1618 = arg0;
    }

    // 831 obf: bootstrap.bck._cdk
    method_1189(arg0: boolean): void {
        this.field_1619 = arg0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
