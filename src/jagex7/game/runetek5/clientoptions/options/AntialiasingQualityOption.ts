// 858 bootstrap.boo (module 299)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class AntialiasingQualityOption extends ClientOption {
    static readonly LOW = 0;
    static readonly MEDIUM = 1;
    static readonly HIGH = 2;
    static readonly ULTRA$0 = 3;

    applyValue(d: typeof RT7Core, effects: EffectState) {
        effects.getEffect(EffectId.FXAA).setQuality(this.value);
    }

    getDefaultValue(): number {
        return AntialiasingQualityOption.MEDIUM;
    }
}
