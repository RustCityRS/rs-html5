// 855 obf: bootstrap.pf.d
// 855 obf: bootstrap.pf
export class TextureAtlasSettings {
    // 855 obf: bootstrap.pf.c
    static readonly #field_4248 = {
        // 855 obf: bootstrap.pf._vwz
        field_85: 1,
        // 855 obf: bootstrap.pf._jxi
        field_86: 16,
        // 855 obf: bootstrap.pf._jxg
        field_87: 256,
        // 855 obf: bootstrap.pf._jxf
        field_88: 128
    };

    // 855 obf: bootstrap.pf.e
    static readonly #field_4249 = {
        // 855 obf: bootstrap.pf._vwz
        field_85: 0.75,
        // 855 obf: bootstrap.pf._jxi
        field_86: 8,
        // 855 obf: bootstrap.pf._jxg
        field_87: 256,
        // 855 obf: bootstrap.pf._jxf
        field_88: 128
    };

    // 855 obf: bootstrap.pf.b
    static readonly #field_4250 = {
        // 855 obf: bootstrap.pf._vwz
        field_85: 0.5,
        // 855 obf: bootstrap.pf._jxi
        field_86: 8,
        // 855 obf: bootstrap.pf._jxg
        field_87: 256,
        // 855 obf: bootstrap.pf._jxf
        field_88: 128
    };

    // 855 obf: bootstrap.pf.a
    static #field_4251: number | undefined = undefined;

    private constructor() {}

    // 855 obf: bootstrap.pf._ps
    static readonly LOW: number = 0;

    // 855 obf: bootstrap.pf._pu
    static readonly field_84: number = 1;

    // 855 obf: bootstrap.pf._pw
    static readonly HIGH: number = 2;

    // 855 obf: bootstrap.pf._vxb
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 855 obf: bootstrap._vwz
            field_85: number;
            // 855 obf: bootstrap._jxi
            field_86: number;
            // 855 obf: bootstrap._jxg
            field_87: number;
            // 855 obf: bootstrap._jxf
            field_88: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4248;
        } else if (arg0 === TextureAtlasSettings.field_84) {
            var1 = TextureAtlasSettings.#field_4249;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4250;
        } else {
            throw new Error('1668 ' + arg0);
        }

        TextureAtlasSettings.#field_4251 = arg0;
        TextureAtlasSettings.field_85 = var1.field_85;
        TextureAtlasSettings.field_86 = var1.field_86;
        TextureAtlasSettings.field_87 = var1.field_87;
        TextureAtlasSettings.field_88 = var1.field_88;
        while (
            TextureAtlasSettings.field_87 * TextureAtlasSettings.field_86 > arg1 ||
            TextureAtlasSettings.field_88 * TextureAtlasSettings.field_86 > arg1
        ) {
            TextureAtlasSettings.field_87 /= 2;
            TextureAtlasSettings.field_88 /= 2;
        }
    }

    // 855 obf: bootstrap.pf._vxd
    static method_77(): number | undefined {
        return TextureAtlasSettings.#field_4251;
    }

    // 855 obf: bootstrap.pf._vxf
    static method_78(): boolean {
        return TextureAtlasSettings.#field_4251 !== undefined;
    }

    // 855 obf: bootstrap.pf._bcq
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4251,
            textureScale: TextureAtlasSettings.field_85,
            atlasCellSize: TextureAtlasSettings.field_86,
            atlasWidth: TextureAtlasSettings.field_87,
            atlasHeight: TextureAtlasSettings.field_88
        };
    }

    // 855 obf: bootstrap.pf._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._vxg
        atlasConfigMode: number;
        // 855 obf: bootstrap._hgt
        textureScale: number;
        // 855 obf: bootstrap._vxh
        atlasCellSize: number;
        // 855 obf: bootstrap._vxj
        atlasWidth: number;
        // 855 obf: bootstrap._vxl
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4251 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_85 = arg0.textureScale;
        TextureAtlasSettings.field_86 = arg0.atlasCellSize;
        TextureAtlasSettings.field_87 = arg0.atlasWidth;
        TextureAtlasSettings.field_88 = arg0.atlasHeight;
    }

    // 855 obf: bootstrap.pf._vwz
    static field_85: number;

    // 855 obf: bootstrap.pf._jxi
    static field_86: number;

    // 855 obf: bootstrap.pf._jxg
    static field_87: number;

    // 855 obf: bootstrap.pf._jxf
    static field_88: number;
}
