// 831 obf: bootstrap.xq.a
// 831 obf: bootstrap.xq
export class class_131 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 831 obf: bootstrap.xq.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._jzs
        field_2823: number[];
        // 831 obf: bootstrap._jzv
        field_2824: number;
        // 831 obf: bootstrap._jzw
        field_2825: number;
        // 831 obf: bootstrap._jzy
        field_2826: number;
        // 831 obf: bootstrap._jzz
        field_2827: number;
        // 831 obf: bootstrap._kab
        field_2828: number;
        // 831 obf: bootstrap._jzt
        field_2829: number[][] | null;
    }) {
        if (arg0.field_2823 === undefined || arg0.field_2824 === undefined || arg0.field_2825 === undefined || arg0.field_2826 === undefined || arg0.field_2827 === undefined || arg0.field_2828 === undefined) {
            throw new Error('329 ');
        }
        this.#field_1 = arg0.field_2823;
        if (arg0.field_2829 !== undefined) {
            this.#field_2 = arg0.field_2829;
        }
        this.#field_3 = arg0.field_2824;
        this.#field_4 = arg0.field_2825;
        this.#field_5 = arg0.field_2826;
    }

    // 831 obf: bootstrap.xq._jzn
    method_1391(): number {
        return this.#field_3;
    }

    // 831 obf: bootstrap.xq._jzp
    method_1386(): number {
        return this.#field_4;
    }

    // 831 obf: bootstrap.xq._jzr
    method_1392(): number {
        return this.#field_5;
    }

    // 831 obf: bootstrap.xq._kac
    method_1394(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 831 obf: bootstrap.xq._kae
    method_1393(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
