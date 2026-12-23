// 858 bootstrap.bcm (module 333)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import { ClientOption } from '../ClientOption';

export class AnisotropicFilteringOption extends ClientOption {
    static readonly OFF = 0;
    static readonly ON_2X = 1;
    static readonly ON_4X = 2;
    static readonly ON_8X = 3;
    static readonly ON_16X = 4;

    getDefaultValue(): number {
        return AnisotropicFilteringOption.OFF;
    }

    applyValue(d: typeof RT7Core, c: EffectState) {}

    isSupported(c: typeof RT7Core) {
        return c.getTextureAnistropicFilter();
    }
}
