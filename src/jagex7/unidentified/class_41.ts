import type { class_86 } from './class_86';

// 822 obf: bootstrap.bnq.a
// 822 obf: bootstrap.bnq
export class class_41 {
    #field_1 = -1;
    readonly #field_2: (class_86 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 822 obf: bootstrap.bnq.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 822 obf: bootstrap.bnq._tpt
    method_471(): number {
        return this.#field_1;
    }

    // 822 obf: bootstrap.bnq._tpu
    method_472(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 822 obf: bootstrap.bnq._lgn
    method_473(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 822 obf: bootstrap.bnq._neb
    method_447(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_473();
    }

    // 822 obf: bootstrap.bnq._nea
    method_446(): unknown {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bnq.add
    add(arg0?: class_86): class_86 {
        if (arg0 === undefined) {
            throw new Error('1487 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1488 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 822 obf: bootstrap.bnq.getByID
    getByID(arg0: number): class_86 | undefined {
        return this.#field_2[arg0];
    }

    // 822 obf: bootstrap.bnq._bls
    method_474(): class_86 | undefined {
        this.#field_5 = -1;
        return this.method_475();
    }

    // 822 obf: bootstrap.bnq._blt
    method_475(): class_86 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1489 ');
        }
        for (let var1 = this.#field_5 + 1; var1 < this.#field_2.length; var1++) {
            if (this.#field_2[var1] !== undefined) {
                this.#field_5 = var1;
                return this.#field_2[var1];
            }
        }
        this.#field_5 = undefined;
        return undefined;
    }
}
