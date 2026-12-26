import type { class_65 } from './class_65';

// 855 obf: bootstrap.caj.a
// 855 obf: bootstrap.caj
export class class_61 {
    #field_1 = -1;
    readonly #field_2: (class_65 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 855 obf: bootstrap.caj.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 855 obf: bootstrap.caj._ubt
    method_125(): number {
        return this.#field_1;
    }

    // 855 obf: bootstrap.caj._ubv
    method_126(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 855 obf: bootstrap.caj._lll
    method_127(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 855 obf: bootstrap.caj._njx
    method_128(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_127();
    }

    // 855 obf: bootstrap.caj._njv
    method_129(): unknown {
        return this.#field_3;
    }

    // 855 obf: bootstrap.caj.add
    add(arg0?: class_65): class_65 {
        if (arg0 === undefined) {
            throw new Error('1545 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1546 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 855 obf: bootstrap.caj.getByID
    getByID(arg0: number): class_65 | undefined {
        return this.#field_2[arg0];
    }

    // 855 obf: bootstrap.caj._blk
    getFirst(): class_65 | undefined {
        this.#field_5 = -1;
        return this.getNext();
    }

    // 855 obf: bootstrap.caj._blm
    getNext(): class_65 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1547 ');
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
