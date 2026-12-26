import { EffectList } from './EffectList';

// 783 obf: e.duy.b
// 783 obf: e.duy
export class EffectListPool {
    // 783 obf: e.duy.a
    static #field_7945 = {
        // 783 obf: e.duy.data
        data: new Array<EffectList>(),
        // 783 obf: e.duy.size
        size: 0,
        // 783 obf: e.duy._ji
        poolSize: 0
    };

    private constructor() {}

    // 783 obf: e.duy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_7945 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 783 obf: e.duy._jl
    static resetPool(): void {
        EffectListPool.#field_7945 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 783 obf: e.duy._jn
    static clearPool(): void {
        EffectListPool.#field_7945.poolSize = 0;
    }

    // 783 obf: e.duy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_7945.poolSize < EffectListPool.#field_7945.size) {
            return EffectListPool.#field_7945.data[EffectListPool.#field_7945.poolSize++];
        }
        EffectListPool.#field_7945.data[EffectListPool.#field_7945.size++] = new EffectList();
        return EffectListPool.#field_7945.data[EffectListPool.#field_7945.poolSize++];
    }
}
