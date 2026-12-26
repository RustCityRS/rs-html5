// 780 obf: bootstrap.dk.a
// 780 obf: bootstrap.dk
export class class_113 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 780 obf: bootstrap.dk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._jms
        field_3149: number[];
        // 780 obf: bootstrap._jmw
        field_3150: number;
        // 780 obf: bootstrap._jmx
        field_3151: number;
        // 780 obf: bootstrap._jmy
        field_3152: number;
        // 780 obf: bootstrap._jmz
        field_3153: number;
        // 780 obf: bootstrap._jnb
        field_3154: number;
        // 780 obf: bootstrap._jmu
        field_3155: number[][] | null;
    }) {
        if (arg0.field_3149 === undefined || arg0.field_3150 === undefined || arg0.field_3151 === undefined || arg0.field_3152 === undefined || arg0.field_3153 === undefined || arg0.field_3154 === undefined) {
            throw new Error('943 ');
        }
        this.#field_1 = arg0.field_3149;
        if (arg0.field_3155 !== undefined) {
            this.#field_2 = arg0.field_3155;
        }
        this.#field_3 = arg0.field_3150;
        this.#field_4 = arg0.field_3151;
        this.#field_5 = arg0.field_3152;
    }

    // 780 obf: bootstrap.dk._jmn
    method_235(): number {
        return this.#field_3;
    }

    // 780 obf: bootstrap.dk._jmp
    method_230(): number {
        return this.#field_4;
    }

    // 780 obf: bootstrap.dk._jmq
    method_236(): number {
        return this.#field_5;
    }

    // 780 obf: bootstrap.dk._jnd
    method_238(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 780 obf: bootstrap.dk._jnf
    method_237(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
