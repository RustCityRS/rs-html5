// 855 obf: bootstrap.bft.a
let field_6275 = 1;

// 855 obf: bootstrap.bft
export class class_15 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 855 obf: bootstrap.bft.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._gfm
        model$0: number[] | undefined;
        // 855 obf: bootstrap._gfo
        recol_d: unknown;
        // 855 obf: bootstrap._gfp
        retextureTo: unknown;
    }) {
        this.#field_1 = field_6275++;
        if (arg0.model$0 !== undefined || arg0.recol_d !== undefined || arg0.retextureTo !== undefined) {
            if (arg0.model$0 !== undefined) {
                this.#field_2 = arg0.model$0;
            }
            if (arg0.recol_d !== undefined) {
                this.#field_3 = arg0.recol_d;
            }
            if (arg0.retextureTo !== undefined) {
                this.#field_4 = arg0.retextureTo;
            }
        } else {
            throw new Error('988 ');
        }
    }

    // 855 obf: bootstrap.bft._gfi
    method_1245(): number {
        return this.#field_1;
    }

    // 855 obf: bootstrap.bft._gfk
    method_1874(): number[] | undefined {
        return this.#field_2;
    }

    // 855 obf: bootstrap.bft._beq
    method_1967(): unknown {
        return this.#field_3;
    }

    // 855 obf: bootstrap.bft._bes
    method_1968(): unknown {
        return this.#field_4;
    }
}
