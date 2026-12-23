// 858 bootstrap.od (module 347)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class DepthOfFieldOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    applyValue(d: typeof RT7Core, c: EffectState) {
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
