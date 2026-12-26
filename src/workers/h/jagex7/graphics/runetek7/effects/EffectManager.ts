import { EffectState } from './EffectState';

// 855 obf: h.fij.d
// 855 obf: h.fij
export class EffectManager {
    // 855 obf: h.fij.e
    static #field_9483: unknown;

    // 855 obf: h.fij.c
    static #field_9484: unknown;

    // 855 obf: h.fij.a
    static #field_9485: EffectState | null = null;

    // 855 obf: h.fij.b
    static #field_9486: EffectState | null = null;

    private constructor() {}

    // 855 obf: h.fij._ba
    static method_6675(): EffectState | null {
        return EffectManager.#field_9485;
    }

    // 855 obf: h.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9486;
    }

    // 855 obf: h.fij._be
    static method_6676(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9486) {
            EffectManager.#field_9486!.method_6660();
            EffectManager.#field_9486 = arg0;
            EffectManager.#field_9486.method_6659();
        }
    }

    // 855 obf: h.fij._bg
    static init(arg0: {
        // 855 obf: h._bi
        field_8698: unknown;
        // 855 obf: h._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9483 = arg0.field_8698;
        EffectManager.#field_9484 = arg0.js5ResourceProvider;
        EffectManager.#field_9485 = EffectManager.#field_9486 = (
            EffectState as ((arg0: {
                // 855 obf: h._bi
                field_8698: unknown;
                // 855 obf: h._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8698: EffectManager.#field_9483,
            js5ResourceProvider: EffectManager.#field_9484
        });
        EffectManager.#field_9486.method_6659();
    }
}
