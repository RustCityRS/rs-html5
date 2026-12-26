import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 858 obf: g.eoc.a
// 858 obf: g.eoc
export class ShadowQuality {
    private constructor() {}

    // 858 obf: g.eoc._qk
    static readonly LOW: number = 0;

    // 858 obf: g.eoc._evd
    static readonly field_7007: number = 1;

    // 858 obf: g.eoc._qn
    static readonly HIGH: number = 2;

    // 858 obf: g.eoc._evf
    static readonly MAX: number = 3;

    // 858 obf: g.eoc._evg
    static method_5278(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_6943);
        } else if (selector === this.field_7007) {
            arg0.enable(EffectType.field_6944);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_6945);
        } else {
            arg0.enable(EffectType.field_6944);
        }
    }
}
