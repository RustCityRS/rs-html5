import type { class_139 } from './class_139';

// 780 obf: bootstrap.dl.a
// 780 obf: bootstrap.dl
export class class_114 {
    #field_1 = -1;
    readonly #field_2: (class_139 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 780 obf: bootstrap.dl.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 780 obf: bootstrap.dl._sqq
    method_508(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.dl._sqr
    method_679(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 780 obf: bootstrap.dl._kyo
    method_510(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 780 obf: bootstrap.dl._mqf
    method_430(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_510();
    }

    // 780 obf: bootstrap.dl._mqe
    method_429(): unknown {
        return this.#field_3;
    }

    // 780 obf: bootstrap.dl.add
    add(arg0?: class_139): class_139 {
        if (arg0 === undefined) {
            throw new Error('1348 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1349 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 780 obf: bootstrap.dl.getByID
    getByID(arg0: number): class_139 | undefined {
        return this.#field_2[arg0];
    }

    // 780 obf: bootstrap.dl._blo
    method_382(): class_139 | undefined {
        this.#field_5 = -1;
        return this.method_383();
    }

    // 780 obf: bootstrap.dl._blq
    method_383(): class_139 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1350 ');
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
