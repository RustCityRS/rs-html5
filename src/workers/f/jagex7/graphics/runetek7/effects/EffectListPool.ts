import { EffectList } from './EffectList';

// 858 obf: f.duy.b
// 858 obf: f.duy
export class EffectListPool {
    // 858 obf: f.duy.a
    static #field_6537 = {
        // 858 obf: f.duy.data
        data: new Array<EffectList>(),
        // 858 obf: f.duy.size
        size: 0,
        // 858 obf: f.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 858 obf: f.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_6537 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: f.duy._jl
    static resetPool(): void {
        EffectListPool.#field_6537 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: f.duy._jn
    static clearPool(): void {
        EffectListPool.#field_6537.poolSize = 0;
    }

    // 858 obf: f.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_6537.poolSize < EffectListPool.#field_6537.size) {
            return EffectListPool.#field_6537.data[EffectListPool.#field_6537.poolSize++];
        }
        EffectListPool.#field_6537.data[EffectListPool.#field_6537.size++] = new EffectList();
        return EffectListPool.#field_6537.data[EffectListPool.#field_6537.poolSize++];
    }
}
