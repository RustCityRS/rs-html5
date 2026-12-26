import { EffectList } from './EffectList';

// 780 obf: e.duy.b
// 780 obf: e.duy
export class EffectListPool {
    // 780 obf: e.duy.a
    static #field_7917 = {
        // 780 obf: e.duy.data
        data: new Array<EffectList>(),
        // 780 obf: e.duy.size
        size: 0,
        // 780 obf: e.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 780 obf: e.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_7917 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 780 obf: e.duy._jl
    static resetPool(): void {
        EffectListPool.#field_7917 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 780 obf: e.duy._jn
    static clearPool(): void {
        EffectListPool.#field_7917.poolSize = 0;
    }

    // 780 obf: e.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_7917.poolSize < EffectListPool.#field_7917.size) {
            return EffectListPool.#field_7917.data[EffectListPool.#field_7917.poolSize++];
        }
        EffectListPool.#field_7917.data[EffectListPool.#field_7917.size++] = new EffectList();
        return EffectListPool.#field_7917.data[EffectListPool.#field_7917.poolSize++];
    }
}
