// Candidate method: _dsq = getDominantSource
// Candidate method: _mna = copyVertexLocationAndNormal
// Candidate method: _mnd = createTriangle

// 780 obf: bootstrap.bkb.d
// 780 obf: bootstrap.bkb
export class TerrainConstants {
    private constructor() {}

    // 780 obf: bootstrap.bkb._mmh
    static readonly field_3880: number = 0;

    // 780 obf: bootstrap.bkb._mmj
    static readonly field_3881: number = 1;

    // 780 obf: bootstrap.bkb._mml
    static readonly field_3882: number = 2;

    // 780 obf: bootstrap.bkb._mmm
    static readonly field_3883: number = 3;

    // 780 obf: bootstrap.bkb._mmo
    static readonly field_3884: number = 4;

    // 780 obf: bootstrap.bkb._mmq
    static readonly field_3885: number = 5;

    // 780 obf: bootstrap.bkb._mmr
    static readonly field_3886: number = 6;

    // 780 obf: bootstrap.bkb._mms
    static readonly field_3887: number = 7;

    // 780 obf: bootstrap.bkb._mmt
    static readonly field_3888: {
        priority: number;
        materialRgba: number;
        field_983: number;
        texture: number;
        textureScale: number;
        field_3889: number;
        textureSize: number;
        field_3877: number;
        underwaterHeight: number;
    } = {
        // 780 obf: bootstrap.bkb.priority
        priority: -1,
        // 780 obf: bootstrap.bkb._bpj
        materialRgba: 0,
        // 780 obf: bootstrap.bkb._hsv
        field_983: -1,
        // 780 obf: bootstrap.bkb.texture
        texture: -1,
        // 780 obf: bootstrap.bkb._hac
        textureScale: 512,
        // 780 obf: bootstrap.bkb._box
        field_3889: -1,
        // 780 obf: bootstrap.bkb._boy
        textureSize: -1,
        // 780 obf: bootstrap.bkb._dsp
        field_3877: 0,
        // 780 obf: bootstrap.bkb._bps
        underwaterHeight: 0
    };

    // 780 obf: bootstrap.bkb._hsx
    static readonly field_3890: number = 0;

    // 780 obf: bootstrap.bkb._hso
    static readonly field_3891: number = 1;

    // 780 obf: bootstrap.bkb._hsr
    static readonly field_3892: number = 2;

    // 780 obf: bootstrap.bkb._mmv
    static method_3632(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6326[(arg1 + arg0) & 3];
    }

    // 780 obf: bootstrap.bkb._mmx
    static method_3633(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6325[(arg0 + arg1) & 3];
    }

    // 780 obf: bootstrap.bkb._mmy
    static method_3634(
        arg0: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap._dsp
            field_3877: unknown;
            // 780 obf: bootstrap._bps
            underwaterHeight: unknown;
        },
        arg1: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap._dsp
            field_3877: unknown;
            // 780 obf: bootstrap._bps
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_983 = arg0.field_983;
        arg1.texture = arg0.texture;
        arg1.textureScale = arg0.textureScale;
        arg1.field_3877 = arg0.field_3877;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 780 obf: bootstrap.bkb._mna
    static method_3635(
        arg0: {
            // 780 obf: bootstrap.x
            x: unknown;
            // 780 obf: bootstrap.y
            y: unknown;
            // 780 obf: bootstrap._bnf
            field_954: unknown;
            // 780 obf: bootstrap._bne
            tileNormal: unknown[];
        },
        arg1: {
            // 780 obf: bootstrap.x
            x: unknown;
            // 780 obf: bootstrap.y
            y: unknown;
            // 780 obf: bootstrap._bnf
            field_954: unknown;
            // 780 obf: bootstrap._bne
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_954 = arg0.field_954;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 780 obf: bootstrap.bkb._mnb
    static method_3636(
        arg0: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap._dsp
            field_3877: unknown;
            // 780 obf: bootstrap._bps
            underwaterHeight: unknown;
            // 780 obf: bootstrap.x
            x: unknown;
            // 780 obf: bootstrap.y
            y: unknown;
            // 780 obf: bootstrap._bnf
            field_954: unknown;
            // 780 obf: bootstrap._bne
            tileNormal: unknown[];
        },
        arg1: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap._dsp
            field_3877: unknown;
            // 780 obf: bootstrap._bps
            underwaterHeight: unknown;
            // 780 obf: bootstrap.x
            x: unknown;
            // 780 obf: bootstrap.y
            y: unknown;
            // 780 obf: bootstrap._bnf
            field_954: unknown;
            // 780 obf: bootstrap._bne
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4936(arg0, arg1);
        TerrainConstants.#method_4935(arg0, arg1);
    }

    // 780 obf: bootstrap.bkb._mnd
    static method_3637(
        arg0: unknown,
        arg1: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap.priority
            priority: unknown;
            // 780 obf: bootstrap._hta
            field_3878: unknown;
            // 780 obf: bootstrap._dsl
            field_3879: unknown;
        },
        arg2: {
            // 780 obf: bootstrap._bpj
            materialRgba: unknown;
            // 780 obf: bootstrap._hsv
            field_983: unknown;
            // 780 obf: bootstrap.texture
            texture: unknown;
            // 780 obf: bootstrap._hac
            textureScale: unknown;
            // 780 obf: bootstrap.priority
            priority: unknown;
            // 780 obf: bootstrap._hta
            field_3878: unknown;
            // 780 obf: bootstrap._dsl
            field_3879: unknown;
        }
    ):
        | {
              // 780 obf: bootstrap._bpj
              materialRgba: unknown;
              // 780 obf: bootstrap._hsv
              field_983: unknown;
              // 780 obf: bootstrap.texture
              texture: unknown;
              // 780 obf: bootstrap._hac
              textureScale: unknown;
              // 780 obf: bootstrap.priority
              priority: unknown;
              // 780 obf: bootstrap._hta
              field_3878: unknown;
              // 780 obf: bootstrap._dsl
              field_3879: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 780 obf: bootstrap._bpj
                  materialRgba: unknown;
                  // 780 obf: bootstrap._hsv
                  field_983: unknown;
                  // 780 obf: bootstrap.texture
                  texture: unknown;
                  // 780 obf: bootstrap._hac
                  textureScale: unknown;
                  // 780 obf: bootstrap.priority
                  priority: unknown;
                  // 780 obf: bootstrap._hta
                  field_3878: unknown;
                  // 780 obf: bootstrap._dsl
                  field_3879: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 780 obf: bootstrap._bpj
                      materialRgba: unknown;
                      // 780 obf: bootstrap._hsv
                      field_983: unknown;
                      // 780 obf: bootstrap.texture
                      texture: unknown;
                      // 780 obf: bootstrap._hac
                      textureScale: unknown;
                      // 780 obf: bootstrap.priority
                      priority: unknown;
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                      // 780 obf: bootstrap._dsl
                      field_3879: unknown;
                  }
                | undefined;
            (method_4937 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4937)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 780 obf: bootstrap._bpj
                      materialRgba: unknown;
                      // 780 obf: bootstrap._hsv
                      field_983: unknown;
                      // 780 obf: bootstrap.texture
                      texture: unknown;
                      // 780 obf: bootstrap._hac
                      textureScale: unknown;
                      // 780 obf: bootstrap.priority
                      priority: unknown;
                      // 780 obf: bootstrap._hta
                      field_3878: unknown;
                      // 780 obf: bootstrap._dsl
                      field_3879: unknown;
                  }
                | undefined;
            (method_4937 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4937)(arg2, var1);
        }

        return var1;
    }

    // 780 obf: bootstrap.bkb._dsq
    static method_3638(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 780 obf: bootstrap._hta
                field_3878: unknown;
                // 780 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_3878) {
                    continue;
                }
                if (var3.priority < var1.priority) {
                    continue;
                }
                if (var3.priority === var1.priority && !arg0) {
                    continue;
                }
            }
            var1 = var3;
        }
        return var1;
    }

    // 780 obf: bootstrap.bkb.a
    static readonly #field_6325 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 780 obf: bootstrap.bkb.f
    static readonly #field_6326 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 780 obf: bootstrap.bkb.b
    static readonly #method_4935 = TerrainConstants.method_3634;

    // 780 obf: bootstrap.bkb.c
    static readonly #method_4936 = TerrainConstants.method_3635;
}

// 780 obf: bootstrap.bkb.e
const method_4937 = (
    arg0: {
        // 780 obf: bootstrap._bpj
        materialRgba: unknown;
        // 780 obf: bootstrap._hsv
        field_983: unknown;
        // 780 obf: bootstrap.texture
        texture: unknown;
        // 780 obf: bootstrap._hac
        textureScale: unknown;
        // 780 obf: bootstrap.priority
        priority: unknown;
        // 780 obf: bootstrap._hta
        field_3878: unknown;
        // 780 obf: bootstrap._dsl
        field_3879: unknown;
    },
    arg1: {
        // 780 obf: bootstrap._bpj
        materialRgba: unknown;
        // 780 obf: bootstrap._hsv
        field_983: unknown;
        // 780 obf: bootstrap.texture
        texture: unknown;
        // 780 obf: bootstrap._hac
        textureScale: unknown;
        // 780 obf: bootstrap.priority
        priority: unknown;
        // 780 obf: bootstrap._hta
        field_3878: unknown;
        // 780 obf: bootstrap._dsl
        field_3879: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.field_983 = arg0.field_983;
    arg1.texture = arg0.texture;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_3878 = arg0.field_3878;
    arg1.field_3879 = arg0.field_3879;
};
