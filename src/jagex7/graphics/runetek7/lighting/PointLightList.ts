// 855 obf: bootstrap.bmy
export class PointLightList {
    // 855 obf: bootstrap.bmy.list
    list: unknown[];
    // 855 obf: bootstrap.bmy._hcl
    field_1029: number;

    // 855 obf: bootstrap.bmy.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_1029 = 0;
        } else {
            this.list = arg0;
            this.field_1029 = arg0.length;
        }
    }

    // 855 obf: bootstrap.bmy._due
    getRecents(): unknown[] {
        return this.list;
    }

    // 855 obf: bootstrap.bmy._nwh
    method_595(): number {
        return this.field_1029;
    }

    // 855 obf: bootstrap.bmy._nwi
    method_1796(arg0: number): void {
        this.field_1029 = arg0;
    }

    // 855 obf: bootstrap.bmy._nwj
    method_1797(arg0: unknown): void {
        this.list[this.field_1029++] = arg0;
    }

    // 855 obf: bootstrap.bmy._nwl
    method_1798(): void {
        this.field_1029 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
