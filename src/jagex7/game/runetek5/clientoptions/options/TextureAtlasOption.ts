// 858 bootstrap.bsy (module 309)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { EffectState } from '../../../../graphics/runetek7/effects/EffectState';
import type { ClientPreferences } from '../ClientOptions';
import { ClientOption } from '../ClientOption';
import { TextureAtlasSettings } from '../../../../graphics/runetek7/materials/textures/TextureAtlasSettings';

export class TextureAtlasOption extends ClientOption {
    static LOW: number;
    static MEDIUM: number;
    static HIGH: number;

    constructor(preferences: ClientPreferences, value = TextureAtlasOption.MEDIUM) {
        if (value < TextureAtlasOption.LOW || value > TextureAtlasOption.HIGH) {
            value = TextureAtlasOption.MEDIUM;
        }
        super(preferences, value);
    }

    applyValue(d: typeof RT7Core, c: EffectState) {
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
