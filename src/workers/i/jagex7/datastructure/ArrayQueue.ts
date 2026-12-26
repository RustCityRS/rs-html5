import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 780 obf: i.btg
export class ArrayQueue {
    // 780 obf: i.btg.data
    data: unknown[];
    // 780 obf: i.btg._ezt
    private field_9501: number;
    // 780 obf: i.btg._ezu
    private field_9502: number;
    // 780 obf: i.btg._ezw
    private readonly field_9503: boolean;

    // 780 obf: i.btg.<init>
    constructor(arg0: boolean);
    // 780 obf: i.btg.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_9501 = 0;
        this.field_9502 = 0;
        this.field_9503 = arg0 ?? true;
    }

    // 780 obf: i.btg._ezy
    method_7167(arg0: Js5NetQueueRequest): void {
        if (this.field_9502 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9502] = arg0;
        }
        this.field_9502++;
    }

    // 780 obf: i.btg._ezz
    method_7168(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9502;
        let var4 = this.field_9501;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9501++;
        var4 = this.field_9501;
        if (this.field_9503) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9501 = 0;
                this.field_9502 = this.data.length;
            } else {
                var1[this.field_9501 - 1] = undefined;
            }
        } else {
            var1[this.field_9501 - 1] = undefined;
            if (this.field_9501 === var3) {
                this.field_9501 = 0;
                this.field_9502 = 0;
            }
        }
        return var5;
    }

    // 780 obf: i.btg._faa
    method_7169(): unknown {
        if (this.field_9501 === this.field_9502) {
            return undefined;
        } else {
            return this.data[this.field_9501];
        }
    }

    // 780 obf: i.btg.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('890 ');
        }
        if (arg0 >= this.method_7170()) {
            throw new Error('891 ');
        }
        return this.data[this.field_9501 + arg0];
    }

    // 780 obf: i.btg._bln
    method_7170(): number {
        return this.field_9502 - this.field_9501;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
