// Candidate method: _dvc = getDominantSource
// Candidate method: _nfq = copyVertexLocationAndNormal
// Candidate method: _nfs = createTriangle

// 831 obf: bootstrap.ow.d
// 831 obf: bootstrap.ow
export class TerrainConstants {
    private constructor() {}

    // 831 obf: bootstrap.ow._ney
    static readonly field_3348: number = 0;

    // 831 obf: bootstrap.ow._nfa
    static readonly field_3349: number = 1;

    // 831 obf: bootstrap.ow._nfb
    static readonly field_3350: number = 2;

    // 831 obf: bootstrap.ow._nfd
    static readonly field_3351: number = 3;

    // 831 obf: bootstrap.ow._nfe
    static readonly field_3352: number = 4;

    // 831 obf: bootstrap.ow._nff
    static readonly field_3353: number = 5;

    // 831 obf: bootstrap.ow._nfh
    static readonly field_3354: number = 6;

    // 831 obf: bootstrap.ow._nfi
    static readonly field_3355: number = 7;

    // 831 obf: bootstrap.ow._nfj
    static readonly field_3356: {
        priority: number;
        materialRgba: number;
        field_1383: number;
        texture: number;
        textureScale: number;
        field_3357: number;
        textureSize: number;
        field_3345: number;
        underwaterHeight: number;
    } = {
        // 831 obf: bootstrap.ow.priority
        priority: -1,
        // 831 obf: bootstrap.ow._bqn
        materialRgba: 0,
        // 831 obf: bootstrap.ow._ies
        field_1383: -1,
        // 831 obf: bootstrap.ow.texture
        texture: -1,
        // 831 obf: bootstrap.ow._hie
        textureScale: 512,
        // 831 obf: bootstrap.ow._bpw
        field_3357: -1,
        // 831 obf: bootstrap.ow._bpy
        textureSize: -1,
        // 831 obf: bootstrap.ow._dva
        field_3345: 0,
        // 831 obf: bootstrap.ow._bqv
        underwaterHeight: 0
    };

    // 831 obf: bootstrap.ow._iet
    static readonly field_3358: number = 0;

    // 831 obf: bootstrap.ow._iej
    static readonly field_3359: number = 1;

    // 831 obf: bootstrap.ow._iep
    static readonly field_3360: number = 2;

    // 831 obf: bootstrap.ow._nfl
    static method_2785(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6049[(arg1 + arg0) & 3];
    }

    // 831 obf: bootstrap.ow._nfn
    static method_2786(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_6048[(arg0 + arg1) & 3];
    }

    // 831 obf: bootstrap.ow._nfo
    static method_2787(
        arg0: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap._dva
            field_3345: unknown;
            // 831 obf: bootstrap._bqv
            underwaterHeight: unknown;
        },
        arg1: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap._dva
            field_3345: unknown;
            // 831 obf: bootstrap._bqv
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_1383 = arg0.field_1383;
        arg1.texture = arg0.texture;
        arg1.textureScale = arg0.textureScale;
        arg1.field_3345 = arg0.field_3345;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 831 obf: bootstrap.ow._nfq
    static method_2788(
        arg0: {
            // 831 obf: bootstrap.x
            x: unknown;
            // 831 obf: bootstrap.y
            y: unknown;
            // 831 obf: bootstrap._bob
            field_1989: unknown;
            // 831 obf: bootstrap._boa
            tileNormal: unknown[];
        },
        arg1: {
            // 831 obf: bootstrap.x
            x: unknown;
            // 831 obf: bootstrap.y
            y: unknown;
            // 831 obf: bootstrap._bob
            field_1989: unknown;
            // 831 obf: bootstrap._boa
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_1989 = arg0.field_1989;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 831 obf: bootstrap.ow._nfr
    static method_2789(
        arg0: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap._dva
            field_3345: unknown;
            // 831 obf: bootstrap._bqv
            underwaterHeight: unknown;
            // 831 obf: bootstrap.x
            x: unknown;
            // 831 obf: bootstrap.y
            y: unknown;
            // 831 obf: bootstrap._bob
            field_1989: unknown;
            // 831 obf: bootstrap._boa
            tileNormal: unknown[];
        },
        arg1: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap._dva
            field_3345: unknown;
            // 831 obf: bootstrap._bqv
            underwaterHeight: unknown;
            // 831 obf: bootstrap.x
            x: unknown;
            // 831 obf: bootstrap.y
            y: unknown;
            // 831 obf: bootstrap._bob
            field_1989: unknown;
            // 831 obf: bootstrap._boa
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4794(arg0, arg1);
        TerrainConstants.#method_4793(arg0, arg1);
    }

    // 831 obf: bootstrap.ow._nfs
    static method_2790(
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap.priority
            priority: unknown;
            // 831 obf: bootstrap._ieu
            field_3346: unknown;
            // 831 obf: bootstrap._duv
            field_3347: unknown;
        },
        arg2: {
            // 831 obf: bootstrap._bqn
            materialRgba: unknown;
            // 831 obf: bootstrap._ies
            field_1383: unknown;
            // 831 obf: bootstrap.texture
            texture: unknown;
            // 831 obf: bootstrap._hie
            textureScale: unknown;
            // 831 obf: bootstrap.priority
            priority: unknown;
            // 831 obf: bootstrap._ieu
            field_3346: unknown;
            // 831 obf: bootstrap._duv
            field_3347: unknown;
        }
    ):
        | {
              // 831 obf: bootstrap._bqn
              materialRgba: unknown;
              // 831 obf: bootstrap._ies
              field_1383: unknown;
              // 831 obf: bootstrap.texture
              texture: unknown;
              // 831 obf: bootstrap._hie
              textureScale: unknown;
              // 831 obf: bootstrap.priority
              priority: unknown;
              // 831 obf: bootstrap._ieu
              field_3346: unknown;
              // 831 obf: bootstrap._duv
              field_3347: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 831 obf: bootstrap._bqn
                  materialRgba: unknown;
                  // 831 obf: bootstrap._ies
                  field_1383: unknown;
                  // 831 obf: bootstrap.texture
                  texture: unknown;
                  // 831 obf: bootstrap._hie
                  textureScale: unknown;
                  // 831 obf: bootstrap.priority
                  priority: unknown;
                  // 831 obf: bootstrap._ieu
                  field_3346: unknown;
                  // 831 obf: bootstrap._duv
                  field_3347: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 831 obf: bootstrap._bqn
                      materialRgba: unknown;
                      // 831 obf: bootstrap._ies
                      field_1383: unknown;
                      // 831 obf: bootstrap.texture
                      texture: unknown;
                      // 831 obf: bootstrap._hie
                      textureScale: unknown;
                      // 831 obf: bootstrap.priority
                      priority: unknown;
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                      // 831 obf: bootstrap._duv
                      field_3347: unknown;
                  }
                | undefined;
            (method_4795 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4795)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 831 obf: bootstrap._bqn
                      materialRgba: unknown;
                      // 831 obf: bootstrap._ies
                      field_1383: unknown;
                      // 831 obf: bootstrap.texture
                      texture: unknown;
                      // 831 obf: bootstrap._hie
                      textureScale: unknown;
                      // 831 obf: bootstrap.priority
                      priority: unknown;
                      // 831 obf: bootstrap._ieu
                      field_3346: unknown;
                      // 831 obf: bootstrap._duv
                      field_3347: unknown;
                  }
                | undefined;
            (method_4795 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4795)(arg2, var1);
        }

        return var1;
    }

    // 831 obf: bootstrap.ow._dvc
    static method_2791(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 831 obf: bootstrap._ieu
                field_3346: unknown;
                // 831 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_3346) {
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

    // 831 obf: bootstrap.ow.a
    static readonly #field_6048 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 831 obf: bootstrap.ow.g
    static readonly #field_6049 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 831 obf: bootstrap.ow.c
    static readonly #method_4793 = TerrainConstants.method_2787;

    // 831 obf: bootstrap.ow.b
    static readonly #method_4794 = TerrainConstants.method_2788;
}

// 831 obf: bootstrap.ow.e
const method_4795 = (
    arg0: {
        // 831 obf: bootstrap._bqn
        materialRgba: unknown;
        // 831 obf: bootstrap._ies
        field_1383: unknown;
        // 831 obf: bootstrap.texture
        texture: unknown;
        // 831 obf: bootstrap._hie
        textureScale: unknown;
        // 831 obf: bootstrap.priority
        priority: unknown;
        // 831 obf: bootstrap._ieu
        field_3346: unknown;
        // 831 obf: bootstrap._duv
        field_3347: unknown;
    },
    arg1: {
        // 831 obf: bootstrap._bqn
        materialRgba: unknown;
        // 831 obf: bootstrap._ies
        field_1383: unknown;
        // 831 obf: bootstrap.texture
        texture: unknown;
        // 831 obf: bootstrap._hie
        textureScale: unknown;
        // 831 obf: bootstrap.priority
        priority: unknown;
        // 831 obf: bootstrap._ieu
        field_3346: unknown;
        // 831 obf: bootstrap._duv
        field_3347: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.field_1383 = arg0.field_1383;
    arg1.texture = arg0.texture;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_3346 = arg0.field_3346;
    arg1.field_3347 = arg0.field_3347;
};
