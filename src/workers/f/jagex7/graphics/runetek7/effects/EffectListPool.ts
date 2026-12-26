import { EffectList } from './EffectList';

// 855 obf: f.duy.b
// 855 obf: f.duy
export class EffectListPool {
    // 855 obf: f.duy.a
    static #field_8253 = {
        // 855 obf: f.duy.data
        data: new Array<EffectList>(),
        // 855 obf: f.duy.size
        size: 0,
        // 855 obf: f.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 855 obf: f.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_8253 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 855 obf: f.duy._jl
    static resetPool(): void {
        EffectListPool.#field_8253 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 855 obf: f.duy._jn
    static clearPool(): void {
        EffectListPool.#field_8253.poolSize = 0;
    }

    // 855 obf: f.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_8253.poolSize < EffectListPool.#field_8253.size) {
            return EffectListPool.#field_8253.data[EffectListPool.#field_8253.poolSize++];
        }
        EffectListPool.#field_8253.data[EffectListPool.#field_8253.size++] = new EffectList();
        return EffectListPool.#field_8253.data[EffectListPool.#field_8253.poolSize++];
    }
}
