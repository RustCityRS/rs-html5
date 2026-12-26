import { EffectList } from './EffectList';

// 780 obf: bootstrap.bay.a
// 780 obf: bootstrap.bay
export class EffectListPool {
    // 780 obf: bootstrap.bay.b
    static #field_4251 = {
        // 780 obf: bootstrap.bay.data
        data: new Array<EffectList>(),
        // 780 obf: bootstrap.bay.size
        size: 0,
        // 780 obf: bootstrap.bay._cus
        field_6: 0
    };

    private constructor() {}

    // 780 obf: bootstrap.bay._bi
    static method_7(arg0?: unknown): void {
        EffectListPool.#field_4251 = {
            data: new Array<EffectList>(),
            size: 0,
            field_6: 0
        };
    }

    // 780 obf: bootstrap.bay._jkr
    static method_258(): void {
        EffectListPool.#field_4251 = {
            data: new Array<EffectList>(),
            size: 0,
            field_6: 0
        };
    }

    // 780 obf: bootstrap.bay._lzb
    static method_259(): void {
        EffectListPool.#field_4251.field_6 = 0;
    }

    // 780 obf: bootstrap.bay._lzd
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4251.field_6 < EffectListPool.#field_4251.size) {
            return EffectListPool.#field_4251.data[EffectListPool.#field_4251.field_6++];
        }
        EffectListPool.#field_4251.data[EffectListPool.#field_4251.size++] = new EffectList();
        return EffectListPool.#field_4251.data[EffectListPool.#field_4251.field_6++];
    }
}
