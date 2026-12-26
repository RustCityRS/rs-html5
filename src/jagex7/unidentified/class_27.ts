import type { class_108 } from './class_108';

// 831 obf: bootstrap.biv.a
// 831 obf: bootstrap.biv
export class class_27 {
    #field_1 = -1;
    readonly #field_2: (class_108 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 831 obf: bootstrap.biv.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 831 obf: bootstrap.biv._tzu
    method_473(): number {
        return this.#field_1;
    }

    // 831 obf: bootstrap.biv._tzv
    method_474(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 831 obf: bootstrap.biv._lml
    method_475(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 831 obf: bootstrap.biv._nkx
    method_467(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_475();
    }

    // 831 obf: bootstrap.biv._nkw
    method_466(): unknown {
        return this.#field_3;
    }

    // 831 obf: bootstrap.biv.add
    add(arg0?: class_108): class_108 {
        if (arg0 === undefined) {
            throw new Error('749 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('750 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 831 obf: bootstrap.biv.getByID
    getByID(arg0: number): class_108 | undefined {
        return this.#field_2[arg0];
    }

    // 831 obf: bootstrap.biv._bmn
    getFirst(): class_108 | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 831 obf: bootstrap.biv._bmo
    getNext(): class_108 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('751 ');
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
