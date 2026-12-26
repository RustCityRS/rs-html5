// Candidate method: _bkr = reset

// 822 obf: bootstrap.buj.b
const field_4800 = 0;
// 822 obf: bootstrap.buj
export class IndexedList<T = unknown> {
    // 822 obf: bootstrap.buj.data
    data: (T | undefined)[];
    // 822 obf: bootstrap.buj.size
    size: number;
    // 822 obf: bootstrap.buj._cyo
    private field_968: number;

    // 822 obf: bootstrap.buj.<init>
    constructor(arg0?: number) {
        this.data = new Array<T | undefined>(arg0 ?? 10);
        this.size = 0;
        this.field_968 = 0;
    }

    // 822 obf: bootstrap.buj._cyp
    method_914(arg0: T): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 822 obf: bootstrap.buj.removeItem
    removeItem(arg0: unknown): T | undefined;
    removeItem(this: IndexedList<T>, arg0: unknown): T | undefined {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_4357(this, var1);
            }
        }
    }

    // 822 obf: bootstrap.buj.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: bootstrap.buj._bls
    method_474(): T | undefined {
        this.field_968 = 0;
        return this.method_475();
    }

    // 822 obf: bootstrap.buj._blt
    method_475(): T | undefined {
        if (this.field_968 === this.size) {
            return undefined;
        }
        return this.data[this.field_968++];
    }

    // 822 obf: bootstrap.buj.remove
    remove(): T | undefined;
    remove(this: IndexedList<T>): T | undefined {
        return method_4357(this, --this.field_968);
    }

    // 822 obf: bootstrap.buj._bkr
    method_33(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_968 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.buj.c
const method_4357 = <T,>(arg0: IndexedList<T>, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
