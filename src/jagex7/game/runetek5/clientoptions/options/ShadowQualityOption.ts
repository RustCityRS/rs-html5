// 858 bootstrap.bja (module 303)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class ShadowQualityOption extends ClientOption {
    static readonly LOW = 0;
    static readonly member892 = 1;
    static readonly HIGH = 2;
    static readonly MAX = 3;

    applyValue(e: typeof RT7Core, effects: EffectState) {
        const effect = effects.getEffect(EffectId.SUNLIGHT_SHADOWS);
        effect.setQuality(this.value);
    }

    getDefaultValue(): number {
        return ShadowQualityOption.member892;
    }
}
