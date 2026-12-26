// Candidate method: _dvb = getDominantSource
// Candidate method: _mzf = copyVertexLocationAndNormal
// Candidate method: _mzj = createTriangle

// 822 obf: bootstrap.bba.d
// 822 obf: bootstrap.bba
export class TerrainConstants {
    private constructor() {}

    // 822 obf: bootstrap.bba._myn
    static readonly field_3648: number = 0;

    // 822 obf: bootstrap.bba._myo
    static readonly field_3649: number = 1;

    // 822 obf: bootstrap.bba._myq
    static readonly field_3650: number = 2;

    // 822 obf: bootstrap.bba._mys
    static readonly field_3651: number = 3;

    // 822 obf: bootstrap.bba._myu
    static readonly field_3652: number = 4;

    // 822 obf: bootstrap.bba._myv
    static readonly field_3653: number = 5;

    // 822 obf: bootstrap.bba._myw
    static readonly field_3654: number = 6;

    // 822 obf: bootstrap.bba._myx
    static readonly field_3655: number = 7;

    // 822 obf: bootstrap.bba._myz
    static readonly field_3656: {
        priority: number;
        materialRgba: number;
        field_740: number;
        texture: number;
        textureScale: number;
        field_3657: number;
        textureSize: number;
        field_3645: number;
        underwaterHeight: number;
    } = {
        // 822 obf: bootstrap.bba.priority
        priority: -1,
        // 822 obf: bootstrap.bba._bpl
        materialRgba: 0,
        // 822 obf: bootstrap.bba._hza
        field_740: -1,
        // 822 obf: bootstrap.bba.texture
        texture: -1,
        // 822 obf: bootstrap.bba._hga
        textureScale: 512,
        // 822 obf: bootstrap.bba._bov
        field_3657: -1,
        // 822 obf: bootstrap.bba._box
        textureSize: -1,
        // 822 obf: bootstrap.bba._duz
        field_3645: 0,
        // 822 obf: bootstrap.bba._bpw
        underwaterHeight: 0
    };

    // 822 obf: bootstrap.bba._hzc
    static readonly field_3658: number = 0;

    // 822 obf: bootstrap.bba._hyt
    static readonly field_3659: number = 1;

    // 822 obf: bootstrap.bba._hyy
    static readonly field_3660: number = 2;

    // 822 obf: bootstrap.bba._mza
    static method_3553(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6367[(arg1 + arg0) & 3];
    }

    // 822 obf: bootstrap.bba._mzb
    static method_3554(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6366[(arg0 + arg1) & 3];
    }

    // 822 obf: bootstrap.bba._mzd
    static method_3555(
        arg0: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap._duz
            field_3645: unknown;
            // 822 obf: bootstrap._bpw
            underwaterHeight: unknown;
        },
        arg1: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap._duz
            field_3645: unknown;
            // 822 obf: bootstrap._bpw
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_740 = arg0.field_740;
        arg1.texture = arg0.texture;
        arg1.textureScale = arg0.textureScale;
        arg1.field_3645 = arg0.field_3645;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 822 obf: bootstrap.bba._mzf
    static method_3556(
        arg0: {
            // 822 obf: bootstrap.x
            x: unknown;
            // 822 obf: bootstrap.y
            y: unknown;
            // 822 obf: bootstrap._bnc
            field_1519: unknown;
            // 822 obf: bootstrap._bna
            tileNormal: unknown[];
        },
        arg1: {
            // 822 obf: bootstrap.x
            x: unknown;
            // 822 obf: bootstrap.y
            y: unknown;
            // 822 obf: bootstrap._bnc
            field_1519: unknown;
            // 822 obf: bootstrap._bna
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_1519 = arg0.field_1519;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 822 obf: bootstrap.bba._mzh
    static method_3557(
        arg0: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap._duz
            field_3645: unknown;
            // 822 obf: bootstrap._bpw
            underwaterHeight: unknown;
            // 822 obf: bootstrap.x
            x: unknown;
            // 822 obf: bootstrap.y
            y: unknown;
            // 822 obf: bootstrap._bnc
            field_1519: unknown;
            // 822 obf: bootstrap._bna
            tileNormal: unknown[];
        },
        arg1: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap._duz
            field_3645: unknown;
            // 822 obf: bootstrap._bpw
            underwaterHeight: unknown;
            // 822 obf: bootstrap.x
            x: unknown;
            // 822 obf: bootstrap.y
            y: unknown;
            // 822 obf: bootstrap._bnc
            field_1519: unknown;
            // 822 obf: bootstrap._bna
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4941(arg0, arg1);
        TerrainConstants.#method_4940(arg0, arg1);
    }

    // 822 obf: bootstrap.bba._mzj
    static method_3558(
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap.priority
            priority: unknown;
            // 822 obf: bootstrap._hzd
            field_3646: unknown;
            // 822 obf: bootstrap._duu
            field_3647: unknown;
        },
        arg2: {
            // 822 obf: bootstrap._bpl
            materialRgba: unknown;
            // 822 obf: bootstrap._hza
            field_740: unknown;
            // 822 obf: bootstrap.texture
            texture: unknown;
            // 822 obf: bootstrap._hga
            textureScale: unknown;
            // 822 obf: bootstrap.priority
            priority: unknown;
            // 822 obf: bootstrap._hzd
            field_3646: unknown;
            // 822 obf: bootstrap._duu
            field_3647: unknown;
        }
    ):
        | {
              // 822 obf: bootstrap._bpl
              materialRgba: unknown;
              // 822 obf: bootstrap._hza
              field_740: unknown;
              // 822 obf: bootstrap.texture
              texture: unknown;
              // 822 obf: bootstrap._hga
              textureScale: unknown;
              // 822 obf: bootstrap.priority
              priority: unknown;
              // 822 obf: bootstrap._hzd
              field_3646: unknown;
              // 822 obf: bootstrap._duu
              field_3647: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 822 obf: bootstrap._bpl
                  materialRgba: unknown;
                  // 822 obf: bootstrap._hza
                  field_740: unknown;
                  // 822 obf: bootstrap.texture
                  texture: unknown;
                  // 822 obf: bootstrap._hga
                  textureScale: unknown;
                  // 822 obf: bootstrap.priority
                  priority: unknown;
                  // 822 obf: bootstrap._hzd
                  field_3646: unknown;
                  // 822 obf: bootstrap._duu
                  field_3647: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 822 obf: bootstrap._bpl
                      materialRgba: unknown;
                      // 822 obf: bootstrap._hza
                      field_740: unknown;
                      // 822 obf: bootstrap.texture
                      texture: unknown;
                      // 822 obf: bootstrap._hga
                      textureScale: unknown;
                      // 822 obf: bootstrap.priority
                      priority: unknown;
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                      // 822 obf: bootstrap._duu
                      field_3647: unknown;
                  }
                | undefined;
            (method_4942 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4942)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 822 obf: bootstrap._bpl
                      materialRgba: unknown;
                      // 822 obf: bootstrap._hza
                      field_740: unknown;
                      // 822 obf: bootstrap.texture
                      texture: unknown;
                      // 822 obf: bootstrap._hga
                      textureScale: unknown;
                      // 822 obf: bootstrap.priority
                      priority: unknown;
                      // 822 obf: bootstrap._hzd
                      field_3646: unknown;
                      // 822 obf: bootstrap._duu
                      field_3647: unknown;
                  }
                | undefined;
            (method_4942 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4942)(arg2, var1);
        }

        return var1;
    }

    // 822 obf: bootstrap.bba._dvb
    static method_3559(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 822 obf: bootstrap._hzd
                field_3646: unknown;
                // 822 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_3646) {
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

    // 822 obf: bootstrap.bba.a
    static readonly #field_6366 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 822 obf: bootstrap.bba.g
    static readonly #field_6367 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 822 obf: bootstrap.bba.c
    static readonly #method_4940 = TerrainConstants.method_3555;

    // 822 obf: bootstrap.bba.b
    static readonly #method_4941 = TerrainConstants.method_3556;
}

// 822 obf: bootstrap.bba.e
const method_4942 = (
    arg0: {
        // 822 obf: bootstrap._bpl
        materialRgba: unknown;
        // 822 obf: bootstrap._hza
        field_740: unknown;
        // 822 obf: bootstrap.texture
        texture: unknown;
        // 822 obf: bootstrap._hga
        textureScale: unknown;
        // 822 obf: bootstrap.priority
        priority: unknown;
        // 822 obf: bootstrap._hzd
        field_3646: unknown;
        // 822 obf: bootstrap._duu
        field_3647: unknown;
    },
    arg1: {
        // 822 obf: bootstrap._bpl
        materialRgba: unknown;
        // 822 obf: bootstrap._hza
        field_740: unknown;
        // 822 obf: bootstrap.texture
        texture: unknown;
        // 822 obf: bootstrap._hga
        textureScale: unknown;
        // 822 obf: bootstrap.priority
        priority: unknown;
        // 822 obf: bootstrap._hzd
        field_3646: unknown;
        // 822 obf: bootstrap._duu
        field_3647: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.field_740 = arg0.field_740;
    arg1.texture = arg0.texture;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_3646 = arg0.field_3646;
    arg1.field_3647 = arg0.field_3647;
};
