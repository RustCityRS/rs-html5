import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 789 obf: f.eoc.a
// 789 obf: f.eoc
export class ShadowQuality {
    private constructor() {}

    // 789 obf: f.eoc._qk
    static readonly LOW: number = 0;

    // 789 obf: f.eoc._evd
    static readonly field_8523: number = 1;

    // 789 obf: f.eoc._qn
    static readonly HIGH: number = 2;

    // 789 obf: f.eoc._evf
    static readonly MAX: number = 3;

    // 789 obf: f.eoc._evg
    static method_6322(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8459);
        } else if (selector === this.field_8523) {
            arg0.enable(EffectType.field_8460);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8461);
        } else {
            arg0.enable(EffectType.field_8460);
        }
    }
}
