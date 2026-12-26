// Candidate method: _bel = reset

// 855 obf: bootstrap.km.b
const field_4805 = 0;
// 855 obf: bootstrap.km
export class IndexedList<T = unknown> {
    // 855 obf: bootstrap.km.data
    data: (T | undefined)[];
    // 855 obf: bootstrap.km.size
    size: number;
    // 855 obf: bootstrap.km._cyw
    private iteratorCursor: number;

    // 855 obf: bootstrap.km.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.iteratorCursor = 0;
    }

    // 855 obf: bootstrap.km._cyy
    method_872(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 855 obf: bootstrap.km.removeItem
    removeItem(arg0: unknown): T | undefined;
    removeItem(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4385(this, var1);
            }
        }
    }

    // 855 obf: bootstrap.km.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: bootstrap.km._blk
    getFirst(): T | undefined {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    // 855 obf: bootstrap.km._blm
    getNext(): T | undefined {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    // 855 obf: bootstrap.km.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4385(this, --this.iteratorCursor);
    }

    // 855 obf: bootstrap.km._bel
    method_380(): void {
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

// 855 obf: bootstrap.km.c
const method_4385 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
