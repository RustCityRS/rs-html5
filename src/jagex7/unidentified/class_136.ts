import type { class_25 } from './class_25';

// 789 obf: bootstrap.hc.a
// 789 obf: bootstrap.hc
export class class_136 {
    #field_1 = -1;
    readonly #field_2: (class_25 | undefined)[];
    #field_3: unknown;
    readonly #field_4: ((arg0: unknown) => unknown)[];
    #field_5: number | undefined;

    // 789 obf: bootstrap.hc.<init>
    constructor() {
        this.#field_2 = [];
        this.#field_4 = [];
    }

    // 789 obf: bootstrap.hc._tbq
    method_145(): number {
        return this.#field_1;
    }

    // 789 obf: bootstrap.hc._tbr
    method_146(arg0: unknown): void {
        this.#field_4.push(arg0 as (arg0: unknown) => unknown);
    }

    // 789 obf: bootstrap.hc._lbv
    method_147(): void {
        for (let var1 = 0; var1 < this.#field_4.length; var1++) {
            this.#field_4[var1](this.#field_3);
        }
    }

    // 789 obf: bootstrap.hc._mxj
    method_148(arg0: unknown): void {
        this.#field_3 = arg0;
        this.method_147();
    }

    // 789 obf: bootstrap.hc._mxi
    method_149(): unknown {
        return this.#field_3;
    }

    // 789 obf: bootstrap.hc.add
    add(arg0?: class_25): class_25 {
        if (arg0 === undefined) {
            throw new Error('1170 ');
        }
        const var1_2 = arg0.getID();
        if (this.#field_2[var1_2] !== undefined) {
            throw new Error('1171 ' + arg0.getID());
        }
        if (this.#field_1 < var1_2) {
            this.#field_1 = var1_2;
            this.#field_2.length = this.#field_1 + 1;
        }
        this.#field_2[var1_2] = arg0;
        return arg0;
    }

    // 789 obf: bootstrap.hc.getByID
    getByID(arg0: number): class_25 | undefined {
        return this.#field_2[arg0];
    }

    // 789 obf: bootstrap.hc._blg
    method_150(): class_25 | undefined {
        this.#field_5 = -1;
        return this.method_151();
    }

    // 789 obf: bootstrap.hc._blh
    method_151(): class_25 | undefined {
        if (this.#field_5 === undefined) {
            throw new Error('1172 ');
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
