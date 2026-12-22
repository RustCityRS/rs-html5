// 858 bootstrap.bsy (module 309)
import { ClientOption } from '../ClientOption';
import { TextureAtlasSettings } from '../../../../graphics/runetek7/materials/textures/TextureAtlasSettings';
export class TextureAtlasOption extends ClientOption {
    declare static LOW: any;
    declare static MEDIUM: any;
    declare static HIGH: any;
    constructor(c, d) {
        if (d === undefined || d < TextureAtlasOption.LOW || d > TextureAtlasOption.HIGH) {
            d = TextureAtlasOption.MEDIUM;
        }
        super(c, d);
    }
    applyValue(d, c) {
        if (!TextureAtlasSettings.isConfigured()) {
            TextureAtlasSettings.configureOptions(this.value, d.getMaxTextureSize());
        }
    }
    getDefaultValue(): number {
        return TextureAtlasOption.MEDIUM;
    }
    member3734() {
        if (!TextureAtlasSettings.isConfigured()) {
            throw new Error('1184 ');
        }
        return TextureAtlasSettings.getConfiguredMode();
    }
}
TextureAtlasOption.LOW = TextureAtlasSettings.LOW;
TextureAtlasOption.MEDIUM = TextureAtlasSettings.MEDIUM;
TextureAtlasOption.HIGH = TextureAtlasSettings.HIGH;
