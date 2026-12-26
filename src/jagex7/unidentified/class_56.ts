import type { Packet } from '../bytepacking/Packet';

// 822 obf: bootstrap.brz
// 822 obf: bootstrap.brz.a
export class class_56 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 822 obf: bootstrap.brz.<init>
    constructor(
        arg0:
            | {
                  // 822 obf: bootstrap._wko
                  field_3604: true;
                  data?: never;
              }
            | {
                  field_3604?: never;

                  // 822 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_3604 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1278 ');
            } else {
                const var9 = arg0.data.method_131();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_116();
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

    // 822 obf: bootstrap.brz._nhs
    method_3498(): number {
        return this.#field_1;
    }

    // 822 obf: bootstrap.brz._nht
    method_3499(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 822 obf: bootstrap.brz._nhu
    method_3500(): number {
        return this.#field_2;
    }

    // 822 obf: bootstrap.brz._nhv
    method_3501(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 822 obf: bootstrap.brz._nhx
    method_3502(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.brz._nhz
    method_3503(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.brz._nib
    method_3504(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.brz._nid
    method_3505(): number {
        return this.#field_6;
    }

    // 822 obf: bootstrap.brz._nie
    method_3506(): number {
        return this.#field_7;
    }
}
