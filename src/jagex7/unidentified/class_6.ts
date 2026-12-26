import type { Packet } from '../bytepacking/Packet';

// 783 obf: bootstrap.bcd
// 783 obf: bootstrap.bcd.a
export class class_6 {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 783 obf: bootstrap.bcd.<init>
    constructor(
        arg0:
            | {
                  // 783 obf: bootstrap._vgn
                  field_3385: true;
                  data?: never;
              }
            | {
                  field_3385?: never;

                  // 783 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_3385 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1431 ');
            } else {
                const var9 = arg0.data.method_189();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.method_171();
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

    // 783 obf: bootstrap.bcd._msn
    method_3073(): number {
        return this.#field_1;
    }

    // 783 obf: bootstrap.bcd._msp
    method_3074(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 783 obf: bootstrap.bcd._msq
    method_3075(): number {
        return this.#field_2;
    }

    // 783 obf: bootstrap.bcd._mss
    method_3076(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 783 obf: bootstrap.bcd._msu
    method_3077(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bcd._msv
    method_3078(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bcd._msw
    method_3079(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bcd._msx
    method_3080(): number {
        return this.#field_6;
    }

    // 783 obf: bootstrap.bcd._msz
    method_3081(): number {
        return this.#field_7;
    }
}
