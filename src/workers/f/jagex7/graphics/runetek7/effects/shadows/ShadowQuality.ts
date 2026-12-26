import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 855 obf: f.dzm.a
// 855 obf: f.dzm
export class ShadowQuality {
    private constructor() {}

    // 855 obf: f.dzm._qk
    static readonly LOW: number = 0;

    // 855 obf: f.dzm._evd
    static readonly field_7499: number = 1;

    // 855 obf: f.dzm._qn
    static readonly HIGH: number = 2;

    // 855 obf: f.dzm._evf
    static readonly MAX: number = 3;

    // 855 obf: f.dzm._evg
    static method_5613(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_7192);
        } else if (selector === this.field_7499) {
            arg0.enable(EffectType.field_7193);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_7194);
        } else {
            arg0.enable(EffectType.field_7193);
        }
    }
}
