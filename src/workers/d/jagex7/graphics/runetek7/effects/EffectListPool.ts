import { EffectList } from './EffectList';

// 831 obf: d.duy.b
// 831 obf: d.duy
export class EffectListPool {
    // 831 obf: d.duy.a
    static #field_8325 = {
        // 831 obf: d.duy.data
        data: new Array<EffectList>(),
        // 831 obf: d.duy.size
        size: 0,
        // 831 obf: d.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 831 obf: d.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_8325 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 831 obf: d.duy._jl
    static resetPool(): void {
        EffectListPool.#field_8325 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 831 obf: d.duy._jn
    static clearPool(): void {
        EffectListPool.#field_8325.poolSize = 0;
    }

    // 831 obf: d.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_8325.poolSize < EffectListPool.#field_8325.size) {
            return EffectListPool.#field_8325.data[EffectListPool.#field_8325.poolSize++];
        }
        EffectListPool.#field_8325.data[EffectListPool.#field_8325.size++] = new EffectList();
        return EffectListPool.#field_8325.data[EffectListPool.#field_8325.poolSize++];
    }
}
