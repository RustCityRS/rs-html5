// 789 obf: e.dxt.d
// 789 obf: e.dxt
export class TerrainConstants {
    private constructor() {}

    // 789 obf: e.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 789 obf: e.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 789 obf: e.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 789 obf: e.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 789 obf: e.dxt._cms
    static readonly CORNER_4: number = 4;

    // 789 obf: e.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 789 obf: e.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 789 obf: e.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 789 obf: e.dxt._cmz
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
        // 789 obf: e.dxt.priority
        priority: -1,
        // 789 obf: e.dxt._bpl
        materialRgba: 0,
        // 789 obf: e.dxt._hcg
        textureID: -1,
        // 789 obf: e.dxt._hch
        textureScale: 512,
        // 789 obf: e.dxt._cbf
        textureSlot: -1,
        // 789 obf: e.dxt._bov
        textureSize: -1,
        // 789 obf: e.dxt._cnb
        underwaterColour: 0,
        // 789 obf: e.dxt._cbz
        underwaterHeight: 0
    };

    // 789 obf: e.dxt._cnc
    static readonly field_7293: number = 0;

    // 789 obf: e.dxt._cnd
    static readonly field_7294: number = 1;

    // 789 obf: e.dxt._cnf
    static readonly field_7295: number = 2;

    // 789 obf: e.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7757[(arg1 + arg0) & 3];
    }

    // 789 obf: e.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7756[(arg0 + arg1) & 3];
    }

    // 789 obf: e.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._cnm
            field_7291: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e._cnb
            underwaterColour: unknown;
            // 789 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._cnm
            field_7291: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e._cnb
            underwaterColour: unknown;
            // 789 obf: e._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7291 = arg0.field_7291;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 789 obf: e.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 789 obf: e.x
            x: unknown;
            // 789 obf: e.y
            y: unknown;
            // 789 obf: e._bzq
            z: unknown;
            // 789 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 789 obf: e.x
            x: unknown;
            // 789 obf: e.y
            y: unknown;
            // 789 obf: e._bzq
            z: unknown;
            // 789 obf: e._bzo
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

    // 789 obf: e.dxt._cno
    static copyVertex(
        arg0: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._cnm
            field_7291: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e._cnb
            underwaterColour: unknown;
            // 789 obf: e._cbz
            underwaterHeight: unknown;
            // 789 obf: e.x
            x: unknown;
            // 789 obf: e.y
            y: unknown;
            // 789 obf: e._bzq
            z: unknown;
            // 789 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._cnm
            field_7291: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e._cnb
            underwaterColour: unknown;
            // 789 obf: e._cbz
            underwaterHeight: unknown;
            // 789 obf: e.x
            x: unknown;
            // 789 obf: e.y
            y: unknown;
            // 789 obf: e._bzq
            z: unknown;
            // 789 obf: e._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_6032(arg0, arg1);
        TerrainConstants.#method_6031(arg0, arg1);
    }

    // 789 obf: e.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e.priority
            priority: unknown;
            // 789 obf: e._cnp
            blended: unknown;
            // 789 obf: e._cnq
            field_7292: unknown;
        },
        arg2: {
            // 789 obf: e._bpl
            materialRgba: unknown;
            // 789 obf: e._hcg
            textureID: unknown;
            // 789 obf: e._hch
            textureScale: unknown;
            // 789 obf: e.priority
            priority: unknown;
            // 789 obf: e._cnp
            blended: unknown;
            // 789 obf: e._cnq
            field_7292: unknown;
        }
    ):
        | {
              // 789 obf: e._bpl
              materialRgba: unknown;
              // 789 obf: e._hcg
              textureID: unknown;
              // 789 obf: e._hch
              textureScale: unknown;
              // 789 obf: e.priority
              priority: unknown;
              // 789 obf: e._cnp
              blended: unknown;
              // 789 obf: e._cnq
              field_7292: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 789 obf: e._bpl
                  materialRgba: unknown;
                  // 789 obf: e._hcg
                  textureID: unknown;
                  // 789 obf: e._hch
                  textureScale: unknown;
                  // 789 obf: e.priority
                  priority: unknown;
                  // 789 obf: e._cnp
                  blended: unknown;
                  // 789 obf: e._cnq
                  field_7292: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 789 obf: e._bpl
                      materialRgba: unknown;
                      // 789 obf: e._hcg
                      textureID: unknown;
                      // 789 obf: e._hch
                      textureScale: unknown;
                      // 789 obf: e.priority
                      priority: unknown;
                      // 789 obf: e._cnp
                      blended: unknown;
                      // 789 obf: e._cnq
                      field_7292: unknown;
                  }
                | undefined;
            (method_6033 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_6033)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 789 obf: e._bpl
                      materialRgba: unknown;
                      // 789 obf: e._hcg
                      textureID: unknown;
                      // 789 obf: e._hch
                      textureScale: unknown;
                      // 789 obf: e.priority
                      priority: unknown;
                      // 789 obf: e._cnp
                      blended: unknown;
                      // 789 obf: e._cnq
                      field_7292: unknown;
                  }
                | undefined;
            (method_6033 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_6033)(arg2, var1);
        }

        return var1;
    }

    // 789 obf: e.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 789 obf: e._cnp
                blended: unknown;
                // 789 obf: e.priority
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

    // 789 obf: e.dxt.b
    static readonly #field_7756 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 789 obf: e.dxt.g
    static readonly #field_7757 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 789 obf: e.dxt.c
    static readonly #method_6031 = TerrainConstants.copyVertexSource;

    // 789 obf: e.dxt.a
    static readonly #method_6032 = TerrainConstants.copyVertexLocationAndNormal;
}

// 789 obf: e.dxt.e
const method_6033 = (
    arg0: {
        // 789 obf: e._bpl
        materialRgba: unknown;
        // 789 obf: e._hcg
        textureID: unknown;
        // 789 obf: e._hch
        textureScale: unknown;
        // 789 obf: e.priority
        priority: unknown;
        // 789 obf: e._cnp
        blended: unknown;
        // 789 obf: e._cnq
        field_7292: unknown;
    },
    arg1: {
        // 789 obf: e._bpl
        materialRgba: unknown;
        // 789 obf: e._hcg
        textureID: unknown;
        // 789 obf: e._hch
        textureScale: unknown;
        // 789 obf: e.priority
        priority: unknown;
        // 789 obf: e._cnp
        blended: unknown;
        // 789 obf: e._cnq
        field_7292: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7292 = arg0.field_7292;
};
