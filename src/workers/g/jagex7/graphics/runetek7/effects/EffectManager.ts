import { EffectState } from './EffectState';

// 822 obf: g.fij.d
// 822 obf: g.fij
export class EffectManager {
    // 822 obf: g.fij.e
    static #field_9510: unknown;

    // 822 obf: g.fij.c
    static #field_9511: unknown;

    // 822 obf: g.fij.a
    static #field_9512: EffectState | null = null;

    // 822 obf: g.fij.b
    static #field_9513: EffectState | null = null;

    private constructor() {}

    // 822 obf: g.fij._ba
    static method_6686(): EffectState | null {
        return EffectManager.#field_9512;
    }

    // 822 obf: g.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9513;
    }

    // 822 obf: g.fij._be
    static method_6687(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9513) {
            EffectManager.#field_9513!.method_6671();
            EffectManager.#field_9513 = arg0;
            EffectManager.#field_9513.method_6670();
        }
    }

    // 822 obf: g.fij._bg
    static init(arg0: {
        // 822 obf: g._bi
        field_8725: unknown;
        // 822 obf: g._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9510 = arg0.field_8725;
        EffectManager.#field_9511 = arg0.js5ResourceProvider;
        EffectManager.#field_9512 = EffectManager.#field_9513 = (
            EffectState as ((arg0: {
                // 822 obf: g._bi
                field_8725: unknown;
                // 822 obf: g._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8725: EffectManager.#field_9510,
            js5ResourceProvider: EffectManager.#field_9511
        });
        EffectManager.#field_9513.method_6670();
    }
}
