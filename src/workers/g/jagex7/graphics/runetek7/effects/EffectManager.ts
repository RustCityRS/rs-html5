import { EffectState } from './EffectState';

// 783 obf: g.fij.d
// 783 obf: g.fij
export class EffectManager {
    // 783 obf: g.fij.e
    static #field_9170: unknown;

    // 783 obf: g.fij.c
    static #field_9171: unknown;

    // 783 obf: g.fij.a
    static #field_9172: EffectState | null = null;

    // 783 obf: g.fij.b
    static #field_9173: EffectState | null = null;

    private constructor() {}

    // 783 obf: g.fij._ba
    static method_6447(): EffectState | null {
        return EffectManager.#field_9172;
    }

    // 783 obf: g.fij._bc
    static getEffectState(): EffectState | null {
        return EffectManager.#field_9173;
    }

    // 783 obf: g.fij._be
    static method_6448(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_9173) {
            EffectManager.#field_9173!.method_6432();
            EffectManager.#field_9173 = arg0;
            EffectManager.#field_9173.method_6431();
        }
    }

    // 783 obf: g.fij._bg
    static init(arg0: {
        // 783 obf: g._bi
        field_8390: unknown;
        // 783 obf: g._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_9170 = arg0.field_8390;
        EffectManager.#field_9171 = arg0.js5ResourceProvider;
        EffectManager.#field_9172 = EffectManager.#field_9173 = (
            EffectState as ((arg0: {
                // 783 obf: g._bi
                field_8390: unknown;
                // 783 obf: g._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_8390: EffectManager.#field_9170,
            js5ResourceProvider: EffectManager.#field_9171
        });
        EffectManager.#field_9173.method_6431();
    }
}
