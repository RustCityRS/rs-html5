import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 858 obf: f.dzm.a
// 858 obf: f.dzm
export class ShadowQuality {
    private constructor() {}

    // 858 obf: f.dzm._qk
    static readonly LOW: number = 0;

    // 858 obf: f.dzm._evd
    static readonly field_5781: number = 1;

    // 858 obf: f.dzm._qn
    static readonly HIGH: number = 2;

    // 858 obf: f.dzm._evf
    static readonly MAX: number = 3;

    // 858 obf: f.dzm._evg
    static method_4413(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_5471);
        } else if (selector === this.field_5781) {
            arg0.enable(EffectType.field_5472);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_5473);
        } else {
            arg0.enable(EffectType.field_5472);
        }
    }
}
