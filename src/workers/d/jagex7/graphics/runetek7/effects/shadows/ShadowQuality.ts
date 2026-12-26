import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 831 obf: d.dzm.a
// 831 obf: d.dzm
export class ShadowQuality {
    private constructor() {}

    // 831 obf: d.dzm._qk
    static readonly LOW: number = 0;

    // 831 obf: d.dzm._evd
    static readonly field_7574: number = 1;

    // 831 obf: d.dzm._qn
    static readonly HIGH: number = 2;

    // 831 obf: d.dzm._evf
    static readonly MAX: number = 3;

    // 831 obf: d.dzm._evg
    static method_5595(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_7267);
        } else if (selector === this.field_7574) {
            arg0.enable(EffectType.field_7268);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_7269);
        } else {
            arg0.enable(EffectType.field_7268);
        }
    }
}
