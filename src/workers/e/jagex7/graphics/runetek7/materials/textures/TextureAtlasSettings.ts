// 822 obf: e.ejg.d
// 822 obf: e.ejg
export class TextureAtlasSettings {
    // 822 obf: e.ejg.c
    static readonly #field_8111 = {
        // 822 obf: e.ejg._pvj
        atlasTextureScale: 1,
        // 822 obf: e.ejg._poz
        field_7566: 16,
        // 822 obf: e.ejg._pou
        field_7567: 256,
        // 822 obf: e.ejg._poq
        field_7568: 128
    };

    // 822 obf: e.ejg.e
    static readonly #field_8112 = {
        // 822 obf: e.ejg._pvj
        atlasTextureScale: 0.75,
        // 822 obf: e.ejg._poz
        field_7566: 8,
        // 822 obf: e.ejg._pou
        field_7567: 256,
        // 822 obf: e.ejg._poq
        field_7568: 128
    };

    // 822 obf: e.ejg.b
    static readonly #field_8113 = {
        // 822 obf: e.ejg._pvj
        atlasTextureScale: 0.5,
        // 822 obf: e.ejg._poz
        field_7566: 8,
        // 822 obf: e.ejg._pou
        field_7567: 256,
        // 822 obf: e.ejg._poq
        field_7568: 128
    };

    // 822 obf: e.ejg.a
    static #field_8114: number | undefined = undefined;

    private constructor() {}

    // 822 obf: e.ejg._qk
    static readonly LOW: number = 0;

    // 822 obf: e.ejg._ql
    static readonly MEDIUM: number = 1;

    // 822 obf: e.ejg._qn
    static readonly HIGH: number = 2;

    // 822 obf: e.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 822 obf: e._pvj
            atlasTextureScale: number;
            // 822 obf: e._poz
            field_7566: number;
            // 822 obf: e._pou
            field_7567: number;
            // 822 obf: e._poq
            field_7568: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_8111;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_8112;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_8113;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_8114 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7566 = var1.field_7566;
        TextureAtlasSettings.field_7567 = var1.field_7567;
        TextureAtlasSettings.field_7568 = var1.field_7568;
        while (
            TextureAtlasSettings.field_7567 * TextureAtlasSettings.field_7566 > arg1 ||
            TextureAtlasSettings.field_7568 * TextureAtlasSettings.field_7566 > arg1
        ) {
            TextureAtlasSettings.field_7567 /= 2;
            TextureAtlasSettings.field_7568 /= 2;
        }
    }

    // 822 obf: e.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_8114;
    }

    // 822 obf: e.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_8114 !== undefined;
    }

    // 822 obf: e.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_8114,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7566,
            atlasWidth: TextureAtlasSettings.field_7567,
            atlasHeight: TextureAtlasSettings.field_7568
        };
    }

    // 822 obf: e.ejg._bg
    static init(arg0: {
        // 822 obf: e._vkw
        atlasConfigMode: number;
        // 822 obf: e._hga
        textureScale: number;
        // 822 obf: e._vky
        atlasCellSize: number;
        // 822 obf: e._vla
        atlasWidth: number;
        // 822 obf: e._vlb
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_8114 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7566 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7567 = arg0.atlasWidth;
        TextureAtlasSettings.field_7568 = arg0.atlasHeight;
    }

    // 822 obf: e.ejg._pvj
    static atlasTextureScale: number;

    // 822 obf: e.ejg._poz
    static field_7566: number;

    // 822 obf: e.ejg._pou
    static field_7567: number;

    // 822 obf: e.ejg._poq
    static field_7568: number;
}
