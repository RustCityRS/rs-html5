// 831 obf: d.dxt.d
// 831 obf: d.dxt
export class TerrainConstants {
    private constructor() {}

    // 831 obf: d.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 831 obf: d.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 831 obf: d.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 831 obf: d.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 831 obf: d.dxt._cms
    static readonly CORNER_4: number = 4;

    // 831 obf: d.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 831 obf: d.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 831 obf: d.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 831 obf: d.dxt._cmz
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
        // 831 obf: d.dxt.priority
        priority: -1,
        // 831 obf: d.dxt._bqn
        materialRgba: 0,
        // 831 obf: d.dxt._hic
        textureID: -1,
        // 831 obf: d.dxt._hie
        textureScale: 512,
        // 831 obf: d.dxt._cbf
        textureSlot: -1,
        // 831 obf: d.dxt._bpy
        textureSize: -1,
        // 831 obf: d.dxt._cnb
        underwaterColour: 0,
        // 831 obf: d.dxt._cbz
        underwaterHeight: 0
    };

    // 831 obf: d.dxt._cnc
    static readonly field_7558: number = 0;

    // 831 obf: d.dxt._cnd
    static readonly field_7559: number = 1;

    // 831 obf: d.dxt._cnf
    static readonly field_7560: number = 2;

    // 831 obf: d.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_8028[(arg1 + arg0) & 3];
    }

    // 831 obf: d.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_8027[(arg0 + arg1) & 3];
    }

    // 831 obf: d.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._cnm
            field_7556: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d._cnb
            underwaterColour: unknown;
            // 831 obf: d._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._cnm
            field_7556: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d._cnb
            underwaterColour: unknown;
            // 831 obf: d._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7556 = arg0.field_7556;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 831 obf: d.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 831 obf: d.x
            x: unknown;
            // 831 obf: d.y
            y: unknown;
            // 831 obf: d._bzq
            z: unknown;
            // 831 obf: d._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 831 obf: d.x
            x: unknown;
            // 831 obf: d.y
            y: unknown;
            // 831 obf: d._bzq
            z: unknown;
            // 831 obf: d._bzo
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

    // 831 obf: d.dxt._cno
    static copyVertex(
        arg0: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._cnm
            field_7556: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d._cnb
            underwaterColour: unknown;
            // 831 obf: d._cbz
            underwaterHeight: unknown;
            // 831 obf: d.x
            x: unknown;
            // 831 obf: d.y
            y: unknown;
            // 831 obf: d._bzq
            z: unknown;
            // 831 obf: d._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._cnm
            field_7556: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d._cnb
            underwaterColour: unknown;
            // 831 obf: d._cbz
            underwaterHeight: unknown;
            // 831 obf: d.x
            x: unknown;
            // 831 obf: d.y
            y: unknown;
            // 831 obf: d._bzq
            z: unknown;
            // 831 obf: d._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_6164(arg0, arg1);
        TerrainConstants.#method_6163(arg0, arg1);
    }

    // 831 obf: d.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d.priority
            priority: unknown;
            // 831 obf: d._cnp
            blended: unknown;
            // 831 obf: d._cnq
            field_7557: unknown;
        },
        arg2: {
            // 831 obf: d._bqn
            materialRgba: unknown;
            // 831 obf: d._hic
            textureID: unknown;
            // 831 obf: d._hie
            textureScale: unknown;
            // 831 obf: d.priority
            priority: unknown;
            // 831 obf: d._cnp
            blended: unknown;
            // 831 obf: d._cnq
            field_7557: unknown;
        }
    ):
        | {
              // 831 obf: d._bqn
              materialRgba: unknown;
              // 831 obf: d._hic
              textureID: unknown;
              // 831 obf: d._hie
              textureScale: unknown;
              // 831 obf: d.priority
              priority: unknown;
              // 831 obf: d._cnp
              blended: unknown;
              // 831 obf: d._cnq
              field_7557: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 831 obf: d._bqn
                  materialRgba: unknown;
                  // 831 obf: d._hic
                  textureID: unknown;
                  // 831 obf: d._hie
                  textureScale: unknown;
                  // 831 obf: d.priority
                  priority: unknown;
                  // 831 obf: d._cnp
                  blended: unknown;
                  // 831 obf: d._cnq
                  field_7557: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 831 obf: d._bqn
                      materialRgba: unknown;
                      // 831 obf: d._hic
                      textureID: unknown;
                      // 831 obf: d._hie
                      textureScale: unknown;
                      // 831 obf: d.priority
                      priority: unknown;
                      // 831 obf: d._cnp
                      blended: unknown;
                      // 831 obf: d._cnq
                      field_7557: unknown;
                  }
                | undefined;
            (method_6165 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_6165)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 831 obf: d._bqn
                      materialRgba: unknown;
                      // 831 obf: d._hic
                      textureID: unknown;
                      // 831 obf: d._hie
                      textureScale: unknown;
                      // 831 obf: d.priority
                      priority: unknown;
                      // 831 obf: d._cnp
                      blended: unknown;
                      // 831 obf: d._cnq
                      field_7557: unknown;
                  }
                | undefined;
            (method_6165 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_6165)(arg2, var1);
        }

        return var1;
    }

    // 831 obf: d.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 831 obf: d._cnp
                blended: unknown;
                // 831 obf: d.priority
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

    // 831 obf: d.dxt.b
    static readonly #field_8027 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 831 obf: d.dxt.g
    static readonly #field_8028 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 831 obf: d.dxt.c
    static readonly #method_6163 = TerrainConstants.copyVertexSource;

    // 831 obf: d.dxt.a
    static readonly #method_6164 = TerrainConstants.copyVertexLocationAndNormal;
}

// 831 obf: d.dxt.e
const method_6165 = (
    arg0: {
        // 831 obf: d._bqn
        materialRgba: unknown;
        // 831 obf: d._hic
        textureID: unknown;
        // 831 obf: d._hie
        textureScale: unknown;
        // 831 obf: d.priority
        priority: unknown;
        // 831 obf: d._cnp
        blended: unknown;
        // 831 obf: d._cnq
        field_7557: unknown;
    },
    arg1: {
        // 831 obf: d._bqn
        materialRgba: unknown;
        // 831 obf: d._hic
        textureID: unknown;
        // 831 obf: d._hie
        textureScale: unknown;
        // 831 obf: d.priority
        priority: unknown;
        // 831 obf: d._cnp
        blended: unknown;
        // 831 obf: d._cnq
        field_7557: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7557 = arg0.field_7557;
};
