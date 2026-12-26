// 822 obf: bootstrap.bfu.a
// 822 obf: bootstrap.bfu
export class class_21 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 822 obf: bootstrap.bfu.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._jub
        field_3073: number[];
        // 822 obf: bootstrap._jue
        field_3074: number;
        // 822 obf: bootstrap._juf
        field_3075: number;
        // 822 obf: bootstrap._jug
        field_3076: number;
        // 822 obf: bootstrap._juh
        field_3077: number;
        // 822 obf: bootstrap._jui
        field_3078: number;
        // 822 obf: bootstrap._jud
        field_3079: number[][] | null;
    }) {
        if (arg0.field_3073 === undefined || arg0.field_3074 === undefined || arg0.field_3075 === undefined || arg0.field_3076 === undefined || arg0.field_3077 === undefined || arg0.field_3078 === undefined) {
            throw new Error('1066 ');
        }
        this.#field_1 = arg0.field_3073;
        if (arg0.field_3079 !== undefined) {
            this.#field_2 = arg0.field_3079;
        }
        this.#field_3 = arg0.field_3074;
        this.#field_4 = arg0.field_3075;
        this.#field_5 = arg0.field_3076;
    }

    // 822 obf: bootstrap.bfu._jtx
    method_769(): number {
        return this.#field_3;
    }

    // 822 obf: bootstrap.bfu._jty
    method_764(): number {
        return this.#field_4;
    }

    // 822 obf: bootstrap.bfu._jua
    method_770(): number {
        return this.#field_5;
    }

    // 822 obf: bootstrap.bfu._juj
    method_772(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 822 obf: bootstrap.bfu._juk
    method_771(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
