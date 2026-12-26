import type { class_44 } from '../unidentified/class_44';
// 855 obf: i.km.b
const field_9945 = 0;
// 855 obf: i.km
export class IndexedList {
    // 855 obf: i.km.data
    readonly data: unknown[];
    // 855 obf: i.km.size
    size: number;
    // 855 obf: i.km._cyw
    private iteratorCursor: number;

    // 855 obf: i.km.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.iteratorCursor = 0;
    }

    // 855 obf: i.km._cyy
    method_7395(arg0: class_44): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 855 obf: i.km.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7510(this, var1);
            }
        }
    }

    // 855 obf: i.km.getSize
    getSize(): number {
        return this.size;
    }

    // 855 obf: i.km._blk
    getFirst(): unknown {
        this.iteratorCursor = 0;
        return this.getNext();
    }

    // 855 obf: i.km._blm
    getNext(): unknown {
        if (this.iteratorCursor === this.size) {
            return undefined;
        }
        return this.data[this.iteratorCursor++];
    }

    // 855 obf: i.km.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7510(this, --this.iteratorCursor);
    }

    // 855 obf: i.km._bel
    method_7396(): void {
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

// 855 obf: i.km.c
const method_7510 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
