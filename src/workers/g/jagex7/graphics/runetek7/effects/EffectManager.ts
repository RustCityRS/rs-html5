import { EffectState } from './EffectState';

// 858 obf: g.fij.d
// 858 obf: g.fij
export class EffectManager {
    // 858 obf: g.fij.e
    static #field_7767: unknown;

    // 858 obf: g.fij.c
    static #field_7768: unknown;

    // 858 obf: g.fij.a
    static #field_7769: EffectState | null = null;

    // 858 obf: g.fij.b
    static #field_7770: EffectState | null = null;

    private constructor() {}

    // 858 obf: g.fij._ba
    static method_5487(): EffectState | null {
        return EffectManager.#field_7769;
    }

    // 858 obf: g.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_7770;
    }

    // 858 obf: g.fij._be
    static method_5488(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_7770) {
            EffectManager.#field_7770!.method_5472();
            EffectManager.#field_7770 = arg0;
            EffectManager.#field_7770.method_5471();
        }
    }

    // 858 obf: g.fij._bg
    static init(arg0: {
        // 858 obf: g._bi
        field_6982: unknown;
        // 858 obf: g._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_7767 = arg0.field_6982;
        EffectManager.#field_7768 = arg0.js5ResourceProvider;
        EffectManager.#field_7769 = EffectManager.#field_7770 = (
            EffectState as ((arg0: {
                // 858 obf: g._bi
                field_6982: unknown;
                // 858 obf: g._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_6982: EffectManager.#field_7767,
            js5ResourceProvider: EffectManager.#field_7768
        });
        EffectManager.#field_7770.method_5471();
    }
}
