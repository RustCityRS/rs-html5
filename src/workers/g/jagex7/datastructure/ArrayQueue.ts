import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 789 obf: g.btg
export class ArrayQueue {
    // 789 obf: g.btg.data
    data: unknown[];
    // 789 obf: g.btg._ezt
    private field_9641: number;
    // 789 obf: g.btg._ezu
    private field_9642: number;
    // 789 obf: g.btg._ezw
    private readonly field_9643: boolean;

    // 789 obf: g.btg.<init>
    constructor(arg0: boolean);
    // 789 obf: g.btg.<init>
    constructor(arg0?: boolean) {
        this.data = [];
        this.field_9641 = 0;
        this.field_9642 = 0;
        this.field_9643 = arg0 ?? true;
    }

    // 789 obf: g.btg._ezy
    method_7278(arg0: Js5NetQueueRequest): void {
        if (this.field_9642 === this.data.length) {
            this.data.push(arg0);
        } else {
            this.data[this.field_9642] = arg0;
        }
        this.field_9642++;
    }

    // 789 obf: g.btg._ezz
    method_7279(): unknown {
        const var1 = this.data;
        const var2 = var1.length;
        const var3 = this.field_9642;
        let var4 = this.field_9641;
        if (var3 === var4) {
            return undefined;
        }
        const var5 = var1[var4];
        this.field_9641++;
        var4 = this.field_9641;
        if (this.field_9643) {
            if ((var2 - var4) << 1 <= var2) {
                this.data = var1.slice(var4);
                this.field_9641 = 0;
                this.field_9642 = this.data.length;
            } else {
                var1[this.field_9641 - 1] = undefined;
            }
        } else {
            var1[this.field_9641 - 1] = undefined;
            if (this.field_9641 === var3) {
                this.field_9641 = 0;
                this.field_9642 = 0;
            }
        }
        return var5;
    }

    // 789 obf: g.btg._faa
    method_7280(): unknown {
        if (this.field_9641 === this.field_9642) {
            return undefined;
        } else {
            return this.data[this.field_9641];
        }
    }

    // 789 obf: g.btg.getItem
    getItem(arg0: number): unknown {
        if (arg0 < 0) {
            throw new Error('890 ');
        }
        if (arg0 >= this.method_7281()) {
            throw new Error('891 ');
        }
        return this.data[this.field_9641 + arg0];
    }

    // 789 obf: g.btg._bln
    method_7281(): number {
        return this.field_9642 - this.field_9641;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
