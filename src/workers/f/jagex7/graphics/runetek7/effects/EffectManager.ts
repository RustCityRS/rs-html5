import { EffectState } from './EffectState';

// 858 obf: f.dib.d
// 858 obf: f.dib
export class EffectManager {
    // 858 obf: f.dib.e
    static #field_6360: unknown;

    // 858 obf: f.dib.c
    static #field_6361: unknown;

    // 858 obf: f.dib.a
    static #field_6362: EffectState | null = null;

    // 858 obf: f.dib.b
    static #field_6363: EffectState | null = null;

    private constructor() {}

    // 858 obf: f.dib._ba
    static method_4530(): EffectState | null {
        return EffectManager.#field_6362;
    }

    // 858 obf: f.dib._bc
    static getEffectState(): { method_4475: () => void; method_4474: () => void } | null {
        return EffectManager.#field_6363;
    }

    // 858 obf: f.dib._be
    static method_4531(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_6363) {
            EffectManager.#field_6363!.method_4475();
            EffectManager.#field_6363 = arg0;
            EffectManager.#field_6363.method_4474();
        }
    }

    // 858 obf: f.dib._bg
    static init(arg0: {
        // 858 obf: f._bi
        field_5656: unknown;
        // 858 obf: f._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_6360 = arg0.field_5656;
        EffectManager.#field_6361 = arg0.js5ResourceProvider;
        EffectManager.#field_6362 = EffectManager.#field_6363 = (
            EffectState as ((arg0: {
                // 858 obf: f._bi
                field_5656: unknown;
                // 858 obf: f._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_5656: EffectManager.#field_6360,
            js5ResourceProvider: EffectManager.#field_6361
        });
        EffectManager.#field_6363.method_4474();
    }
}
