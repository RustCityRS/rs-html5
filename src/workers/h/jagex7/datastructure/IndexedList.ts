import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 783 obf: h.buj.b
const field_9637 = 0;
// 783 obf: h.buj
export class IndexedList {
    // 783 obf: h.buj.data
    readonly data: unknown[];
    // 783 obf: h.buj.size
    size: number;
    // 783 obf: h.buj._cyo
    private field_9462: number;

    // 783 obf: h.buj.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.field_9462 = 0;
    }

    // 783 obf: h.buj._cyp
    method_7169(arg0: Js5NetQueueRequest): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 783 obf: h.buj.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7286(this, var1);
            }
        }
    }

    // 783 obf: h.buj.getSize
    getSize(): number {
        return this.size;
    }

    // 783 obf: h.buj._bls
    method_7170(): unknown {
        this.field_9462 = 0;
        return this.method_7171();
    }

    // 783 obf: h.buj._blt
    method_7171(): unknown {
        if (this.field_9462 === this.size) {
            return undefined;
        }
        return this.data[this.field_9462++];
    }

    // 783 obf: h.buj.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7286(this, --this.field_9462);
    }

    // 783 obf: h.buj._bkr
    method_7172(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_9462 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: h.buj.c
const method_7286 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
