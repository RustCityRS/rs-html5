import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 854 obf: bootstrap.my.a
// 854 obf: bootstrap.my
export class ShadowQuality {
    private constructor() {}

    // 854 obf: bootstrap.my._qb
    static readonly LOW: number = 0;

    // 854 obf: bootstrap.my._egg
    static readonly field_728: number = 1;

    // 854 obf: bootstrap.my._qe
    static readonly HIGH: number = 2;

    // 854 obf: bootstrap.my._cax
    static readonly field_729: number = 3;

    // 854 obf: bootstrap.my._opj
    static method_620(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_327);
        } else if (selector === this.field_728) {
            arg0.enable(EffectType.field_328);
        } else if (selector === this.HIGH || selector === this.field_729) {
            arg0.enable(EffectType.field_329);
        } else {
            arg0.enable(EffectType.field_328);
        }
    }
}
