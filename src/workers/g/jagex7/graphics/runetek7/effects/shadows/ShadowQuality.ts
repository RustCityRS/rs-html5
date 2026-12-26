import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 783 obf: g.eoc.a
// 783 obf: g.eoc
export class ShadowQuality {
    private constructor() {}

    // 783 obf: g.eoc._qk
    static readonly LOW: number = 0;

    // 783 obf: g.eoc._evd
    static readonly field_8415: number = 1;

    // 783 obf: g.eoc._qn
    static readonly HIGH: number = 2;

    // 783 obf: g.eoc._evf
    static readonly MAX: number = 3;

    // 783 obf: g.eoc._evg
    static method_6238(arg0: EffectList, arg1: number): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_8351);
        } else if (selector === this.field_8415) {
            arg0.enable(EffectType.field_8352);
        } else if (selector === this.HIGH || selector === this.MAX) {
            arg0.enable(EffectType.field_8353);
        } else {
            arg0.enable(EffectType.field_8352);
        }
    }
}
