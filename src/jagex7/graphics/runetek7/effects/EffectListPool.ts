import { EffectList } from './EffectList';

// 858 obf: bootstrap.can.b
// 858 obf: bootstrap.can
export class EffectListPool {
    // 858 obf: bootstrap.can.a
    static #field_2965 = {
        // 858 obf: bootstrap.can.data
        data: new Array<EffectList>(),
        // 858 obf: bootstrap.can.size
        size: 0,
        // 858 obf: bootstrap.can._cww
        poolSize: 0
    };

    private constructor() {}

    // 858 obf: bootstrap.can._bf
    static method_7(arg0?: unknown): void {
        EffectListPool.#field_2965 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: bootstrap.can._jvz
    static resetPool(): void {
        EffectListPool.#field_2965 = {
            data: new Array<EffectList>(),
            size: 0,
            poolSize: 0
        };
    }

    // 858 obf: bootstrap.can._mna
    static clearPool(): void {
        EffectListPool.#field_2965.poolSize = 0;
    }

    // 858 obf: bootstrap.can._mnb
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_2965.poolSize < EffectListPool.#field_2965.size) {
            return EffectListPool.#field_2965.data[EffectListPool.#field_2965.poolSize++];
        }
        EffectListPool.#field_2965.data[EffectListPool.#field_2965.size++] = new EffectList();
        return EffectListPool.#field_2965.data[EffectListPool.#field_2965.poolSize++];
    }
}
