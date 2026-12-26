// Candidate method: _bf = init

// 858 obf: bootstrap.vz.d
// 858 obf: bootstrap.vz
export class TextureAtlasSettings {
    // 858 obf: bootstrap.vz.c
    static readonly #field_2815 = {
        // 858 obf: bootstrap.vz._vwl
        atlasTextureScale: 1,
        // 858 obf: bootstrap.vz._jxt
        field_354: 16,
        // 858 obf: bootstrap.vz._jxq
        field_355: 256,
        // 858 obf: bootstrap.vz._jxp
        field_356: 128
    };

    // 858 obf: bootstrap.vz.e
    static readonly #field_2816 = {
        // 858 obf: bootstrap.vz._vwl
        atlasTextureScale: 0.75,
        // 858 obf: bootstrap.vz._jxt
        field_354: 8,
        // 858 obf: bootstrap.vz._jxq
        field_355: 256,
        // 858 obf: bootstrap.vz._jxp
        field_356: 128
    };

    // 858 obf: bootstrap.vz.b
    static readonly #field_2817 = {
        // 858 obf: bootstrap.vz._vwl
        atlasTextureScale: 0.5,
        // 858 obf: bootstrap.vz._jxt
        field_354: 8,
        // 858 obf: bootstrap.vz._jxq
        field_355: 256,
        // 858 obf: bootstrap.vz._jxp
        field_356: 128
    };

    // 858 obf: bootstrap.vz.a
    static #field_2818: number | undefined = undefined;

    private constructor() {}

    // 858 obf: bootstrap.vz._pq
    static readonly LOW: number = 0;

    // 858 obf: bootstrap.vz._ps
    static readonly MEDIUM: number = 1;

    // 858 obf: bootstrap.vz._pu
    static readonly HIGH: number = 2;

    // 858 obf: bootstrap.vz._vwn
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 858 obf: bootstrap._vwl
            atlasTextureScale: number;
            // 858 obf: bootstrap._jxt
            field_354: number;
            // 858 obf: bootstrap._jxq
            field_355: number;
            // 858 obf: bootstrap._jxp
            field_356: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_2815;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_2816;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_2817;
        } else {
            throw new Error('1743 ' + arg0);
        }

        TextureAtlasSettings.#field_2818 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_354 = var1.field_354;
        TextureAtlasSettings.field_355 = var1.field_355;
        TextureAtlasSettings.field_356 = var1.field_356;
        while (
            TextureAtlasSettings.field_355 * TextureAtlasSettings.field_354 > arg1 ||
            TextureAtlasSettings.field_356 * TextureAtlasSettings.field_354 > arg1
        ) {
            TextureAtlasSettings.field_355 /= 2;
            TextureAtlasSettings.field_356 /= 2;
        }
    }

    // 858 obf: bootstrap.vz._vwp
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_2818;
    }

    // 858 obf: bootstrap.vz._vwq
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_2818 !== undefined;
    }

    // 858 obf: bootstrap.vz._bdb
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_2818,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_354,
            atlasWidth: TextureAtlasSettings.field_355,
            atlasHeight: TextureAtlasSettings.field_356
        };
    }

    // 858 obf: bootstrap.vz._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._vwr
        atlasConfigMode: number;
        // 858 obf: bootstrap._hft
        textureScale: number;
        // 858 obf: bootstrap._vwt
        atlasCellSize: number;
        // 858 obf: bootstrap._vwv
        atlasWidth: number;
        // 858 obf: bootstrap._vwx
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_2818 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_354 = arg0.atlasCellSize;
        TextureAtlasSettings.field_355 = arg0.atlasWidth;
        TextureAtlasSettings.field_356 = arg0.atlasHeight;
    }

    // 858 obf: bootstrap.vz._vwl
    static atlasTextureScale: number;

    // 858 obf: bootstrap.vz._jxt
    static field_354: number;

    // 858 obf: bootstrap.vz._jxq
    static field_355: number;

    // 858 obf: bootstrap.vz._jxp
    static field_356: number;
}
