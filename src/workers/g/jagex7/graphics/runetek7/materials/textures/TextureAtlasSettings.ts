// 854 obf: g.fvk.d
// 854 obf: g.fvk
export class TextureAtlasSettings {
    // 854 obf: g.fvk.c
    static readonly #field_9349 = {
        // 854 obf: g.fvk._pvj
        atlasTextureScale: 1,
        // 854 obf: g.fvk._poz
        field_8706: 16,
        // 854 obf: g.fvk._pou
        field_8707: 256,
        // 854 obf: g.fvk._poq
        field_8708: 128
    };

    // 854 obf: g.fvk.e
    static readonly #field_9350 = {
        // 854 obf: g.fvk._pvj
        atlasTextureScale: 0.75,
        // 854 obf: g.fvk._poz
        field_8706: 8,
        // 854 obf: g.fvk._pou
        field_8707: 256,
        // 854 obf: g.fvk._poq
        field_8708: 128
    };

    // 854 obf: g.fvk.b
    static readonly #field_9351 = {
        // 854 obf: g.fvk._pvj
        atlasTextureScale: 0.5,
        // 854 obf: g.fvk._poz
        field_8706: 8,
        // 854 obf: g.fvk._pou
        field_8707: 256,
        // 854 obf: g.fvk._poq
        field_8708: 128
    };

    // 854 obf: g.fvk.a
    static #field_9352: number | undefined = undefined;

    private constructor() {}

    // 854 obf: g.fvk._qk
    static readonly LOW: number = 0;

    // 854 obf: g.fvk._ql
    static readonly MEDIUM: number = 1;

    // 854 obf: g.fvk._qn
    static readonly HIGH: number = 2;

    // 854 obf: g.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 854 obf: g._pvj
            atlasTextureScale: number;
            // 854 obf: g._poz
            field_8706: number;
            // 854 obf: g._pou
            field_8707: number;
            // 854 obf: g._poq
            field_8708: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9349;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9350;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9351;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9352 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8706 = var1.field_8706;
        TextureAtlasSettings.field_8707 = var1.field_8707;
        TextureAtlasSettings.field_8708 = var1.field_8708;
        while (
            TextureAtlasSettings.field_8707 * TextureAtlasSettings.field_8706 > arg1 ||
            TextureAtlasSettings.field_8708 * TextureAtlasSettings.field_8706 > arg1
        ) {
            TextureAtlasSettings.field_8707 /= 2;
            TextureAtlasSettings.field_8708 /= 2;
        }
    }

    // 854 obf: g.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9352;
    }

    // 854 obf: g.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9352 !== undefined;
    }

    // 854 obf: g.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9352,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8706,
            atlasWidth: TextureAtlasSettings.field_8707,
            atlasHeight: TextureAtlasSettings.field_8708
        };
    }

    // 854 obf: g.fvk._bg
    static init(arg0: {
        // 854 obf: g._vyb
        atlasConfigMode: number;
        // 854 obf: g._hgh
        textureScale: number;
        // 854 obf: g._vyd
        atlasCellSize: number;
        // 854 obf: g._vyf
        atlasWidth: number;
        // 854 obf: g._vyh
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9352 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8706 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8707 = arg0.atlasWidth;
        TextureAtlasSettings.field_8708 = arg0.atlasHeight;
    }

    // 854 obf: g.fvk._pvj
    static atlasTextureScale: number;

    // 854 obf: g.fvk._poz
    static field_8706: number;

    // 854 obf: g.fvk._pou
    static field_8707: number;

    // 854 obf: g.fvk._poq
    static field_8708: number;
}
