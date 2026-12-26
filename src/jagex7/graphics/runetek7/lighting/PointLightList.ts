// 858 obf: bootstrap.boc
export class PointLightList {
    // 858 obf: bootstrap.boc.list
    list: unknown[];
    // 858 obf: bootstrap.boc._hbc
    count: number;

    // 858 obf: bootstrap.boc.<init>
    constructor(arg0?: unknown[], arg1?: number) {
        if (arg0 === undefined) {
            this.list = new Array<unknown>(arg1);
            this.count = 0;
        } else {
            this.list = arg0;
            this.count = arg0.length;
        }
    }

    // 858 obf: bootstrap.boc._duy
    getRecents(): unknown[] {
        return this.list;
    }

    // 858 obf: bootstrap.boc._nwb
    method_368(): number {
        return this.count;
    }

    // 858 obf: bootstrap.boc._nwd
    method_912(arg0: number): void {
        this.count = arg0;
    }

    // 858 obf: bootstrap.boc._nwe
    method_913(arg0: unknown): void {
        this.list[this.count++] = arg0;
    }

    // 858 obf: bootstrap.boc._nwg
    method_914(): void {
        this.count = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
