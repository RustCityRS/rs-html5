// Candidate method: _bkr = reset

// 780 obf: bootstrap.ee.b
const field_4444 = 0;
// 780 obf: bootstrap.ee
export class IndexedList<T = unknown> {
    // 780 obf: bootstrap.ee.data
    data: (T | undefined)[];
    // 780 obf: bootstrap.ee.size
    size: number;
    // 780 obf: bootstrap.ee._cxc
    private field_699: number;

    // 780 obf: bootstrap.ee.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.field_699 = 0;
    }

    // 780 obf: bootstrap.ee._cxd
    method_473(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 780 obf: bootstrap.ee._cxf
    method_474(arg0: unknown): T | undefined;
    method_474(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4117(this, var1);
            }
        }
    }

    // 780 obf: bootstrap.ee.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: bootstrap.ee._blo
    method_382(): T | undefined {
        this.field_699 = 0;
        return this.method_383();
    }

    // 780 obf: bootstrap.ee._blq
    method_383(): T | undefined {
        if (this.field_699 === this.size) {
            return undefined;
        }
        return this.data[this.field_699++];
    }

    // 780 obf: bootstrap.ee.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4117(this, --this.field_699);
    }

    // 780 obf: bootstrap.ee._bkr
    method_179(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_699 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.ee.c
const method_4117 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
