import { EffectState } from './EffectState';

// 822 obf: e.dib.d
// 822 obf: e.dib
export class EffectManager {
    // 822 obf: e.dib.e
    static #field_8104: unknown;

    // 822 obf: e.dib.c
    static #field_8105: unknown;

    // 822 obf: e.dib.a
    static #field_8106: EffectState | null = null;

    // 822 obf: e.dib.b
    static #field_8107: EffectState | null = null;

    private constructor() {}

    // 822 obf: e.dib._ba
    static method_5733(): EffectState | null {
        return EffectManager.#field_8106;
    }

    // 822 obf: e.dib._bc
    static getEffectState(): { method_5678: () => void; method_5677: () => void } | null {
        return EffectManager.#field_8107;
    }

    // 822 obf: e.dib._be
    static method_5734(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_8107) {
            EffectManager.#field_8107!.method_5678();
            EffectManager.#field_8107 = arg0;
            EffectManager.#field_8107.method_5677();
        }
    }

    // 822 obf: e.dib._bg
    static init(arg0: {
        // 822 obf: e._bi
        field_7407: unknown;
        // 822 obf: e._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_8104 = arg0.field_7407;
        EffectManager.#field_8105 = arg0.js5ResourceProvider;
        EffectManager.#field_8106 = EffectManager.#field_8107 = (
            EffectState as ((arg0: {
                // 822 obf: e._bi
                field_7407: unknown;
                // 822 obf: e._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7407: EffectManager.#field_8104,
            js5ResourceProvider: EffectManager.#field_8105
        });
        EffectManager.#field_8107.method_5677();
    }
}
