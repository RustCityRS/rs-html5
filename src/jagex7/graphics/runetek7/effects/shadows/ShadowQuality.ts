import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 780 obf: bootstrap.bdt.a
// 780 obf: bootstrap.bdt
export class ShadowQuality {
    private constructor() {}

    // 780 obf: bootstrap.bdt._pi
    static readonly LOW: number = 0;

    // 780 obf: bootstrap.bdt._eea
    static readonly field_846: number = 1;

    // 780 obf: bootstrap.bdt._po
    static readonly HIGH: number = 2;

    // 780 obf: bootstrap.bdt._car
    static readonly field_537: number = 3;

    // 780 obf: bootstrap.bdt._nvc
    static method_605(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_309);
        } else if (selector === this.field_846) {
            arg0.enable(EffectType.field_310);
        } else if (selector === this.HIGH || selector === this.field_537) {
            arg0.enable(EffectType.field_311);
        } else {
            arg0.enable(EffectType.field_310);
        }
    }
}
