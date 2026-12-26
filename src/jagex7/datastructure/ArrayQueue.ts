// 831 obf: bootstrap.ph
export class ArrayQueue<T = unknown> {
    // 831 obf: bootstrap.ph.data
    data: (T | undefined)[];
    // 831 obf: bootstrap.ph._fac
    private field_1638: number;
    // 831 obf: bootstrap.ph._fad
    private field_1639: number;
    // 831 obf: bootstrap.ph._fae
    private readonly field_1640: boolean;

    // 831 obf: bootstrap.ph.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_1638 = 0;
        this.field_1639 = 0;
        this.field_1640 = arg0 ?? true;
    }

    // 831 obf: bootstrap.ph._faf
    method_1199(arg0: T): void {
        if (this.field_1639 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_1639] = arg0;
        }
        this.field_1639++;
    }

    // 831 obf: bootstrap.ph._fag
    method_1200(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_1639;
        let var4 = this.field_1638;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_1638++;
        var4 = this.field_1638;
        if (this.field_1640) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_1638 = 0;
                this.field_1639 = this.data.length;
            } else {
                var1[this.field_1638 - 1] = undefined;
            }
        } else {
            var1[this.field_1638 - 1] = undefined;
            if (this.field_1638 === var3) {
                this.field_1638 = 0;
                this.field_1639 = 0;
            }
        }
        return var5;
    }

    // 831 obf: bootstrap.ph._fai
    method_1201(): T | undefined {
        if (this.field_1638 === this.field_1639) {
            return undefined;
        } else {
            return this.data[this.field_1638];
        }
    }

    // 831 obf: bootstrap.ph.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('153 ');
        }
        if (arg0 >= this.method_155()) {
            throw new Error('154 ');
        }
        return this.data[this.field_1638 + arg0];
    }

    // 831 obf: bootstrap.ph._bmi
    method_155(): number {
        return this.field_1639 - this.field_1638;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
