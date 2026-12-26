// 831 obf: f.fvk.d
// 831 obf: f.fvk
export class TextureAtlasSettings {
    // 831 obf: f.fvk.c
    static readonly #field_9413 = {
        // 831 obf: f.fvk._pvj
        atlasTextureScale: 1,
        // 831 obf: f.fvk._poz
        field_8770: 16,
        // 831 obf: f.fvk._pou
        field_8771: 256,
        // 831 obf: f.fvk._poq
        field_8772: 128
    };

    // 831 obf: f.fvk.e
    static readonly #field_9414 = {
        // 831 obf: f.fvk._pvj
        atlasTextureScale: 0.75,
        // 831 obf: f.fvk._poz
        field_8770: 8,
        // 831 obf: f.fvk._pou
        field_8771: 256,
        // 831 obf: f.fvk._poq
        field_8772: 128
    };

    // 831 obf: f.fvk.b
    static readonly #field_9415 = {
        // 831 obf: f.fvk._pvj
        atlasTextureScale: 0.5,
        // 831 obf: f.fvk._poz
        field_8770: 8,
        // 831 obf: f.fvk._pou
        field_8771: 256,
        // 831 obf: f.fvk._poq
        field_8772: 128
    };

    // 831 obf: f.fvk.a
    static #field_9416: number | undefined = undefined;

    private constructor() {}

    // 831 obf: f.fvk._qk
    static readonly LOW: number = 0;

    // 831 obf: f.fvk._ql
    static readonly MEDIUM: number = 1;

    // 831 obf: f.fvk._qn
    static readonly HIGH: number = 2;

    // 831 obf: f.fvk._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 831 obf: f._pvj
            atlasTextureScale: number;
            // 831 obf: f._poz
            field_8770: number;
            // 831 obf: f._pou
            field_8771: number;
            // 831 obf: f._poq
            field_8772: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_9413;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_9414;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_9415;
        } else {
            throw new Error('2772 ' + arg0);
        }

        TextureAtlasSettings.#field_9416 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_8770 = var1.field_8770;
        TextureAtlasSettings.field_8771 = var1.field_8771;
        TextureAtlasSettings.field_8772 = var1.field_8772;
        while (
            TextureAtlasSettings.field_8771 * TextureAtlasSettings.field_8770 > arg1 ||
            TextureAtlasSettings.field_8772 * TextureAtlasSettings.field_8770 > arg1
        ) {
            TextureAtlasSettings.field_8771 /= 2;
            TextureAtlasSettings.field_8772 /= 2;
        }
    }

    // 831 obf: f.fvk._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_9416;
    }

    // 831 obf: f.fvk._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_9416 !== undefined;
    }

    // 831 obf: f.fvk._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_9416,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_8770,
            atlasWidth: TextureAtlasSettings.field_8771,
            atlasHeight: TextureAtlasSettings.field_8772
        };
    }

    // 831 obf: f.fvk._bg
    static init(arg0: {
        // 831 obf: f._vuz
        atlasConfigMode: number;
        // 831 obf: f._hie
        textureScale: number;
        // 831 obf: f._vva
        atlasCellSize: number;
        // 831 obf: f._vvc
        atlasWidth: number;
        // 831 obf: f._vve
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_9416 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_8770 = arg0.atlasCellSize;
        TextureAtlasSettings.field_8771 = arg0.atlasWidth;
        TextureAtlasSettings.field_8772 = arg0.atlasHeight;
    }

    // 831 obf: f.fvk._pvj
    static atlasTextureScale: number;

    // 831 obf: f.fvk._poz
    static field_8770: number;

    // 831 obf: f.fvk._pou
    static field_8771: number;

    // 831 obf: f.fvk._poq
    static field_8772: number;
}
