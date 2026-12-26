// 822 obf: bootstrap.or
export class PointLightList {
    // 822 obf: bootstrap.or.list
    list: unknown[];
    // 822 obf: bootstrap.or._hby
    field_822: number;

    // 822 obf: bootstrap.or.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_822 = 0;
        } else {
            this.list = arg0;
            this.field_822 = arg0.length;
        }
    }

    // 822 obf: bootstrap.or._dxh
    getRecents(): unknown[] {
        return this.list;
    }

    // 822 obf: bootstrap.or._nrg
    method_517(): number {
        return this.field_822;
    }

    // 822 obf: bootstrap.or._nri
    method_1625(arg0: number): void {
        this.field_822 = arg0;
    }

    // 822 obf: bootstrap.or._nrk
    method_1626(arg0: unknown): void {
        this.list[this.field_822++] = arg0;
    }

    // 822 obf: bootstrap.or._nrl
    method_1627(): void {
        this.field_822 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
