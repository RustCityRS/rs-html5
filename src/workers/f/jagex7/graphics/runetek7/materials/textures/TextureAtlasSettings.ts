// 789 obf: f.fvk.d
// 789 obf: f.fvk
export class TextureAtlasSettings {
    // 789 obf: f.fvk.c
    static readonly #field_9141 = {
        // 789 obf: f.fvk._pvj
        atlasTextureScale: 1,
        // 789 obf: f.fvk._poz
        field_8500: 16,
        // 789 obf: f.fvk._pou
        field_8501: 256,
        // 789 obf: f.fvk._poq
        field_8502: 128
    };

    // 789 obf: f.fvk.e
    static readonly #field_9142 = {
        // 789 obf: f.fvk._pvj
        atlasTextureScale: 0.75,
        // 789 obf: f.fvk._poz
        field_8500: 8,
        // 789 obf: f.fvk._pou
        field_8501: 256,
        // 789 obf: f.fvk._poq
        field_8502: 128
    };

    // 789 obf: f.fvk.b
    static readonly #field_9143 = {
        // 789 obf: f.fvk._pvj
        atlasTextureScale: 0.5,
        // 789 obf: f.fvk._poz
        field_8500: 8,
        // 789 obf: f.fvk._pou
        field_8501: 256,
        // 789 obf: f.fvk._poq
        field_8502: 128
    };

    // 789 obf: f.fvk.a
    static #field_9144: number | undefined = undefined;

    private constructor() {}

    // 789 obf: f.fvk._qk
    static readonly LOW: number = 0;

    // 789 obf: f.fvk._ql
    static readonly MEDIUM: number = 1;

    // 789 obf: f.fvk._qn
    static readonly HIGH: number = 2;

    // 789 obf: f.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 789 obf: f._pvj
            atlasTextureScale: number;
            // 789 obf: f._poz
            field_8500: number;
            // 789 obf: f._pou
            field_8501: number;
            // 789 obf: f._poq
            field_8502: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9141;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9142;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9143;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9144 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8500 = var1.field_8500;
        TextureAtlasSettings.field_8501 = var1.field_8501;
        TextureAtlasSettings.field_8502 = var1.field_8502;
        while (
            TextureAtlasSettings.field_8501 * TextureAtlasSettings.field_8500 > arg1 ||
            TextureAtlasSettings.field_8502 * TextureAtlasSettings.field_8500 > arg1
        ) {
            TextureAtlasSettings.field_8501 /= 2;
            TextureAtlasSettings.field_8502 /= 2;
        }
    }

    // 789 obf: f.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9144;
    }

    // 789 obf: f.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9144 !== undefined;
    }

    // 789 obf: f.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9144,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8500,
            atlasWidth: TextureAtlasSettings.field_8501,
            atlasHeight: TextureAtlasSettings.field_8502
        };
    }

    // 789 obf: f.fvk._bg
    static init(arg0: {
        // 789 obf: f._uvl
        atlasConfigMode: number;
        // 789 obf: f._hch
        textureScale: number;
        // 789 obf: f._uvn
        atlasCellSize: number;
        // 789 obf: f._uvp
        atlasWidth: number;
        // 789 obf: f._uvq
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9144 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8500 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8501 = arg0.atlasWidth;
        TextureAtlasSettings.field_8502 = arg0.atlasHeight;
    }

    // 789 obf: f.fvk._pvj
    static atlasTextureScale: number;

    // 789 obf: f.fvk._poz
    static field_8500: number;

    // 789 obf: f.fvk._pou
    static field_8501: number;

    // 789 obf: f.fvk._poq
    static field_8502: number;
}
