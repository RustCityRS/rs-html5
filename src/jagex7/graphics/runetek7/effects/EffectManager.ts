import { EffectState } from './EffectState';

// 789 obf: bootstrap.bpd.e
// 789 obf: bootstrap.bpd
export class EffectManager {
    // Candidate method: _bi = init
    // 789 obf: bootstrap.bpd.d
    static #field_4599: unknown;

    // 789 obf: bootstrap.bpd.c
    static #field_4600: unknown;

    // 789 obf: bootstrap.bpd.a
    static #field_4601: EffectState | null = null;

    // 789 obf: bootstrap.bpd.b
    static #field_4602: EffectState | null = null;

    private constructor() {}

    // 789 obf: bootstrap.bpd._be
    static method_714(): EffectState | null {
        return EffectManager.#field_4601;
    }

    // 789 obf: bootstrap.bpd._bf
    static method_715(): EffectState | null {
        return EffectManager.#field_4602;
    }

    // 789 obf: bootstrap.bpd._bg
    static method_716(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4602) {
            EffectManager.#field_4602!.method_698();
            EffectManager.#field_4602 = arg0;
            EffectManager.#field_4602.method_697();
        }
    }

    // 789 obf: bootstrap.bpd._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._bj
        field_259: unknown;
        // 789 obf: bootstrap._bk
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4599 = arg0.field_259;
        EffectManager.#field_4600 = arg0.js5ResourceProvider;
        EffectManager.#field_4601 = EffectManager.#field_4602 = (
            EffectState as ((arg0: {
                // 789 obf: bootstrap._bj
                field_259: unknown;
                // 789 obf: bootstrap._bk
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_259: EffectManager.#field_4599,
            js5ResourceProvider: EffectManager.#field_4600
        });
        EffectManager.#field_4602.method_697();
    }
}
