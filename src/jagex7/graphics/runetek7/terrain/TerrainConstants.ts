// Candidate method: _dti = getDominantSource
// Candidate method: _mtb = copyVertexLocationAndNormal
// Candidate method: _mtf = createTriangle

// 789 obf: bootstrap.ly.c
// 789 obf: bootstrap.ly
export class TerrainConstants {
    private constructor() {}

    // 789 obf: bootstrap.ly._msi
    static readonly field_2184: number = 0;

    // 789 obf: bootstrap.ly._msk
    static readonly field_2185: number = 1;

    // 789 obf: bootstrap.ly._msm
    static readonly field_2186: number = 2;

    // 789 obf: bootstrap.ly._msn
    static readonly field_2187: number = 3;

    // 789 obf: bootstrap.ly._mso
    static readonly field_2188: number = 4;

    // 789 obf: bootstrap.ly._msq
    static readonly field_2189: number = 5;

    // 789 obf: bootstrap.ly._mss
    static readonly field_2190: number = 6;

    // 789 obf: bootstrap.ly._mst
    static readonly field_2191: number = 7;

    // 789 obf: bootstrap.ly._msu
    static readonly field_2192: {
        priority: number;
        materialRgba: number;
        field_915: number;
        texture: number;
        textureScale: number;
        field_2193: number;
        textureSize: number;
        field_2181: number;
        underwaterHeight: number;
    } = {
        // 789 obf: bootstrap.ly.priority
        priority: -1,
        // 789 obf: bootstrap.ly._bpl
        materialRgba: 0,
        // 789 obf: bootstrap.ly._hup
        field_915: -1,
        // 789 obf: bootstrap.ly.texture
        texture: -1,
        // 789 obf: bootstrap.ly._hch
        textureScale: 512,
        // 789 obf: bootstrap.ly._bou
        field_2193: -1,
        // 789 obf: bootstrap.ly._bov
        textureSize: -1,
        // 789 obf: bootstrap.ly._dth
        field_2181: 0,
        // 789 obf: bootstrap.ly._bpu
        underwaterHeight: 0
    };

    // 789 obf: bootstrap.ly._huq
    static readonly field_2194: number = 0;

    // 789 obf: bootstrap.ly._hug
    static readonly field_2195: number = 1;

    // 789 obf: bootstrap.ly._hul
    static readonly field_2196: number = 2;

    // 789 obf: bootstrap.ly._msw
    static method_2024(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5423[(arg1 + arg0) & 3];
    }

    // 789 obf: bootstrap.ly._msy
    static method_2025(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5422[(arg0 + arg1) & 3];
    }

    // 789 obf: bootstrap.ly._mta
    static method_2026(
        arg0: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap._dth
            field_2181: unknown;
            // 789 obf: bootstrap._bpu
            underwaterHeight: unknown;
        },
        arg1: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap._dth
            field_2181: unknown;
            // 789 obf: bootstrap._bpu
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_915 = arg0.field_915;
        arg1.texture = arg0.texture;
        arg1.textureScale = arg0.textureScale;
        arg1.field_2181 = arg0.field_2181;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 789 obf: bootstrap.ly._mtb
    static method_2027(
        arg0: {
            // 789 obf: bootstrap.x
            x: unknown;
            // 789 obf: bootstrap.y
            y: unknown;
            // 789 obf: bootstrap._bmw
            field_118: unknown;
            // 789 obf: bootstrap._bmu
            tileNormal: unknown[];
        },
        arg1: {
            // 789 obf: bootstrap.x
            x: unknown;
            // 789 obf: bootstrap.y
            y: unknown;
            // 789 obf: bootstrap._bmw
            field_118: unknown;
            // 789 obf: bootstrap._bmu
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_118 = arg0.field_118;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 789 obf: bootstrap.ly._mtd
    static method_2028(
        arg0: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap._dth
            field_2181: unknown;
            // 789 obf: bootstrap._bpu
            underwaterHeight: unknown;
            // 789 obf: bootstrap.x
            x: unknown;
            // 789 obf: bootstrap.y
            y: unknown;
            // 789 obf: bootstrap._bmw
            field_118: unknown;
            // 789 obf: bootstrap._bmu
            tileNormal: unknown[];
        },
        arg1: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap._dth
            field_2181: unknown;
            // 789 obf: bootstrap._bpu
            underwaterHeight: unknown;
            // 789 obf: bootstrap.x
            x: unknown;
            // 789 obf: bootstrap.y
            y: unknown;
            // 789 obf: bootstrap._bmw
            field_118: unknown;
            // 789 obf: bootstrap._bmu
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4594(arg0, arg1);
        TerrainConstants.#method_4593(arg0, arg1);
    }

    // 789 obf: bootstrap.ly._mtf
    static method_2029(
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap.priority
            priority: unknown;
            // 789 obf: bootstrap._hur
            field_2182: unknown;
            // 789 obf: bootstrap._dte
            field_2183: unknown;
        },
        arg2: {
            // 789 obf: bootstrap._bpl
            materialRgba: unknown;
            // 789 obf: bootstrap._hup
            field_915: unknown;
            // 789 obf: bootstrap.texture
            texture: unknown;
            // 789 obf: bootstrap._hch
            textureScale: unknown;
            // 789 obf: bootstrap.priority
            priority: unknown;
            // 789 obf: bootstrap._hur
            field_2182: unknown;
            // 789 obf: bootstrap._dte
            field_2183: unknown;
        }
    ):
        | {
              // 789 obf: bootstrap._bpl
              materialRgba: unknown;
              // 789 obf: bootstrap._hup
              field_915: unknown;
              // 789 obf: bootstrap.texture
              texture: unknown;
              // 789 obf: bootstrap._hch
              textureScale: unknown;
              // 789 obf: bootstrap.priority
              priority: unknown;
              // 789 obf: bootstrap._hur
              field_2182: unknown;
              // 789 obf: bootstrap._dte
              field_2183: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 789 obf: bootstrap._bpl
                  materialRgba: unknown;
                  // 789 obf: bootstrap._hup
                  field_915: unknown;
                  // 789 obf: bootstrap.texture
                  texture: unknown;
                  // 789 obf: bootstrap._hch
                  textureScale: unknown;
                  // 789 obf: bootstrap.priority
                  priority: unknown;
                  // 789 obf: bootstrap._hur
                  field_2182: unknown;
                  // 789 obf: bootstrap._dte
                  field_2183: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 789 obf: bootstrap._bpl
                      materialRgba: unknown;
                      // 789 obf: bootstrap._hup
                      field_915: unknown;
                      // 789 obf: bootstrap.texture
                      texture: unknown;
                      // 789 obf: bootstrap._hch
                      textureScale: unknown;
                      // 789 obf: bootstrap.priority
                      priority: unknown;
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                      // 789 obf: bootstrap._dte
                      field_2183: unknown;
                  }
                | undefined;
            (method_4595 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4595)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 789 obf: bootstrap._bpl
                      materialRgba: unknown;
                      // 789 obf: bootstrap._hup
                      field_915: unknown;
                      // 789 obf: bootstrap.texture
                      texture: unknown;
                      // 789 obf: bootstrap._hch
                      textureScale: unknown;
                      // 789 obf: bootstrap.priority
                      priority: unknown;
                      // 789 obf: bootstrap._hur
                      field_2182: unknown;
                      // 789 obf: bootstrap._dte
                      field_2183: unknown;
                  }
                | undefined;
            (method_4595 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4595)(arg2, var1);
        }

        return var1;
    }

    // 789 obf: bootstrap.ly._dti
    static method_2030(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 789 obf: bootstrap._hur
                field_2182: unknown;
                // 789 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_2182) {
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

    // 789 obf: bootstrap.ly.a
    static readonly #field_5422 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 789 obf: bootstrap.ly.f
    static readonly #field_5423 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 789 obf: bootstrap.ly.d
    static readonly #method_4593 = TerrainConstants.method_2026;

    // 789 obf: bootstrap.ly.b
    static readonly #method_4594 = TerrainConstants.method_2027;
}

// 789 obf: bootstrap.ly.e
const method_4595 = (
    arg0: {
        // 789 obf: bootstrap._bpl
        materialRgba: unknown;
        // 789 obf: bootstrap._hup
        field_915: unknown;
        // 789 obf: bootstrap.texture
        texture: unknown;
        // 789 obf: bootstrap._hch
        textureScale: unknown;
        // 789 obf: bootstrap.priority
        priority: unknown;
        // 789 obf: bootstrap._hur
        field_2182: unknown;
        // 789 obf: bootstrap._dte
        field_2183: unknown;
    },
    arg1: {
        // 789 obf: bootstrap._bpl
        materialRgba: unknown;
        // 789 obf: bootstrap._hup
        field_915: unknown;
        // 789 obf: bootstrap.texture
        texture: unknown;
        // 789 obf: bootstrap._hch
        textureScale: unknown;
        // 789 obf: bootstrap.priority
        priority: unknown;
        // 789 obf: bootstrap._hur
        field_2182: unknown;
        // 789 obf: bootstrap._dte
        field_2183: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.field_915 = arg0.field_915;
    arg1.texture = arg0.texture;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_2182 = arg0.field_2182;
    arg1.field_2183 = arg0.field_2183;
};
