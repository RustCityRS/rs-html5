import type { Packet } from '../bytepacking/Packet';

// 789 obf: bootstrap.bmc
// 789 obf: bootstrap.bmc.a
export class class_57 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 789 obf: bootstrap.bmc.<init>
    constructor(
        arg0:
            | {
                  // 789 obf: bootstrap._vuc
                  field_3738: true;
                  data?: never;
              }
            | {
                  field_3738?: never;

                  // 789 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_3738 !== true) {
            if (arg0.data === undefined) {
                throw new Error('969 ');
            } else {
                const var9 = arg0.data.method_48();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_46();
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

    // 789 obf: bootstrap.bmc._nao
    method_3394(): number {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bmc._nap
    method_3395(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 789 obf: bootstrap.bmc._naq
    method_3396(): number {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bmc._nas
    method_3397(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 789 obf: bootstrap.bmc._nat
    method_3398(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bmc._nau
    method_3399(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bmc._naw
    method_3400(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bmc._nax
    method_3401(): number {
        return this.#field_6;
    }

    // 789 obf: bootstrap.bmc._nay
    method_3402(): number {
        return this.#field_7;
    }
}
