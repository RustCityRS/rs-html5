import type { class_104 } from '../unidentified/class_104';
// 854 obf: h.bmt.b
const field_10010 = 0;
// 854 obf: h.bmt
export class IndexedList {
    // 854 obf: h.bmt.data
    readonly data: unknown[];
    // 854 obf: h.bmt.size
    size: number;
    // 854 obf: h.bmt._cze
    private field_9823: number;

    // 854 obf: h.bmt.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.field_9823 = 0;
    }

    // 854 obf: h.bmt._czg
    method_7392(arg0: class_104): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 854 obf: h.bmt.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7530(this, var1);
            }
        }
    }

    // 854 obf: h.bmt.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: h.bmt._blp
    method_7393(): unknown {
        this.field_9823 = 0;
        return this.method_7394();
    }

    // 854 obf: h.bmt._blr
    method_7394(): unknown {
        if (this.field_9823 === this.size) {
            return undefined;
        }
        return this.data[this.field_9823++];
    }

    // 854 obf: h.bmt.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7530(this, --this.field_9823);
    }

    // 854 obf: h.bmt._beq
    method_7395(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_9823 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: h.bmt.c
const method_7530 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
