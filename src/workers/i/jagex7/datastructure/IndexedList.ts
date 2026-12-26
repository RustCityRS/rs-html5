import type { class_79 } from '../unidentified/class_79';
// 822 obf: i.buj.b
const field_9971 = 0;
// 822 obf: i.buj
export class IndexedList {
    // 822 obf: i.buj.data
    readonly data: unknown[];
    // 822 obf: i.buj.size
    size: number;
    // 822 obf: i.buj._cyo
    private field_9802: number;

    // 822 obf: i.buj.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.field_9802 = 0;
    }

    // 822 obf: i.buj._cyp
    method_7408(arg0: class_79): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 822 obf: i.buj.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7525(this, var1);
            }
        }
    }

    // 822 obf: i.buj.getSize
    getSize(): number {
        return this.size;
    }

    // 822 obf: i.buj._bls
    method_7409(): unknown {
        this.field_9802 = 0;
        return this.method_7410();
    }

    // 822 obf: i.buj._blt
    method_7410(): unknown {
        if (this.field_9802 === this.size) {
            return undefined;
        }
        return this.data[this.field_9802++];
    }

    // 822 obf: i.buj.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7525(this, --this.field_9802);
    }

    // 822 obf: i.buj._bkr
    method_7411(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_9802 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: i.buj.c
const method_7525 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
