// 854 obf: bootstrap.om.d
// 854 obf: bootstrap.om
export class TextureAtlasSettings {
    // 854 obf: bootstrap.om.c
    static readonly #field_4522 = {
        // 854 obf: bootstrap.om._vxv
        field_459: 1,
        // 854 obf: bootstrap.om._jxb
        field_460: 16,
        // 854 obf: bootstrap.om._jwx
        field_461: 256,
        // 854 obf: bootstrap.om._jwv
        field_462: 128
    };

    // 854 obf: bootstrap.om.e
    static readonly #field_4523 = {
        // 854 obf: bootstrap.om._vxv
        field_459: 0.75,
        // 854 obf: bootstrap.om._jxb
        field_460: 8,
        // 854 obf: bootstrap.om._jwx
        field_461: 256,
        // 854 obf: bootstrap.om._jwv
        field_462: 128
    };

    // 854 obf: bootstrap.om.b
    static readonly #field_4524 = {
        // 854 obf: bootstrap.om._vxv
        field_459: 0.5,
        // 854 obf: bootstrap.om._jxb
        field_460: 8,
        // 854 obf: bootstrap.om._jwx
        field_461: 256,
        // 854 obf: bootstrap.om._jwv
        field_462: 128
    };

    // 854 obf: bootstrap.om.a
    static #field_4525: number | undefined = undefined;

    private constructor() {}

    // 854 obf: bootstrap.om._qb
    static readonly LOW: number = 0;

    // 854 obf: bootstrap.om._qd
    static readonly field_458: number = 1;

    // 854 obf: bootstrap.om._qe
    static readonly HIGH: number = 2;

    // 854 obf: bootstrap.om._vxx
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 854 obf: bootstrap._vxv
            field_459: number;
            // 854 obf: bootstrap._jxb
            field_460: number;
            // 854 obf: bootstrap._jwx
            field_461: number;
            // 854 obf: bootstrap._jwv
            field_462: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4522;
        } else if (arg0 === TextureAtlasSettings.field_458) {
            var1 = TextureAtlasSettings.#field_4523;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4524;
        } else {
            throw new Error('1877 ' + arg0);
        }

        TextureAtlasSettings.#field_4525 = arg0;
        TextureAtlasSettings.field_459 = var1.field_459;
        TextureAtlasSettings.field_460 = var1.field_460;
        TextureAtlasSettings.field_461 = var1.field_461;
        TextureAtlasSettings.field_462 = var1.field_462;
        while (
            TextureAtlasSettings.field_461 * TextureAtlasSettings.field_460 > arg1 ||
            TextureAtlasSettings.field_462 * TextureAtlasSettings.field_460 > arg1
        ) {
            TextureAtlasSettings.field_461 /= 2;
            TextureAtlasSettings.field_462 /= 2;
        }
    }

    // 854 obf: bootstrap.om._vxz
    static method_355(): number | undefined {
        return TextureAtlasSettings.#field_4525;
    }

    // 854 obf: bootstrap.om._vya
    static method_356(): boolean {
        return TextureAtlasSettings.#field_4525 !== undefined;
    }

    // 854 obf: bootstrap.om._bcw
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4525,
            textureScale: TextureAtlasSettings.field_459,
            atlasCellSize: TextureAtlasSettings.field_460,
            atlasWidth: TextureAtlasSettings.field_461,
            atlasHeight: TextureAtlasSettings.field_462
        };
    }

    // 854 obf: bootstrap.om._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._vyb
        atlasConfigMode: number;
        // 854 obf: bootstrap._hgh
        textureScale: number;
        // 854 obf: bootstrap._vyd
        atlasCellSize: number;
        // 854 obf: bootstrap._vyf
        atlasWidth: number;
        // 854 obf: bootstrap._vyh
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4525 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_459 = arg0.textureScale;
        TextureAtlasSettings.field_460 = arg0.atlasCellSize;
        TextureAtlasSettings.field_461 = arg0.atlasWidth;
        TextureAtlasSettings.field_462 = arg0.atlasHeight;
    }

    // 854 obf: bootstrap.om._vxv
    static field_459: number;

    // 854 obf: bootstrap.om._jxb
    static field_460: number;

    // 854 obf: bootstrap.om._jwx
    static field_461: number;

    // 854 obf: bootstrap.om._jwv
    static field_462: number;
}
