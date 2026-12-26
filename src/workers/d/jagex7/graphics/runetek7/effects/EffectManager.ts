import { EffectState } from './EffectState';

// 831 obf: d.dib.d
// 831 obf: d.dib
export class EffectManager {
    // 831 obf: d.dib.e
    static #field_8148: unknown;

    // 831 obf: d.dib.c
    static #field_8149: unknown;

    // 831 obf: d.dib.a
    static #field_8150: EffectState | null = null;

    // 831 obf: d.dib.b
    static #field_8151: EffectState | null = null;

    private constructor() {}

    // 831 obf: d.dib._ba
    static method_5710(): EffectState | null {
        return EffectManager.#field_8150;
    }

    // 831 obf: d.dib._bc
    static getEffectState(): { method_5655: () => void; method_5654: () => void } | null {
        return EffectManager.#field_8151;
    }

    // 831 obf: d.dib._be
    static method_5711(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_8151) {
            EffectManager.#field_8151!.method_5655();
            EffectManager.#field_8151 = arg0;
            EffectManager.#field_8151.method_5654();
        }
    }

    // 831 obf: d.dib._bg
    static init(arg0: {
        // 831 obf: d._bi
        field_7452: unknown;
        // 831 obf: d._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_8148 = arg0.field_7452;
        EffectManager.#field_8149 = arg0.js5ResourceProvider;
        EffectManager.#field_8150 = EffectManager.#field_8151 = (
            EffectState as ((arg0: {
                // 831 obf: d._bi
                field_7452: unknown;
                // 831 obf: d._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7452: EffectManager.#field_8148,
            js5ResourceProvider: EffectManager.#field_8149
        });
        EffectManager.#field_8151.method_5654();
    }
}
