import { EffectState } from './EffectState';

// 854 obf: f.dib.d
// 854 obf: f.dib
export class EffectManager {
    // 854 obf: f.dib.e
    static #field_8084: unknown;

    // 854 obf: f.dib.c
    static #field_8085: unknown;

    // 854 obf: f.dib.a
    static #field_8086: EffectState | null = null;

    // 854 obf: f.dib.b
    static #field_8087: EffectState | null = null;

    private constructor() {}

    // 854 obf: f.dib._ba
    static method_5721(): EffectState | null {
        return EffectManager.#field_8086;
    }

    // 854 obf: f.dib._bc
    static getEffectState(): { method_5666: () => void; method_5665: () => void } | null {
        return EffectManager.#field_8087;
    }

    // 854 obf: f.dib._be
    static method_5722(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_8087) {
            EffectManager.#field_8087!.method_5666();
            EffectManager.#field_8087 = arg0;
            EffectManager.#field_8087.method_5665();
        }
    }

    // 854 obf: f.dib._bg
    static init(arg0: {
        // 854 obf: f._bi
        field_7384: unknown;
        // 854 obf: f._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_8084 = arg0.field_7384;
        EffectManager.#field_8085 = arg0.js5ResourceProvider;
        EffectManager.#field_8086 = EffectManager.#field_8087 = (
            EffectState as ((arg0: {
                // 854 obf: f._bi
                field_7384: unknown;
                // 854 obf: f._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7384: EffectManager.#field_8084,
            js5ResourceProvider: EffectManager.#field_8085
        });
        EffectManager.#field_8087.method_5665();
    }
}
