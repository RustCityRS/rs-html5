import { EffectState } from './EffectState';

// 855 obf: bootstrap.bex.d
// 855 obf: bootstrap.bex
export class EffectManager {
    // Candidate method: _bg = init
    // 855 obf: bootstrap.bex.e
    static #field_4731: unknown;

    // 855 obf: bootstrap.bex.c
    static #field_4732: unknown;

    // 855 obf: bootstrap.bex.a
    static #field_4733: EffectState | null = null;

    // 855 obf: bootstrap.bex.b
    static #field_4734: EffectState | null = null;

    private constructor() {}

    // 855 obf: bootstrap.bex._ba
    static method_752(): EffectState | null {
        return EffectManager.#field_4733;
    }

    // 855 obf: bootstrap.bex._bc
    static method_753(): EffectState | null {
        return EffectManager.#field_4734;
    }

    // 855 obf: bootstrap.bex._be
    static method_754(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4734) {
            EffectManager.#field_4734!.method_603();
            EffectManager.#field_4734 = arg0;
            EffectManager.#field_4734.method_602();
        }
    }

    // 855 obf: bootstrap.bex._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._bi
        field_129: unknown;
        // 855 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4731 = arg0.field_129;
        EffectManager.#field_4732 = arg0.js5ResourceProvider;
        EffectManager.#field_4733 = EffectManager.#field_4734 = (
            EffectState as ((arg0: {
                // 855 obf: bootstrap._bi
                field_129: unknown;
                // 855 obf: bootstrap._bj
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_129: EffectManager.#field_4731,
            js5ResourceProvider: EffectManager.#field_4732
        });
        EffectManager.#field_4734.method_602();
    }
}
