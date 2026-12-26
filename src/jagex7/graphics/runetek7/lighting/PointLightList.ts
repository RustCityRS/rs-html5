// 831 obf: bootstrap.lf
export class PointLightList {
    // 831 obf: bootstrap.lf.list
    list: unknown[];
    // 831 obf: bootstrap.lf._hed
    field_1436: number;

    // 831 obf: bootstrap.lf.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_1436 = 0;
        } else {
            this.list = arg0;
            this.field_1436 = arg0.length;
        }
    }

    // 831 obf: bootstrap.lf._dxo
    getRecents(): unknown[] {
        return this.list;
    }

    // 831 obf: bootstrap.lf._nwz
    method_500(): number {
        return this.field_1436;
    }

    // 831 obf: bootstrap.lf._nxa
    method_1625(arg0: number): void {
        this.field_1436 = arg0;
    }

    // 831 obf: bootstrap.lf._nxb
    method_1626(arg0: unknown): void {
        this.list[this.field_1436++] = arg0;
    }

    // 831 obf: bootstrap.lf._nxd
    method_1627(): void {
        this.field_1436 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
