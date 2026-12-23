// 858 f.dzm, g.eoc, bootstrap.qf (module 104)
import type { EffectList } from '../EffectList';
import { EffectType } from '../EffectType';

export class ShadowQuality {
    static readonly LOW: number = 0;
    static readonly member892: number = 1;
    static readonly HIGH: number = 2;
    static readonly MAX: number = 3;

    static member894(b: EffectList, c: number) {
        if (c === this.LOW) {
            b.enable(EffectType.member114);
        } else if (c === this.member892) {
            b.enable(EffectType.member115);
        } else if (c === this.HIGH || c === this.MAX) {
            b.enable(EffectType.member116);
        } else {
            b.enable(EffectType.member115);
        }
    }
}
