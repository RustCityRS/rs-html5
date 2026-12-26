import { EffectList } from './EffectList';

// 855 obf: bootstrap.vr.a
// 855 obf: bootstrap.vr
export class EffectListPool {
    // 855 obf: bootstrap.vr.b
    static #field_4850 = {
        // 855 obf: bootstrap.vr.data
        data: new Array<EffectList>(),
        // 855 obf: bootstrap.vr.size
        size: 0,
        // 855 obf: bootstrap.vr._cwc
        field_1: 0
    };

    private constructor() {}

    // 855 obf: bootstrap.vr._bg
    static method_1(arg0?: unknown): void {
        EffectListPool.#field_4850 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 855 obf: bootstrap.vr._jvq
    static resetPool(): void {
        EffectListPool.#field_4850 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 855 obf: bootstrap.vr._mnk
    static method_554(): void {
        EffectListPool.#field_4850.field_1 = 0;
    }

    // 855 obf: bootstrap.vr._mnm
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4850.field_1 < EffectListPool.#field_4850.size) {
            return EffectListPool.#field_4850.data[EffectListPool.#field_4850.field_1++];
        }
        EffectListPool.#field_4850.data[EffectListPool.#field_4850.size++] = new EffectList();
        return EffectListPool.#field_4850.data[EffectListPool.#field_4850.field_1++];
    }
}
