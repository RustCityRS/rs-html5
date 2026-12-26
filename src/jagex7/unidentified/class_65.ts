// 783 obf: bootstrap.bs.a
// 783 obf: bootstrap.bs
export class class_65 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 783 obf: bootstrap.bs.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._jmx
        field_2684: number[];
        // 783 obf: bootstrap._jna
        field_2685: number;
        // 783 obf: bootstrap._jnb
        field_2686: number;
        // 783 obf: bootstrap._jnd
        field_2687: number;
        // 783 obf: bootstrap._jnf
        field_2688: number;
        // 783 obf: bootstrap._jng
        field_2689: number;
        // 783 obf: bootstrap._jmz
        field_2690: number[][] | null;
    }) {
        if (arg0.field_2684 === undefined || arg0.field_2685 === undefined || arg0.field_2686 === undefined || arg0.field_2687 === undefined || arg0.field_2688 === undefined || arg0.field_2689 === undefined) {
            throw new Error('1220 ');
        }
        this.#field_1 = arg0.field_2684;
        if (arg0.field_2690 !== undefined) {
            this.#field_2 = arg0.field_2690;
        }
        this.#field_3 = arg0.field_2685;
        this.#field_4 = arg0.field_2686;
        this.#field_5 = arg0.field_2687;
    }

    // 783 obf: bootstrap.bs._jms
    method_778(): number {
        return this.#field_3;
    }

    // 783 obf: bootstrap.bs._jmu
    method_773(): number {
        return this.#field_4;
    }

    // 783 obf: bootstrap.bs._jmw
    method_779(): number {
        return this.#field_5;
    }

    // 783 obf: bootstrap.bs._jni
    method_781(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 783 obf: bootstrap.bs._jnk
    method_780(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
