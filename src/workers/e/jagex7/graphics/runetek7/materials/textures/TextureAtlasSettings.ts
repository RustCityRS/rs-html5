// 789 obf: e.ejg.d
// 789 obf: e.ejg
export class TextureAtlasSettings {
    // 789 obf: e.ejg.c
    static readonly #field_7884 = {
        // 789 obf: e.ejg._pvj
        atlasTextureScale: 1,
        // 789 obf: e.ejg._poz
        field_7344: 16,
        // 789 obf: e.ejg._pou
        field_7345: 256,
        // 789 obf: e.ejg._poq
        field_7346: 128
    };

    // 789 obf: e.ejg.e
    static readonly #field_7885 = {
        // 789 obf: e.ejg._pvj
        atlasTextureScale: 0.75,
        // 789 obf: e.ejg._poz
        field_7344: 8,
        // 789 obf: e.ejg._pou
        field_7345: 256,
        // 789 obf: e.ejg._poq
        field_7346: 128
    };

    // 789 obf: e.ejg.b
    static readonly #field_7886 = {
        // 789 obf: e.ejg._pvj
        atlasTextureScale: 0.5,
        // 789 obf: e.ejg._poz
        field_7344: 8,
        // 789 obf: e.ejg._pou
        field_7345: 256,
        // 789 obf: e.ejg._poq
        field_7346: 128
    };

    // 789 obf: e.ejg.a
    static #field_7887: number | undefined = undefined;

    private constructor() {}

    // 789 obf: e.ejg._qk
    static readonly LOW: number = 0;

    // 789 obf: e.ejg._ql
    static readonly MEDIUM: number = 1;

    // 789 obf: e.ejg._qn
    static readonly HIGH: number = 2;

    // 789 obf: e.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 789 obf: e._pvj
            atlasTextureScale: number;
            // 789 obf: e._poz
            field_7344: number;
            // 789 obf: e._pou
            field_7345: number;
            // 789 obf: e._poq
            field_7346: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_7884;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_7885;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_7886;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_7887 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7344 = var1.field_7344;
        TextureAtlasSettings.field_7345 = var1.field_7345;
        TextureAtlasSettings.field_7346 = var1.field_7346;
        while (
            TextureAtlasSettings.field_7345 * TextureAtlasSettings.field_7344 > arg1 ||
            TextureAtlasSettings.field_7346 * TextureAtlasSettings.field_7344 > arg1
        ) {
            TextureAtlasSettings.field_7345 /= 2;
            TextureAtlasSettings.field_7346 /= 2;
        }
    }

    // 789 obf: e.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_7887;
    }

    // 789 obf: e.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_7887 !== undefined;
    }

    // 789 obf: e.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_7887,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7344,
            atlasWidth: TextureAtlasSettings.field_7345,
            atlasHeight: TextureAtlasSettings.field_7346
        };
    }

    // 789 obf: e.ejg._bg
    static init(arg0: {
        // 789 obf: e._uvl
        atlasConfigMode: number;
        // 789 obf: e._hch
        textureScale: number;
        // 789 obf: e._uvn
        atlasCellSize: number;
        // 789 obf: e._uvp
        atlasWidth: number;
        // 789 obf: e._uvq
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_7887 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7344 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7345 = arg0.atlasWidth;
        TextureAtlasSettings.field_7346 = arg0.atlasHeight;
    }

    // 789 obf: e.ejg._pvj
    static atlasTextureScale: number;

    // 789 obf: e.ejg._poz
    static field_7344: number;

    // 789 obf: e.ejg._pou
    static field_7345: number;

    // 789 obf: e.ejg._poq
    static field_7346: number;
}
