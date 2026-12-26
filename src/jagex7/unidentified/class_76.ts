import type { Packet } from '../bytepacking/Packet';

// 780 obf: bootstrap.bta
// 780 obf: bootstrap.bta.a
export class class_76 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 780 obf: bootstrap.bta.<init>
    constructor(
        arg0:
            | {
                  // 780 obf: bootstrap._vfg
                  field_4088: true;
                  data?: never;
              }
            | {
                  field_4088?: never;

                  // 780 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_4088 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1154 ');
            } else {
                const var9 = arg0.data.method_70();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_69();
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

    // 780 obf: bootstrap.bta._mti
    method_3772(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bta._mtk
    method_3826(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 780 obf: bootstrap.bta._mtm
    method_3773(): number {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bta._mtn
    method_3827(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 780 obf: bootstrap.bta._mto
    method_3774(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bta._mtq
    method_3775(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.bta._mtr
    method_3776(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.bta._mtt
    method_3777(): number {
        return this.#field_6;
    }

    // 780 obf: bootstrap.bta._mtv
    method_3778(): number {
        return this.#field_7;
    }
}
