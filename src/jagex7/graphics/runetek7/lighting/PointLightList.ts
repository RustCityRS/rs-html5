// 854 obf: bootstrap.bsg
export class PointLightList {
    // 854 obf: bootstrap.bsg.list
    list: unknown[];
    // 854 obf: bootstrap.bsg._hby
    field_776: number;

    // 854 obf: bootstrap.bsg.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_776 = 0;
        } else {
            this.list = arg0;
            this.field_776 = arg0.length;
        }
    }

    // 854 obf: bootstrap.bsg._dux
    getRecents(): unknown[] {
        return this.list;
    }

    // 854 obf: bootstrap.bsg._nvx
    method_592(): number {
        return this.field_776;
    }

    // 854 obf: bootstrap.bsg._nvz
    method_1442(arg0: number): void {
        this.field_776 = arg0;
    }

    // 854 obf: bootstrap.bsg._nwa
    method_1443(arg0: unknown): void {
        this.list[this.field_776++] = arg0;
    }

    // 854 obf: bootstrap.bsg._nwb
    method_1444(): void {
        this.field_776 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
