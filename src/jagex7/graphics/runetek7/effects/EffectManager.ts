import type { RT7Core } from '../RT7Core';
import { EffectState } from './EffectState';

// 858 obf: bootstrap.tk.c
// 858 obf: bootstrap.tk
export class EffectManager {
    // Candidate method: _bf = init
    // 858 obf: bootstrap.tk.e
    static #field_2927: unknown;

    // 858 obf: bootstrap.tk.d
    static #field_2928: unknown;

    // 858 obf: bootstrap.tk.a
    static #field_2929: EffectState | null = null;

    // 858 obf: bootstrap.tk.b
    static #field_2930: EffectState | null = null;

    private constructor() {}

    // 858 obf: bootstrap.tk._ba
    static method_448(): EffectState | null {
        return EffectManager.#field_2929;
    }

    // 858 obf: bootstrap.tk._bd
    static getEffectState(): EffectState | null {
        return EffectManager.#field_2930;
    }

    // 858 obf: bootstrap.tk._be
    static method_449(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_2930) {
            EffectManager.#field_2930!.method_436();
            EffectManager.#field_2930 = arg0;
            EffectManager.#field_2930.method_435();
        }
    }

    // 858 obf: bootstrap.tk._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._bg
        field_33: typeof RT7Core;
        // 858 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_2927 = arg0.field_33;
        EffectManager.#field_2928 = arg0.js5ResourceProvider;
        EffectManager.#field_2929 = EffectManager.#field_2930 = (
            EffectState as ((arg0: {
                // 858 obf: bootstrap._bg
                field_33: unknown;
                // 858 obf: bootstrap._bi
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_33: EffectManager.#field_2927,
            js5ResourceProvider: EffectManager.#field_2928
        });
        EffectManager.#field_2930.method_435();
    }
}
