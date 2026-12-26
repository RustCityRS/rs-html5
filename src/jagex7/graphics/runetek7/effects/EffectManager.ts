import { EffectState } from './EffectState';

// 854 obf: bootstrap.xj.d
// 854 obf: bootstrap.xj
export class EffectManager {
    // Candidate method: _bg = init
    // 854 obf: bootstrap.xj.e
    static #field_4688: unknown;

    // 854 obf: bootstrap.xj.c
    static #field_4689: unknown;

    // 854 obf: bootstrap.xj.a
    static #field_4690: EffectState | null = null;

    // 854 obf: bootstrap.xj.b
    static #field_4691: EffectState | null = null;

    private constructor() {}

    // 854 obf: bootstrap.xj._ba
    static method_702(): EffectState | null {
        return EffectManager.#field_4690;
    }

    // 854 obf: bootstrap.xj._bc
    static method_703(): EffectState | null {
        return EffectManager.#field_4691;
    }

    // 854 obf: bootstrap.xj._be
    static method_704(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4691) {
            EffectManager.#field_4691!.method_687();
            EffectManager.#field_4691 = arg0;
            EffectManager.#field_4691.method_686();
        }
    }

    // 854 obf: bootstrap.xj._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._bi
        field_261: unknown;
        // 854 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4688 = arg0.field_261;
        EffectManager.#field_4689 = arg0.js5ResourceProvider;
        EffectManager.#field_4690 = EffectManager.#field_4691 = (
            EffectState as ((arg0: {
                // 854 obf: bootstrap._bi
                field_261: unknown;
                // 854 obf: bootstrap._bj
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_261: EffectManager.#field_4688,
            js5ResourceProvider: EffectManager.#field_4689
        });
        EffectManager.#field_4691.method_686();
    }
}
