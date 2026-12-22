// 858 bootstrap.boo (module 299)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class AntialiasingQualityOption extends ClientOption {
    static readonly LOW = 0;
    static readonly MEDIUM = 1;
    static readonly HIGH = 2;
    static readonly ULTRA$0 = 3;
    applyValue(d, effects) {
        effects.getEffect(EffectId.FXAA).member927(this.value);
    }
    getDefaultValue(): number {
        return AntialiasingQualityOption.MEDIUM;
    }
}
