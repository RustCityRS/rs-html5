import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 855 obf: h.eoc.a
// 855 obf: h.eoc
export class ShadowQuality {
    private constructor() {}

    // 855 obf: h.eoc._qk
    static readonly LOW: number = 0;

    // 855 obf: h.eoc._evd
    static readonly field_8723: number = 1;

    // 855 obf: h.eoc._qn
    static readonly HIGH: number = 2;

    // 855 obf: h.eoc._evf
    static readonly MAX: number = 3;

    // 855 obf: h.eoc._evg
    static method_6466(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8659);
        } else if (selector === this.field_8723) {
            arg0.enable(EffectType.field_8660);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8661);
        } else {
            arg0.enable(EffectType.field_8660);
        }
    }
}
