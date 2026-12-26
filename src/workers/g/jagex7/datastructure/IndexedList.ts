import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 789 obf: g.buj.b
const field_9750 = 0;
// 789 obf: g.buj
export class IndexedList {
    // 789 obf: g.buj.data
    readonly data: unknown[];
    // 789 obf: g.buj.size
    size: number;
    // 789 obf: g.buj._cyo
    private field_9573: number;

    // 789 obf: g.buj.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.field_9573 = 0;
    }

    // 789 obf: g.buj._cyp
    method_7253(arg0: Js5NetQueueRequest): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 789 obf: g.buj.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7370(this, var1);
            }
        }
    }

    // 789 obf: g.buj.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: g.buj._bls
    method_7254(): unknown {
        this.field_9573 = 0;
        return this.method_7255();
    }

    // 789 obf: g.buj._blt
    method_7255(): unknown {
        if (this.field_9573 === this.size) {
            return undefined;
        }
        return this.data[this.field_9573++];
    }

    // 789 obf: g.buj.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7370(this, --this.field_9573);
    }

    // 789 obf: g.buj._bkr
    method_7256(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_9573 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: g.buj.c
const method_7370 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
