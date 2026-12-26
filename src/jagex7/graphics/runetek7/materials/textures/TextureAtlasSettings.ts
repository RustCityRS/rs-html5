// 789 obf: bootstrap.byu.d
// 789 obf: bootstrap.byu
export class TextureAtlasSettings {
    // 789 obf: bootstrap.byu.c
    static readonly #field_4360 = {
        // 789 obf: bootstrap.byu._uve
        field_214: 1,
        // 789 obf: bootstrap.byu._jpb
        field_215: 16,
        // 789 obf: bootstrap.byu._joy
        field_216: 256,
        // 789 obf: bootstrap.byu._jox
        field_217: 128
    };

    // 789 obf: bootstrap.byu.e
    static readonly #field_4361 = {
        // 789 obf: bootstrap.byu._uve
        field_214: 0.75,
        // 789 obf: bootstrap.byu._jpb
        field_215: 8,
        // 789 obf: bootstrap.byu._joy
        field_216: 256,
        // 789 obf: bootstrap.byu._jox
        field_217: 128
    };

    // 789 obf: bootstrap.byu.b
    static readonly #field_4362 = {
        // 789 obf: bootstrap.byu._uve
        field_214: 0.5,
        // 789 obf: bootstrap.byu._jpb
        field_215: 8,
        // 789 obf: bootstrap.byu._joy
        field_216: 256,
        // 789 obf: bootstrap.byu._jox
        field_217: 128
    };

    // 789 obf: bootstrap.byu.a
    static #field_4363: number | undefined = undefined;

    private constructor() {}

    // 789 obf: bootstrap.byu._pl
    static readonly LOW: number = 0;

    // 789 obf: bootstrap.byu._pn
    static readonly field_213: number = 1;

    // 789 obf: bootstrap.byu._po
    static readonly HIGH: number = 2;

    // 789 obf: bootstrap.byu._uvg
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 789 obf: bootstrap._uve
            field_214: number;
            // 789 obf: bootstrap._jpb
            field_215: number;
            // 789 obf: bootstrap._joy
            field_216: number;
            // 789 obf: bootstrap._jox
            field_217: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_4360;
        } else if (arg0 === TextureAtlasSettings.field_213) {
            var1 = TextureAtlasSettings.#field_4361;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_4362;
        } else {
            throw new Error('1281 ' + arg0);
        }

        TextureAtlasSettings.#field_4363 = arg0;
        TextureAtlasSettings.field_214 = var1.field_214;
        TextureAtlasSettings.field_215 = var1.field_215;
        TextureAtlasSettings.field_216 = var1.field_216;
        TextureAtlasSettings.field_217 = var1.field_217;
        while (
            TextureAtlasSettings.field_216 * TextureAtlasSettings.field_215 > arg1 ||
            TextureAtlasSettings.field_217 * TextureAtlasSettings.field_215 > arg1
        ) {
            TextureAtlasSettings.field_216 /= 2;
            TextureAtlasSettings.field_217 /= 2;
        }
    }

    // 789 obf: bootstrap.byu._uvi
    static method_143(): number | undefined {
        return TextureAtlasSettings.#field_4363;
    }

    // 789 obf: bootstrap.byu._uvj
    static method_144(): boolean {
        return TextureAtlasSettings.#field_4363 !== undefined;
    }

    // 789 obf: bootstrap.byu._bch
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_4363,
            textureScale: TextureAtlasSettings.field_214,
            atlasCellSize: TextureAtlasSettings.field_215,
            atlasWidth: TextureAtlasSettings.field_216,
            atlasHeight: TextureAtlasSettings.field_217
        };
    }

    // 789 obf: bootstrap.byu._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._uvl
        atlasConfigMode: number;
        // 789 obf: bootstrap._hch
        textureScale: number;
        // 789 obf: bootstrap._uvn
        atlasCellSize: number;
        // 789 obf: bootstrap._uvp
        atlasWidth: number;
        // 789 obf: bootstrap._uvq
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_4363 = arg0.atlasConfigMode;
        TextureAtlasSettings.field_214 = arg0.textureScale;
        TextureAtlasSettings.field_215 = arg0.atlasCellSize;
        TextureAtlasSettings.field_216 = arg0.atlasWidth;
        TextureAtlasSettings.field_217 = arg0.atlasHeight;
    }

    // 789 obf: bootstrap.byu._uve
    static field_214: number;

    // 789 obf: bootstrap.byu._jpb
    static field_215: number;

    // 789 obf: bootstrap.byu._joy
    static field_216: number;

    // 789 obf: bootstrap.byu._jox
    static field_217: number;
}
