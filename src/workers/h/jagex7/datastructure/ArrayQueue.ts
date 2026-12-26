import type { class_18 } from '../unidentified/class_18';

// 831 obf: h.ph
export class ArrayQueue {
    // 831 obf: h.ph.data
    data: unknown[];
    // 831 obf: h.ph._fac
    private field_9862: number;
    // 831 obf: h.ph._fad
    private field_9863: number;
    // 831 obf: h.ph._fae
    private readonly field_9864: boolean;

    // 831 obf: h.ph.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_9862 = 0;
        this.field_9863 = 0;
        this.field_9864 = arg0 ?? true;
    }

    // 831 obf: h.ph._faf
    method_7394(arg0: class_18 | ArrayBuffer): void {
        if (this.field_9863 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9863] = arg0;
        }
        this.field_9863++;
    }

    // 831 obf: h.ph._fag
    method_7395(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9863;
        let var4 = this.field_9862;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9862++;
        var4 = this.field_9862;
        if (this.field_9864) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9862 = 0;
                this.field_9863 = this.data.length;
            } else {
                var1[this.field_9862 - 1] = undefined;
            }
        } else {
            var1[this.field_9862 - 1] = undefined;
            if (this.field_9862 === var3) {
                this.field_9862 = 0;
                this.field_9863 = 0;
            }
        }
        return var5;
    }

    // 831 obf: h.ph._fai
    method_7396(): unknown {
        if (this.field_9862 === this.field_9863) {
            return undefined;
        } else {
            return this.data[this.field_9862];
        }
    }

    // 831 obf: h.ph.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('153 ');
        }
        if (arg0 >= this.method_7397()) {
            throw new Error('154 ');
        }
        return this.data[this.field_9862 + arg0];
    }

    // 831 obf: h.ph._bmi
    method_7397(): number {
        return this.field_9863 - this.field_9862;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
