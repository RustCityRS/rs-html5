import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 858 obf: bootstrap.qf.a
// 858 obf: bootstrap.qf
export class ShadowQuality {
    private constructor() {}

    // 858 obf: bootstrap.qf._pq
    static readonly LOW: number = 0;

    // 858 obf: bootstrap.qf._egd
    static readonly field_349: number = 1;

    // 858 obf: bootstrap.qf._pu
    static readonly HIGH: number = 2;

    // 858 obf: bootstrap.qf._cbs
    static readonly MAX: number = 3;

    // 858 obf: bootstrap.qf._opj
    static method_205(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_220);
        } else if (selector === this.field_349) {
            arg0.enable(EffectType.field_221);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_222);
        } else {
            arg0.enable(EffectType.field_221);
        }
    }
}
