// 854 obf: f.ejg.d
// 854 obf: f.ejg
export class TextureAtlasSettings {
    // 854 obf: f.ejg.c
    static readonly #field_8091 = {
        // 854 obf: f.ejg._pvj
        atlasTextureScale: 1,
        // 854 obf: f.ejg._poz
        field_7545: 16,
        // 854 obf: f.ejg._pou
        field_7546: 256,
        // 854 obf: f.ejg._poq
        field_7547: 128
    };

    // 854 obf: f.ejg.e
    static readonly #field_8092 = {
        // 854 obf: f.ejg._pvj
        atlasTextureScale: 0.75,
        // 854 obf: f.ejg._poz
        field_7545: 8,
        // 854 obf: f.ejg._pou
        field_7546: 256,
        // 854 obf: f.ejg._poq
        field_7547: 128
    };

    // 854 obf: f.ejg.b
    static readonly #field_8093 = {
        // 854 obf: f.ejg._pvj
        atlasTextureScale: 0.5,
        // 854 obf: f.ejg._poz
        field_7545: 8,
        // 854 obf: f.ejg._pou
        field_7546: 256,
        // 854 obf: f.ejg._poq
        field_7547: 128
    };

    // 854 obf: f.ejg.a
    static #field_8094: number | undefined = undefined;

    private constructor() {}

    // 854 obf: f.ejg._qk
    static readonly LOW: number = 0;

    // 854 obf: f.ejg._ql
    static readonly MEDIUM: number = 1;

    // 854 obf: f.ejg._qn
    static readonly HIGH: number = 2;

    // 854 obf: f.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 854 obf: f._pvj
            atlasTextureScale: number;
            // 854 obf: f._poz
            field_7545: number;
            // 854 obf: f._pou
            field_7546: number;
            // 854 obf: f._poq
            field_7547: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_8091;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_8092;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_8093;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_8094 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7545 = var1.field_7545;
        TextureAtlasSettings.field_7546 = var1.field_7546;
        TextureAtlasSettings.field_7547 = var1.field_7547;
        while (
            TextureAtlasSettings.field_7546 * TextureAtlasSettings.field_7545 > arg1 ||
            TextureAtlasSettings.field_7547 * TextureAtlasSettings.field_7545 > arg1
        ) {
            TextureAtlasSettings.field_7546 /= 2;
            TextureAtlasSettings.field_7547 /= 2;
        }
    }

    // 854 obf: f.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_8094;
    }

    // 854 obf: f.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_8094 !== undefined;
    }

    // 854 obf: f.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_8094,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7545,
            atlasWidth: TextureAtlasSettings.field_7546,
            atlasHeight: TextureAtlasSettings.field_7547
        };
    }

    // 854 obf: f.ejg._bg
    static init(arg0: {
        // 854 obf: f._vyb
        atlasConfigMode: number;
        // 854 obf: f._hgh
        textureScale: number;
        // 854 obf: f._vyd
        atlasCellSize: number;
        // 854 obf: f._vyf
        atlasWidth: number;
        // 854 obf: f._vyh
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_8094 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7545 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7546 = arg0.atlasWidth;
        TextureAtlasSettings.field_7547 = arg0.atlasHeight;
    }

    // 854 obf: f.ejg._pvj
    static atlasTextureScale: number;

    // 854 obf: f.ejg._poz
    static field_7545: number;

    // 854 obf: f.ejg._pou
    static field_7546: number;

    // 854 obf: f.ejg._poq
    static field_7547: number;
}
