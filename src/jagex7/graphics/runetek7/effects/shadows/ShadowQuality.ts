import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 789 obf: bootstrap.bzj.a
// 789 obf: bootstrap.bzj
export class ShadowQuality {
    private constructor() {}

    // 789 obf: bootstrap.bzj._pl
    static readonly LOW: number = 0;

    // 789 obf: bootstrap.bzj._egh
    static readonly field_740: number = 1;

    // 789 obf: bootstrap.bzj._po
    static readonly HIGH: number = 2;

    // 789 obf: bootstrap.bzj._cay
    static readonly field_741: number = 3;

    // 789 obf: bootstrap.bzj._och
    static method_590(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_615);
        } else if (selector === this.field_740) {
            arg0.enable(EffectType.field_616);
        } else if (selector === this.HIGH || selector === this.field_741) {
            arg0.enable(EffectType.field_617);
        } else {
            arg0.enable(EffectType.field_616);
        }
    }
}
