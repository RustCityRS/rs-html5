import type { class_104 } from '../unidentified/class_104';

// 854 obf: h.bmc
export class ArrayQueue {
    // 854 obf: h.bmc.data
    data: unknown[];
    // 854 obf: h.bmc._exc
    private field_9824: number;
    // 854 obf: h.bmc._exd
    private field_9825: number;
    // 854 obf: h.bmc._exe
    private readonly field_9826: boolean;

    // 854 obf: h.bmc.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_9824 = 0;
        this.field_9825 = 0;
        this.field_9826 = arg0 ?? true;
    }

    // 854 obf: h.bmc._exf
    method_7396(arg0: class_104 | ArrayBuffer): void {
        if (this.field_9825 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9825] = arg0;
        }
        this.field_9825++;
    }

    // 854 obf: h.bmc._exh
    method_7397(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9825;
        let var4 = this.field_9824;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9824++;
        var4 = this.field_9824;
        if (this.field_9826) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9824 = 0;
                this.field_9825 = this.data.length;
            } else {
                var1[this.field_9824 - 1] = undefined;
            }
        } else {
            var1[this.field_9824 - 1] = undefined;
            if (this.field_9824 === var3) {
                this.field_9824 = 0;
                this.field_9825 = 0;
            }
        }
        return var5;
    }

    // 854 obf: h.bmc._exj
    method_7398(): unknown {
        if (this.field_9824 === this.field_9825) {
            return undefined;
        } else {
            return this.data[this.field_9824];
        }
    }

    // 854 obf: h.bmc.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('1153 ');
        }
        if (arg0 >= this.method_7399()) {
            throw new Error('1154 ');
        }
        return this.data[this.field_9824 + arg0];
    }

    // 854 obf: h.bmc._blk
    method_7399(): number {
        return this.field_9825 - this.field_9824;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
