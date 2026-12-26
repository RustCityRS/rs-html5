// 854 obf: bootstrap.bmc
export class ArrayQueue<T = unknown> {
    // 854 obf: bootstrap.bmc.data
    data: (T | undefined)[];
    // 854 obf: bootstrap.bmc._exc
    private field_1113: number;
    // 854 obf: bootstrap.bmc._exd
    private field_1114: number;
    // 854 obf: bootstrap.bmc._exe
    private readonly field_1115: boolean;

    // 854 obf: bootstrap.bmc.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_1113 = 0;
        this.field_1114 = 0;
        this.field_1115 = arg0 ?? true;
    }

    // 854 obf: bootstrap.bmc._exf
    method_1069(arg0: T): void {
        if (this.field_1114 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_1114] = arg0;
        }
        this.field_1114++;
    }

    // 854 obf: bootstrap.bmc._exh
    method_1070(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_1114;
        let var4 = this.field_1113;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_1113++;
        var4 = this.field_1113;
        if (this.field_1115) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_1113 = 0;
                this.field_1114 = this.data.length;
            } else {
                var1[this.field_1113 - 1] = undefined;
            }
        } else {
            var1[this.field_1113 - 1] = undefined;
            if (this.field_1113 === var3) {
                this.field_1113 = 0;
                this.field_1114 = 0;
            }
        }
        return var5;
    }

    // 854 obf: bootstrap.bmc._exj
    method_1071(): T | undefined {
        if (this.field_1113 === this.field_1114) {
            return undefined;
        } else {
            return this.data[this.field_1113];
        }
    }

    // 854 obf: bootstrap.bmc.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('1153 ');
        }
        if (arg0 >= this.method_68()) {
            throw new Error('1154 ');
        }
        return this.data[this.field_1113 + arg0];
    }

    // 854 obf: bootstrap.bmc._blk
    method_68(): number {
        return this.field_1114 - this.field_1113;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
