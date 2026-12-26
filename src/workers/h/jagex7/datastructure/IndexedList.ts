import type { class_18 } from '../unidentified/class_18';
// 831 obf: h.ly.b
const field_10013 = 0;
// 831 obf: h.ly
export class IndexedList {
    // 831 obf: h.ly.data
    readonly data: unknown[];
    // 831 obf: h.ly.size
    size: number;
    // 831 obf: h.ly._cyx
    private iteratorCursor: number;

    // 831 obf: h.ly.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.iteratorCursor = 0;
    }

    // 831 obf: h.ly._cyz
    method_7384(arg0: class_18): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 831 obf: h.ly.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7499(this, var1);
            }
        }
    }

    // 831 obf: h.ly.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: h.ly._bmn
    getFirst(): unknown {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    // 831 obf: h.ly._bmo
    getNext(): unknown {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    // 831 obf: h.ly.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7499(this, --this.iteratorCursor);
    }

    // 831 obf: h.ly._bfn
    method_7385(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.iteratorCursor = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: h.ly.c
const method_7499 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
