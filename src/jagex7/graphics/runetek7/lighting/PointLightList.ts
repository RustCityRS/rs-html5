// 783 obf: bootstrap.zl
export class PointLightList {
    // 783 obf: bootstrap.zl.list
    readonly list: unknown[];
    // 783 obf: bootstrap.zl._gvn
    field_1255: number;

    // 783 obf: bootstrap.zl.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_1255 = 0;
        } else {
            this.list = arg0;
            this.field_1255 = arg0.length;
        }
    }

    // 783 obf: bootstrap.zl._due
    getRecents(): unknown[] {
        return this.list;
    }

    // 783 obf: bootstrap.zl._nbw
    method_1032(): number {
        return this.field_1255;
    }

    // 783 obf: bootstrap.zl._nbx
    method_1971(arg0: number): void {
        this.field_1255 = arg0;
    }

    // 783 obf: bootstrap.zl._nbz
    method_1972(arg0: unknown): void {
        this.list[this.field_1255++] = arg0;
    }

    // 783 obf: bootstrap.zl._nca
    method_1973(): void {
        this.field_1255 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
