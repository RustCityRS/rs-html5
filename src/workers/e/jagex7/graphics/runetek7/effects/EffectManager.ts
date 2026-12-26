import { EffectState } from './EffectState';

// 789 obf: e.dib.d
// 789 obf: e.dib
export class EffectManager {
    // 789 obf: e.dib.e
    static #field_7877: unknown;

    // 789 obf: e.dib.c
    static #field_7878: unknown;

    // 789 obf: e.dib.a
    static #field_7879: EffectState | null = null;

    // 789 obf: e.dib.b
    static #field_7880: EffectState | null = null;

    private constructor() {}

    // 789 obf: e.dib._ba
    static method_5582(): EffectState | null {
        return EffectManager.#field_7879;
    }

    // 789 obf: e.dib._bc
    static getEffectState(): { method_5527: () => void; method_5526: () => void } | null {
        return EffectManager.#field_7880;
    }

    // 789 obf: e.dib._be
    static method_5583(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_7880) {
            EffectManager.#field_7880!.method_5527();
            EffectManager.#field_7880 = arg0;
            EffectManager.#field_7880.method_5526();
        }
    }

    // 789 obf: e.dib._bg
    static init(arg0: {
        // 789 obf: e._bi
        field_7184: unknown;
        // 789 obf: e._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_7877 = arg0.field_7184;
        EffectManager.#field_7878 = arg0.js5ResourceProvider;
        EffectManager.#field_7879 = EffectManager.#field_7880 = (
            EffectState as ((arg0: {
                // 789 obf: e._bi
                field_7184: unknown;
                // 789 obf: e._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7184: EffectManager.#field_7877,
            js5ResourceProvider: EffectManager.#field_7878
        });
        EffectManager.#field_7880.method_5526();
    }
}
