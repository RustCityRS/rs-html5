import { EffectState } from './EffectState';

// 780 obf: bootstrap.biq.f
// 780 obf: bootstrap.biq
export class EffectManager {
    // 780 obf: bootstrap.biq.e
    static #field_4736: unknown;

    // 780 obf: bootstrap.biq.b
    static #field_4737: unknown;

    // 780 obf: bootstrap.biq.a
    static #field_4738: EffectState | null = null;

    // 780 obf: bootstrap.biq.d
    static #field_4739: EffectState | null = null;

    private constructor() {}

    // 780 obf: bootstrap.biq._bd
    static method_888(): EffectState | null {
        return EffectManager.#field_4738;
    }

    // 780 obf: bootstrap.biq._bf
    static method_889(): EffectState | null {
        return EffectManager.#field_4739;
    }

    // 780 obf: bootstrap.biq._bh
    static method_890(arg0: EffectState): void {
        if (arg0 !== EffectManager.#field_4739) {
            EffectManager.#field_4739!.method_722();
            EffectManager.#field_4739 = arg0;
            EffectManager.#field_4739.method_721();
        }
    }

    // 780 obf: bootstrap.biq._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._bk
        field_266: unknown;
        // 780 obf: bootstrap._bo
        js5ResourceProvider: unknown;
    }): void {
        EffectManager.#field_4736 = arg0.field_266;
        EffectManager.#field_4737 = arg0.js5ResourceProvider;
        EffectManager.#field_4738 = EffectManager.#field_4739 = (
            EffectState as ((arg0: {
                // 780 obf: bootstrap._bk
                field_266: unknown;
                // 780 obf: bootstrap._bo
                js5ResourceProvider: unknown;
            }) => EffectState) &
                typeof EffectState
        )({
            field_266: EffectManager.#field_4736,
            js5ResourceProvider: EffectManager.#field_4737
        });
        EffectManager.#field_4739.method_721();
    }
}
