// 789 obf: bootstrap.bi
export class PointLightList {
    // 789 obf: bootstrap.bi.list
    readonly list: unknown[];
    // 789 obf: bootstrap.bi._gxr
    field_1073: number;

    // 789 obf: bootstrap.bi.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.field_1073 = 0;
        } else {
            this.list = arg0;
            this.field_1073 = arg0.length;
        }
    }

    // 789 obf: bootstrap.bi._dvo
    getRecents(): unknown[] {
        return this.list;
    }

    // 789 obf: bootstrap.bi._njq
    method_626(): number {
        return this.field_1073;
    }

    // 789 obf: bootstrap.bi._njr
    method_1593(arg0: number): void {
        this.field_1073 = arg0;
    }

    // 789 obf: bootstrap.bi._njs
    method_1594(arg0: unknown): void {
        this.list[this.field_1073++] = arg0;
    }

    // 789 obf: bootstrap.bi._nju
    method_1595(): void {
        this.field_1073 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
