import { EffectState } from './EffectState';

// 855 obf: f.dib.d
// 855 obf: f.dib
export class EffectManager {
    // 855 obf: f.dib.e
    static #field_8076: unknown;

    // 855 obf: f.dib.c
    static #field_8077: unknown;

    // 855 obf: f.dib.a
    static #field_8078: EffectState | null = null;

    // 855 obf: f.dib.b
    static #field_8079: EffectState | null = null;

    private constructor() {}

    // 855 obf: f.dib._ba
    static method_5728(): EffectState | null {
        return EffectManager.#field_8078;
    }

    // 855 obf: f.dib._bc
    static getEffectState(): { method_5673: () => void; method_5672: () => void } | null {
        return EffectManager.#field_8079;
    }

    // 855 obf: f.dib._be
    static method_5729(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_8079) {
            EffectManager.#field_8079!.method_5673();
            EffectManager.#field_8079 = arg0;
            EffectManager.#field_8079.method_5672();
        }
    }

    // 855 obf: f.dib._bg
    static init(arg0: {
        // 855 obf: f._bi
        field_7374: unknown;
        // 855 obf: f._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_8076 = arg0.field_7374;
        EffectManager.#field_8077 = arg0.js5ResourceProvider;
        EffectManager.#field_8078 = EffectManager.#field_8079 = (
            EffectState as ((arg0: {
                // 855 obf: f._bi
                field_7374: unknown;
                // 855 obf: f._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7374: EffectManager.#field_8076,
            js5ResourceProvider: EffectManager.#field_8077
        });
        EffectManager.#field_8079.method_5672();
    }
}
