// 858 obf: bootstrap.bnw.a
// 858 obf: bootstrap.bnw
export class FontMetrics {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 858 obf: bootstrap.bnw.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._jxx
        field_1805: number[];
        // 858 obf: bootstrap._jya
        field_1806: number;
        // 858 obf: bootstrap._jyc
        field_1807: number;
        // 858 obf: bootstrap._jyd
        field_1808: number;
        // 858 obf: bootstrap._jye
        field_1809: number;
        // 858 obf: bootstrap._jyf
        field_1810: number;
        // 858 obf: bootstrap._jxz
        field_1811: number[][] | null;
    }) {
        if (arg0.field_1805 === undefined || arg0.field_1806 === undefined || arg0.field_1807 === undefined || arg0.field_1808 === undefined || arg0.field_1809 === undefined || arg0.field_1810 === undefined) {
            throw new Error('1194 ');
        }
        this.#field_1 = arg0.field_1805;
        if (arg0.field_1811 !== undefined) {
            this.#field_2 = arg0.field_1811;
        }
        this.#field_3 = arg0.field_1806;
        this.#field_4 = arg0.field_1807;
        this.#field_5 = arg0.field_1808;
    }

    // 858 obf: bootstrap.bnw._jxu
    method_889(): number {
        return this.#field_3;
    }

    // 858 obf: bootstrap.bnw._jxv
    method_884(): number {
        return this.#field_4;
    }

    // 858 obf: bootstrap.bnw._jxw
    method_890(): number {
        return this.#field_5;
    }

    // 858 obf: bootstrap.bnw._jyg
    method_892(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 858 obf: bootstrap.bnw._jyh
    method_891(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
