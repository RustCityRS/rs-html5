import { EffectState } from './EffectState';

// 783 obf: bootstrap.bop.d
// 783 obf: bootstrap.bop
export class EffectManager {
    // 783 obf: bootstrap.bop.f
    static #field_4738: unknown;

    // 783 obf: bootstrap.bop.e
    static #field_4739: unknown;

    // 783 obf: bootstrap.bop.a
    static #field_4740: EffectState | null = null;

    // 783 obf: bootstrap.bop.c
    static #field_4741: EffectState | null = null;

    private constructor() {}

    // 783 obf: bootstrap.bop._bc
    static method_1054(): EffectState | null {
        return EffectManager.#field_4740;
    }

    // 783 obf: bootstrap.bop._bd
    static method_1055(): EffectState | null {
        return EffectManager.#field_4741;
    }

    // 783 obf: bootstrap.bop._bf
    static method_1056(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4741) {
            EffectManager.#field_4741!.method_1041();
            EffectManager.#field_4741 = arg0;
            EffectManager.#field_4741.method_1040();
        }
    }

    // 783 obf: bootstrap.bop._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._bh
        field_159: unknown;
        // 783 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4738 = arg0.field_159;
        EffectManager.#field_4739 = arg0.js5ResourceProvider;
        EffectManager.#field_4740 = EffectManager.#field_4741 = (
            EffectState as ((arg0: {
                // 783 obf: bootstrap._bh
                field_159: unknown;
                // 783 obf: bootstrap._bi
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_159: EffectManager.#field_4738,
            js5ResourceProvider: EffectManager.#field_4739
        });
        EffectManager.#field_4741.method_1040();
    }
}
