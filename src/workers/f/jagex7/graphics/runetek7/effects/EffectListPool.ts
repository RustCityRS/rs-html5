import { EffectList } from './EffectList';

// 831 obf: f.ewy.b
// 831 obf: f.ewy
export class EffectListPool {
    // 831 obf: f.ewy.a
    static #field_9673 = {
        // 831 obf: f.ewy.data
        data: new Array<EffectList>(),
        // 831 obf: f.ewy.size
        size: 0,
        // 831 obf: f.ewy._ji
        poolSize: 0
    };

    private constructor() {}

    // 831 obf: f.ewy._bg
    static init(arg0?: unknown): void {
        EffectListPool.#field_9673 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 831 obf: f.ewy._jl
    static resetPool(): void {
        EffectListPool.#field_9673 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 831 obf: f.ewy._jn
    static clearPool(): void {
        EffectListPool.#field_9673.poolSize = 0;
    }

    // 831 obf: f.ewy._jp
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_9673.poolSize < EffectListPool.#field_9673.size) {
            return EffectListPool.#field_9673.data[EffectListPool.#field_9673.poolSize++];
        }
        EffectListPool.#field_9673.data[EffectListPool.#field_9673.size++] = new EffectList();
        return EffectListPool.#field_9673.data[EffectListPool.#field_9673.poolSize++];
    }
}
