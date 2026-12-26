import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 783 obf: h.btg
export class ArrayQueue {
    // 783 obf: h.btg.data
    data: unknown[];
    // 783 obf: h.btg._ezt
    private field_9530: number;
    // 783 obf: h.btg._ezu
    private field_9531: number;
    // 783 obf: h.btg._ezw
    private readonly field_9532: boolean;

    // 783 obf: h.btg.<init>
    constructor(arg0: boolean);
    // 783 obf: h.btg.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_9530 = 0;
        this.field_9531 = 0;
        this.field_9532 = arg0 ?? true;
    }

    // 783 obf: h.btg._ezy
    method_7194(arg0: Js5NetQueueRequest): void {
        if (this.field_9531 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9531] = arg0;
        }
        this.field_9531++;
    }

    // 783 obf: h.btg._ezz
    method_7195(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9531;
        let var4 = this.field_9530;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9530++;
        var4 = this.field_9530;
        if (this.field_9532) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9530 = 0;
                this.field_9531 = this.data.length;
            } else {
                var1[this.field_9530 - 1] = undefined;
            }
        } else {
            var1[this.field_9530 - 1] = undefined;
            if (this.field_9530 === var3) {
                this.field_9530 = 0;
                this.field_9531 = 0;
            }
        }
        return var5;
    }

    // 783 obf: h.btg._faa
    method_7196(): unknown {
        if (this.field_9530 === this.field_9531) {
            return undefined;
        } else {
            return this.data[this.field_9530];
        }
    }

    // 783 obf: h.btg.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('890 ');
        }
        if (arg0 >= this.method_7197()) {
            throw new Error('891 ');
        }
        return this.data[this.field_9530 + arg0];
    }

    // 783 obf: h.btg._bln
    method_7197(): number {
        return this.field_9531 - this.field_9530;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
