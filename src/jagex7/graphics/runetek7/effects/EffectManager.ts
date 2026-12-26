import { EffectState } from './EffectState';

// 822 obf: bootstrap.bbg.d
// 822 obf: bootstrap.bbg
export class EffectManager {
    // Candidate method: _bg = init
    // 822 obf: bootstrap.bbg.e
    static #field_4549: unknown;

    // 822 obf: bootstrap.bbg.c
    static #field_4550: unknown;

    // 822 obf: bootstrap.bbg.a
    static #field_4551: EffectState | null = null;

    // 822 obf: bootstrap.bbg.b
    static #field_4552: EffectState | null = null;

    private constructor() {}

    // 822 obf: bootstrap.bbg._ba
    static method_541(): EffectState | null {
        return EffectManager.#field_4551;
    }

    // 822 obf: bootstrap.bbg._bd
    static getEffectState(): EffectState | null {
        return EffectManager.#field_4552;
    }

    // 822 obf: bootstrap.bbg._bf
    static method_542(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4552) {
            EffectManager.#field_4552!.method_525();
            EffectManager.#field_4552 = arg0;
            EffectManager.#field_4552.method_524();
        }
    }

    // 822 obf: bootstrap.bbg._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._bi
        field_236: unknown;
        // 822 obf: bootstrap._bj
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4549 = arg0.field_236;
        EffectManager.#field_4550 = arg0.js5ResourceProvider;
        EffectManager.#field_4551 = EffectManager.#field_4552 = (
            EffectState as ((arg0: {
                // 822 obf: bootstrap._bi
                field_236: unknown;
                // 822 obf: bootstrap._bj
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_236: EffectManager.#field_4549,
            js5ResourceProvider: EffectManager.#field_4550
        });
        EffectManager.#field_4552.method_524();
    }
}
