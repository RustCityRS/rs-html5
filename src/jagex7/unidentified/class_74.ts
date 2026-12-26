import type { class_144 } from './class_144';

// 822 obf: bootstrap.bvo.a
// 822 obf: bootstrap.bvo
export class class_74 {
    // 822 obf: bootstrap.bvo._ljp
    readonly method_1702: (arg0: {
        // 822 obf: bootstrap._hh
        method_1695: (arg0: unknown) => unknown;

        // 822 obf: bootstrap._hc
        method_1696: () => { getID: () => number };
    }) => unknown;
    #field_1: Record<number, unknown>;

    // 822 obf: bootstrap.bvo.<init>
    constructor(arg0?: unknown) {
        this.#field_1 = {};
        this.method_1702 = (arg0: {
            // 822 obf: bootstrap._hh
            method_1695: (arg0: unknown) => unknown;

            // 822 obf: bootstrap._hc
            method_1696: () => { getID: () => number };
        }) => arg0.method_1695(this.#field_1[arg0.method_1696().getID()]);
    }

    // 822 obf: bootstrap.bvo._ljj
    method_1698(arg0: { getID: () => number; method_1568: () => unknown }): unknown {
        const var1_2 = this.#field_1[arg0.getID()];
        if (var1_2 === undefined) {
            return arg0.method_1568();
        } else {
            return var1_2;
        }
    }

    // 822 obf: bootstrap.bvo._ljn
    method_1699(
        arg0: {
            // 822 obf: bootstrap._bfm
            getID: () => number;
        },
        arg1: unknown
    ): void {
        this.#field_1[arg0.getID()] = arg1;
    }

    // 822 obf: bootstrap.bvo._mla
    method_1700(arg0: number): unknown {
        return this.#field_1[arg0];
    }

    // 822 obf: bootstrap.bvo._mlb
    method_1701(arg0: number, arg1: unknown): void {
        this.#field_1[arg0] = arg1;
    }

    // 822 obf: bootstrap.bvo._ljr
    method_1703(
        arg0: {
            // 822 obf: bootstrap._hc
            method_1696: () => class_144;

            // 822 obf: bootstrap._hk
            method_1697: (arg0: unknown, arg1: unknown) => unknown;
        },
        arg1: unknown
    ): void {
        const var1 = arg0.method_1696();
        this.method_1699(var1, arg0.method_1697(this.method_1698(var1), arg1));
    }

    // 822 obf: bootstrap.bvo.clear
    clear(): void {
        this.#field_1 = {};
    }
}
