import type { Js5NetQueueRequest } from '../js5/network/Js5NetQueueRequest';
// 780 obf: i.buj.b
const field_9610 = 0;
// 780 obf: i.buj
export class IndexedList {
    // 780 obf: i.buj.data
    readonly data: unknown[];
    // 780 obf: i.buj.size
    size: number;
    // 780 obf: i.buj._cyo
    private field_9433: number;

    // 780 obf: i.buj.<init>
    constructor(arg0?: number) {
        this.data = new Array<unknown>(arg0 ?? 10);
        this.size = 0;
        this.field_9433 = 0;
    }

    // 780 obf: i.buj._cyp
    method_7142(arg0: Js5NetQueueRequest): void {
        const var1 = this.data;
        if (this.size === var1.length) {
            var1.push(arg0);
        } else {
            var1[this.size] = arg0;
        }
        this.size++;
    }

    // 780 obf: i.buj.removeItem
    removeItem(arg0: unknown): unknown;
    removeItem(this: IndexedList, arg0: unknown): unknown {
        for (let var1 = 0; var1 < this.size; var1++) {
            if (arg0 === this.data[var1]) {
                return method_7259(this, var1);
            }
        }
    }

    // 780 obf: i.buj.getSize
    getSize(): number {
        return this.size;
    }

    // 780 obf: i.buj._bls
    method_7143(): unknown {
        this.field_9433 = 0;
        return this.method_7144();
    }

    // 780 obf: i.buj._blt
    method_7144(): unknown {
        if (this.field_9433 === this.size) {
            return undefined;
        }
        return this.data[this.field_9433++];
    }

    // 780 obf: i.buj.remove
    remove(): unknown;
    remove(this: IndexedList): unknown {
        return method_7259(this, --this.field_9433);
    }

    // 780 obf: i.buj._bkr
    method_7145(): void {
        const var1 = this.data;
        for (let var2 = 0; var2 < this.size; var2++) {
            var1[var2] = undefined;
        }
        this.size = 0;
        this.field_9433 = 0;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: i.buj.c
const method_7259 = (arg0: IndexedList, arg1: number) => {
    const var1 = arg0.data;
    const var2 = var1[arg1];
    const var3 = --arg0.size;
    var1[arg1] = var1[var3];
    var1[var3] = undefined;
    return var2;
};
