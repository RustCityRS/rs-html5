import { EffectList } from './EffectList';

// 831 obf: bootstrap.bet.a
// 831 obf: bootstrap.bet
export class EffectListPool {
    // 831 obf: bootstrap.bet.b
    static #field_4733 = {
        // 831 obf: bootstrap.bet.data
        data: new Array<EffectList>(),
        // 831 obf: bootstrap.bet.size
        size: 0,
        // 831 obf: bootstrap.bet._cwo
        field_58: 0
    };

    private constructor() {}

    // 831 obf: bootstrap.bet._bg
    static method_21(arg0?: unknown): void {
        EffectListPool.#field_4733 = {
            data: new Array<EffectList>(),
            size: 0,
            field_58: 0
        };
    }

    // 831 obf: bootstrap.bet._jxq
    static resetPool(): void {
        EffectListPool.#field_4733 = {
            data: new Array<EffectList>(),
            size: 0,
            field_58: 0
        };
    }

    // 831 obf: bootstrap.bet._mok
    static method_458(): void {
        EffectListPool.#field_4733.field_58 = 0;
    }

    // 831 obf: bootstrap.bet._mom
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4733.field_58 < EffectListPool.#field_4733.size) {
            return EffectListPool.#field_4733.data[EffectListPool.#field_4733.field_58++];
        }
        EffectListPool.#field_4733.data[EffectListPool.#field_4733.size++] = new EffectList();
        return EffectListPool.#field_4733.data[EffectListPool.#field_4733.field_58++];
    }
}
