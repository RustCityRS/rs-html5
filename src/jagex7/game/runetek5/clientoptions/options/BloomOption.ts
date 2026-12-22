// 858 bootstrap.yg (module 348)
import { ClientOption } from '../ClientOption';
import { BloomQuality } from '../../../../graphics/postprocess/effects/BloomQuality';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class BloomOption extends ClientOption {
    getDefaultValue(): number {
        return BloomQuality.member2845;
    }
    applyValue(c, effects) {
        if (this.value === BloomQuality.member2845) {
            effects.disableEffect(EffectId.member502);
        } else {
            effects.enableEffect(EffectId.member502);
            effects.getEffect(EffectId.member502).member915(this.value);
        }
    }
    isSupported(b) {
        return b.isTextureFloatSupported() && b.isColourBufferFloatSupported();
    }
}
