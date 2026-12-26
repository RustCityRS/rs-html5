import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 831 obf: f.eoc.a
// 831 obf: f.eoc
export class ShadowQuality {
    private constructor() {}

    // 831 obf: f.eoc._qk
    static readonly LOW: number = 0;

    // 831 obf: f.eoc._evd
    static readonly field_8793: number = 1;

    // 831 obf: f.eoc._qn
    static readonly HIGH: number = 2;

    // 831 obf: f.eoc._evf
    static readonly MAX: number = 3;

    // 831 obf: f.eoc._evg
    static method_6454(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8731);
        } else if (selector === this.field_8793) {
            arg0.enable(EffectType.field_8732);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8733);
        } else {
            arg0.enable(EffectType.field_8732);
        }
    }
}
