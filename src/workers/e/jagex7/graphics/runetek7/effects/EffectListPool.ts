import { EffectList } from './EffectList';

// 789 obf: e.duy.b
// 789 obf: e.duy
export class EffectListPool {
    // 789 obf: e.duy.a
    static #field_8054 = {
        // 789 obf: e.duy.data
        data: new Array<EffectList>(),
        // 789 obf: e.duy.size
        size: 0,
        // 789 obf: e.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 789 obf: e.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_8054 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 789 obf: e.duy._jl
    static resetPool(): void {
        EffectListPool.#field_8054 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 789 obf: e.duy._jn
    static clearPool(): void {
        EffectListPool.#field_8054.poolSize = 0;
    }

    // 789 obf: e.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_8054.poolSize < EffectListPool.#field_8054.size) {
            return EffectListPool.#field_8054.data[EffectListPool.#field_8054.poolSize++];
        }
        EffectListPool.#field_8054.data[EffectListPool.#field_8054.size++] = new EffectList();
        return EffectListPool.#field_8054.data[EffectListPool.#field_8054.poolSize++];
    }
}
