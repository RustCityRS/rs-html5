import { EffectList } from './EffectList';

// 858 obf: g.ewy.b
// 858 obf: g.ewy
export class EffectListPool {
    // 858 obf: g.ewy.a
    static #field_7887 = {
        // 858 obf: g.ewy.data
        data: new Array<EffectList>(),
        // 858 obf: g.ewy.size
        size: 0,
        // 858 obf: g.ewy._ji
        poolSize: 0
    };

    private constructor() {}

    // 858 obf: g.ewy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_7887 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: g.ewy._jl
    static resetPool(): void {
        EffectListPool.#field_7887 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: g.ewy._jn
    static clearPool(): void {
        EffectListPool.#field_7887.poolSize = 0;
    }

    // 858 obf: g.ewy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_7887.poolSize < EffectListPool.#field_7887.size) {
            return EffectListPool.#field_7887.data[EffectListPool.#field_7887.poolSize++];
        }
        EffectListPool.#field_7887.data[EffectListPool.#field_7887.size++] = new EffectList();
        return EffectListPool.#field_7887.data[EffectListPool.#field_7887.poolSize++];
    }
}
