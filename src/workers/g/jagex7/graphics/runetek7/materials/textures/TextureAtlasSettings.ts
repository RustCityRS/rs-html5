// 783 obf: g.fvk.d
// 783 obf: g.fvk
export class TextureAtlasSettings {
    // 783 obf: g.fvk.c
    static readonly #field_9030 = {
        // 783 obf: g.fvk._pvj
        atlasTextureScale: 1,
        // 783 obf: g.fvk._poz
        field_8392: 16,
        // 783 obf: g.fvk._pou
        field_8393: 256,
        // 783 obf: g.fvk._poq
        field_8394: 128
    };

    // 783 obf: g.fvk.e
    static readonly #field_9031 = {
        // 783 obf: g.fvk._pvj
        atlasTextureScale: 0.75,
        // 783 obf: g.fvk._poz
        field_8392: 8,
        // 783 obf: g.fvk._pou
        field_8393: 256,
        // 783 obf: g.fvk._poq
        field_8394: 128
    };

    // 783 obf: g.fvk.b
    static readonly #field_9032 = {
        // 783 obf: g.fvk._pvj
        atlasTextureScale: 0.5,
        // 783 obf: g.fvk._poz
        field_8392: 8,
        // 783 obf: g.fvk._pou
        field_8393: 256,
        // 783 obf: g.fvk._poq
        field_8394: 128
    };

    // 783 obf: g.fvk.a
    static #field_9033: number | undefined = undefined;

    private constructor() {}

    // 783 obf: g.fvk._qk
    static readonly LOW: number = 0;

    // 783 obf: g.fvk._ql
    static readonly MEDIUM: number = 1;

    // 783 obf: g.fvk._qn
    static readonly HIGH: number = 2;

    // 783 obf: g.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 783 obf: g._pvj
            atlasTextureScale: number;
            // 783 obf: g._poz
            field_8392: number;
            // 783 obf: g._pou
            field_8393: number;
            // 783 obf: g._poq
            field_8394: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9030;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9031;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9032;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9033 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8392 = var1.field_8392;
        TextureAtlasSettings.field_8393 = var1.field_8393;
        TextureAtlasSettings.field_8394 = var1.field_8394;
        while (
            TextureAtlasSettings.field_8393 * TextureAtlasSettings.field_8392 > arg1 ||
            TextureAtlasSettings.field_8394 * TextureAtlasSettings.field_8392 > arg1
        ) {
            TextureAtlasSettings.field_8393 /= 2;
            TextureAtlasSettings.field_8394 /= 2;
        }
    }

    // 783 obf: g.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9033;
    }

    // 783 obf: g.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9033 !== undefined;
    }

    // 783 obf: g.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9033,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8392,
            atlasWidth: TextureAtlasSettings.field_8393,
            atlasHeight: TextureAtlasSettings.field_8394
        };
    }

    // 783 obf: g.fvk._bg
    static init(arg0: {
        // 783 obf: g._ujn
        atlasConfigMode: number;
        // 783 obf: g._gzv
        textureScale: number;
        // 783 obf: g._ujp
        atlasCellSize: number;
        // 783 obf: g._ujq
        atlasWidth: number;
        // 783 obf: g._ujr
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9033 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8392 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8393 = arg0.atlasWidth;
        TextureAtlasSettings.field_8394 = arg0.atlasHeight;
    }

    // 783 obf: g.fvk._pvj
    static atlasTextureScale: number;

    // 783 obf: g.fvk._poz
    static field_8392: number;

    // 783 obf: g.fvk._pou
    static field_8393: number;

    // 783 obf: g.fvk._poq
    static field_8394: number;
}
