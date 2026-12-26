import type { Packet } from '../bytepacking/Packet';

// 831 obf: bootstrap.ic
// 831 obf: bootstrap.ic.a
export class class_91 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 831 obf: bootstrap.ic.<init>
    constructor(
        arg0:
            | {
                  // 831 obf: bootstrap._wue
                  field_2484: true;
                  data?: never;
              }
            | {
                  field_2484?: never;

                  // 831 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_2484 !== true) {
            if (arg0.data === undefined) {
                throw new Error('541 ');
            } else {
                const var9 = arg0.data.method_225();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_226();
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

    // 831 obf: bootstrap.ic._noa
    method_2016(): number {
        return this.#field_1;
    }

    // 831 obf: bootstrap.ic._nob
    method_2017(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 831 obf: bootstrap.ic._nod
    method_2018(): number {
        return this.#field_2;
    }

    // 831 obf: bootstrap.ic._noe
    method_2019(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 831 obf: bootstrap.ic._nof
    method_2020(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.ic._nog
    method_2021(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.ic._noi
    method_2022(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.ic._noj
    method_2023(): number {
        return this.#field_6;
    }

    // 831 obf: bootstrap.ic._nol
    method_2024(): number {
        return this.#field_7;
    }
}
