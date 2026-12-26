import type { class_79 } from '../unidentified/class_79';
// 822 obf: i.btg
export class ArrayQueue {
    // 822 obf: i.btg.data
    data: unknown[];
    // 822 obf: i.btg._ezt
    private field_9870: number;
    // 822 obf: i.btg._ezu
    private field_9871: number;
    // 822 obf: i.btg._ezw
    private readonly field_9872: boolean;

    // 822 obf: i.btg.<init>
    constructor(arg0: boolean);
    // 822 obf: i.btg.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_9870 = 0;
        this.field_9871 = 0;
        this.field_9872 = arg0 ?? true;
    }

    // 822 obf: i.btg._ezy
    method_7433(arg0: class_79): void {
        if (this.field_9871 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9871] = arg0;
        }
        this.field_9871++;
    }

    // 822 obf: i.btg._ezz
    method_7434(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9871;
        let var4 = this.field_9870;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9870++;
        var4 = this.field_9870;
        if (this.field_9872) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9870 = 0;
                this.field_9871 = this.data.length;
            } else {
                var1[this.field_9870 - 1] = undefined;
            }
        } else {
            var1[this.field_9870 - 1] = undefined;
            if (this.field_9870 === var3) {
                this.field_9870 = 0;
                this.field_9871 = 0;
            }
        }
        return var5;
    }

    // 822 obf: i.btg._faa
    method_7435(): unknown {
        if (this.field_9870 === this.field_9871) {
            return undefined;
        } else {
            return this.data[this.field_9870];
        }
    }

    // 822 obf: i.btg.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('890 ');
        }
        if (arg0 >= this.method_7436()) {
            throw new Error('891 ');
        }
        return this.data[this.field_9870 + arg0];
    }

    // 822 obf: i.btg._bln
    method_7436(): number {
        return this.field_9871 - this.field_9870;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
