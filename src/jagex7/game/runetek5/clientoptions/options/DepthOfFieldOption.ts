// 858 bootstrap.od (module 347)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class DepthOfFieldOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;
    applyValue(d, c) {
        if (this.value === DepthOfFieldOption.OFF) {
            c.disableEffect(EffectId.member416);
        } else {
            c.enableEffect(EffectId.member416);
        }
    }
    getDefaultValue(): number {
        return DepthOfFieldOption.OFF;
    }
}
