import { EffectList } from './EffectList';

// 783 obf: g.ewy.b
// 783 obf: g.ewy
export class EffectListPool {
    // 783 obf: g.ewy.a
    static #field_9290 = {
        // 783 obf: g.ewy.data
        data: new Array<EffectList>(),
        // 783 obf: g.ewy.size
        size: 0,
        // 783 obf: g.ewy._ji
        poolSize: 0
    };

    private constructor() {}

    // 783 obf: g.ewy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_9290 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 783 obf: g.ewy._jl
    static resetPool(): void {
        EffectListPool.#field_9290 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 783 obf: g.ewy._jn
    static clearPool(): void {
        EffectListPool.#field_9290.poolSize = 0;
    }

    // 783 obf: g.ewy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_9290.poolSize < EffectListPool.#field_9290.size) {
            return EffectListPool.#field_9290.data[EffectListPool.#field_9290.poolSize++];
        }
        EffectListPool.#field_9290.data[EffectListPool.#field_9290.size++] = new EffectList();
        return EffectListPool.#field_9290.data[EffectListPool.#field_9290.poolSize++];
    }
}
