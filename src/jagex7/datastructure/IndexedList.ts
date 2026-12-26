// Candidate method: _bfn = reset

// 831 obf: bootstrap.ly.b
const field_4967 = 0;
// 831 obf: bootstrap.ly
export class IndexedList<T = unknown> {
    // 831 obf: bootstrap.ly.data
    data: (T | undefined)[];
    // 831 obf: bootstrap.ly.size
    size: number;
    // 831 obf: bootstrap.ly._cyx
    private iteratorCursor: number;

    // 831 obf: bootstrap.ly.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.iteratorCursor = 0;
    }

    // 831 obf: bootstrap.ly._cyz
    method_979(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 831 obf: bootstrap.ly.removeItem
    removeItem(arg0: unknown): T | undefined;
    removeItem(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4410(this, var1);
            }
        }
    }

    // 831 obf: bootstrap.ly.getSize
    getSize(): number {
        return this.size;
    }

    // 831 obf: bootstrap.ly._bmn
    getFirst(): T | undefined {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    // 831 obf: bootstrap.ly._bmo
    getNext(): T | undefined {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    // 831 obf: bootstrap.ly.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4410(this, --this.iteratorCursor);
    }

    // 831 obf: bootstrap.ly._bfn
    method_154(): void {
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

// 831 obf: bootstrap.ly.c
const method_4410 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
