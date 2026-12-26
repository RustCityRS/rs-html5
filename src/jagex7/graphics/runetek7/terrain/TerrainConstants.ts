// Candidate method: _drw = getDominantSource
// Candidate method: _mmn = copyVertexLocationAndNormal
// Candidate method: _mmp = createTriangle

// 783 obf: bootstrap.or.d
// 783 obf: bootstrap.or
export class TerrainConstants {
    private constructor() {}

    // 783 obf: bootstrap.or._mlu
    static readonly field_3417: number = 0;

    // 783 obf: bootstrap.or._mlv
    static readonly field_3418: number = 1;

    // 783 obf: bootstrap.or._mlw
    static readonly field_3419: number = 2;

    // 783 obf: bootstrap.or._mlx
    static readonly field_3420: number = 3;

    // 783 obf: bootstrap.or._mlz
    static readonly field_3421: number = 4;

    // 783 obf: bootstrap.or._mmb
    static readonly field_3422: number = 5;

    // 783 obf: bootstrap.or._mmd
    static readonly field_3423: number = 6;

    // 783 obf: bootstrap.or._mmf
    static readonly field_3424: number = 7;

    // 783 obf: bootstrap.or._mmh
    static readonly field_3425: {
        priority: number;
        materialRgba: number;
        field_1296: number;
        texture: number;
        textureScale: number;
        field_3426: number;
        textureSize: number;
        field_3414: number;
        underwaterHeight: number;
    } = {
        // 783 obf: bootstrap.or.priority
        priority: -1,
        // 783 obf: bootstrap.or._bpf
        materialRgba: 0,
        // 783 obf: bootstrap.or._hsc
        field_1296: -1,
        // 783 obf: bootstrap.or.texture
        texture: -1,
        // 783 obf: bootstrap.or._gzv
        textureScale: 512,
        // 783 obf: bootstrap.or._bop
        field_3426: -1,
        // 783 obf: bootstrap.or._boq
        textureSize: -1,
        // 783 obf: bootstrap.or._dru
        field_3414: 0,
        // 783 obf: bootstrap.or._bpp
        underwaterHeight: 0
    };

    // 783 obf: bootstrap.or._hse
    static readonly field_3427: number = 0;

    // 783 obf: bootstrap.or._hru
    static readonly field_3428: number = 1;

    // 783 obf: bootstrap.or._hrz
    static readonly field_3429: number = 2;

    // 783 obf: bootstrap.or._mmj
    static method_3089(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5917[(arg1 + arg0) & 3];
    }

    // 783 obf: bootstrap.or._mml
    static method_3090(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5916[(arg0 + arg1) & 3];
    }

    // 783 obf: bootstrap.or._mmm
    static method_3091(
        arg0: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap._dru
            field_3414: unknown;
            // 783 obf: bootstrap._bpp
            underwaterHeight: unknown;
        },
        arg1: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap._dru
            field_3414: unknown;
            // 783 obf: bootstrap._bpp
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_1296 = arg0.field_1296;
        arg1.texture = arg0.texture;
        arg1.textureScale = arg0.textureScale;
        arg1.field_3414 = arg0.field_3414;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 783 obf: bootstrap.or._mmn
    static method_3092(
        arg0: {
            // 783 obf: bootstrap.x
            x: unknown;
            // 783 obf: bootstrap.y
            y: unknown;
            // 783 obf: bootstrap._bmu
            field_1784: unknown;
            // 783 obf: bootstrap._bmt
            tileNormal: unknown[];
        },
        arg1: {
            // 783 obf: bootstrap.x
            x: unknown;
            // 783 obf: bootstrap.y
            y: unknown;
            // 783 obf: bootstrap._bmu
            field_1784: unknown;
            // 783 obf: bootstrap._bmt
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_1784 = arg0.field_1784;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 783 obf: bootstrap.or._mmo
    static method_3093(
        arg0: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap._dru
            field_3414: unknown;
            // 783 obf: bootstrap._bpp
            underwaterHeight: unknown;
            // 783 obf: bootstrap.x
            x: unknown;
            // 783 obf: bootstrap.y
            y: unknown;
            // 783 obf: bootstrap._bmu
            field_1784: unknown;
            // 783 obf: bootstrap._bmt
            tileNormal: unknown[];
        },
        arg1: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap._dru
            field_3414: unknown;
            // 783 obf: bootstrap._bpp
            underwaterHeight: unknown;
            // 783 obf: bootstrap.x
            x: unknown;
            // 783 obf: bootstrap.y
            y: unknown;
            // 783 obf: bootstrap._bmu
            field_1784: unknown;
            // 783 obf: bootstrap._bmt
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4680(arg0, arg1);
        TerrainConstants.#method_4679(arg0, arg1);
    }

    // 783 obf: bootstrap.or._mmp
    static method_3094(
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap.priority
            priority: unknown;
            // 783 obf: bootstrap._hsf
            field_3415: unknown;
            // 783 obf: bootstrap._drq
            field_3416: unknown;
        },
        arg2: {
            // 783 obf: bootstrap._bpf
            materialRgba: unknown;
            // 783 obf: bootstrap._hsc
            field_1296: unknown;
            // 783 obf: bootstrap.texture
            texture: unknown;
            // 783 obf: bootstrap._gzv
            textureScale: unknown;
            // 783 obf: bootstrap.priority
            priority: unknown;
            // 783 obf: bootstrap._hsf
            field_3415: unknown;
            // 783 obf: bootstrap._drq
            field_3416: unknown;
        }
    ):
        | {
              // 783 obf: bootstrap._bpf
              materialRgba: unknown;
              // 783 obf: bootstrap._hsc
              field_1296: unknown;
              // 783 obf: bootstrap.texture
              texture: unknown;
              // 783 obf: bootstrap._gzv
              textureScale: unknown;
              // 783 obf: bootstrap.priority
              priority: unknown;
              // 783 obf: bootstrap._hsf
              field_3415: unknown;
              // 783 obf: bootstrap._drq
              field_3416: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 783 obf: bootstrap._bpf
                  materialRgba: unknown;
                  // 783 obf: bootstrap._hsc
                  field_1296: unknown;
                  // 783 obf: bootstrap.texture
                  texture: unknown;
                  // 783 obf: bootstrap._gzv
                  textureScale: unknown;
                  // 783 obf: bootstrap.priority
                  priority: unknown;
                  // 783 obf: bootstrap._hsf
                  field_3415: unknown;
                  // 783 obf: bootstrap._drq
                  field_3416: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 783 obf: bootstrap._bpf
                      materialRgba: unknown;
                      // 783 obf: bootstrap._hsc
                      field_1296: unknown;
                      // 783 obf: bootstrap.texture
                      texture: unknown;
                      // 783 obf: bootstrap._gzv
                      textureScale: unknown;
                      // 783 obf: bootstrap.priority
                      priority: unknown;
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                      // 783 obf: bootstrap._drq
                      field_3416: unknown;
                  }
                | undefined;
            (method_4681 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4681)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 783 obf: bootstrap._bpf
                      materialRgba: unknown;
                      // 783 obf: bootstrap._hsc
                      field_1296: unknown;
                      // 783 obf: bootstrap.texture
                      texture: unknown;
                      // 783 obf: bootstrap._gzv
                      textureScale: unknown;
                      // 783 obf: bootstrap.priority
                      priority: unknown;
                      // 783 obf: bootstrap._hsf
                      field_3415: unknown;
                      // 783 obf: bootstrap._drq
                      field_3416: unknown;
                  }
                | undefined;
            (method_4681 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4681)(arg2, var1);
        }

        return var1;
    }

    // 783 obf: bootstrap.or._drw
    static method_3095(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 783 obf: bootstrap._hsf
                field_3415: unknown;
                // 783 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_3415) {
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

    // 783 obf: bootstrap.or.a
    static readonly #field_5916 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 783 obf: bootstrap.or.f
    static readonly #field_5917 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 783 obf: bootstrap.or.c
    static readonly #method_4679 = TerrainConstants.method_3091;

    // 783 obf: bootstrap.or.b
    static readonly #method_4680 = TerrainConstants.method_3092;
}

// 783 obf: bootstrap.or.e
const method_4681 = (
    arg0: {
        // 783 obf: bootstrap._bpf
        materialRgba: unknown;
        // 783 obf: bootstrap._hsc
        field_1296: unknown;
        // 783 obf: bootstrap.texture
        texture: unknown;
        // 783 obf: bootstrap._gzv
        textureScale: unknown;
        // 783 obf: bootstrap.priority
        priority: unknown;
        // 783 obf: bootstrap._hsf
        field_3415: unknown;
        // 783 obf: bootstrap._drq
        field_3416: unknown;
    },
    arg1: {
        // 783 obf: bootstrap._bpf
        materialRgba: unknown;
        // 783 obf: bootstrap._hsc
        field_1296: unknown;
        // 783 obf: bootstrap.texture
        texture: unknown;
        // 783 obf: bootstrap._gzv
        textureScale: unknown;
        // 783 obf: bootstrap.priority
        priority: unknown;
        // 783 obf: bootstrap._hsf
        field_3415: unknown;
        // 783 obf: bootstrap._drq
        field_3416: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.field_1296 = arg0.field_1296;
    arg1.texture = arg0.texture;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_3415 = arg0.field_3415;
    arg1.field_3416 = arg0.field_3416;
};
