import type { Packet } from '../../../bytepacking/Packet';

// 858 obf: bootstrap.yt
// 858 obf: bootstrap.yt.a
export class StockmarketListing {
    #field_1: number;

    #field_2: number;

    readonly #field_3: number;

    readonly #field_4: number;

    readonly #field_5: number;

    readonly #field_6: number;

    readonly #field_7: number;

    // 858 obf: bootstrap.yt.<init>
    constructor(
        arg0:
            | {
                  // 858 obf: bootstrap._wxe
                  field_1783: true;
                  data?: never;
              }
            | {
                  field_1783?: never;

                  // 858 obf: bootstrap.data
                  data: Packet;
              }
    ) {
        if (arg0.field_1783 !== true) {
            if (arg0.data === undefined) {
                throw new Error('1407 ');
            } else {
                const var9 = arg0.data.g1s();
                this.#field_1 = var9 & 7;
                this.#field_2 = var9 >> 3;
                this.#field_3 = arg0.data.g2();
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

    // 858 obf: bootstrap.yt._nmk
    method_2064(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.yt._nmm
    method_2065(arg0: number): void {
        this.#field_1 = arg0;
    }

    // 858 obf: bootstrap.yt._nmn
    method_2066(): number {
        return this.#field_2;
    }

    // 858 obf: bootstrap.yt._nmp
    method_2067(arg0: number): void {
        this.#field_2 = arg0;
    }

    // 858 obf: bootstrap.yt._nmq
    method_2068(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.yt._nms
    method_2069(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.yt._nmu
    method_2070(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.yt._nmv
    method_2071(): number {
        return this.#field_6;
    }

    // 858 obf: bootstrap.yt._nmw
    method_2072(): number {
        return this.#field_7;
    }
}
