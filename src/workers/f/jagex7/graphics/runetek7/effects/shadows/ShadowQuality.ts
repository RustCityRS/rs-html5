import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 854 obf: f.dzm.a
// 854 obf: f.dzm
export class ShadowQuality {
    private constructor() {}

    // 854 obf: f.dzm._qk
    static readonly LOW: number = 0;

    // 854 obf: f.dzm._evd
    static readonly field_7506: number = 1;

    // 854 obf: f.dzm._qn
    static readonly HIGH: number = 2;

    // 854 obf: f.dzm._evf
    static readonly MAX: number = 3;

    // 854 obf: f.dzm._evg
    static method_5605(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_7201);
        } else if (selector === this.field_7506) {
            arg0.enable(EffectType.field_7202);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_7203);
        } else {
            arg0.enable(EffectType.field_7202);
        }
    }
}
