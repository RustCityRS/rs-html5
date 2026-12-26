// 822 obf: e.dxt.d
// 822 obf: e.dxt
export class TerrainConstants {
    private constructor() {}

    // 822 obf: e.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 822 obf: e.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 822 obf: e.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 822 obf: e.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 822 obf: e.dxt._cms
    static readonly CORNER_4: number = 4;

    // 822 obf: e.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 822 obf: e.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 822 obf: e.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 822 obf: e.dxt._cmz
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
        // 822 obf: e.dxt.priority
        priority: -1,
        // 822 obf: e.dxt._bpl
        materialRgba: 0,
        // 822 obf: e.dxt._hfy
        textureID: -1,
        // 822 obf: e.dxt._hga
        textureScale: 512,
        // 822 obf: e.dxt._cbf
        textureSlot: -1,
        // 822 obf: e.dxt._box
        textureSize: -1,
        // 822 obf: e.dxt._cnb
        underwaterColour: 0,
        // 822 obf: e.dxt._cbz
        underwaterHeight: 0
    };

    // 822 obf: e.dxt._cnc
    static readonly field_7512: number = 0;

    // 822 obf: e.dxt._cnd
    static readonly field_7513: number = 1;

    // 822 obf: e.dxt._cnf
    static readonly field_7514: number = 2;

    // 822 obf: e.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7984[(arg1 + arg0) & 3];
    }

    // 822 obf: e.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7983[(arg0 + arg1) & 3];
    }

    // 822 obf: e.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._cnm
            field_7510: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e._cnb
            underwaterColour: unknown;
            // 822 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._cnm
            field_7510: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e._cnb
            underwaterColour: unknown;
            // 822 obf: e._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7510 = arg0.field_7510;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 822 obf: e.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 822 obf: e.x
            x: unknown;
            // 822 obf: e.y
            y: unknown;
            // 822 obf: e._bzq
            z: unknown;
            // 822 obf: e._internal_bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 822 obf: e.x
            x: unknown;
            // 822 obf: e.y
            y: unknown;
            // 822 obf: e._bzq
            z: unknown;
            // 822 obf: e._internal_bzo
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

    // 822 obf: e.dxt._cno
    static copyVertex(
        arg0: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._cnm
            field_7510: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e._cnb
            underwaterColour: unknown;
            // 822 obf: e._cbz
            underwaterHeight: unknown;
            // 822 obf: e.x
            x: unknown;
            // 822 obf: e.y
            y: unknown;
            // 822 obf: e._bzq
            z: unknown;
            // 822 obf: e._internal_bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._cnm
            field_7510: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e._cnb
            underwaterColour: unknown;
            // 822 obf: e._cbz
            underwaterHeight: unknown;
            // 822 obf: e.x
            x: unknown;
            // 822 obf: e.y
            y: unknown;
            // 822 obf: e._bzq
            z: unknown;
            // 822 obf: e._internal_bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_6187(arg0, arg1);
        TerrainConstants.#method_6186(arg0, arg1);
    }

    // 822 obf: e.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e.priority
            priority: unknown;
            // 822 obf: e._cnp
            blended: unknown;
            // 822 obf: e._cnq
            field_7511: unknown;
        },
        arg2: {
            // 822 obf: e._bpl
            materialRgba: unknown;
            // 822 obf: e._hfy
            textureID: unknown;
            // 822 obf: e._hga
            textureScale: unknown;
            // 822 obf: e.priority
            priority: unknown;
            // 822 obf: e._cnp
            blended: unknown;
            // 822 obf: e._cnq
            field_7511: unknown;
        }
    ):
        | {
              // 822 obf: e._bpl
              materialRgba: unknown;
              // 822 obf: e._hfy
              textureID: unknown;
              // 822 obf: e._hga
              textureScale: unknown;
              // 822 obf: e.priority
              priority: unknown;
              // 822 obf: e._cnp
              blended: unknown;
              // 822 obf: e._cnq
              field_7511: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 822 obf: e._bpl
                  materialRgba: unknown;
                  // 822 obf: e._hfy
                  textureID: unknown;
                  // 822 obf: e._hga
                  textureScale: unknown;
                  // 822 obf: e.priority
                  priority: unknown;
                  // 822 obf: e._cnp
                  blended: unknown;
                  // 822 obf: e._cnq
                  field_7511: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 822 obf: e._bpl
                      materialRgba: unknown;
                      // 822 obf: e._hfy
                      textureID: unknown;
                      // 822 obf: e._hga
                      textureScale: unknown;
                      // 822 obf: e.priority
                      priority: unknown;
                      // 822 obf: e._cnp
                      blended: unknown;
                      // 822 obf: e._cnq
                      field_7511: unknown;
                  }
                | undefined;
            (method_6188 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_6188)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 822 obf: e._bpl
                      materialRgba: unknown;
                      // 822 obf: e._hfy
                      textureID: unknown;
                      // 822 obf: e._hga
                      textureScale: unknown;
                      // 822 obf: e.priority
                      priority: unknown;
                      // 822 obf: e._cnp
                      blended: unknown;
                      // 822 obf: e._cnq
                      field_7511: unknown;
                  }
                | undefined;
            (method_6188 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_6188)(arg2, var1);
        }

        return var1;
    }

    // 822 obf: e.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 822 obf: e._cnp
                blended: unknown;
                // 822 obf: e.priority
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

    // 822 obf: e.dxt.b
    static readonly #field_7983 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 822 obf: e.dxt.g
    static readonly #field_7984 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 822 obf: e.dxt.c
    static readonly #method_6186 = TerrainConstants.copyVertexSource;

    // 822 obf: e.dxt.a
    static readonly #method_6187 = TerrainConstants.copyVertexLocationAndNormal;
}

// 822 obf: e.dxt.e
const method_6188 = (
    arg0: {
        // 822 obf: e._bpl
        materialRgba: unknown;
        // 822 obf: e._hfy
        textureID: unknown;
        // 822 obf: e._hga
        textureScale: unknown;
        // 822 obf: e.priority
        priority: unknown;
        // 822 obf: e._cnp
        blended: unknown;
        // 822 obf: e._cnq
        field_7511: unknown;
    },
    arg1: {
        // 822 obf: e._bpl
        materialRgba: unknown;
        // 822 obf: e._hfy
        textureID: unknown;
        // 822 obf: e._hga
        textureScale: unknown;
        // 822 obf: e.priority
        priority: unknown;
        // 822 obf: e._cnp
        blended: unknown;
        // 822 obf: e._cnq
        field_7511: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7511 = arg0.field_7511;
};
