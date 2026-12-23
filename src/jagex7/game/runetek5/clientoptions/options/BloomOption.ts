// 858 bootstrap.yg (module 348)
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import { ClientOption } from '../ClientOption';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';

export class BloomOption extends ClientOption {
    getDefaultValue(): number {
        return BloomQuality.member2845;
    }

    applyValue(c: typeof RT7Core, effects: EffectState) {
        if (this.value === BloomQuality.member2845) {
            effects.disableEffect(EffectId.member502);
        } else {
            effects.enableEffect(EffectId.member502);
            effects.getEffect(EffectId.member502).setQuality(this.value);
        }
    }

    isSupported(b: typeof RT7Core) {
        return b.isTextureFloatSupported() && b.isColourBufferFloatSupported();
    }
}
