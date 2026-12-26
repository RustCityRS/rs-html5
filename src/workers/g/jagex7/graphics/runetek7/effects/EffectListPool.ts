import { EffectList } from './EffectList';

// 854 obf: g.ewy.b
// 854 obf: g.ewy
export class EffectListPool {
    // 854 obf: g.ewy.a
    static #field_9609 = {
        // 854 obf: g.ewy.data
        data: new Array<EffectList>(),
        // 854 obf: g.ewy.size
        size: 0,
        // 854 obf: g.ewy._ji
        poolSize: 0
    };

    private constructor() {}

    // 854 obf: g.ewy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_9609 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 854 obf: g.ewy._jl
    static resetPool(): void {
        EffectListPool.#field_9609 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 854 obf: g.ewy._jn
    static clearPool(): void {
        EffectListPool.#field_9609.poolSize = 0;
    }

    // 854 obf: g.ewy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_9609.poolSize < EffectListPool.#field_9609.size) {
            return EffectListPool.#field_9609.data[EffectListPool.#field_9609.poolSize++];
        }
        EffectListPool.#field_9609.data[EffectListPool.#field_9609.size++] = new EffectList();
        return EffectListPool.#field_9609.data[EffectListPool.#field_9609.poolSize++];
    }
}
