// 858 bootstrap.bbk (module 343)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class AmbientOcclusionOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;
    applyValue(d, c) {
        if (this.value === AmbientOcclusionOption.OFF) {
            c.disableEffect(EffectId.member96);
        } else {
            c.enableEffect(EffectId.member96);
        }
    }
    getDefaultValue(): number {
        return AmbientOcclusionOption.OFF;
    }
}
