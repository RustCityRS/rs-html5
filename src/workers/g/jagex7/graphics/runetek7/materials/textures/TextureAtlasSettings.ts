// 780 obf: g.fvk.d
// 780 obf: g.fvk
export class TextureAtlasSettings {
    // 780 obf: g.fvk.c
    static readonly #field_9001 = {
        // 780 obf: g.fvk._pvj
        atlasTextureScale: 1,
        // 780 obf: g.fvk._poz
        field_8364: 16,
        // 780 obf: g.fvk._pou
        field_8365: 256,
        // 780 obf: g.fvk._poq
        field_8366: 128
    };

    // 780 obf: g.fvk.e
    static readonly #field_9002 = {
        // 780 obf: g.fvk._pvj
        atlasTextureScale: 0.75,
        // 780 obf: g.fvk._poz
        field_8364: 8,
        // 780 obf: g.fvk._pou
        field_8365: 256,
        // 780 obf: g.fvk._poq
        field_8366: 128
    };

    // 780 obf: g.fvk.b
    static readonly #field_9003 = {
        // 780 obf: g.fvk._pvj
        atlasTextureScale: 0.5,
        // 780 obf: g.fvk._poz
        field_8364: 8,
        // 780 obf: g.fvk._pou
        field_8365: 256,
        // 780 obf: g.fvk._poq
        field_8366: 128
    };

    // 780 obf: g.fvk.a
    static #field_9004: number | undefined = undefined;

    private constructor() {}

    // 780 obf: g.fvk._qk
    static readonly LOW: number = 0;

    // 780 obf: g.fvk._ql
    static readonly MEDIUM: number = 1;

    // 780 obf: g.fvk._qn
    static readonly HIGH: number = 2;

    // 780 obf: g.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 780 obf: g._pvj
            atlasTextureScale: number;
            // 780 obf: g._poz
            field_8364: number;
            // 780 obf: g._pou
            field_8365: number;
            // 780 obf: g._poq
            field_8366: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9001;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9002;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9003;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9004 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8364 = var1.field_8364;
        TextureAtlasSettings.field_8365 = var1.field_8365;
        TextureAtlasSettings.field_8366 = var1.field_8366;
        while (
            TextureAtlasSettings.field_8365 * TextureAtlasSettings.field_8364 > arg1 ||
            TextureAtlasSettings.field_8366 * TextureAtlasSettings.field_8364 > arg1
        ) {
            TextureAtlasSettings.field_8365 /= 2;
            TextureAtlasSettings.field_8366 /= 2;
        }
    }

    // 780 obf: g.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9004;
    }

    // 780 obf: g.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9004 !== undefined;
    }

    // 780 obf: g.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9004,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8364,
            atlasWidth: TextureAtlasSettings.field_8365,
            atlasHeight: TextureAtlasSettings.field_8366
        };
    }

    // 780 obf: g.fvk._bg
    static init(arg0: {
        // 780 obf: g._uiq
        atlasConfigMode: number;
        // 780 obf: g._hac
        textureScale: number;
        // 780 obf: g._uir
        atlasCellSize: number;
        // 780 obf: g._uis
        atlasWidth: number;
        // 780 obf: g._uiu
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9004 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8364 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8365 = arg0.atlasWidth;
        TextureAtlasSettings.field_8366 = arg0.atlasHeight;
    }

    // 780 obf: g.fvk._pvj
    static atlasTextureScale: number;

    // 780 obf: g.fvk._poz
    static field_8364: number;

    // 780 obf: g.fvk._pou
    static field_8365: number;

    // 780 obf: g.fvk._poq
    static field_8366: number;
}
