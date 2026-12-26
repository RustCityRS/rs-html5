// 789 obf: bootstrap.bok.a
// 789 obf: bootstrap.bok
export class class_70 {
    readonly #field_1: unknown[];
    readonly #field_2: number[][] | null = null;
    readonly #field_3: number;
    readonly #field_4: number;
    readonly #field_5: number;

    // 789 obf: bootstrap.bok.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._jph
        field_1824: number[];
        // 789 obf: bootstrap._jpk
        field_1825: number;
        // 789 obf: bootstrap._jpm
        field_1826: number;
        // 789 obf: bootstrap._jpn
        field_1827: number;
        // 789 obf: bootstrap._jpp
        field_1828: number;
        // 789 obf: bootstrap._jpq
        field_1829: number;
        // 789 obf: bootstrap._jpj
        field_1830: number[][] | null;
    }) {
        if (arg0.field_1824 === undefined || arg0.field_1825 === undefined || arg0.field_1826 === undefined || arg0.field_1827 === undefined || arg0.field_1828 === undefined || arg0.field_1829 === undefined) {
            throw new Error('758 ');
        }
        this.#field_1 = arg0.field_1824;
        if (arg0.field_1830 !== undefined) {
            this.#field_2 = arg0.field_1830;
        }
        this.#field_3 = arg0.field_1825;
        this.#field_4 = arg0.field_1826;
        this.#field_5 = arg0.field_1827;
    }

    // 789 obf: bootstrap.bok._jpc
    method_819(): number {
        return this.#field_3;
    }

    // 789 obf: bootstrap.bok._jpe
    method_814(): number {
        return this.#field_4;
    }

    // 789 obf: bootstrap.bok._jpf
    method_820(): number {
        return this.#field_5;
    }

    // 789 obf: bootstrap.bok._jpr
    method_822(arg0: number, arg1: number): number {
        if (this.#field_2 !== null && arg1 !== -1) {
            return this.#field_2[arg1][arg0];
        } else {
            return 0;
        }
    }

    // 789 obf: bootstrap.bok._jps
    method_821(arg0: number): unknown {
        return this.#field_1[arg0];
    }
}
