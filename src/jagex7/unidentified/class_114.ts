import type { Packet } from '../bytepacking/Packet';

// 855 obf: bootstrap.ub
// 855 obf: bootstrap.ub.a
export class class_114 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 855 obf: bootstrap.ub.<init>
    constructor(
        arg0:
            | {
                  // 855 obf: bootstrap._wxt
                  field_799: true;
                  data?: never;
              }
            | {
                  field_799?: never;

                  // 855 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_799 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1334 ');
            } else {
                const var9 = arg0.data.method_145();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_142();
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

    // 855 obf: bootstrap.ub._nmv
    method_458(): number {
        return this.#field_1;
    }

    // 855 obf: bootstrap.ub._nmw
    method_459(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 855 obf: bootstrap.ub._nmy
    method_460(): number {
        return this.#field_2;
    }

    // 855 obf: bootstrap.ub._nna
    method_461(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 855 obf: bootstrap.ub._nnb
    method_462(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.ub._nnd
    method_463(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.ub._nne
    method_464(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.ub._nnf
    method_465(): number {
        return this.#field_6;
    }

    // 855 obf: bootstrap.ub._nnh
    method_466(): number {
        return this.#field_7;
    }
}
