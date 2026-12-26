// 783 obf: bootstrap.cao.d
// 783 obf: bootstrap.cao
export class TextureAtlasSettings {
    // 783 obf: bootstrap.cao.c
    static readonly #field_4580 = {
        // 783 obf: bootstrap.cao._uji
        field_1028: 1,
        // 783 obf: bootstrap.cao._jmr
        field_1029: 16,
        // 783 obf: bootstrap.cao._jmn
        field_1030: 256,
        // 783 obf: bootstrap.cao._jml
        field_1031: 128
    };

    // 783 obf: bootstrap.cao.e
    static readonly #field_4581 = {
        // 783 obf: bootstrap.cao._uji
        field_1028: 0.75,
        // 783 obf: bootstrap.cao._jmr
        field_1029: 8,
        // 783 obf: bootstrap.cao._jmn
        field_1030: 256,
        // 783 obf: bootstrap.cao._jml
        field_1031: 128
    };

    // 783 obf: bootstrap.cao.b
    static readonly #field_4582 = {
        // 783 obf: bootstrap.cao._uji
        field_1028: 0.5,
        // 783 obf: bootstrap.cao._jmr
        field_1029: 8,
        // 783 obf: bootstrap.cao._jmn
        field_1030: 256,
        // 783 obf: bootstrap.cao._jml
        field_1031: 128
    };

    // 783 obf: bootstrap.cao.a
    static #field_4583: number | undefined = undefined;

    private constructor() {}

    // 783 obf: bootstrap.cao._pi
    static readonly LOW: number = 0;

    // 783 obf: bootstrap.cao._pj
    static readonly field_960: number = 1;

    // 783 obf: bootstrap.cao._pk
    static readonly HIGH: number = 2;

    // 783 obf: bootstrap.cao._ujj
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 783 obf: bootstrap._uji
            field_1028: number;
            // 783 obf: bootstrap._jmr
            field_1029: number;
            // 783 obf: bootstrap._jmn
            field_1030: number;
            // 783 obf: bootstrap._jml
            field_1031: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4580;
        } else if (arg0 === TextureAtlasSettings.field_960) {
            var1 = TextureAtlasSettings.#field_4581;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4582;
        } else {
            throw new Error('1740 ' + arg0);
        }

        TextureAtlasSettings.#field_4583 = arg0;
        TextureAtlasSettings.field_1028 = var1.field_1028;
        TextureAtlasSettings.field_1029 = var1.field_1029;
        TextureAtlasSettings.field_1030 = var1.field_1030;
        TextureAtlasSettings.field_1031 = var1.field_1031;
        while (
            TextureAtlasSettings.field_1030 * TextureAtlasSettings.field_1029 > arg1 ||
            TextureAtlasSettings.field_1031 * TextureAtlasSettings.field_1029 > arg1
        ) {
            TextureAtlasSettings.field_1030 /= 2;
            TextureAtlasSettings.field_1031 /= 2;
        }
    }

    // 783 obf: bootstrap.cao._ujk
    static method_802(): number | undefined {
        return TextureAtlasSettings.#field_4583;
    }

    // 783 obf: bootstrap.cao._ujl
    static method_803(): boolean {
        return TextureAtlasSettings.#field_4583 !== undefined;
    }

    // 783 obf: bootstrap.cao._bcp
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4583,
            textureScale: TextureAtlasSettings.field_1028,
            atlasCellSize: TextureAtlasSettings.field_1029,
            atlasWidth: TextureAtlasSettings.field_1030,
            atlasHeight: TextureAtlasSettings.field_1031
        };
    }

    // 783 obf: bootstrap.cao._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ujn
        atlasConfigMode: number;
        // 783 obf: bootstrap._gzv
        textureScale: number;
        // 783 obf: bootstrap._ujp
        atlasCellSize: number;
        // 783 obf: bootstrap._ujq
        atlasWidth: number;
        // 783 obf: bootstrap._ujr
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4583 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_1028 = arg0.textureScale;
        TextureAtlasSettings.field_1029 = arg0.atlasCellSize;
        TextureAtlasSettings.field_1030 = arg0.atlasWidth;
        TextureAtlasSettings.field_1031 = arg0.atlasHeight;
    }

    // 783 obf: bootstrap.cao._uji
    static field_1028: number;

    // 783 obf: bootstrap.cao._jmr
    static field_1029: number;

    // 783 obf: bootstrap.cao._jmn
    static field_1030: number;

    // 783 obf: bootstrap.cao._jml
    static field_1031: number;
}
