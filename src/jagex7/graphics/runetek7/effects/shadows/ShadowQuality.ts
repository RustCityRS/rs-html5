import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 855 obf: bootstrap.ts.a
// 855 obf: bootstrap.ts
export class ShadowQuality {
    private constructor() {}

    // 855 obf: bootstrap.ts._ps
    static readonly LOW: number = 0;

    // 855 obf: bootstrap.ts._efo
    static readonly field_820: number = 1;

    // 855 obf: bootstrap.ts._pw
    static readonly HIGH: number = 2;

    // 855 obf: bootstrap.ts._caj
    static readonly field_821: number = 3;

    // 855 obf: bootstrap.ts._oqo
    static method_511(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_646);
        } else if (selector === this.field_820) {
            arg0.enable(EffectType.field_647);
        } else if (selector === this.HIGH || selector === this.field_821) {
            arg0.enable(EffectType.field_648);
        } else {
            arg0.enable(EffectType.field_647);
        }
    }
}
