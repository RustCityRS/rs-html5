import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 822 obf: bootstrap.bzy.a
// 822 obf: bootstrap.bzy
export class ShadowQuality {
    private constructor() {}

    // 822 obf: bootstrap.bzy._pn
    static readonly LOW: number = 0;

    // 822 obf: bootstrap.bzy._eir
    static readonly field_394: number = 1;

    // 822 obf: bootstrap.bzy._pq
    static readonly HIGH: number = 2;

    // 822 obf: bootstrap.bzy._cav
    static readonly field_395: number = 3;

    // 822 obf: bootstrap.bzy._ojx
    static method_412(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_145);
        } else if (selector === this.field_394) {
            arg0.enable(EffectType.field_146);
        } else if (selector === this.HIGH || selector === this.field_395) {
            arg0.enable(EffectType.field_147);
        } else {
            arg0.enable(EffectType.field_146);
        }
    }
}
