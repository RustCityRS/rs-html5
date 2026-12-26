// 783 obf: bootstrap.bdd.a
let field_5672 = 1;

// 783 obf: bootstrap.bdd
export class class_7 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 783 obf: bootstrap.bdd.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._gam
        field_3096: number[] | undefined;
        // 783 obf: bootstrap._gan
        recol_d: unknown;
        // 783 obf: bootstrap._gap
        retextureTo: unknown;
    }) {
        this.#field_1 = field_5672++;
        if (arg0.field_3096 !== undefined || arg0.recol_d !== undefined || arg0.retextureTo !== undefined) {
            if (arg0.field_3096 !== undefined) {
                this.#field_2 = arg0.field_3096;
            }
            if (arg0.recol_d !== undefined) {
                this.#field_3 = arg0.recol_d;
            }
            if (arg0.retextureTo !== undefined) {
                this.#field_4 = arg0.retextureTo;
            }
        } else {
            throw new Error('1090 ');
        }
    }

    // 783 obf: bootstrap.bdd._gaj
    method_198(): number {
        return this.#field_1;
    }

    // 783 obf: bootstrap.bdd._gak
    method_1779(): number[] | undefined {
        return this.#field_2;
    }

    // 783 obf: bootstrap.bdd._bem
    method_1783(): unknown {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bdd._beo
    method_1784(): unknown {
        return this.#field_4;
    }
}
