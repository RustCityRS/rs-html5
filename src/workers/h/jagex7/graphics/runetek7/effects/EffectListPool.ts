import { EffectList } from './EffectList';

// 855 obf: h.ewy.b
// 855 obf: h.ewy
export class EffectListPool {
    // 855 obf: h.ewy.a
    static #field_9603 = {
        // 855 obf: h.ewy.data
        data: new Array<EffectList>(),
        // 855 obf: h.ewy.size
        size: 0,
        // 855 obf: h.ewy._ji
        poolSize: 0
    };

    private constructor() {}

    // 855 obf: h.ewy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_9603 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 855 obf: h.ewy._jl
    static resetPool(): void {
        EffectListPool.#field_9603 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 855 obf: h.ewy._jn
    static clearPool(): void {
        EffectListPool.#field_9603.poolSize = 0;
    }

    // 855 obf: h.ewy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_9603.poolSize < EffectListPool.#field_9603.size) {
            return EffectListPool.#field_9603.data[EffectListPool.#field_9603.poolSize++];
        }
        EffectListPool.#field_9603.data[EffectListPool.#field_9603.size++] = new EffectList();
        return EffectListPool.#field_9603.data[EffectListPool.#field_9603.poolSize++];
    }
}
