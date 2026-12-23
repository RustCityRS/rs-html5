// 858 bootstrap.bbk (module 343)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class AmbientOcclusionOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    applyValue(d: typeof RT7Core, c: EffectState) {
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
