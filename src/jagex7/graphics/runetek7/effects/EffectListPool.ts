import { EffectList } from './EffectList';

// 854 obf: bootstrap.ei.b
// 854 obf: bootstrap.ei
export class EffectListPool {
    // 854 obf: bootstrap.ei.a
    static #field_4794 = {
        // 854 obf: bootstrap.ei.data
        data: new Array<EffectList>(),
        // 854 obf: bootstrap.ei.size
        size: 0,
        // 854 obf: bootstrap.ei._cwk
        field_1: 0
    };

    private constructor() {}

    // 854 obf: bootstrap.ei._bg
    static method_1(arg0?: unknown): void {
        EffectListPool.#field_4794 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 854 obf: bootstrap.ei._jvh
    static resetPool(): void {
        EffectListPool.#field_4794 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 854 obf: bootstrap.ei._mna
    static method_605(): void {
        EffectListPool.#field_4794.field_1 = 0;
    }

    // 854 obf: bootstrap.ei._mnc
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4794.field_1 < EffectListPool.#field_4794.size) {
            return EffectListPool.#field_4794.data[EffectListPool.#field_4794.field_1++];
        }
        EffectListPool.#field_4794.data[EffectListPool.#field_4794.size++] = new EffectList();
        return EffectListPool.#field_4794.data[EffectListPool.#field_4794.field_1++];
    }
}
