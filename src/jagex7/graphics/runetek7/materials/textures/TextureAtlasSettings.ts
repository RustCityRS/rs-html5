// 858 f.ejg, g.fvk, bootstrap.vz (module 137)
const TextureAtlasSettingsEntries = {
    LOW: 0,
    MEDIUM: 1,
    HIGH: 2
};
export const TextureAtlasSettings = TextureAtlasSettingsEntries as typeof TextureAtlasSettingsEntries & {
    configureOptions: (mode?: any, maxTextureSize?: any) => void;
    atlasTextureScale: any;
    atlasCellSize: any;
    atlasWidth: any;
    atlasHeight: any;
    getConfiguredMode: () => any;
    isConfigured: () => boolean;
    serialize: () => any;
    init: (g?: any) => void;
};
const HIGH_CONFIG = {
    atlasTextureScale: 1,
    atlasCellSize: 16,
    atlasWidth: 256,
    atlasHeight: 128
};
const MEDIUM_CONFIG = {
    atlasTextureScale: 0.75,
    atlasCellSize: 8,
    atlasWidth: 256,
    atlasHeight: 128
};
const LOW_CONFIG = {
    atlasTextureScale: 0.5,
    atlasCellSize: 8,
    atlasWidth: 256,
    atlasHeight: 128
};
let configMode = undefined;
TextureAtlasSettings.configureOptions = function (mode, maxTextureSize) {
    let config;
    if (mode === TextureAtlasSettings.HIGH) {
        config = HIGH_CONFIG;
    } else if (mode === TextureAtlasSettings.MEDIUM) {
        config = MEDIUM_CONFIG;
    } else if (mode === TextureAtlasSettings.LOW) {
        config = LOW_CONFIG;
    } else {
        throw new Error('1743 ' + mode);
    }
    configMode = mode;
    TextureAtlasSettings.atlasTextureScale = config.atlasTextureScale;
    TextureAtlasSettings.atlasCellSize = config.atlasCellSize;
    TextureAtlasSettings.atlasWidth = config.atlasWidth;
    TextureAtlasSettings.atlasHeight = config.atlasHeight;
    while (
        TextureAtlasSettings.atlasWidth * TextureAtlasSettings.atlasCellSize > maxTextureSize ||
        TextureAtlasSettings.atlasHeight * TextureAtlasSettings.atlasCellSize > maxTextureSize
    ) {
        TextureAtlasSettings.atlasWidth /= 2;
        TextureAtlasSettings.atlasHeight /= 2;
    }
};
TextureAtlasSettings.getConfiguredMode = function () {
    return configMode;
};
TextureAtlasSettings.isConfigured = function () {
    return configMode !== undefined;
};
TextureAtlasSettings.serialize = function () {
    return {
        atlasConfigMode: configMode,
        textureScale: TextureAtlasSettings.atlasTextureScale,
        member1312: TextureAtlasSettings.atlasCellSize,
        member1313: TextureAtlasSettings.atlasWidth,
        member1314: TextureAtlasSettings.atlasHeight
    };
};
TextureAtlasSettings.init = function (g) {
    configMode = g.atlasConfigMode;
    TextureAtlasSettings.atlasTextureScale = g.textureScale;
    TextureAtlasSettings.atlasCellSize = g.member1312;
    TextureAtlasSettings.atlasWidth = g.member1313;
    TextureAtlasSettings.atlasHeight = g.member1314;
};
