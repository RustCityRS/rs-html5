// 854 obf: bootstrap.bfi.a
// 854 obf: bootstrap.bfi
export class class_14 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 854 obf: bootstrap.bfi.<init>
    constructor(arg0: {
        // 854 obf: bootstrap._jxf
        field_52: number[];
        // 854 obf: bootstrap._jxi
        field_53: number;
        // 854 obf: bootstrap._jxk
        field_54: number;
        // 854 obf: bootstrap._jxl
        field_55: number;
        // 854 obf: bootstrap._jxm
        field_56: number;
        // 854 obf: bootstrap._jxo
        field_57: number;
        // 854 obf: bootstrap._jxg
        field_58: number[][] | null;
    }) {
        if (arg0.field_52 === undefined || arg0.field_53 === undefined || arg0.field_54 === undefined || arg0.field_55 === undefined || arg0.field_56 === undefined || arg0.field_57 === undefined) {
            throw new Error('1330 ');
        }
        this.#field_1 = arg0.field_52;
        if (arg0.field_58 !== undefined) {
            this.#field_2 = arg0.field_58;
        }
        this.#field_3 = arg0.field_53;
        this.#field_4 = arg0.field_54;
        this.#field_5 = arg0.field_55;
    }

    // 854 obf: bootstrap.bfi._jxc
    method_98(): number {
        return this.#field_3;
    }

    // 854 obf: bootstrap.bfi._jxd
    method_99(): number {
        return this.#field_4;
    }

    // 854 obf: bootstrap.bfi._jxe
    method_100(): number {
        return this.#field_5;
    }

    // 854 obf: bootstrap.bfi._jxp
    method_101(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 854 obf: bootstrap.bfi._jxq
    method_102(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
