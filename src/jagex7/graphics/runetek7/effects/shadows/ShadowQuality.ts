import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

// 831 obf: bootstrap.bqn.a
// 831 obf: bootstrap.bqn
export class ShadowQuality {
    private constructor() {}

    // 831 obf: bootstrap.bqn._qe
    static readonly LOW: number = 0;

    // 831 obf: bootstrap.bqn._ejc
    static readonly field_659: number = 1;

    // 831 obf: bootstrap.bqn._qg
    static readonly HIGH: number = 2;

    // 831 obf: bootstrap.bqn._cbu
    static readonly field_660: number = 3;

    // 831 obf: bootstrap.bqn._oql
    static method_516(arg0: EffectList, arg1: unknown): void {
        const selector = arg1;
        if (selector === this.LOW) {
            arg0.enable(EffectType.field_685);
        } else if (selector === this.field_659) {
            arg0.enable(EffectType.field_686);
        } else if (selector === this.HIGH || selector === this.field_660) {
            arg0.enable(EffectType.field_687);
        } else {
            arg0.enable(EffectType.field_686);
        }
    }
}
