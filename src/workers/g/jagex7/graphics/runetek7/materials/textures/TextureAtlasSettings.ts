// 858 obf: g.fvk.d
// 858 obf: g.fvk
export class TextureAtlasSettings {
    // 858 obf: g.fvk.c
    static readonly #field_7627 = {
        // 858 obf: g.fvk._pvj
        atlasTextureScale: 1,
        // 858 obf: g.fvk._poz
        field_6984: 16,
        // 858 obf: g.fvk._pou
        field_6985: 256,
        // 858 obf: g.fvk._poq
        field_6986: 128
    };

    // 858 obf: g.fvk.e
    static readonly #field_7628 = {
        // 858 obf: g.fvk._pvj
        atlasTextureScale: 0.75,
        // 858 obf: g.fvk._poz
        field_6984: 8,
        // 858 obf: g.fvk._pou
        field_6985: 256,
        // 858 obf: g.fvk._poq
        field_6986: 128
    };

    // 858 obf: g.fvk.b
    static readonly #field_7629 = {
        // 858 obf: g.fvk._pvj
        atlasTextureScale: 0.5,
        // 858 obf: g.fvk._poz
        field_6984: 8,
        // 858 obf: g.fvk._pou
        field_6985: 256,
        // 858 obf: g.fvk._poq
        field_6986: 128
    };

    // 858 obf: g.fvk.a
    static #field_7630: number | undefined = undefined;

    private constructor() {}

    // 858 obf: g.fvk._qk
    static readonly LOW: number = 0;

    // 858 obf: g.fvk._ql
    static readonly MEDIUM: number = 1;

    // 858 obf: g.fvk._qn
    static readonly HIGH: number = 2;

    // 858 obf: g.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 858 obf: g._pvj
            atlasTextureScale: number;
            // 858 obf: g._poz
            field_6984: number;
            // 858 obf: g._pou
            field_6985: number;
            // 858 obf: g._poq
            field_6986: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_7627;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_7628;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_7629;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_7630 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_6984 = var1.field_6984;
        TextureAtlasSettings.field_6985 = var1.field_6985;
        TextureAtlasSettings.field_6986 = var1.field_6986;
        while (
            TextureAtlasSettings.field_6985 * TextureAtlasSettings.field_6984 > arg1 ||
            TextureAtlasSettings.field_6986 * TextureAtlasSettings.field_6984 > arg1
        ) {
            TextureAtlasSettings.field_6985 /= 2;
            TextureAtlasSettings.field_6986 /= 2;
        }
    }

    // 858 obf: g.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_7630;
    }

    // 858 obf: g.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_7630 !== undefined;
    }

    // 858 obf: g.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_7630,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_6984,
            atlasWidth: TextureAtlasSettings.field_6985,
            atlasHeight: TextureAtlasSettings.field_6986
        };
    }

    // 858 obf: g.fvk._bg
    static init(arg0: {
        // 858 obf: g._pvp
        atlasConfigMode: number;
        // 858 obf: g._xb
        textureScale: number;
        // 858 obf: g._pvq
        atlasCellSize: number;
        // 858 obf: g._pvr
        atlasWidth: number;
        // 858 obf: g._pvs
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_7630 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_6984 = arg0.atlasCellSize;
        TextureAtlasSettings.field_6985 = arg0.atlasWidth;
        TextureAtlasSettings.field_6986 = arg0.atlasHeight;
    }

    // 858 obf: g.fvk._pvj
    static atlasTextureScale: number;

    // 858 obf: g.fvk._poz
    static field_6984: number;

    // 858 obf: g.fvk._pou
    static field_6985: number;

    // 858 obf: g.fvk._poq
    static field_6986: number;
}
