import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 789 obf: e.dzm.a
// 789 obf: e.dzm
export class ShadowQuality {
    private constructor() {}

    // 789 obf: e.dzm._qk
    static readonly LOW: number = 0;

    // 789 obf: e.dzm._evd
    static readonly field_7309: number = 1;

    // 789 obf: e.dzm._qn
    static readonly HIGH: number = 2;

    // 789 obf: e.dzm._evf
    static readonly MAX: number = 3;

    // 789 obf: e.dzm._evg
    static method_5465(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_7000);
        } else if (selector === this.field_7309) {
            arg0.enable(EffectType.field_7001);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_7002);
        } else {
            arg0.enable(EffectType.field_7001);
        }
    }
}
