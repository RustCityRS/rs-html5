// 822 obf: bootstrap.btg
export class ArrayQueue<T = unknown> {
    // 822 obf: bootstrap.btg.data
    data: (T | undefined)[];
    // 822 obf: bootstrap.btg._ezt
    private field_1353: number;
    // 822 obf: bootstrap.btg._ezu
    private field_1354: number;
    // 822 obf: bootstrap.btg._ezw
    private readonly field_1355: boolean;

    // 822 obf: bootstrap.btg.<init>
    constructor(arg0: boolean);
    // 822 obf: bootstrap.btg.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_1353 = 0;
        this.field_1354 = 0;
        this.field_1355 = arg0 ?? true;
    }

    // 822 obf: bootstrap.btg._ezy
    method_1400(arg0: T): void {
        if (this.field_1354 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_1354] = arg0;
        }
        this.field_1354++;
    }

    // 822 obf: bootstrap.btg._ezz
    method_1401(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_1354;
        let var4 = this.field_1353;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_1353++;
        var4 = this.field_1353;
        if (this.field_1355) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_1353 = 0;
                this.field_1354 = this.data.length;
            } else {
                var1[this.field_1353 - 1] = undefined;
            }
        } else {
            var1[this.field_1353 - 1] = undefined;
            if (this.field_1353 === var3) {
                this.field_1353 = 0;
                this.field_1354 = 0;
            }
        }
        return var5;
    }

    // 822 obf: bootstrap.btg._faa
    method_1402(): T | undefined {
        if (this.field_1353 === this.field_1354) {
            return undefined;
        } else {
            return this.data[this.field_1353];
        }
    }

    // 822 obf: bootstrap.btg.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('890 ');
        }
        if (arg0 >= this.method_481()) {
            throw new Error('891 ');
        }
        return this.data[this.field_1353 + arg0];
    }

    // 822 obf: bootstrap.btg._bln
    method_481(): number {
        return this.field_1354 - this.field_1353;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
