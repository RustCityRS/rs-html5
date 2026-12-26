import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 780 obf: g.eoc.a
// 780 obf: g.eoc
export class ShadowQuality {
    private constructor() {}

    // 780 obf: g.eoc._qk
    static readonly LOW: number = 0;

    // 780 obf: g.eoc._evd
    static readonly field_8387: number = 1;

    // 780 obf: g.eoc._qn
    static readonly HIGH: number = 2;

    // 780 obf: g.eoc._evf
    static readonly MAX: number = 3;

    // 780 obf: g.eoc._evg
    static method_6211(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8323);
        } else if (selector === this.field_8387) {
            arg0.enable(EffectType.field_8324);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8325);
        } else {
            arg0.enable(EffectType.field_8324);
        }
    }
}
