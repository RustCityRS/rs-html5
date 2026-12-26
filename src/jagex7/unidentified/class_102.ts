import type { class_156 } from './class_156';

// 780 obf: bootstrap.byb.b
// 780 obf: bootstrap.byb
export class class_102 {
    // 780 obf: bootstrap.byb._lbc
    readonly method_1974: (arg0: {
        // 780 obf: bootstrap._gy
        method_2225: (arg0: unknown) => unknown;

        // 780 obf: bootstrap._gu
        method_2224: () => { getID: () => number };
    }) => unknown;
    #field_1: Record<number, unknown>;

    // 780 obf: bootstrap.byb.<init>
    constructor(arg0?: unknown) {
        this.#field_1 = {};
        this.method_1974 = (arg0: {
            // 780 obf: bootstrap._gy
            method_2225: (arg0: unknown) => unknown;

            // 780 obf: bootstrap._gu
            method_2224: () => { getID: () => number };
        }) => arg0.method_2225(this.#field_1[arg0.method_2224().getID()]);
    }

    // 780 obf: bootstrap.byb._lax
    method_1976(arg0: { getID: () => number; method_1873: () => unknown }): unknown {
        const var1_2 = this.#field_1[arg0.getID()];
        if (var1_2 === undefined) {
            return arg0.method_1873();
        } else {
            return var1_2;
        }
    }

    // 780 obf: bootstrap.byb._laz
    method_2932(
        arg0: {
            // 780 obf: bootstrap._bfj
            getID: () => number;
        },
        arg1: unknown
    ): void {
        this.#field_1[arg0.getID()] = arg1;
    }

    // 780 obf: bootstrap.byb._mbn
    method_2933(arg0: number): unknown {
        return this.#field_1[arg0];
    }

    // 780 obf: bootstrap.byb._mbo
    method_2934(arg0: number, arg1: unknown): void {
        this.#field_1[arg0] = arg1;
    }

    // 780 obf: bootstrap.byb._lbe
    method_2935(
        arg0: {
            // 780 obf: bootstrap._gu
            method_2224: () => class_156;

            // 780 obf: bootstrap._gz
            method_2226: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg1: unknown
    ): void {
        const var1 = arg0.method_2224();
        this.method_2932(var1, arg0.method_2226(this.method_1976(var1), arg1));
    }

    // 780 obf: bootstrap.byb.clear
    clear(): void {
        this.#field_1 = {};
    }
}
