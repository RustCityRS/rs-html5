import { EffectState } from './EffectState';

// 854 obf: g.fij.d
// 854 obf: g.fij
export class EffectManager {
    // 854 obf: g.fij.e
    static #field_9489: unknown;

    // 854 obf: g.fij.c
    static #field_9490: unknown;

    // 854 obf: g.fij.a
    static #field_9491: EffectState | null = null;

    // 854 obf: g.fij.b
    static #field_9492: EffectState | null = null;

    private constructor() {}

    // 854 obf: g.fij._ba
    static method_6670(): EffectState | null {
        return EffectManager.#field_9491;
    }

    // 854 obf: g.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9492;
    }

    // 854 obf: g.fij._be
    static method_6671(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9492) {
            EffectManager.#field_9492!.method_6655();
            EffectManager.#field_9492 = arg0;
            EffectManager.#field_9492.method_6654();
        }
    }

    // 854 obf: g.fij._bg
    static init(arg0: {
        // 854 obf: g._bi
        field_8704: unknown;
        // 854 obf: g._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9489 = arg0.field_8704;
        EffectManager.#field_9490 = arg0.js5ResourceProvider;
        EffectManager.#field_9491 = EffectManager.#field_9492 = (
            EffectState as ((arg0: {
                // 854 obf: g._bi
                field_8704: unknown;
                // 854 obf: g._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8704: EffectManager.#field_9489,
            js5ResourceProvider: EffectManager.#field_9490
        });
        EffectManager.#field_9492.method_6654();
    }
}
