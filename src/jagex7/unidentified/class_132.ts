import type { class_72 } from './class_72';

// 789 obf: bootstrap.fb.a
// 789 obf: bootstrap.fb
export class class_132 {
    // 789 obf: bootstrap.fb._lfm
    method_1647: (arg0: {
        // 789 obf: bootstrap._hf
        method_1639: (arg0: unknown) => unknown;

        // 789 obf: bootstrap._gz
        method_1640: () => { getID: () => number };
    }) => unknown;
    #field_1: Record<number, unknown>;

    // 789 obf: bootstrap.fb.<init>
    constructor(arg0?: unknown) {
        this.#field_1 = {};
        this.method_1647 = (arg0: {
            // 789 obf: bootstrap._hf
            method_1639: (arg0: unknown) => unknown;

            // 789 obf: bootstrap._gz
            method_1640: () => { getID: () => number };
        }) => arg0.method_1639(this.#field_1[arg0.method_1640().getID()]);
    }

    // 789 obf: bootstrap.fb._lff
    method_1643(arg0: { getID: () => number; method_1641: () => unknown }): unknown {
        const var1_2 = this.#field_1[arg0.getID()];
        if (var1_2 === undefined) {
            return arg0.method_1641();
        } else {
            return var1_2;
        }
    }

    // 789 obf: bootstrap.fb._lfi
    method_1644(
        arg0: {
            // 789 obf: bootstrap._ber
            getID: () => number;
        },
        arg1: unknown
    ): void {
        this.#field_1[arg0.getID()] = arg1;
    }

    // 789 obf: bootstrap.fb._mfx
    method_1645(arg0: number): unknown {
        return this.#field_1[arg0];
    }

    // 789 obf: bootstrap.fb._mfy
    method_1646(arg0: number, arg1: unknown): void {
        this.#field_1[arg0] = arg1;
    }

    // 789 obf: bootstrap.fb._lfo
    method_1648(
        arg0: {
            // 789 obf: bootstrap._gz
            method_1640: () => class_72;

            // 789 obf: bootstrap._hh
            method_1642: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg1: unknown
    ): void {
        const var1 = arg0.method_1640();
        this.method_1644(var1, arg0.method_1642(this.method_1643(var1), arg1));
    }

    // 789 obf: bootstrap.fb.clear
    clear(): void {
        this.#field_1 = {};
    }
}
