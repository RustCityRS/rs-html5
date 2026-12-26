// 854 obf: f.dby.c
const field_8358 = 0;
// 854 obf: f.dby
export class IndexedList<T = unknown> {
    // 854 obf: f.dby.data
    readonly data: (T | undefined)[];
    // 854 obf: f.dby.size
    size: number;
    // 854 obf: f.dby._dog
    private iteratorCursor: number;

    // 854 obf: f.dby.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.iteratorCursor = 0;
    }

    // 854 obf: f.dby._doh
    method_5960(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 854 obf: f.dby.removeItem
    removeItem(arg0: unknown): T | undefined;
    removeItem(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_6355(this, var1);
            }
        }
    }

    // 854 obf: f.dby.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: f.dby._bup
    getFirst(): T | undefined {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    // 854 obf: f.dby._bur
    getNext(): T | undefined {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    // 854 obf: f.dby.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_6355(this, --this.iteratorCursor);
    }

    // 854 obf: f.dby._yh
    reset(): void {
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

// 854 obf: f.dby.b
const method_6355 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
