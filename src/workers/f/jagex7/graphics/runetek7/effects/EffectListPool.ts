import { EffectList } from './EffectList';

// 854 obf: f.duy.b
// 854 obf: f.duy
export class EffectListPool {
    // 854 obf: f.duy.a
    static #field_8261 = {
        // 854 obf: f.duy.data
        data: new Array<EffectList>(),
        // 854 obf: f.duy.size
        size: 0,
        // 854 obf: f.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 854 obf: f.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_8261 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 854 obf: f.duy._jl
    static resetPool(): void {
        EffectListPool.#field_8261 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 854 obf: f.duy._jn
    static clearPool(): void {
        EffectListPool.#field_8261.poolSize = 0;
    }

    // 854 obf: f.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_8261.poolSize < EffectListPool.#field_8261.size) {
            return EffectListPool.#field_8261.data[EffectListPool.#field_8261.poolSize++];
        }
        EffectListPool.#field_8261.data[EffectListPool.#field_8261.size++] = new EffectList();
        return EffectListPool.#field_8261.data[EffectListPool.#field_8261.poolSize++];
    }
}
