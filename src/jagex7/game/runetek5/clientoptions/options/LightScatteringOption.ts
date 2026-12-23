// 858 bootstrap.mi (module 316)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class LightScatteringOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    applyValue(d: typeof RT7Core, c: EffectState) {
        if (this.value === LightScatteringOption.OFF) {
            c.disableEffect(EffectId.LIGHT_SCATTERING);
        } else {
            c.enableEffect(EffectId.LIGHT_SCATTERING);
        }
    }

    getDefaultValue(): number {
        return LightScatteringOption.OFF;
    }
}
