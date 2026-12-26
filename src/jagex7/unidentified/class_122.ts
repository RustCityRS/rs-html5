// 855 obf: bootstrap.xt.a
// 855 obf: bootstrap.xt
export class class_122 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 855 obf: bootstrap.xt.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._jxp
        field_3748: number[];
        // 855 obf: bootstrap._jxs
        field_3749: number;
        // 855 obf: bootstrap._jxu
        field_3750: number;
        // 855 obf: bootstrap._jxw
        field_3751: number;
        // 855 obf: bootstrap._jxx
        field_3752: number;
        // 855 obf: bootstrap._jxz
        field_3753: number;
        // 855 obf: bootstrap._jxr
        field_3754: number[][] | null;
    }) {
        if (arg0.field_3748 === undefined || arg0.field_3749 === undefined || arg0.field_3750 === undefined || arg0.field_3751 === undefined || arg0.field_3752 === undefined || arg0.field_3753 === undefined) {
            throw new Error('1121 ');
        }
        this.#field_1 = arg0.field_3748;
        if (arg0.field_3754 !== undefined) {
            this.#field_2 = arg0.field_3754;
        }
        this.#field_3 = arg0.field_3749;
        this.#field_4 = arg0.field_3750;
        this.#field_5 = arg0.field_3751;
    }

    // 855 obf: bootstrap.xt._jxj
    method_1183(): number {
        return this.#field_3;
    }

    // 855 obf: bootstrap.xt._jxl
    method_1178(): number {
        return this.#field_4;
    }

    // 855 obf: bootstrap.xt._jxn
    method_1184(): number {
        return this.#field_5;
    }

    // 855 obf: bootstrap.xt._jyb
    method_1186(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 855 obf: bootstrap.xt._jyd
    method_1185(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
