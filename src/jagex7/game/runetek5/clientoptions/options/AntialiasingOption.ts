// 858 bootstrap.bqb (module 331)
import { ClientOption } from '../ClientOption';
import { EffectId } from '../../../../graphics/runetek7/effects/EffectId';
export class AntialiasingOption extends ClientOption {
    static readonly OFF = 0;
    static readonly FXAA = 1;
    applyValue(d, c) {
        c.disableEffect(EffectId.FXAA);
        if (this.value === AntialiasingOption.FXAA) {
            c.enableEffect(EffectId.FXAA);
        }
    }
    getDefaultValue(): number {
        return AntialiasingOption.OFF;
    }
}
