import { EffectState } from './EffectState';

// 780 obf: g.fij.d
// 780 obf: g.fij
export class EffectManager {
    // 780 obf: g.fij.e
    static #field_9141: unknown;

    // 780 obf: g.fij.c
    static #field_9142: unknown;

    // 780 obf: g.fij.a
    static #field_9143: EffectState | null = null;

    // 780 obf: g.fij.b
    static #field_9144: EffectState | null = null;

    private constructor() {}

    // 780 obf: g.fij._ba
    static method_6420(): EffectState | null {
        return EffectManager.#field_9143;
    }

    // 780 obf: g.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9144;
    }

    // 780 obf: g.fij._be
    static method_6421(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9144) {
            EffectManager.#field_9144!.method_6405();
            EffectManager.#field_9144 = arg0;
            EffectManager.#field_9144.method_6404();
        }
    }

    // 780 obf: g.fij._bg
    static init(arg0: {
        // 780 obf: g._bi
        field_8362: unknown;
        // 780 obf: g._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9141 = arg0.field_8362;
        EffectManager.#field_9142 = arg0.js5ResourceProvider;
        EffectManager.#field_9143 = EffectManager.#field_9144 = (
            EffectState as ((arg0: {
                // 780 obf: g._bi
                field_8362: unknown;
                // 780 obf: g._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8362: EffectManager.#field_9141,
            js5ResourceProvider: EffectManager.#field_9142
        });
        EffectManager.#field_9144.method_6404();
    }
}
