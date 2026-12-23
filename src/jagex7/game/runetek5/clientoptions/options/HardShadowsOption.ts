// 858 bootstrap.cai (module 346)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class HardShadowsOption extends ClientOption {
    static readonly OFF = 0;
    static readonly member3906 = 3;
    static readonly member3907 = 2;
    static readonly member3908 = 1;

    applyValue(e: typeof RT7Core, effects: EffectState) {
        if (this.value === HardShadowsOption.OFF) {
            effects.disableEffect(EffectId.SUNLIGHT_SHADOWS);
        } else {
            effects.enableEffect(EffectId.SUNLIGHT_SHADOWS);
            const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
            effect.member973(3 - this.value);
        }
    }

    getDefaultValue(): number {
        return HardShadowsOption.OFF;
    }
}
