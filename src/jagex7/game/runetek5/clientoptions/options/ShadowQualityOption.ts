// 858 bootstrap.bja (module 303)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class ShadowQualityOption extends ClientOption {
    static readonly LOW = 0;
    static readonly member892 = 1;
    static readonly HIGH = 2;
    static readonly MAX = 3;
    applyValue(e, effects) {
        const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
        effect.member927(this.value);
    }
    getDefaultValue(): number {
        return ShadowQualityOption.member892;
    }
}
