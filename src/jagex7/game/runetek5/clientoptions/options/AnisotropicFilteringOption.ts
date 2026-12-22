// 858 bootstrap.bcm (module 333)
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
    applyValue(d, c) {}
    isSupported(c) {
        return c.getTextureAnistropicFilter();
    }
}
