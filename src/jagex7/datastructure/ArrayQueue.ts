// 858 obf: bootstrap.gw
export class ArrayQueue<T = unknown> {
    // 858 obf: bootstrap.gw.data
    data: (T | undefined)[];
    // 858 obf: bootstrap.gw._ewk
    private field_958: number;
    // 858 obf: bootstrap.gw._ewm
    private field_959: number;
    // 858 obf: bootstrap.gw._ewn
    private readonly field_960: boolean;

    // 858 obf: bootstrap.gw.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_958 = 0;
        this.field_959 = 0;
        this.field_960 = arg0 ?? true;
    }

    // 858 obf: bootstrap.gw._ewo
    method_975(arg0: T): void {
        if (this.field_959 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_959] = arg0;
        }
        this.field_959++;
    }

    // 858 obf: bootstrap.gw._ewp
    method_976(): T | undefined {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_959;
        let var4 = this.field_958;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_958++;
        var4 = this.field_958;
        if (this.field_960) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_958 = 0;
                this.field_959 = this.data.length;
            } else {
                var1[this.field_958 - 1] = undefined;
            }
        } else {
            var1[this.field_958 - 1] = undefined;
            if (this.field_958 === var3) {
                this.field_958 = 0;
                this.field_959 = 0;
            }
        }
        return var5;
    }

    // 858 obf: bootstrap.gw._ewr
    method_977(): T | undefined {
        if (this.field_958 === this.field_959) {
            return undefined;
        } else {
            return this.data[this.field_958];
        }
    }

    // 858 obf: bootstrap.gw.getItem
    getItem(arg0: number): T | undefined {
        if (arg0 < 0) {
            throw new Error('1017 ');
        }
        if (arg0 >= this.getLength()) {
            throw new Error('1018 ');
        }
        return this.data[this.field_958 + arg0];
    }

    // 858 obf: bootstrap.gw._bme
    getLength(): number {
        return this.field_959 - this.field_958;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
