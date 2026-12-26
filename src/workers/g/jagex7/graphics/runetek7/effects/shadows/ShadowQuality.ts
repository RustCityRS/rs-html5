import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 822 obf: g.eoc.a
// 822 obf: g.eoc
export class ShadowQuality {
    private constructor() {}

    // 822 obf: g.eoc._qk
    static readonly LOW: number = 0;

    // 822 obf: g.eoc._evd
    static readonly field_8750: number = 1;

    // 822 obf: g.eoc._qn
    static readonly HIGH: number = 2;

    // 822 obf: g.eoc._evf
    static readonly MAX: number = 3;

    // 822 obf: g.eoc._evg
    static method_6477(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8686);
        } else if (selector === this.field_8750) {
            arg0.enable(EffectType.field_8687);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8688);
        } else {
            arg0.enable(EffectType.field_8687);
        }
    }
}
