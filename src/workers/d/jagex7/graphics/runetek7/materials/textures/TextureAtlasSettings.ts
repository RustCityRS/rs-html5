// 831 obf: d.ejg.d
// 831 obf: d.ejg
export class TextureAtlasSettings {
    // 831 obf: d.ejg.c
    static readonly #field_8155 = {
        // 831 obf: d.ejg._pvj
        atlasTextureScale: 1,
        // 831 obf: d.ejg._poz
        field_7608: 16,
        // 831 obf: d.ejg._pou
        field_7609: 256,
        // 831 obf: d.ejg._poq
        field_7610: 128
    };

    // 831 obf: d.ejg.e
    static readonly #field_8156 = {
        // 831 obf: d.ejg._pvj
        atlasTextureScale: 0.75,
        // 831 obf: d.ejg._poz
        field_7608: 8,
        // 831 obf: d.ejg._pou
        field_7609: 256,
        // 831 obf: d.ejg._poq
        field_7610: 128
    };

    // 831 obf: d.ejg.b
    static readonly #field_8157 = {
        // 831 obf: d.ejg._pvj
        atlasTextureScale: 0.5,
        // 831 obf: d.ejg._poz
        field_7608: 8,
        // 831 obf: d.ejg._pou
        field_7609: 256,
        // 831 obf: d.ejg._poq
        field_7610: 128
    };

    // 831 obf: d.ejg.a
    static #field_8158: number | undefined = undefined;

    private constructor() {}

    // 831 obf: d.ejg._qk
    static readonly LOW: number = 0;

    // 831 obf: d.ejg._ql
    static readonly MEDIUM: number = 1;

    // 831 obf: d.ejg._qn
    static readonly HIGH: number = 2;

    // 831 obf: d.ejg._pvk
    static configureOptions(arg0: number, arg1: number): void {
        let var1: {
            // 831 obf: d._pvj
            atlasTextureScale: number;
            // 831 obf: d._poz
            field_7608: number;
            // 831 obf: d._pou
            field_7609: number;
            // 831 obf: d._poq
            field_7610: number;
        };
        if (arg0 === TextureAtlasSettings.HIGH) {
            var1 = TextureAtlasSettings.#field_8155;
        } else if (arg0 === TextureAtlasSettings.MEDIUM) {
            var1 = TextureAtlasSettings.#field_8156;
        } else if (arg0 === TextureAtlasSettings.LOW) {
            var1 = TextureAtlasSettings.#field_8157;
        } else {
            throw new Error('2048 ' + arg0);
        }

        TextureAtlasSettings.#field_8158 = arg0;
        TextureAtlasSettings.atlasTextureScale = var1.atlasTextureScale;
        TextureAtlasSettings.field_7608 = var1.field_7608;
        TextureAtlasSettings.field_7609 = var1.field_7609;
        TextureAtlasSettings.field_7610 = var1.field_7610;
        while (
            TextureAtlasSettings.field_7609 * TextureAtlasSettings.field_7608 > arg1 ||
            TextureAtlasSettings.field_7610 * TextureAtlasSettings.field_7608 > arg1
        ) {
            TextureAtlasSettings.field_7609 /= 2;
            TextureAtlasSettings.field_7610 /= 2;
        }
    }

    // 831 obf: d.ejg._pvm
    static getConfiguredMode(): number | undefined {
        return TextureAtlasSettings.#field_8158;
    }

    // 831 obf: d.ejg._pvn
    static isConfigured(): boolean {
        return TextureAtlasSettings.#field_8158 !== undefined;
    }

    // 831 obf: d.ejg._rv
    static serialize(): {
        atlasConfigMode: number | undefined;
        textureScale: number;
        atlasCellSize: number;
        atlasWidth: number;
        atlasHeight: number;
    } {
        return {
            atlasConfigMode: TextureAtlasSettings.#field_8158,
            textureScale: TextureAtlasSettings.atlasTextureScale,
            atlasCellSize: TextureAtlasSettings.field_7608,
            atlasWidth: TextureAtlasSettings.field_7609,
            atlasHeight: TextureAtlasSettings.field_7610
        };
    }

    // 831 obf: d.ejg._bg
    static init(arg0: {
        // 831 obf: d._vuz
        atlasConfigMode: number;
        // 831 obf: d._hie
        textureScale: number;
        // 831 obf: d._vva
        atlasCellSize: number;
        // 831 obf: d._vvc
        atlasWidth: number;
        // 831 obf: d._vve
        atlasHeight: number;
    }): void {
        TextureAtlasSettings.#field_8158 = arg0.atlasConfigMode;
        TextureAtlasSettings.atlasTextureScale = arg0.textureScale;
        TextureAtlasSettings.field_7608 = arg0.atlasCellSize;
        TextureAtlasSettings.field_7609 = arg0.atlasWidth;
        TextureAtlasSettings.field_7610 = arg0.atlasHeight;
    }

    // 831 obf: d.ejg._pvj
    static atlasTextureScale: number;

    // 831 obf: d.ejg._poz
    static field_7608: number;

    // 831 obf: d.ejg._pou
    static field_7609: number;

    // 831 obf: d.ejg._poq
    static field_7610: number;
}
