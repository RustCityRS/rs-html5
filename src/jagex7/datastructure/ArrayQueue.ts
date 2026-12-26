// 780 obf: bootstrap.bzf
export class ArrayQueue<T = unknown> {
    // 780 obf: bootstrap.bzf.data
    data: (T | undefined)[];
    // 780 obf: bootstrap.bzf._euv
    private field_3048: number;
    // 780 obf: bootstrap.bzf._euw
    private field_3049: number;
    // 780 obf: bootstrap.bzf._eux
    private readonly field_3050: boolean;

    // 780 obf: bootstrap.bzf.<init>
    constructor(arg0: boolean);
    // 780 obf: bootstrap.bzf.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_3048 = 0;
        this.field_3049 = 0;
        this.field_3050 = arg0 ?? true;
    }

    // 780 obf: bootstrap.bzf._euy
    method_2592(arg0: T): void {
        if (this.field_3049 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_3049] = arg0;
        }
        this.field_3049++;
    }

    // 780 obf: bootstrap.bzf._euz
    method_2593(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_3049;
        let var4 = this.field_3048;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_3048++;
        var4 = this.field_3048;
        if (this.field_3050) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_3048 = 0;
                this.field_3049 = this.data.length;
            } else {
                var1[this.field_3048 - 1] = undefined;
            }
        } else {
            var1[this.field_3048 - 1] = undefined;
            if (this.field_3048 === var3) {
                this.field_3048 = 0;
                this.field_3049 = 0;
            }
        }
        return var5;
    }

    // 780 obf: bootstrap.bzf._eva
    method_2594(): T | undefined {
        if (this.field_3048 === this.field_3049) {
            return undefined;
        } else {
            return this.data[this.field_3048];
        }
    }

    // 780 obf: bootstrap.bzf.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('772 ');
        }
        if (arg0 >= this.method_515()) {
            throw new Error('773 ');
        }
        return this.data[this.field_3048 + arg0];
    }

    // 780 obf: bootstrap.bzf._blj
    method_515(): number {
        return this.field_3049 - this.field_3048;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
