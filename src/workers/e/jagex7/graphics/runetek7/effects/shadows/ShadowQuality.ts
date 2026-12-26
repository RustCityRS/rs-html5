import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 783 obf: e.dzm.a
// 783 obf: e.dzm
export class ShadowQuality {
    private constructor() {}

    // 783 obf: e.dzm._qk
    static readonly LOW: number = 0;

    // 783 obf: e.dzm._evd
    static readonly field_7194: number = 1;

    // 783 obf: e.dzm._qn
    static readonly HIGH: number = 2;

    // 783 obf: e.dzm._evf
    static readonly MAX: number = 3;

    // 783 obf: e.dzm._evg
    static method_5381(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_6885);
        } else if (selector === this.field_7194) {
            arg0.enable(EffectType.field_6886);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_6887);
        } else {
            arg0.enable(EffectType.field_6886);
        }
    }
}
