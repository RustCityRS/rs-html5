import { EffectList } from './EffectList';

// 822 obf: bootstrap.mc.b
// 822 obf: bootstrap.mc
export class EffectListPool {
    // 822 obf: bootstrap.mc.a
    static #field_4832 = {
        // 822 obf: bootstrap.mc.data
        data: new Array<EffectList>(),
        // 822 obf: bootstrap.mc.size
        size: 0,
        // 822 obf: bootstrap.mc._cwg
        field_1: 0
    };

    private constructor() {}

    // 822 obf: bootstrap.mc._bg
    static method_1(arg0?: unknown): void {
        EffectListPool.#field_4832 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 822 obf: bootstrap.mc._jrx
    static resetPool(): void {
        EffectListPool.#field_4832 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 822 obf: bootstrap.mc._mil
    static method_297(): void {
        EffectListPool.#field_4832.field_1 = 0;
    }

    // 822 obf: bootstrap.mc._mio
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4832.field_1 < EffectListPool.#field_4832.size) {
            return EffectListPool.#field_4832.data[EffectListPool.#field_4832.field_1++];
        }
        EffectListPool.#field_4832.data[EffectListPool.#field_4832.size++] = new EffectList();
        return EffectListPool.#field_4832.data[EffectListPool.#field_4832.field_1++];
    }
}
