// 780 obf: bootstrap.tq.d
// 780 obf: bootstrap.tq
export class TextureAtlasSettings {
    // 780 obf: bootstrap.tq.c
    static readonly #field_4620 = {
        // 780 obf: bootstrap.tq._uil
        field_919: 1,
        // 780 obf: bootstrap.tq._jml
        field_920: 16,
        // 780 obf: bootstrap.tq._jmj
        field_921: 256,
        // 780 obf: bootstrap.tq._jmi
        field_922: 128
    };

    // 780 obf: bootstrap.tq.e
    static readonly #field_4621 = {
        // 780 obf: bootstrap.tq._uil
        field_919: 0.75,
        // 780 obf: bootstrap.tq._jml
        field_920: 8,
        // 780 obf: bootstrap.tq._jmj
        field_921: 256,
        // 780 obf: bootstrap.tq._jmi
        field_922: 128
    };

    // 780 obf: bootstrap.tq.b
    static readonly #field_4622 = {
        // 780 obf: bootstrap.tq._uil
        field_919: 0.5,
        // 780 obf: bootstrap.tq._jml
        field_920: 8,
        // 780 obf: bootstrap.tq._jmj
        field_921: 256,
        // 780 obf: bootstrap.tq._jmi
        field_922: 128
    };

    // 780 obf: bootstrap.tq.a
    static #field_4623: number | undefined = undefined;

    private constructor() {}

    // 780 obf: bootstrap.tq._pi
    static readonly LOW: number = 0;

    // 780 obf: bootstrap.tq._pk
    static readonly field_538: number = 1;

    // 780 obf: bootstrap.tq._po
    static readonly HIGH: number = 2;

    // 780 obf: bootstrap.tq._uim
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 780 obf: bootstrap._uil
            field_919: number;
            // 780 obf: bootstrap._jml
            field_920: number;
            // 780 obf: bootstrap._jmj
            field_921: number;
            // 780 obf: bootstrap._jmi
            field_922: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4620;
        } else if (arg0 === TextureAtlasSettings.field_538) {
            var1 = TextureAtlasSettings.#field_4621;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4622;
        } else {
            throw new Error('1455 ' + arg0);
        }

        TextureAtlasSettings.#field_4623 = arg0;
        TextureAtlasSettings.field_919 = var1.field_919;
        TextureAtlasSettings.field_920 = var1.field_920;
        TextureAtlasSettings.field_921 = var1.field_921;
        TextureAtlasSettings.field_922 = var1.field_922;
        while (
            TextureAtlasSettings.field_921 * TextureAtlasSettings.field_920 > arg1 ||
            TextureAtlasSettings.field_922 * TextureAtlasSettings.field_920 > arg1
        ) {
            TextureAtlasSettings.field_921 /= 2;
            TextureAtlasSettings.field_922 /= 2;
        }
    }

    // 780 obf: bootstrap.tq._uin
    static method_743(): number | undefined {
        return TextureAtlasSettings.#field_4623;
    }

    // 780 obf: bootstrap.tq._uio
    static method_744(): boolean {
        return TextureAtlasSettings.#field_4623 !== undefined;
    }

    // 780 obf: bootstrap.tq._bcy
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4623,
            textureScale: TextureAtlasSettings.field_919,
            atlasCellSize: TextureAtlasSettings.field_920,
            atlasWidth: TextureAtlasSettings.field_921,
            atlasHeight: TextureAtlasSettings.field_922
        };
    }

    // 780 obf: bootstrap.tq._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._uiq
        atlasConfigMode: number;
        // 780 obf: bootstrap._hac
        textureScale: number;
        // 780 obf: bootstrap._uir
        atlasCellSize: number;
        // 780 obf: bootstrap._uis
        atlasWidth: number;
        // 780 obf: bootstrap._uiu
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4623 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_919 = arg0.textureScale;
        TextureAtlasSettings.field_920 = arg0.atlasCellSize;
        TextureAtlasSettings.field_921 = arg0.atlasWidth;
        TextureAtlasSettings.field_922 = arg0.atlasHeight;
    }

    // 780 obf: bootstrap.tq._uil
    static field_919: number;

    // 780 obf: bootstrap.tq._jml
    static field_920: number;

    // 780 obf: bootstrap.tq._jmj
    static field_921: number;

    // 780 obf: bootstrap.tq._jmi
    static field_922: number;
}
