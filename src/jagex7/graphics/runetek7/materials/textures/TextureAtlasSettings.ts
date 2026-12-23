// 858 f.ejg, g.fvk, bootstrap.vz (module 137)
interface AtlasSettings {
    atlasConfigMode: number | undefined;
    textureScale: number | undefined;
    member1312: number | undefined;
    member1313: number | undefined;
    member1314: number | undefined;
}

interface AtlasConfiguration {
    LOW: number;
    MEDIUM: number;
    HIGH: number;
    atlasTextureScale?: number;
    atlasCellSize?: number;
    atlasWidth?: number;
    atlasHeight?: number;
    configureOptions(mode: number, maxTextureSize: number): void;
    getConfiguredMode(): number | undefined;
    isConfigured(): boolean;
    serialize(): AtlasSettings;
    init(settings: AtlasSettings): void;
}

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
let configMode: number | undefined;

export const TextureAtlasSettings: AtlasConfiguration = {
    LOW: 0,
    MEDIUM: 1,
    HIGH: 2,

    configureOptions(mode, maxTextureSize) {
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
    },

    getConfiguredMode() {
        return configMode;
    },

    isConfigured() {
        return configMode !== undefined;
    },

    serialize() {
        return {
            atlasConfigMode: configMode,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            member1312: TextureAtlasSettings.atlasCellSize,
            member1313: TextureAtlasSettings.atlasWidth,
            member1314: TextureAtlasSettings.atlasHeight
        };
    },

    init(settings) {
        configMode = settings.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = settings.textureScale;
        TextureAtlasSettings.atlasCellSize = settings.member1312;
        TextureAtlasSettings.atlasWidth = settings.member1313;
        TextureAtlasSettings.atlasHeight = settings.member1314;
    }
};
