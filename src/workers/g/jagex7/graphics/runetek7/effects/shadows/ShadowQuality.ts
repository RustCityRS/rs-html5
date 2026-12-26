import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 854 obf: g.eoc.a
// 854 obf: g.eoc
export class ShadowQuality {
    private constructor() {}

    // 854 obf: g.eoc._qk
    static readonly LOW: number = 0;

    // 854 obf: g.eoc._evd
    static readonly field_8729: number = 1;

    // 854 obf: g.eoc._qn
    static readonly HIGH: number = 2;

    // 854 obf: g.eoc._evf
    static readonly MAX: number = 3;

    // 854 obf: g.eoc._evg
    static method_6461(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8666);
        } else if (selector === this.field_8729) {
            arg0.enable(EffectType.field_8667);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8668);
        } else {
            arg0.enable(EffectType.field_8667);
        }
    }
}
