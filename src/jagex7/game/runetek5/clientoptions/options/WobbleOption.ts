// 858 bootstrap.bir (module 329)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class WobbleOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON = 1;

    applyValue(d: typeof RT7Core, c: EffectState) {
        if (this.value === WobbleOption.OFF) {
            c.disableEffect(EffectId.member117);
        } else {
            c.enableEffect(EffectId.member117);
        }
    }

    getDefaultValue(): number {
        return WobbleOption.OFF;
    }
}
