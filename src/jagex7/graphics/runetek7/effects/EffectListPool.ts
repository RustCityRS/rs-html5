import { EffectList } from './EffectList';

// 783 obf: bootstrap.pl.b
// 783 obf: bootstrap.pl
export class EffectListPool {
    // 783 obf: bootstrap.pl.a
    static #field_4833 = {
        // 783 obf: bootstrap.pl.data
        data: new Array<EffectList>(),
        // 783 obf: bootstrap.pl.size
        size: 0,
        // 783 obf: bootstrap.pl._cun
        field_1: 0
    };

    private constructor() {}

    // 783 obf: bootstrap.pl._bg
    static method_1(arg0?: unknown): void {
        EffectListPool.#field_4833 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 783 obf: bootstrap.pl._jkx
    static method_329(): void {
        EffectListPool.#field_4833 = {
            data: new Array<EffectList>(),
            size: 0,
            field_1: 0
        };
    }

    // 783 obf: bootstrap.pl._lyj
    static method_1003(): void {
        EffectListPool.#field_4833.field_1 = 0;
    }

    // 783 obf: bootstrap.pl._lyk
    static allocate(arg0?: unknown): EffectList {
        if (EffectListPool.#field_4833.field_1 < EffectListPool.#field_4833.size) {
            return EffectListPool.#field_4833.data[EffectListPool.#field_4833.field_1++];
        }
        EffectListPool.#field_4833.data[EffectListPool.#field_4833.size++] = new EffectList();
        return EffectListPool.#field_4833.data[EffectListPool.#field_4833.field_1++];
    }
}
