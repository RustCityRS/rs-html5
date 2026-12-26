import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';

// 858 obf: h.fzv
export class ArrayQueue {
    // 858 obf: h.fzv.data
    data: unknown[];
    // 858 obf: h.fzv._hbp
    private field_8130: number;
    // 858 obf: h.fzv._hbr
    private field_8131: number;
    // 858 obf: h.fzv._hbt
    private readonly field_8132: boolean;

    // 858 obf: h.fzv.<init>
    constructor(arg0: boolean) {
        this.data = [];
        this.field_8130 = 0;
        this.field_8131 = 0;
        this.field_8132 = arg0 ?? true;
    }

    // 858 obf: h.fzv._hbu
    method_6134(arg0: Js5NetQueueRequest | ArrayBuffer): void {
        if (this.field_8131 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_8131] = arg0;
        }
        this.field_8131++;
    }

    // 858 obf: h.fzv._hbw
    method_6135(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_8131;
        let var4 = this.field_8130;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_8130++;
        var4 = this.field_8130;
        if (this.field_8132) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_8130 = 0;
                this.field_8131 = this.data.length;
            } else {
                var1[this.field_8130 - 1] = undefined;
            }
        } else {
            var1[this.field_8130 - 1] = undefined;
            if (this.field_8130 === var3) {
                this.field_8130 = 0;
                this.field_8131 = 0;
            }
        }
        return var5;
    }

    // 858 obf: h.fzv._hby
    method_6136(): unknown {
        if (this.field_8130 === this.field_8131) {
            return undefined;
        } else {
            return this.data[this.field_8130];
        }
    }

    // 858 obf: h.fzv.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('3264 ');
        }
        if (arg0 >= this.getLength()) {
            throw new Error('3265 ');
        }
        return this.data[this.field_8130 + arg0];
    }

    // 858 obf: h.fzv._bum
    getLength(): number {
        return this.field_8131 - this.field_8130;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
