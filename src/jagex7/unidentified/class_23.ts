// 822 obf: bootstrap.bgi.a
let field_5865 = 1;

// 822 obf: bootstrap.bgi
export class class_23 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 822 obf: bootstrap.bgi.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._ggs
        field_2987: number[] | undefined;
        // 822 obf: bootstrap._ggu
        recol_d: unknown;
        // 822 obf: bootstrap._ggw
        retextureTo: unknown;
    }) {
        this.#field_1 = field_5865++;
        if (arg0.field_2987 !== undefined || arg0.recol_d !== undefined || arg0.retextureTo !== undefined) {
            if (arg0.field_2987 !== undefined) {
                this.#field_2 = arg0.field_2987;
            }
            if (arg0.recol_d !== undefined) {
                this.#field_3 = arg0.recol_d;
            }
            if (arg0.retextureTo !== undefined) {
                this.#field_4 = arg0.retextureTo;
            }
        } else {
            throw new Error('934 ');
        }
    }

    // 822 obf: bootstrap.bgi._ggo
    method_2412(): number {
        return this.#field_1;
    }

    // 822 obf: bootstrap.bgi._ggq
    method_2010(): number[] | undefined {
        return this.#field_2;
    }

    // 822 obf: bootstrap.bgi._bfa
    method_1833(): unknown {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bgi._bfc
    method_1109(): unknown {
        return this.#field_4;
    }
}
