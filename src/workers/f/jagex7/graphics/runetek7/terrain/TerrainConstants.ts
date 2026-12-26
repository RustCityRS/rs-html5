// 855 obf: f.dxt.d
// 855 obf: f.dxt
export class TerrainConstants {
    private constructor() {}

    // 855 obf: f.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 855 obf: f.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 855 obf: f.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 855 obf: f.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 855 obf: f.dxt._cms
    static readonly CORNER_4: number = 4;

    // 855 obf: f.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 855 obf: f.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 855 obf: f.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 855 obf: f.dxt._cmz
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
        // 855 obf: f.dxt.priority
        priority: -1,
        // 855 obf: f.dxt._bpn
        materialRgba: 0,
        // 855 obf: f.dxt._hgs
        textureID: -1,
        // 855 obf: f.dxt._hgt
        textureScale: 512,
        // 855 obf: f.dxt._cbf
        textureSlot: -1,
        // 855 obf: f.dxt._boy
        textureSize: -1,
        // 855 obf: f.dxt._cnb
        underwaterColour: 0,
        // 855 obf: f.dxt._cbz
        underwaterHeight: 0
    };

    // 855 obf: f.dxt._cnc
    static readonly field_7483: number = 0;

    // 855 obf: f.dxt._cnd
    static readonly field_7484: number = 1;

    // 855 obf: f.dxt._cnf
    static readonly field_7485: number = 2;

    // 855 obf: f.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7956[(arg1 + arg0) & 3];
    }

    // 855 obf: f.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7955[(arg0 + arg1) & 3];
    }

    // 855 obf: f.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._cnm
            field_7481: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f._cnb
            underwaterColour: unknown;
            // 855 obf: f._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._cnm
            field_7481: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f._cnb
            underwaterColour: unknown;
            // 855 obf: f._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7481 = arg0.field_7481;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 855 obf: f.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 855 obf: f.x
            x: unknown;
            // 855 obf: f.y
            y: unknown;
            // 855 obf: f._bzq
            z: unknown;
            // 855 obf: f._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 855 obf: f.x
            x: unknown;
            // 855 obf: f.y
            y: unknown;
            // 855 obf: f._bzq
            z: unknown;
            // 855 obf: f._bzo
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

    // 855 obf: f.dxt._cno
    static copyVertex(
        arg0: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._cnm
            field_7481: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f._cnb
            underwaterColour: unknown;
            // 855 obf: f._cbz
            underwaterHeight: unknown;
            // 855 obf: f.x
            x: unknown;
            // 855 obf: f.y
            y: unknown;
            // 855 obf: f._bzq
            z: unknown;
            // 855 obf: f._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._cnm
            field_7481: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f._cnb
            underwaterColour: unknown;
            // 855 obf: f._cbz
            underwaterHeight: unknown;
            // 855 obf: f.x
            x: unknown;
            // 855 obf: f.y
            y: unknown;
            // 855 obf: f._bzq
            z: unknown;
            // 855 obf: f._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_6176(arg0, arg1);
        TerrainConstants.#method_6175(arg0, arg1);
    }

    // 855 obf: f.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f.priority
            priority: unknown;
            // 855 obf: f._cnp
            blended: unknown;
            // 855 obf: f._cnq
            field_7482: unknown;
        },
        arg2: {
            // 855 obf: f._bpn
            materialRgba: unknown;
            // 855 obf: f._hgs
            textureID: unknown;
            // 855 obf: f._hgt
            textureScale: unknown;
            // 855 obf: f.priority
            priority: unknown;
            // 855 obf: f._cnp
            blended: unknown;
            // 855 obf: f._cnq
            field_7482: unknown;
        }
    ):
        | {
              // 855 obf: f._bpn
              materialRgba: unknown;
              // 855 obf: f._hgs
              textureID: unknown;
              // 855 obf: f._hgt
              textureScale: unknown;
              // 855 obf: f.priority
              priority: unknown;
              // 855 obf: f._cnp
              blended: unknown;
              // 855 obf: f._cnq
              field_7482: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 855 obf: f._bpn
                  materialRgba: unknown;
                  // 855 obf: f._hgs
                  textureID: unknown;
                  // 855 obf: f._hgt
                  textureScale: unknown;
                  // 855 obf: f.priority
                  priority: unknown;
                  // 855 obf: f._cnp
                  blended: unknown;
                  // 855 obf: f._cnq
                  field_7482: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 855 obf: f._bpn
                      materialRgba: unknown;
                      // 855 obf: f._hgs
                      textureID: unknown;
                      // 855 obf: f._hgt
                      textureScale: unknown;
                      // 855 obf: f.priority
                      priority: unknown;
                      // 855 obf: f._cnp
                      blended: unknown;
                      // 855 obf: f._cnq
                      field_7482: unknown;
                  }
                | undefined;
            (method_6177 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_6177)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 855 obf: f._bpn
                      materialRgba: unknown;
                      // 855 obf: f._hgs
                      textureID: unknown;
                      // 855 obf: f._hgt
                      textureScale: unknown;
                      // 855 obf: f.priority
                      priority: unknown;
                      // 855 obf: f._cnp
                      blended: unknown;
                      // 855 obf: f._cnq
                      field_7482: unknown;
                  }
                | undefined;
            (method_6177 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_6177)(arg2, var1);
        }

        return var1;
    }

    // 855 obf: f.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 855 obf: f._cnp
                blended: unknown;
                // 855 obf: f.priority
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

    // 855 obf: f.dxt.b
    static readonly #field_7955 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 855 obf: f.dxt.g
    static readonly #field_7956 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 855 obf: f.dxt.c
    static readonly #method_6175 = TerrainConstants.copyVertexSource;

    // 855 obf: f.dxt.a
    static readonly #method_6176 = TerrainConstants.copyVertexLocationAndNormal;
}

// 855 obf: f.dxt.e
const method_6177 = (
    arg0: {
        // 855 obf: f._bpn
        materialRgba: unknown;
        // 855 obf: f._hgs
        textureID: unknown;
        // 855 obf: f._hgt
        textureScale: unknown;
        // 855 obf: f.priority
        priority: unknown;
        // 855 obf: f._cnp
        blended: unknown;
        // 855 obf: f._cnq
        field_7482: unknown;
    },
    arg1: {
        // 855 obf: f._bpn
        materialRgba: unknown;
        // 855 obf: f._hgs
        textureID: unknown;
        // 855 obf: f._hgt
        textureScale: unknown;
        // 855 obf: f.priority
        priority: unknown;
        // 855 obf: f._cnp
        blended: unknown;
        // 855 obf: f._cnq
        field_7482: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7482 = arg0.field_7482;
};
