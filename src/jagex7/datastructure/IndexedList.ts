// Candidate method: _bkh = reset

// 789 obf: bootstrap.hy.b
const field_4572 = 0;
// 789 obf: bootstrap.hy
export class IndexedList<T = unknown> {
    // 789 obf: bootstrap.hy.data
    data: (T | undefined)[];
    // 789 obf: bootstrap.hy.size
    size: number;
    // 789 obf: bootstrap.hy._cyc
    private field_713: number;

    // 789 obf: bootstrap.hy.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.field_713 = 0;
    }

    // 789 obf: bootstrap.hy._cye
    method_519(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 789 obf: bootstrap.hy._cyg
    method_520(arg0: unknown): T | undefined;
    method_520(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4154(this, var1);
            }
        }
    }

    // 789 obf: bootstrap.hy.getSize
    getSize(): number {
        return this.size;
    }

    // 789 obf: bootstrap.hy._blg
    method_150(): T | undefined {
        this.field_713 = 0;
        return this.method_151();
    }

    // 789 obf: bootstrap.hy._blh
    method_151(): T | undefined {
        if (this.field_713 === this.size) {
            return undefined;
        }
        return this.data[this.field_713++];
    }

    // 789 obf: bootstrap.hy.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4154(this, --this.field_713);
    }

    // 789 obf: bootstrap.hy._bkh
    method_444(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_713 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.hy.c
const method_4154 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
