// 822 obf: bootstrap.bhx.d
// 822 obf: bootstrap.bhx
export class TextureAtlasSettings {
    // 822 obf: bootstrap.bhx.c
    static readonly #field_4389 = {
        // 822 obf: bootstrap.bhx._vkq
        field_207: 1,
        // 822 obf: bootstrap.bhx._jtv
        field_208: 16,
        // 822 obf: bootstrap.bhx._jts
        field_209: 256,
        // 822 obf: bootstrap.bhx._jtq
        field_210: 128
    };

    // 822 obf: bootstrap.bhx.e
    static readonly #field_4390 = {
        // 822 obf: bootstrap.bhx._vkq
        field_207: 0.75,
        // 822 obf: bootstrap.bhx._jtv
        field_208: 8,
        // 822 obf: bootstrap.bhx._jts
        field_209: 256,
        // 822 obf: bootstrap.bhx._jtq
        field_210: 128
    };

    // 822 obf: bootstrap.bhx.b
    static readonly #field_4391 = {
        // 822 obf: bootstrap.bhx._vkq
        field_207: 0.5,
        // 822 obf: bootstrap.bhx._jtv
        field_208: 8,
        // 822 obf: bootstrap.bhx._jts
        field_209: 256,
        // 822 obf: bootstrap.bhx._jtq
        field_210: 128
    };

    // 822 obf: bootstrap.bhx.a
    static #field_4392: number | undefined = undefined;

    private constructor() {}

    // 822 obf: bootstrap.bhx._pn
    static readonly LOW: number = 0;

    // 822 obf: bootstrap.bhx._po
    static readonly field_206: number = 1;

    // 822 obf: bootstrap.bhx._pq
    static readonly HIGH: number = 2;

    // 822 obf: bootstrap.bhx._vks
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 822 obf: bootstrap._vkq
            field_207: number;
            // 822 obf: bootstrap._jtv
            field_208: number;
            // 822 obf: bootstrap._jts
            field_209: number;
            // 822 obf: bootstrap._jtq
            field_210: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4389;
        } else if (arg0 === TextureAtlasSettings.field_206) {
            var1 = TextureAtlasSettings.#field_4390;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4391;
        } else {
            throw new Error('1598 ' + arg0);
        }

        TextureAtlasSettings.#field_4392 = arg0;
        TextureAtlasSettings.field_207 = var1.field_207;
        TextureAtlasSettings.field_208 = var1.field_208;
        TextureAtlasSettings.field_209 = var1.field_209;
        TextureAtlasSettings.field_210 = var1.field_210;
        while (
            TextureAtlasSettings.field_209 * TextureAtlasSettings.field_208 > arg1 ||
            TextureAtlasSettings.field_210 * TextureAtlasSettings.field_208 > arg1
        ) {
            TextureAtlasSettings.field_209 /= 2;
            TextureAtlasSettings.field_210 /= 2;
        }
    }

    // 822 obf: bootstrap.bhx._vku
    static method_153(): number | undefined {
        return TextureAtlasSettings.#field_4392;
    }

    // 822 obf: bootstrap.bhx._vkv
    static method_154(): boolean {
        return TextureAtlasSettings.#field_4392 !== undefined;
    }

    // 822 obf: bootstrap.bhx._bdd
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4392,
            textureScale: TextureAtlasSettings.field_207,
            atlasCellSize: TextureAtlasSettings.field_208,
            atlasWidth: TextureAtlasSettings.field_209,
            atlasHeight: TextureAtlasSettings.field_210
        };
    }

    // 822 obf: bootstrap.bhx._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._vkw
        atlasConfigMode: number;
        // 822 obf: bootstrap._hga
        textureScale: number;
        // 822 obf: bootstrap._vky
        atlasCellSize: number;
        // 822 obf: bootstrap._vla
        atlasWidth: number;
        // 822 obf: bootstrap._vlb
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4392 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_207 = arg0.textureScale;
        TextureAtlasSettings.field_208 = arg0.atlasCellSize;
        TextureAtlasSettings.field_209 = arg0.atlasWidth;
        TextureAtlasSettings.field_210 = arg0.atlasHeight;
    }

    // 822 obf: bootstrap.bhx._vkq
    static field_207: number;

    // 822 obf: bootstrap.bhx._jtv
    static field_208: number;

    // 822 obf: bootstrap.bhx._jts
    static field_209: number;

    // 822 obf: bootstrap.bhx._jtq
    static field_210: number;
}
