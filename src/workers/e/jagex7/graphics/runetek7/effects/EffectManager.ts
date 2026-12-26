import { EffectState } from './EffectState';

// 780 obf: e.dib.d
// 780 obf: e.dib
export class EffectManager {
    // 780 obf: e.dib.e
    static #field_7740: unknown;

    // 780 obf: e.dib.c
    static #field_7741: unknown;

    // 780 obf: e.dib.a
    static #field_7742: EffectState | null = null;

    // 780 obf: e.dib.b
    static #field_7743: EffectState | null = null;

    private constructor() {}

    // 780 obf: e.dib._ba
    static method_5469(): EffectState | null {
        return EffectManager.#field_7742;
    }

    // 780 obf: e.dib._bc
    static getEffectState(): { method_5414: () => void; method_5413: () => void } | null {
        return EffectManager.#field_7743;
    }

    // 780 obf: e.dib._be
    static method_5470(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_7743) {
            EffectManager.#field_7743!.method_5414();
            EffectManager.#field_7743 = arg0;
            EffectManager.#field_7743.method_5413();
        }
    }

    // 780 obf: e.dib._bg
    static init(arg0: {
        // 780 obf: e._bi
        field_7040: unknown;
        // 780 obf: e._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_7740 = arg0.field_7040;
        EffectManager.#field_7741 = arg0.js5ResourceProvider;
        EffectManager.#field_7742 = EffectManager.#field_7743 = (
            EffectState as ((arg0: {
                // 780 obf: e._bi
                field_7040: unknown;
                // 780 obf: e._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7040: EffectManager.#field_7740,
            js5ResourceProvider: EffectManager.#field_7741
        });
        EffectManager.#field_7743.method_5413();
    }
}
