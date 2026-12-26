// 789 obf: bootstrap.bns.a
let field_5558 = 1;

// 789 obf: bootstrap.bns
export class class_66 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 789 obf: bootstrap.bns.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._geb
        model$0: number[] | undefined;
        // 789 obf: bootstrap._gec
        recol_d: unknown;
        // 789 obf: bootstrap._gee
        retextureTo: unknown;
    }) {
        this.#field_1 = field_5558++;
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
            throw new Error('629 ');
        }
    }

    // 789 obf: bootstrap.bns._gdz
    method_2285(): number {
        return this.#field_1;
    }

    // 789 obf: bootstrap.bns._gea
    method_2286(): number[] | undefined {
        return this.#field_2;
    }

    // 789 obf: bootstrap.bns._beh
    method_1589(): unknown {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bns._bej
    method_1590(): unknown {
        return this.#field_4;
    }
}
