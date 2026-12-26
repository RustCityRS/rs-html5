// 780 obf: e.dxt.d
// 780 obf: e.dxt
export class TerrainConstants {
    private constructor() {}

    // 780 obf: e.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 780 obf: e.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 780 obf: e.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 780 obf: e.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 780 obf: e.dxt._cms
    static readonly CORNER_4: number = 4;

    // 780 obf: e.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 780 obf: e.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 780 obf: e.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 780 obf: e.dxt._cmz
    static readonly EMPTY_SOURCE: {
        priority: number;
        materialRgba: number;
        textureID: number;
        textureScale: number;
        textureSlot: number;
        textureSize: number;
        underwaterColour: number;
        underwaterHeight: number;
    } = {
        // 780 obf: e.dxt.priority
        priority: -1,
        // 780 obf: e.dxt._bpj
        materialRgba: 0,
        // 780 obf: e.dxt._hab
        textureID: -1,
        // 780 obf: e.dxt._hac
        textureScale: 512,
        // 780 obf: e.dxt._cbf
        textureSlot: -1,
        // 780 obf: e.dxt._boy
        textureSize: -1,
        // 780 obf: e.dxt._cnb
        underwaterColour: 0,
        // 780 obf: e.dxt._cbz
        underwaterHeight: 0
    };

    // 780 obf: e.dxt._cnc
    static readonly field_7149: number = 0;

    // 780 obf: e.dxt._cnd
    static readonly field_7150: number = 1;

    // 780 obf: e.dxt._cnf
    static readonly field_7151: number = 2;

    // 780 obf: e.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7620[(arg1 + arg0) & 3];
    }

    // 780 obf: e.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7619[(arg0 + arg1) & 3];
    }

    // 780 obf: e.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._cnm
            field_7147: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e._cnb
            underwaterColour: unknown;
            // 780 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._cnm
            field_7147: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e._cnb
            underwaterColour: unknown;
            // 780 obf: e._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7147 = arg0.field_7147;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 780 obf: e.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 780 obf: e.x
            x: unknown;
            // 780 obf: e.y
            y: unknown;
            // 780 obf: e._bzq
            z: unknown;
            // 780 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 780 obf: e.x
            x: unknown;
            // 780 obf: e.y
            y: unknown;
            // 780 obf: e._bzq
            z: unknown;
            // 780 obf: e._bzo
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.z = arg0.z;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 780 obf: e.dxt._cno
    static copyVertex(
        arg0: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._cnm
            field_7147: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e._cnb
            underwaterColour: unknown;
            // 780 obf: e._cbz
            underwaterHeight: unknown;
            // 780 obf: e.x
            x: unknown;
            // 780 obf: e.y
            y: unknown;
            // 780 obf: e._bzq
            z: unknown;
            // 780 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._cnm
            field_7147: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e._cnb
            underwaterColour: unknown;
            // 780 obf: e._cbz
            underwaterHeight: unknown;
            // 780 obf: e.x
            x: unknown;
            // 780 obf: e.y
            y: unknown;
            // 780 obf: e._bzq
            z: unknown;
            // 780 obf: e._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_5921(arg0, arg1);
        TerrainConstants.#method_5920(arg0, arg1);
    }

    // 780 obf: e.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e.priority
            priority: unknown;
            // 780 obf: e._cnp
            blended: unknown;
            // 780 obf: e._cnq
            field_7148: unknown;
        },
        arg2: {
            // 780 obf: e._bpj
            materialRgba: unknown;
            // 780 obf: e._hab
            textureID: unknown;
            // 780 obf: e._hac
            textureScale: unknown;
            // 780 obf: e.priority
            priority: unknown;
            // 780 obf: e._cnp
            blended: unknown;
            // 780 obf: e._cnq
            field_7148: unknown;
        }
    ):
        | {
              // 780 obf: e._bpj
              materialRgba: unknown;
              // 780 obf: e._hab
              textureID: unknown;
              // 780 obf: e._hac
              textureScale: unknown;
              // 780 obf: e.priority
              priority: unknown;
              // 780 obf: e._cnp
              blended: unknown;
              // 780 obf: e._cnq
              field_7148: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 780 obf: e._bpj
                  materialRgba: unknown;
                  // 780 obf: e._hab
                  textureID: unknown;
                  // 780 obf: e._hac
                  textureScale: unknown;
                  // 780 obf: e.priority
                  priority: unknown;
                  // 780 obf: e._cnp
                  blended: unknown;
                  // 780 obf: e._cnq
                  field_7148: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 780 obf: e._bpj
                      materialRgba: unknown;
                      // 780 obf: e._hab
                      textureID: unknown;
                      // 780 obf: e._hac
                      textureScale: unknown;
                      // 780 obf: e.priority
                      priority: unknown;
                      // 780 obf: e._cnp
                      blended: unknown;
                      // 780 obf: e._cnq
                      field_7148: unknown;
                  }
                | undefined;
            (method_5922 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_5922)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 780 obf: e._bpj
                      materialRgba: unknown;
                      // 780 obf: e._hab
                      textureID: unknown;
                      // 780 obf: e._hac
                      textureScale: unknown;
                      // 780 obf: e.priority
                      priority: unknown;
                      // 780 obf: e._cnp
                      blended: unknown;
                      // 780 obf: e._cnq
                      field_7148: unknown;
                  }
                | undefined;
            (method_5922 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_5922)(arg2, var1);
        }

        return var1;
    }

    // 780 obf: e.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 780 obf: e._cnp
                blended: unknown;
                // 780 obf: e.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.blended) {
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

    // 780 obf: e.dxt.b
    static readonly #field_7619 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 780 obf: e.dxt.g
    static readonly #field_7620 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 780 obf: e.dxt.c
    static readonly #method_5920 = TerrainConstants.copyVertexSource;

    // 780 obf: e.dxt.a
    static readonly #method_5921 = TerrainConstants.copyVertexLocationAndNormal;
}

// 780 obf: e.dxt.e
const method_5922 = (
    arg0: {
        // 780 obf: e._bpj
        materialRgba: unknown;
        // 780 obf: e._hab
        textureID: unknown;
        // 780 obf: e._hac
        textureScale: unknown;
        // 780 obf: e.priority
        priority: unknown;
        // 780 obf: e._cnp
        blended: unknown;
        // 780 obf: e._cnq
        field_7148: unknown;
    },
    arg1: {
        // 780 obf: e._bpj
        materialRgba: unknown;
        // 780 obf: e._hab
        textureID: unknown;
        // 780 obf: e._hac
        textureScale: unknown;
        // 780 obf: e.priority
        priority: unknown;
        // 780 obf: e._cnp
        blended: unknown;
        // 780 obf: e._cnq
        field_7148: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7148 = arg0.field_7148;
};
