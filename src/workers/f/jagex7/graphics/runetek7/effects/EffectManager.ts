import { EffectState } from './EffectState';

// 789 obf: f.fij.d
// 789 obf: f.fij
export class EffectManager {
    // 789 obf: f.fij.e
    static #field_9281: unknown;

    // 789 obf: f.fij.c
    static #field_9282: unknown;

    // 789 obf: f.fij.a
    static #field_9283: EffectState | null = null;

    // 789 obf: f.fij.b
    static #field_9284: EffectState | null = null;

    private constructor() {}

    // 789 obf: f.fij._ba
    static method_6531(): EffectState | null {
        return EffectManager.#field_9283;
    }

    // 789 obf: f.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9284;
    }

    // 789 obf: f.fij._be
    static method_6532(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9284) {
            EffectManager.#field_9284!.method_6516();
            EffectManager.#field_9284 = arg0;
            EffectManager.#field_9284.method_6515();
        }
    }

    // 789 obf: f.fij._bg
    static init(arg0: {
        // 789 obf: f._bi
        field_8498: unknown;
        // 789 obf: f._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9281 = arg0.field_8498;
        EffectManager.#field_9282 = arg0.js5ResourceProvider;
        EffectManager.#field_9283 = EffectManager.#field_9284 = (
            EffectState as ((arg0: {
                // 789 obf: f._bi
                field_8498: unknown;
                // 789 obf: f._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8498: EffectManager.#field_9281,
            js5ResourceProvider: EffectManager.#field_9282
        });
        EffectManager.#field_9284.method_6515();
    }
}
