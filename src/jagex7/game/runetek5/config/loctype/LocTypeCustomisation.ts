// 858 obf: bootstrap.vt.a
let field_4801 = 1;

// 858 obf: bootstrap.vt
export class LocTypeCustomisation {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: number[] | undefined;
    readonly #field_4: number[] | undefined;

    // 858 obf: bootstrap.vt.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._gen
        model$0: number[] | undefined;
        // 858 obf: bootstrap._geo
        recol_d: number[] | undefined;
        // 858 obf: bootstrap._geq
        retextureTo: number[] | undefined;
    }) {
        this.#field_1 = field_4801++;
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
            throw new Error('1061 ');
        }
    }

    // 858 obf: bootstrap.vt._gek
    method_1499(): number {
        return this.#field_1;
    }

    // 858 obf: bootstrap.vt._gem
    getModels$0(): number[] | undefined {
        return this.#field_2;
    }

    // 858 obf: bootstrap.vt._bfk
    getRecolD(): number[] | undefined {
        return this.#field_3;
    }

    // 858 obf: bootstrap.vt._bfm
    getRetexD(): number[] | undefined {
        return this.#field_4;
    }
}
