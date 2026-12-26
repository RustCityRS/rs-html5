import { EffectState } from './EffectState';

// 831 obf: f.fij.d
// 831 obf: f.fij
export class EffectManager {
    // 831 obf: f.fij.e
    static #field_9553: unknown;

    // 831 obf: f.fij.c
    static #field_9554: unknown;

    // 831 obf: f.fij.a
    static #field_9555: EffectState | null = null;

    // 831 obf: f.fij.b
    static #field_9556: EffectState | null = null;

    private constructor() {}

    // 831 obf: f.fij._ba
    static method_6663(): EffectState | null {
        return EffectManager.#field_9555;
    }

    // 831 obf: f.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9556;
    }

    // 831 obf: f.fij._be
    static method_6664(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9556) {
            EffectManager.#field_9556!.method_6648();
            EffectManager.#field_9556 = arg0;
            EffectManager.#field_9556.method_6647();
        }
    }

    // 831 obf: f.fij._bg
    static init(arg0: {
        // 831 obf: f._bi
        field_8768: unknown;
        // 831 obf: f._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9553 = arg0.field_8768;
        EffectManager.#field_9554 = arg0.js5ResourceProvider;
        EffectManager.#field_9555 = EffectManager.#field_9556 = (
            EffectState as ((arg0: {
                // 831 obf: f._bi
                field_8768: unknown;
                // 831 obf: f._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8768: EffectManager.#field_9553,
            js5ResourceProvider: EffectManager.#field_9554
        });
        EffectManager.#field_9556.method_6647();
    }
}
