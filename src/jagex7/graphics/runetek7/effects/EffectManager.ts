import { EffectState } from './EffectState';

// 831 obf: bootstrap.bvm.c
// 831 obf: bootstrap.bvm
export class EffectManager {
    // Candidate method: _bg = init
    // 831 obf: bootstrap.bvm.e
    static #field_4846: unknown;

    // 831 obf: bootstrap.bvm.d
    static #field_4847: unknown;

    // 831 obf: bootstrap.bvm.a
    static #field_4848: EffectState | null = null;

    // 831 obf: bootstrap.bvm.b
    static #field_4849: EffectState | null = null;

    private constructor() {}

    // 831 obf: bootstrap.bvm._ba
    static method_757(): EffectState | null {
        return EffectManager.#field_4848;
    }

    // 831 obf: bootstrap.bvm._bd
    static method_758(): EffectState | null {
        return EffectManager.#field_4849;
    }

    // 831 obf: bootstrap.bvm._bf
    static method_759(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4849) {
            EffectManager.#field_4849!.method_584();
            EffectManager.#field_4849 = arg0;
            EffectManager.#field_4849.method_583();
        }
    }

    // 831 obf: bootstrap.bvm._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._bh
        field_936: unknown;
        // 831 obf: bootstrap._bi
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4846 = arg0.field_936;
        EffectManager.#field_4847 = arg0.js5ResourceProvider;
        EffectManager.#field_4848 = EffectManager.#field_4849 = (
            EffectState as ((arg0: {
                // 831 obf: bootstrap._bh
                field_936: unknown;
                // 831 obf: bootstrap._bi
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_936: EffectManager.#field_4846,
            js5ResourceProvider: EffectManager.#field_4847
        });
        EffectManager.#field_4849.method_583();
    }
}
