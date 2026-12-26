// 780 obf: bootstrap.mk
export class PointLightList {
    // 780 obf: bootstrap.mk.list
    readonly list: unknown[];
    // 780 obf: bootstrap.mk._gvx
    field_1116: number;

    // 780 obf: bootstrap.mk.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_1116 = 0;
        } else {
            this.list = arg0;
            this.field_1116 = arg0.length;
        }
    }

    // 780 obf: bootstrap.mk._duz
    getRecents(): unknown[] {
        return this.list;
    }

    // 780 obf: bootstrap.mk._nct
    method_645(): number {
        return this.field_1116;
    }

    // 780 obf: bootstrap.mk._ncu
    method_2961(arg0: number): void {
        this.field_1116 = arg0;
    }

    // 780 obf: bootstrap.mk._ncw
    method_2962(arg0: unknown): void {
        this.list[this.field_1116++] = arg0;
    }

    // 780 obf: bootstrap.mk._ncx
    method_2963(): void {
        this.field_1116 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
