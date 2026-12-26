// 780 obf: e.ejg.d
// 780 obf: e.ejg
export class TextureAtlasSettings {
    // 780 obf: e.ejg.c
    static readonly #field_7747 = {
        // 780 obf: e.ejg._pvj
        atlasTextureScale: 1,
        // 780 obf: e.ejg._poz
        field_7203: 16,
        // 780 obf: e.ejg._pou
        field_7204: 256,
        // 780 obf: e.ejg._poq
        field_7205: 128
    };

    // 780 obf: e.ejg.e
    static readonly #field_7748 = {
        // 780 obf: e.ejg._pvj
        atlasTextureScale: 0.75,
        // 780 obf: e.ejg._poz
        field_7203: 8,
        // 780 obf: e.ejg._pou
        field_7204: 256,
        // 780 obf: e.ejg._poq
        field_7205: 128
    };

    // 780 obf: e.ejg.b
    static readonly #field_7749 = {
        // 780 obf: e.ejg._pvj
        atlasTextureScale: 0.5,
        // 780 obf: e.ejg._poz
        field_7203: 8,
        // 780 obf: e.ejg._pou
        field_7204: 256,
        // 780 obf: e.ejg._poq
        field_7205: 128
    };

    // 780 obf: e.ejg.a
    static #field_7750: number | undefined = undefined;

    private constructor() {}

    // 780 obf: e.ejg._qk
    static readonly LOW: number = 0;

    // 780 obf: e.ejg._ql
    static readonly MEDIUM: number = 1;

    // 780 obf: e.ejg._qn
    static readonly HIGH: number = 2;

    // 780 obf: e.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 780 obf: e._pvj
            atlasTextureScale: number;
            // 780 obf: e._poz
            field_7203: number;
            // 780 obf: e._pou
            field_7204: number;
            // 780 obf: e._poq
            field_7205: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_7747;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_7748;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_7749;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_7750 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7203 = var1.field_7203;
        TextureAtlasSettings.field_7204 = var1.field_7204;
        TextureAtlasSettings.field_7205 = var1.field_7205;
        while (
            TextureAtlasSettings.field_7204 * TextureAtlasSettings.field_7203 > arg1 ||
            TextureAtlasSettings.field_7205 * TextureAtlasSettings.field_7203 > arg1
        ) {
            TextureAtlasSettings.field_7204 /= 2;
            TextureAtlasSettings.field_7205 /= 2;
        }
    }

    // 780 obf: e.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_7750;
    }

    // 780 obf: e.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_7750 !== undefined;
    }

    // 780 obf: e.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_7750,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7203,
            atlasWidth: TextureAtlasSettings.field_7204,
            atlasHeight: TextureAtlasSettings.field_7205
        };
    }

    // 780 obf: e.ejg._bg
    static init(arg0: {
        // 780 obf: e._uiq
        atlasConfigMode: number;
        // 780 obf: e._hac
        textureScale: number;
        // 780 obf: e._uir
        atlasCellSize: number;
        // 780 obf: e._uis
        atlasWidth: number;
        // 780 obf: e._uiu
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_7750 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7203 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7204 = arg0.atlasWidth;
        TextureAtlasSettings.field_7205 = arg0.atlasHeight;
    }

    // 780 obf: e.ejg._pvj
    static atlasTextureScale: number;

    // 780 obf: e.ejg._poz
    static field_7203: number;

    // 780 obf: e.ejg._pou
    static field_7204: number;

    // 780 obf: e.ejg._poq
    static field_7205: number;
}
