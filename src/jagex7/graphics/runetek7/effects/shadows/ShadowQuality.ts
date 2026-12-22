// 858 f.dzm, g.eoc, bootstrap.qf (module 104)
import { EffectType } from '../EffectType';
export class ShadowQuality {
    declare static LOW: number;
    declare static member892: number;
    declare static HIGH: number;
    declare static MAX: number;
    static member894(b, c) {
        switch (c) {
            case this.LOW:
                b.enable(EffectType.member114);
                break;
            case this.member892:
                b.enable(EffectType.member115);
                break;
            case this.HIGH:
            case this.MAX:
                b.enable(EffectType.member116);
                break;
            default:
                b.enable(EffectType.member115);
                break;
        }
    }
}
ShadowQuality.LOW = 0;
ShadowQuality.member892 = 1;
ShadowQuality.HIGH = 2;
ShadowQuality.MAX = 3;
