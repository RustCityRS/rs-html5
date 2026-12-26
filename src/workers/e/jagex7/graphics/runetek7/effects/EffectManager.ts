import { EffectState } from './EffectState';

// 783 obf: e.dib.d
// 783 obf: e.dib
export class EffectManager {
    // 783 obf: e.dib.e
    static #field_7768: unknown;

    // 783 obf: e.dib.c
    static #field_7769: unknown;

    // 783 obf: e.dib.a
    static #field_7770: EffectState | null = null;

    // 783 obf: e.dib.b
    static #field_7771: EffectState | null = null;

    private constructor() {}

    // 783 obf: e.dib._ba
    static method_5497(): EffectState | null {
        return EffectManager.#field_7770;
    }

    // 783 obf: e.dib._bc
    static getEffectState(): { method_5443: () => void; method_5442: () => void } | null {
        return EffectManager.#field_7771;
    }

    // 783 obf: e.dib._be
    static method_5498(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_7771) {
            EffectManager.#field_7771!.method_5443();
            EffectManager.#field_7771 = arg0;
            EffectManager.#field_7771.method_5442();
        }
    }

    // 783 obf: e.dib._bg
    static init(arg0: {
        // 783 obf: e._bi
        field_7069: unknown;
        // 783 obf: e._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_7768 = arg0.field_7069;
        EffectManager.#field_7769 = arg0.js5ResourceProvider;
        EffectManager.#field_7770 = EffectManager.#field_7771 = (
            EffectState as ((arg0: {
                // 783 obf: e._bi
                field_7069: unknown;
                // 783 obf: e._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_7069: EffectManager.#field_7768,
            js5ResourceProvider: EffectManager.#field_7769
        });
        EffectManager.#field_7771.method_5442();
    }
}
