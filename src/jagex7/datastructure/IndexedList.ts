// Candidate method: _beq = reset

// 854 obf: bootstrap.bmt.b
const field_4753 = 0;
// 854 obf: bootstrap.bmt
export class IndexedList<T = unknown> {
    // 854 obf: bootstrap.bmt.data
    data: (T | undefined)[];
    // 854 obf: bootstrap.bmt.size
    size: number;
    // 854 obf: bootstrap.bmt._cze
    private field_873: number;

    // 854 obf: bootstrap.bmt.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.field_873 = 0;
    }

    // 854 obf: bootstrap.bmt._czg
    method_842(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 854 obf: bootstrap.bmt.removeItem
    removeItem(arg0: unknown): T | undefined;
    removeItem(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4308(this, var1);
            }
        }
    }

    // 854 obf: bootstrap.bmt.getSize
    getSize(): number {
        return this.size;
    }

    // 854 obf: bootstrap.bmt._blp
    method_517(): T | undefined {
        this.field_873 = 0;
        return this.method_518();
    }

    // 854 obf: bootstrap.bmt._blr
    method_518(): T | undefined {
        if (this.field_873 === this.size) {
            return undefined;
        }
        return this.data[this.field_873++];
    }

    // 854 obf: bootstrap.bmt.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4308(this, --this.field_873);
    }

    // 854 obf: bootstrap.bmt._beq
    method_64(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_873 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bmt.c
const method_4308 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
