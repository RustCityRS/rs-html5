// 822 obf: g.fvk.d
// 822 obf: g.fvk
export class TextureAtlasSettings {
    // 822 obf: g.fvk.c
    static readonly #field_9370 = {
        // 822 obf: g.fvk._pvj
        atlasTextureScale: 1,
        // 822 obf: g.fvk._poz
        field_8727: 16,
        // 822 obf: g.fvk._pou
        field_8728: 256,
        // 822 obf: g.fvk._poq
        field_8729: 128
    };

    // 822 obf: g.fvk.e
    static readonly #field_9371 = {
        // 822 obf: g.fvk._pvj
        atlasTextureScale: 0.75,
        // 822 obf: g.fvk._poz
        field_8727: 8,
        // 822 obf: g.fvk._pou
        field_8728: 256,
        // 822 obf: g.fvk._poq
        field_8729: 128
    };

    // 822 obf: g.fvk.b
    static readonly #field_9372 = {
        // 822 obf: g.fvk._pvj
        atlasTextureScale: 0.5,
        // 822 obf: g.fvk._poz
        field_8727: 8,
        // 822 obf: g.fvk._pou
        field_8728: 256,
        // 822 obf: g.fvk._poq
        field_8729: 128
    };

    // 822 obf: g.fvk.a
    static #field_9373: number | undefined = undefined;

    private constructor() {}

    // 822 obf: g.fvk._qk
    static readonly LOW: number = 0;

    // 822 obf: g.fvk._ql
    static readonly MEDIUM: number = 1;

    // 822 obf: g.fvk._qn
    static readonly HIGH: number = 2;

    // 822 obf: g.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 822 obf: g._pvj
            atlasTextureScale: number;
            // 822 obf: g._poz
            field_8727: number;
            // 822 obf: g._pou
            field_8728: number;
            // 822 obf: g._poq
            field_8729: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9370;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9371;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9372;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9373 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8727 = var1.field_8727;
        TextureAtlasSettings.field_8728 = var1.field_8728;
        TextureAtlasSettings.field_8729 = var1.field_8729;
        while (
            TextureAtlasSettings.field_8728 * TextureAtlasSettings.field_8727 > arg1 ||
            TextureAtlasSettings.field_8729 * TextureAtlasSettings.field_8727 > arg1
        ) {
            TextureAtlasSettings.field_8728 /= 2;
            TextureAtlasSettings.field_8729 /= 2;
        }
    }

    // 822 obf: g.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9373;
    }

    // 822 obf: g.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9373 !== undefined;
    }

    // 822 obf: g.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9373,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8727,
            atlasWidth: TextureAtlasSettings.field_8728,
            atlasHeight: TextureAtlasSettings.field_8729
        };
    }

    // 822 obf: g.fvk._bg
    static init(arg0: {
        // 822 obf: g._vkw
        atlasConfigMode: number;
        // 822 obf: g._hga
        textureScale: number;
        // 822 obf: g._vky
        atlasCellSize: number;
        // 822 obf: g._vla
        atlasWidth: number;
        // 822 obf: g._vlb
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9373 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8727 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8728 = arg0.atlasWidth;
        TextureAtlasSettings.field_8729 = arg0.atlasHeight;
    }

    // 822 obf: g.fvk._pvj
    static atlasTextureScale: number;

    // 822 obf: g.fvk._poz
    static field_8727: number;

    // 822 obf: g.fvk._pou
    static field_8728: number;

    // 822 obf: g.fvk._poq
    static field_8729: number;
}
