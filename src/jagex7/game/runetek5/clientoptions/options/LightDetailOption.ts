// 858 bootstrap.bqy (module 345)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class LightDetailOption extends ClientOption {
    static readonly LOW = 0;
    static readonly HIGH = 1;

    applyValue(d: typeof RT7Core, c: EffectState) {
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
