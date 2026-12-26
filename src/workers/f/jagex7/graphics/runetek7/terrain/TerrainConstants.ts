// 854 obf: f.dxt.d
// 854 obf: f.dxt
export class TerrainConstants {
    private constructor() {}

    // 854 obf: f.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 854 obf: f.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 854 obf: f.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 854 obf: f.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 854 obf: f.dxt._cms
    static readonly CORNER_4: number = 4;

    // 854 obf: f.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 854 obf: f.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 854 obf: f.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 854 obf: f.dxt._cmz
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
        // 854 obf: f.dxt.priority
        priority: -1,
        // 854 obf: f.dxt._bpt
        materialRgba: 0,
        // 854 obf: f.dxt._hgg
        textureID: -1,
        // 854 obf: f.dxt._hgh
        textureScale: 512,
        // 854 obf: f.dxt._cbf
        textureSlot: -1,
        // 854 obf: f.dxt._bpf
        textureSize: -1,
        // 854 obf: f.dxt._cnb
        underwaterColour: 0,
        // 854 obf: f.dxt._cbz
        underwaterHeight: 0
    };

    // 854 obf: f.dxt._cnc
    static readonly field_7492: number = 0;

    // 854 obf: f.dxt._cnd
    static readonly field_7493: number = 1;

    // 854 obf: f.dxt._cnf
    static readonly field_7494: number = 2;

    // 854 obf: f.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7964[(arg1 + arg0) & 3];
    }

    // 854 obf: f.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7963[(arg0 + arg1) & 3];
    }

    // 854 obf: f.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._cnm
            field_7490: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f._cnb
            underwaterColour: unknown;
            // 854 obf: f._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._cnm
            field_7490: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f._cnb
            underwaterColour: unknown;
            // 854 obf: f._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7490 = arg0.field_7490;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 854 obf: f.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 854 obf: f.x
            x: unknown;
            // 854 obf: f.y
            y: unknown;
            // 854 obf: f._internal_bzq
            z: unknown;
            // 854 obf: f._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 854 obf: f.x
            x: unknown;
            // 854 obf: f.y
            y: unknown;
            // 854 obf: f._internal_bzq
            z: unknown;
            // 854 obf: f._bzo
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

    // 854 obf: f.dxt._cno
    static copyVertex(
        arg0: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._cnm
            field_7490: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f._cnb
            underwaterColour: unknown;
            // 854 obf: f._cbz
            underwaterHeight: unknown;
            // 854 obf: f.x
            x: unknown;
            // 854 obf: f.y
            y: unknown;
            // 854 obf: f._internal_bzq
            z: unknown;
            // 854 obf: f._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._cnm
            field_7490: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f._cnb
            underwaterColour: unknown;
            // 854 obf: f._cbz
            underwaterHeight: unknown;
            // 854 obf: f.x
            x: unknown;
            // 854 obf: f.y
            y: unknown;
            // 854 obf: f._internal_bzq
            z: unknown;
            // 854 obf: f._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_6171(arg0, arg1);
        TerrainConstants.#method_6170(arg0, arg1);
    }

    // 854 obf: f.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f.priority
            priority: unknown;
            // 854 obf: f._cnp
            blended: unknown;
            // 854 obf: f._cnq
            field_7491: unknown;
        },
        arg2: {
            // 854 obf: f._bpt
            materialRgba: unknown;
            // 854 obf: f._hgg
            textureID: unknown;
            // 854 obf: f._hgh
            textureScale: unknown;
            // 854 obf: f.priority
            priority: unknown;
            // 854 obf: f._cnp
            blended: unknown;
            // 854 obf: f._cnq
            field_7491: unknown;
        }
    ):
        | {
              // 854 obf: f._bpt
              materialRgba: unknown;
              // 854 obf: f._hgg
              textureID: unknown;
              // 854 obf: f._hgh
              textureScale: unknown;
              // 854 obf: f.priority
              priority: unknown;
              // 854 obf: f._cnp
              blended: unknown;
              // 854 obf: f._cnq
              field_7491: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 854 obf: f._bpt
                  materialRgba: unknown;
                  // 854 obf: f._hgg
                  textureID: unknown;
                  // 854 obf: f._hgh
                  textureScale: unknown;
                  // 854 obf: f.priority
                  priority: unknown;
                  // 854 obf: f._cnp
                  blended: unknown;
                  // 854 obf: f._cnq
                  field_7491: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 854 obf: f._bpt
                      materialRgba: unknown;
                      // 854 obf: f._hgg
                      textureID: unknown;
                      // 854 obf: f._hgh
                      textureScale: unknown;
                      // 854 obf: f.priority
                      priority: unknown;
                      // 854 obf: f._cnp
                      blended: unknown;
                      // 854 obf: f._cnq
                      field_7491: unknown;
                  }
                | undefined;
            (method_6172 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_6172)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 854 obf: f._bpt
                      materialRgba: unknown;
                      // 854 obf: f._hgg
                      textureID: unknown;
                      // 854 obf: f._hgh
                      textureScale: unknown;
                      // 854 obf: f.priority
                      priority: unknown;
                      // 854 obf: f._cnp
                      blended: unknown;
                      // 854 obf: f._cnq
                      field_7491: unknown;
                  }
                | undefined;
            (method_6172 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_6172)(arg2, var1);
        }

        return var1;
    }

    // 854 obf: f.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 854 obf: f._cnp
                blended: unknown;
                // 854 obf: f.priority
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

    // 854 obf: f.dxt.b
    static readonly #field_7963 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 854 obf: f.dxt.g
    static readonly #field_7964 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 854 obf: f.dxt.c
    static readonly #method_6170 = TerrainConstants.copyVertexSource;

    // 854 obf: f.dxt.a
    static readonly #method_6171 = TerrainConstants.copyVertexLocationAndNormal;
}

// 854 obf: f.dxt.e
const method_6172 = (
    arg0: {
        // 854 obf: f._bpt
        materialRgba: unknown;
        // 854 obf: f._hgg
        textureID: unknown;
        // 854 obf: f._hgh
        textureScale: unknown;
        // 854 obf: f.priority
        priority: unknown;
        // 854 obf: f._cnp
        blended: unknown;
        // 854 obf: f._cnq
        field_7491: unknown;
    },
    arg1: {
        // 854 obf: f._bpt
        materialRgba: unknown;
        // 854 obf: f._hgg
        textureID: unknown;
        // 854 obf: f._hgh
        textureScale: unknown;
        // 854 obf: f.priority
        priority: unknown;
        // 854 obf: f._cnp
        blended: unknown;
        // 854 obf: f._cnq
        field_7491: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7491 = arg0.field_7491;
};
