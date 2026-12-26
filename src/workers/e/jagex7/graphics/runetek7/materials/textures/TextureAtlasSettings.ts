// 783 obf: e.ejg.d
// 783 obf: e.ejg
export class TextureAtlasSettings {
    // 783 obf: e.ejg.c
    static readonly #field_7775 = {
        // 783 obf: e.ejg._pvj
        atlasTextureScale: 1,
        // 783 obf: e.ejg._poz
        field_7233: 16,
        // 783 obf: e.ejg._pou
        field_7234: 256,
        // 783 obf: e.ejg._poq
        field_7235: 128
    };

    // 783 obf: e.ejg.e
    static readonly #field_7776 = {
        // 783 obf: e.ejg._pvj
        atlasTextureScale: 0.75,
        // 783 obf: e.ejg._poz
        field_7233: 8,
        // 783 obf: e.ejg._pou
        field_7234: 256,
        // 783 obf: e.ejg._poq
        field_7235: 128
    };

    // 783 obf: e.ejg.b
    static readonly #field_7777 = {
        // 783 obf: e.ejg._pvj
        atlasTextureScale: 0.5,
        // 783 obf: e.ejg._poz
        field_7233: 8,
        // 783 obf: e.ejg._pou
        field_7234: 256,
        // 783 obf: e.ejg._poq
        field_7235: 128
    };

    // 783 obf: e.ejg.a
    static #field_7778: number | undefined = undefined;

    private constructor() {}

    // 783 obf: e.ejg._qk
    static readonly LOW: number = 0;

    // 783 obf: e.ejg._ql
    static readonly MEDIUM: number = 1;

    // 783 obf: e.ejg._qn
    static readonly HIGH: number = 2;

    // 783 obf: e.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 783 obf: e._pvj
            atlasTextureScale: number;
            // 783 obf: e._poz
            field_7233: number;
            // 783 obf: e._pou
            field_7234: number;
            // 783 obf: e._poq
            field_7235: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_7775;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_7776;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_7777;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_7778 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7233 = var1.field_7233;
        TextureAtlasSettings.field_7234 = var1.field_7234;
        TextureAtlasSettings.field_7235 = var1.field_7235;
        while (
            TextureAtlasSettings.field_7234 * TextureAtlasSettings.field_7233 > arg1 ||
            TextureAtlasSettings.field_7235 * TextureAtlasSettings.field_7233 > arg1
        ) {
            TextureAtlasSettings.field_7234 /= 2;
            TextureAtlasSettings.field_7235 /= 2;
        }
    }

    // 783 obf: e.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_7778;
    }

    // 783 obf: e.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_7778 !== undefined;
    }

    // 783 obf: e.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_7778,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7233,
            atlasWidth: TextureAtlasSettings.field_7234,
            atlasHeight: TextureAtlasSettings.field_7235
        };
    }

    // 783 obf: e.ejg._bg
    static init(arg0: {
        // 783 obf: e._ujn
        atlasConfigMode: number;
        // 783 obf: e._gzv
        textureScale: number;
        // 783 obf: e._ujp
        atlasCellSize: number;
        // 783 obf: e._ujq
        atlasWidth: number;
        // 783 obf: e._ujr
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_7778 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7233 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7234 = arg0.atlasWidth;
        TextureAtlasSettings.field_7235 = arg0.atlasHeight;
    }

    // 783 obf: e.ejg._pvj
    static atlasTextureScale: number;

    // 783 obf: e.ejg._poz
    static field_7233: number;

    // 783 obf: e.ejg._pou
    static field_7234: number;

    // 783 obf: e.ejg._poq
    static field_7235: number;
}
