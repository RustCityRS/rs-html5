// 858 obf: f.ejg.d
// 858 obf: f.ejg
export class TextureAtlasSettings {
    // 858 obf: f.ejg.c
    static readonly #field_6367 = {
        // 858 obf: f.ejg._pvj
        atlasTextureScale: 1,
        // 858 obf: f.ejg._poz
        field_5820: 16,
        // 858 obf: f.ejg._pou
        field_5821: 256,
        // 858 obf: f.ejg._poq
        field_5822: 128
    };

    // 858 obf: f.ejg.e
    static readonly #field_6368 = {
        // 858 obf: f.ejg._pvj
        atlasTextureScale: 0.75,
        // 858 obf: f.ejg._poz
        field_5820: 8,
        // 858 obf: f.ejg._pou
        field_5821: 256,
        // 858 obf: f.ejg._poq
        field_5822: 128
    };

    // 858 obf: f.ejg.b
    static readonly #field_6369 = {
        // 858 obf: f.ejg._pvj
        atlasTextureScale: 0.5,
        // 858 obf: f.ejg._poz
        field_5820: 8,
        // 858 obf: f.ejg._pou
        field_5821: 256,
        // 858 obf: f.ejg._poq
        field_5822: 128
    };

    // 858 obf: f.ejg.a
    static #field_6370: number | undefined = undefined;

    private constructor() {}

    // 858 obf: f.ejg._qk
    static readonly LOW: number = 0;

    // 858 obf: f.ejg._ql
    static readonly MEDIUM: number = 1;

    // 858 obf: f.ejg._qn
    static readonly HIGH: number = 2;

    // 858 obf: f.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 858 obf: f._pvj
            atlasTextureScale: number;
            // 858 obf: f._poz
            field_5820: number;
            // 858 obf: f._pou
            field_5821: number;
            // 858 obf: f._poq
            field_5822: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_6367;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_6368;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_6369;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_6370 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_5820 = var1.field_5820;
        TextureAtlasSettings.field_5821 = var1.field_5821;
        TextureAtlasSettings.field_5822 = var1.field_5822;
        while (
            TextureAtlasSettings.field_5821 * TextureAtlasSettings.field_5820 > arg1 ||
            TextureAtlasSettings.field_5822 * TextureAtlasSettings.field_5820 > arg1
        ) {
            TextureAtlasSettings.field_5821 /= 2;
            TextureAtlasSettings.field_5822 /= 2;
        }
    }

    // 858 obf: f.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_6370;
    }

    // 858 obf: f.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_6370 !== undefined;
    }

    // 858 obf: f.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_6370,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_5820,
            atlasWidth: TextureAtlasSettings.field_5821,
            atlasHeight: TextureAtlasSettings.field_5822
        };
    }

    // 858 obf: f.ejg._bg
    static init(arg0: {
        // 858 obf: f._pvp
        atlasConfigMode: number;
        // 858 obf: f._xb
        textureScale: number;
        // 858 obf: f._pvq
        atlasCellSize: number;
        // 858 obf: f._pvr
        atlasWidth: number;
        // 858 obf: f._pvs
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_6370 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_5820 = arg0.atlasCellSize;
        TextureAtlasSettings.field_5821 = arg0.atlasWidth;
        TextureAtlasSettings.field_5822 = arg0.atlasHeight;
    }

    // 858 obf: f.ejg._pvj
    static atlasTextureScale: number;

    // 858 obf: f.ejg._poz
    static field_5820: number;

    // 858 obf: f.ejg._pou
    static field_5821: number;

    // 858 obf: f.ejg._poq
    static field_5822: number;
}
