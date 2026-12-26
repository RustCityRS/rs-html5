// 855 obf: f.ejg.d
// 855 obf: f.ejg
export class TextureAtlasSettings {
    // 855 obf: f.ejg.c
    static readonly #field_8083 = {
        // 855 obf: f.ejg._pvj
        atlasTextureScale: 1,
        // 855 obf: f.ejg._poz
        field_7538: 16,
        // 855 obf: f.ejg._pou
        field_7539: 256,
        // 855 obf: f.ejg._poq
        field_7540: 128
    };

    // 855 obf: f.ejg.e
    static readonly #field_8084 = {
        // 855 obf: f.ejg._pvj
        atlasTextureScale: 0.75,
        // 855 obf: f.ejg._poz
        field_7538: 8,
        // 855 obf: f.ejg._pou
        field_7539: 256,
        // 855 obf: f.ejg._poq
        field_7540: 128
    };

    // 855 obf: f.ejg.b
    static readonly #field_8085 = {
        // 855 obf: f.ejg._pvj
        atlasTextureScale: 0.5,
        // 855 obf: f.ejg._poz
        field_7538: 8,
        // 855 obf: f.ejg._pou
        field_7539: 256,
        // 855 obf: f.ejg._poq
        field_7540: 128
    };

    // 855 obf: f.ejg.a
    static #field_8086: number | undefined = undefined;

    private constructor() {}

    // 855 obf: f.ejg._qk
    static readonly LOW: number = 0;

    // 855 obf: f.ejg._ql
    static readonly MEDIUM: number = 1;

    // 855 obf: f.ejg._qn
    static readonly HIGH: number = 2;

    // 855 obf: f.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 855 obf: f._pvj
            atlasTextureScale: number;
            // 855 obf: f._poz
            field_7538: number;
            // 855 obf: f._pou
            field_7539: number;
            // 855 obf: f._poq
            field_7540: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_8083;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_8084;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_8085;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_8086 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7538 = var1.field_7538;
        TextureAtlasSettings.field_7539 = var1.field_7539;
        TextureAtlasSettings.field_7540 = var1.field_7540;
        while (
            TextureAtlasSettings.field_7539 * TextureAtlasSettings.field_7538 > arg1 ||
            TextureAtlasSettings.field_7540 * TextureAtlasSettings.field_7538 > arg1
        ) {
            TextureAtlasSettings.field_7539 /= 2;
            TextureAtlasSettings.field_7540 /= 2;
        }
    }

    // 855 obf: f.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_8086;
    }

    // 855 obf: f.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_8086 !== undefined;
    }

    // 855 obf: f.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_8086,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7538,
            atlasWidth: TextureAtlasSettings.field_7539,
            atlasHeight: TextureAtlasSettings.field_7540
        };
    }

    // 855 obf: f.ejg._bg
    static init(arg0: {
        // 855 obf: f._vxg
        atlasConfigMode: number;
        // 855 obf: f._hgt
        textureScale: number;
        // 855 obf: f._vxh
        atlasCellSize: number;
        // 855 obf: f._vxj
        atlasWidth: number;
        // 855 obf: f._vxl
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_8086 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7538 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7539 = arg0.atlasWidth;
        TextureAtlasSettings.field_7540 = arg0.atlasHeight;
    }

    // 855 obf: f.ejg._pvj
    static atlasTextureScale: number;

    // 855 obf: f.ejg._poz
    static field_7538: number;

    // 855 obf: f.ejg._pou
    static field_7539: number;

    // 855 obf: f.ejg._poq
    static field_7540: number;
}
