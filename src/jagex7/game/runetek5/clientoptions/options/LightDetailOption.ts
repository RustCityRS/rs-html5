// 858 bootstrap.bqy (module 345)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class LightDetailOption extends ClientOption {
    static readonly LOW = 0;
    static readonly HIGH = 1;
    applyValue(d, c) {
        if (this.value === LightDetailOption.LOW) {
            c.disableEffect(EffectId.POINTLIGHT);
        } else {
            c.enableEffect(EffectId.POINTLIGHT);
        }
    }
    getDefaultValue(): number {
        return LightDetailOption.HIGH;
    }
}
