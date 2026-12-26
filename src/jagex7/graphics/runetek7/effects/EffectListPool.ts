import { EffectList } from './EffectList';

// 789 obf: bootstrap.ps.b
// 789 obf: bootstrap.ps
export class EffectListPool {
    // 789 obf: bootstrap.ps.a
    static #field_4860 = {
        // 789 obf: bootstrap.ps.data
        data: new Array<EffectList>(),
        // 789 obf: bootstrap.ps.size
        size: 0,
        // 789 obf: bootstrap.ps._cvm
        field_63: 0
    };

    private constructor() {}

    // 789 obf: bootstrap.ps._bi
    static method_27(arg0?: unknown): void {
        EffectListPool.#field_4860 = {
            data: new Array<EffectList>(),
            size: 0,
            field_63: 0
        };
    }

    // 789 obf: bootstrap.ps._jnd
    static resetPool(): void {
        EffectListPool.#field_4860 = {
            data: new Array<EffectList>(),
            size: 0,
            field_63: 0
        };
    }

    // 789 obf: bootstrap.ps._mdi
    static method_578(): void {
        EffectListPool.#field_4860.field_63 = 0;
    }

    // 789 obf: bootstrap.ps._mdk
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4860.field_63 < EffectListPool.#field_4860.size) {
            return EffectListPool.#field_4860.data[EffectListPool.#field_4860.field_63++];
        }
        EffectListPool.#field_4860.data[EffectListPool.#field_4860.size++] = new EffectList();
        return EffectListPool.#field_4860.data[EffectListPool.#field_4860.field_63++];
    }
}
