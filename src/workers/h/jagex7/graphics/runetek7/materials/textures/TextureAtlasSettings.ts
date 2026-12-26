// 855 obf: h.fvk.d
// 855 obf: h.fvk
export class TextureAtlasSettings {
    // 855 obf: h.fvk.c
    static readonly #field_9343 = {
        // 855 obf: h.fvk._pvj
        atlasTextureScale: 1,
        // 855 obf: h.fvk._poz
        field_8700: 16,
        // 855 obf: h.fvk._pou
        field_8701: 256,
        // 855 obf: h.fvk._poq
        field_8702: 128
    };

    // 855 obf: h.fvk.e
    static readonly #field_9344 = {
        // 855 obf: h.fvk._pvj
        atlasTextureScale: 0.75,
        // 855 obf: h.fvk._poz
        field_8700: 8,
        // 855 obf: h.fvk._pou
        field_8701: 256,
        // 855 obf: h.fvk._poq
        field_8702: 128
    };

    // 855 obf: h.fvk.b
    static readonly #field_9345 = {
        // 855 obf: h.fvk._pvj
        atlasTextureScale: 0.5,
        // 855 obf: h.fvk._poz
        field_8700: 8,
        // 855 obf: h.fvk._pou
        field_8701: 256,
        // 855 obf: h.fvk._poq
        field_8702: 128
    };

    // 855 obf: h.fvk.a
    static #field_9346: number | undefined = undefined;

    private constructor() {}

    // 855 obf: h.fvk._qk
    static readonly LOW: number = 0;

    // 855 obf: h.fvk._ql
    static readonly MEDIUM: number = 1;

    // 855 obf: h.fvk._qn
    static readonly HIGH: number = 2;

    // 855 obf: h.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 855 obf: h._pvj
            atlasTextureScale: number;
            // 855 obf: h._poz
            field_8700: number;
            // 855 obf: h._pou
            field_8701: number;
            // 855 obf: h._poq
            field_8702: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9343;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9344;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9345;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9346 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8700 = var1.field_8700;
        TextureAtlasSettings.field_8701 = var1.field_8701;
        TextureAtlasSettings.field_8702 = var1.field_8702;
        while (
            TextureAtlasSettings.field_8701 * TextureAtlasSettings.field_8700 > arg1 ||
            TextureAtlasSettings.field_8702 * TextureAtlasSettings.field_8700 > arg1
        ) {
            TextureAtlasSettings.field_8701 /= 2;
            TextureAtlasSettings.field_8702 /= 2;
        }
    }

    // 855 obf: h.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9346;
    }

    // 855 obf: h.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9346 !== undefined;
    }

    // 855 obf: h.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9346,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8700,
            atlasWidth: TextureAtlasSettings.field_8701,
            atlasHeight: TextureAtlasSettings.field_8702
        };
    }

    // 855 obf: h.fvk._bg
    static init(arg0: {
        // 855 obf: h._vxg
        atlasConfigMode: number;
        // 855 obf: h._hgt
        textureScale: number;
        // 855 obf: h._vxh
        atlasCellSize: number;
        // 855 obf: h._vxj
        atlasWidth: number;
        // 855 obf: h._vxl
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9346 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8700 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8701 = arg0.atlasWidth;
        TextureAtlasSettings.field_8702 = arg0.atlasHeight;
    }

    // 855 obf: h.fvk._pvj
    static atlasTextureScale: number;

    // 855 obf: h.fvk._poz
    static field_8700: number;

    // 855 obf: h.fvk._pou
    static field_8701: number;

    // 855 obf: h.fvk._poq
    static field_8702: number;
}
