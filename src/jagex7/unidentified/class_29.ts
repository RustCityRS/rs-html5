// 854 obf: bootstrap.bkn.a
let field_5825 = 1;

// 854 obf: bootstrap.bkn
export class class_29 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 854 obf: bootstrap.bkn.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._gfs
        model$0: number[] | undefined;
        // 854 obf: bootstrap._gfu
        recol_d: unknown;
        // 854 obf: bootstrap._gfw
        retextureTo: unknown;
    }) {
        this.#field_1 = field_5825++;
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
            throw new Error('1197 ');
        }
    }

    // 854 obf: bootstrap.bkn._gfq
    method_2016(): number {
        return this.#field_1;
    }

    // 854 obf: bootstrap.bkn._gfr
    method_1680(): number[] | undefined {
        return this.#field_2;
    }

    // 854 obf: bootstrap.bkn._beu
    method_2008(): unknown {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bkn._bev
    method_2009(): unknown {
        return this.#field_4;
    }
}
