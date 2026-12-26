import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 780 obf: e.dzm.a
// 780 obf: e.dzm
export class ShadowQuality {
    private constructor() {}

    // 780 obf: e.dzm._qk
    static readonly LOW: number = 0;

    // 780 obf: e.dzm._evd
    static readonly field_7164: number = 1;

    // 780 obf: e.dzm._qn
    static readonly HIGH: number = 2;

    // 780 obf: e.dzm._evf
    static readonly MAX: number = 3;

    // 780 obf: e.dzm._evg
    static method_5352(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_6858);
        } else if (selector === this.field_7164) {
            arg0.enable(EffectType.field_6859);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_6860);
        } else {
            arg0.enable(EffectType.field_6859);
        }
    }
}
