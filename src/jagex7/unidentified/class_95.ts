// 831 obf: bootstrap.kl.a
let field_6037 = 1;

// 831 obf: bootstrap.kl
export class class_95 {
    readonly #field_1;
    readonly #field_2: number[] | undefined;
    readonly #field_3: unknown;
    readonly #field_4: unknown;

    // 831 obf: bootstrap.kl.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._ght
        field_3326: number[] | undefined;
        // 831 obf: bootstrap._ghu
        recol_d: unknown;
        // 831 obf: bootstrap._ghv
        retextureTo: unknown;
    }) {
        this.#field_1 = field_6037++;
        if (arg0.field_3326 !== undefined || arg0.recol_d !== undefined || arg0.retextureTo !== undefined) {
            if (arg0.field_3326 !== undefined) {
                this.#field_2 = arg0.field_3326;
            }
            if (arg0.recol_d !== undefined) {
                this.#field_3 = arg0.recol_d;
            }
            if (arg0.retextureTo !== undefined) {
                this.#field_4 = arg0.retextureTo;
            }
        } else {
            throw new Error('197 ');
        }
    }

    // 831 obf: bootstrap.kl._ghq
    method_2233(): number {
        return this.#field_1;
    }

    // 831 obf: bootstrap.kl._ghr
    method_2612(): number[] | undefined {
        return this.#field_2;
    }

    // 831 obf: bootstrap.kl._bfs
    method_339(): unknown {
        return this.#field_3;
    }

    // 831 obf: bootstrap.kl._bft
    method_340(): unknown {
        return this.#field_4;
    }
}
