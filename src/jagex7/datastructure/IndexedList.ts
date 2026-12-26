// Candidate method: _bki = reset

// 783 obf: bootstrap.bue.b
const field_4277 = 0;
// 783 obf: bootstrap.bue
export class IndexedList<T = unknown> {
    // 783 obf: bootstrap.bue.data
    data: (T | undefined)[];
    // 783 obf: bootstrap.bue.size
    size: number;
    // 783 obf: bootstrap.bue._cxe
    private field_543: number;

    // 783 obf: bootstrap.bue.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.field_543 = 0;
    }

    // 783 obf: bootstrap.bue._cxf
    method_384(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 783 obf: bootstrap.bue._cxh
    method_385(arg0: unknown): T | undefined;
    method_385(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_3978(this, var1);
            }
        }
    }

    // 783 obf: bootstrap.bue.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: bootstrap.bue._blf
    method_386(): T | undefined {
        this.field_543 = 0;
        return this.method_387();
    }

    // 783 obf: bootstrap.bue._blh
    method_387(): T | undefined {
        if (this.field_543 === this.size) {
            return undefined;
        }
        return this.data[this.field_543++];
    }

    // 783 obf: bootstrap.bue.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_3978(this, --this.field_543);
    }

    // 783 obf: bootstrap.bue._bki
    method_388(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_543 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bue.c
const method_3978 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
