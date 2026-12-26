// 780 obf: bootstrap.bok.a
let field_5088 = 1;

// 780 obf: bootstrap.bok
export class class_62 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 780 obf: bootstrap.bok.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._gas
        field_1474: number[] | undefined;
        // 780 obf: bootstrap._gat
        recol_d: unknown;
        // 780 obf: bootstrap._gau
        retextureTo: unknown;
    }) {
        this.#field_1 = field_5088++;
        if (arg0.field_1474 !== undefined || arg0.recol_d !== undefined || arg0.retextureTo !== undefined) {
            if (arg0.field_1474 !== undefined) {
                this.#field_2 = arg0.field_1474;
            }
            if (arg0.recol_d !== undefined) {
                this.#field_3 = arg0.recol_d;
            }
            if (arg0.retextureTo !== undefined) {
                this.#field_4 = arg0.retextureTo;
            }
        } else {
            throw new Error('814 ');
        }
    }

    // 780 obf: bootstrap.bok._gap
    method_1489(): number {
        return this.#field_1;
    }

    // 780 obf: bootstrap.bok._gaq
    method_1490(): number[] | undefined {
        return this.#field_2;
    }

    // 780 obf: bootstrap.bok._bev
    method_1491(): unknown {
        return this.#field_3;
    }

    // 780 obf: bootstrap.bok._bex
    method_1492(): unknown {
        return this.#field_4;
    }
}
