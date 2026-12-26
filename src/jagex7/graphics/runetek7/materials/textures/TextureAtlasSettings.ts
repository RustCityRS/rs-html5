// 831 obf: bootstrap.bkj.d
// 831 obf: bootstrap.bkj
export class TextureAtlasSettings {
    // 831 obf: bootstrap.bkj.c
    static readonly #field_4605 = {
        // 831 obf: bootstrap.bkj._vuu
        field_892: 1,
        // 831 obf: bootstrap.bkj._jzl
        field_893: 16,
        // 831 obf: bootstrap.bkj._jzj
        field_894: 256,
        // 831 obf: bootstrap.bkj._jzh
        field_895: 128
    };

    // 831 obf: bootstrap.bkj.e
    static readonly #field_4606 = {
        // 831 obf: bootstrap.bkj._vuu
        field_892: 0.75,
        // 831 obf: bootstrap.bkj._jzl
        field_893: 8,
        // 831 obf: bootstrap.bkj._jzj
        field_894: 256,
        // 831 obf: bootstrap.bkj._jzh
        field_895: 128
    };

    // 831 obf: bootstrap.bkj.b
    static readonly #field_4607 = {
        // 831 obf: bootstrap.bkj._vuu
        field_892: 0.5,
        // 831 obf: bootstrap.bkj._jzl
        field_893: 8,
        // 831 obf: bootstrap.bkj._jzj
        field_894: 256,
        // 831 obf: bootstrap.bkj._jzh
        field_895: 128
    };

    // 831 obf: bootstrap.bkj.a
    static #field_4608: number | undefined = undefined;

    private constructor() {}

    // 831 obf: bootstrap.bkj._qe
    static readonly LOW: number = 0;

    // 831 obf: bootstrap.bkj._qf
    static readonly field_891: number = 1;

    // 831 obf: bootstrap.bkj._qg
    static readonly HIGH: number = 2;

    // 831 obf: bootstrap.bkj._vuv
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 831 obf: bootstrap._vuu
            field_892: number;
            // 831 obf: bootstrap._jzl
            field_893: number;
            // 831 obf: bootstrap._jzj
            field_894: number;
            // 831 obf: bootstrap._jzh
            field_895: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4605;
        } else if (arg0 === TextureAtlasSettings.field_891) {
            var1 = TextureAtlasSettings.#field_4606;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4607;
        } else {
            throw new Error('860 ' + arg0);
        }

        TextureAtlasSettings.#field_4608 = arg0;
        TextureAtlasSettings.field_892 = var1.field_892;
        TextureAtlasSettings.field_893 = var1.field_893;
        TextureAtlasSettings.field_894 = var1.field_894;
        TextureAtlasSettings.field_895 = var1.field_895;
        while (
            TextureAtlasSettings.field_894 * TextureAtlasSettings.field_893 > arg1 ||
            TextureAtlasSettings.field_895 * TextureAtlasSettings.field_893 > arg1
        ) {
            TextureAtlasSettings.field_894 /= 2;
            TextureAtlasSettings.field_895 /= 2;
        }
    }

    // 831 obf: bootstrap.bkj._vuw
    static method_332(): number | undefined {
        return TextureAtlasSettings.#field_4608;
    }

    // 831 obf: bootstrap.bkj._vux
    static method_333(): boolean {
        return TextureAtlasSettings.#field_4608 !== undefined;
    }

    // 831 obf: bootstrap.bkj._bdo
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4608,
            textureScale: TextureAtlasSettings.field_892,
            atlasCellSize: TextureAtlasSettings.field_893,
            atlasWidth: TextureAtlasSettings.field_894,
            atlasHeight: TextureAtlasSettings.field_895
        };
    }

    // 831 obf: bootstrap.bkj._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._vuz
        atlasConfigMode: number;
        // 831 obf: bootstrap._hie
        textureScale: number;
        // 831 obf: bootstrap._vva
        atlasCellSize: number;
        // 831 obf: bootstrap._vvc
        atlasWidth: number;
        // 831 obf: bootstrap._vve
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4608 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_892 = arg0.textureScale;
        TextureAtlasSettings.field_893 = arg0.atlasCellSize;
        TextureAtlasSettings.field_894 = arg0.atlasWidth;
        TextureAtlasSettings.field_895 = arg0.atlasHeight;
    }

    // 831 obf: bootstrap.bkj._vuu
    static field_892: number;

    // 831 obf: bootstrap.bkj._jzl
    static field_893: number;

    // 831 obf: bootstrap.bkj._jzj
    static field_894: number;

    // 831 obf: bootstrap.bkj._jzh
    static field_895: number;
}
