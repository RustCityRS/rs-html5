import type { Packet } from '../bytepacking/Packet';

// 854 obf: bootstrap.bha
// 854 obf: bootstrap.bha.a
export class class_21 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 854 obf: bootstrap.bha.<init>
    constructor(
        arg0:
            | {
                  // 854 obf: bootstrap._wxw
                  field_3582: true;
                  data?: never;
              }
            | {
                  field_3582?: never;

                  // 854 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_3582 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1543 ');
            } else {
                const var9 = arg0.data.method_113();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_112();
                this.#field_4 = arg0.data.g4();
                this.#field_5 = arg0.data.g4();
                this.#field_6 = arg0.data.g4();
                this.#field_7 = arg0.data.g4();
            }
        } else {
            this.#field_1 = 0;
            this.#field_2 = 0;
            this.#field_3 = 0;
            this.#field_4 = 0;
            this.#field_5 = 0;
            this.#field_6 = 0;
            this.#field_7 = 0;
        }
    }

    // 854 obf: bootstrap.bha._nmw
    method_3282(): number {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bha._nmy
    method_3283(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 854 obf: bootstrap.bha._nna
    method_3284(): number {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bha._nnc
    method_3285(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 854 obf: bootstrap.bha._nne
    method_3286(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bha._nnf
    method_3287(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bha._nnh
    method_3288(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bha._nni
    method_3289(): number {
        return this.#field_6;
    }

    // 854 obf: bootstrap.bha._nnj
    method_3290(): number {
        return this.#field_7;
    }
}
