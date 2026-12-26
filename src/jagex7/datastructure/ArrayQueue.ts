// 783 obf: bootstrap.js
export class ArrayQueue<T = unknown> {
    // 783 obf: bootstrap.js.data
    data: (T | undefined)[];
    // 783 obf: bootstrap.js._euf
    private field_2835: number;
    // 783 obf: bootstrap.js._eug
    private field_2836: number;
    // 783 obf: bootstrap.js._euh
    private readonly field_2837: boolean;

    // 783 obf: bootstrap.js.<init>
    constructor(arg0: boolean);
    // 783 obf: bootstrap.js.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_2835 = 0;
        this.field_2836 = 0;
        this.field_2837 = arg0 ?? true;
    }

    // 783 obf: bootstrap.js._euj
    method_2344(arg0: T): void {
        if (this.field_2836 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_2836] = arg0;
        }
        this.field_2836++;
    }

    // 783 obf: bootstrap.js._eul
    method_2345(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_2836;
        let var4 = this.field_2835;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_2835++;
        var4 = this.field_2835;
        if (this.field_2837) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_2835 = 0;
                this.field_2836 = this.data.length;
            } else {
                var1[this.field_2835 - 1] = undefined;
            }
        } else {
            var1[this.field_2835 - 1] = undefined;
            if (this.field_2835 === var3) {
                this.field_2835 = 0;
                this.field_2836 = 0;
            }
        }
        return var5;
    }

    // 783 obf: bootstrap.js._eum
    method_2346(): T | undefined {
        if (this.field_2835 === this.field_2836) {
            return undefined;
        } else {
            return this.data[this.field_2835];
        }
    }

    // 783 obf: bootstrap.js.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('1048 ');
        }
        if (arg0 >= this.method_429()) {
            throw new Error('1049 ');
        }
        return this.data[this.field_2835 + arg0];
    }

    // 783 obf: bootstrap.js._bkz
    method_429(): number {
        return this.field_2836 - this.field_2835;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
