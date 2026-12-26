// 783 obf: e.dxt.d
// 783 obf: e.dxt
export class TerrainConstants {
    private constructor() {}

    // 783 obf: e.dxt._cmm
    static readonly CORNER_0: number = 0;

    // 783 obf: e.dxt._cmo
    static readonly CORNER_1: number = 1;

    // 783 obf: e.dxt._cmq
    static readonly CORNER_2: number = 2;

    // 783 obf: e.dxt._cmr
    static readonly CORNER_3: number = 3;

    // 783 obf: e.dxt._cms
    static readonly CORNER_4: number = 4;

    // 783 obf: e.dxt._cmu
    static readonly CORNER_5: number = 5;

    // 783 obf: e.dxt._cmv
    static readonly CORNER_6: number = 6;

    // 783 obf: e.dxt._cmx
    static readonly CORNER_7: number = 7;

    // 783 obf: e.dxt._cmz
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
        // 783 obf: e.dxt.priority
        priority: -1,
        // 783 obf: e.dxt._bpf
        materialRgba: 0,
        // 783 obf: e.dxt._gzu
        textureID: -1,
        // 783 obf: e.dxt._gzv
        textureScale: 512,
        // 783 obf: e.dxt._cbf
        textureSlot: -1,
        // 783 obf: e.dxt._boq
        textureSize: -1,
        // 783 obf: e.dxt._cnb
        underwaterColour: 0,
        // 783 obf: e.dxt._cbz
        underwaterHeight: 0
    };

    // 783 obf: e.dxt._cnc
    static readonly field_7178: number = 0;

    // 783 obf: e.dxt._cnd
    static readonly field_7179: number = 1;

    // 783 obf: e.dxt._cnf
    static readonly field_7180: number = 2;

    // 783 obf: e.dxt._cnh
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7648[(arg1 + arg0) & 3];
    }

    // 783 obf: e.dxt._cni
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_7647[(arg0 + arg1) & 3];
    }

    // 783 obf: e.dxt._cnk
    static copyVertexSource(
        arg0: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._cnm
            field_7176: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e._cnb
            underwaterColour: unknown;
            // 783 obf: e._cbz
            underwaterHeight: unknown;
        },
        arg1: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._cnm
            field_7176: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e._cnb
            underwaterColour: unknown;
            // 783 obf: e._cbz
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_7176 = arg0.field_7176;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 783 obf: e.dxt._cnn
    static copyVertexLocationAndNormal(
        arg0: {
            // 783 obf: e.x
            x: unknown;
            // 783 obf: e.y
            y: unknown;
            // 783 obf: e._bzq
            z: unknown;
            // 783 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 783 obf: e.x
            x: unknown;
            // 783 obf: e.y
            y: unknown;
            // 783 obf: e._bzq
            z: unknown;
            // 783 obf: e._bzo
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

    // 783 obf: e.dxt._cno
    static copyVertex(
        arg0: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._cnm
            field_7176: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e._cnb
            underwaterColour: unknown;
            // 783 obf: e._cbz
            underwaterHeight: unknown;
            // 783 obf: e.x
            x: unknown;
            // 783 obf: e.y
            y: unknown;
            // 783 obf: e._bzq
            z: unknown;
            // 783 obf: e._bzo
            tileNormal: unknown[];
        },
        arg1: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._cnm
            field_7176: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e._cnb
            underwaterColour: unknown;
            // 783 obf: e._cbz
            underwaterHeight: unknown;
            // 783 obf: e.x
            x: unknown;
            // 783 obf: e.y
            y: unknown;
            // 783 obf: e._bzq
            z: unknown;
            // 783 obf: e._bzo
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_5948(arg0, arg1);
        TerrainConstants.#method_5947(arg0, arg1);
    }

    // 783 obf: e.dxt._cns
    static createTriangle(
        arg0: boolean,
        arg1: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e.priority
            priority: unknown;
            // 783 obf: e._cnp
            blended: unknown;
            // 783 obf: e._cnq
            field_7177: unknown;
        },
        arg2: {
            // 783 obf: e._bpf
            materialRgba: unknown;
            // 783 obf: e._gzu
            textureID: unknown;
            // 783 obf: e._gzv
            textureScale: unknown;
            // 783 obf: e.priority
            priority: unknown;
            // 783 obf: e._cnp
            blended: unknown;
            // 783 obf: e._cnq
            field_7177: unknown;
        }
    ):
        | {
              // 783 obf: e._bpf
              materialRgba: unknown;
              // 783 obf: e._gzu
              textureID: unknown;
              // 783 obf: e._gzv
              textureScale: unknown;
              // 783 obf: e.priority
              priority: unknown;
              // 783 obf: e._cnp
              blended: unknown;
              // 783 obf: e._cnq
              field_7177: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 783 obf: e._bpf
                  materialRgba: unknown;
                  // 783 obf: e._gzu
                  textureID: unknown;
                  // 783 obf: e._gzv
                  textureScale: unknown;
                  // 783 obf: e.priority
                  priority: unknown;
                  // 783 obf: e._cnp
                  blended: unknown;
                  // 783 obf: e._cnq
                  field_7177: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 783 obf: e._bpf
                      materialRgba: unknown;
                      // 783 obf: e._gzu
                      textureID: unknown;
                      // 783 obf: e._gzv
                      textureScale: unknown;
                      // 783 obf: e.priority
                      priority: unknown;
                      // 783 obf: e._cnp
                      blended: unknown;
                      // 783 obf: e._cnq
                      field_7177: unknown;
                  }
                | undefined;
            (method_5949 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_5949)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 783 obf: e._bpf
                      materialRgba: unknown;
                      // 783 obf: e._gzu
                      textureID: unknown;
                      // 783 obf: e._gzv
                      textureScale: unknown;
                      // 783 obf: e.priority
                      priority: unknown;
                      // 783 obf: e._cnp
                      blended: unknown;
                      // 783 obf: e._cnq
                      field_7177: unknown;
                  }
                | undefined;
            (method_5949 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_5949)(arg2, var1);
        }

        return var1;
    }

    // 783 obf: e.dxt._cnu
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 783 obf: e._cnp
                blended: unknown;
                // 783 obf: e.priority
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

    // 783 obf: e.dxt.b
    static readonly #field_7647 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 783 obf: e.dxt.g
    static readonly #field_7648 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 783 obf: e.dxt.c
    static readonly #method_5947 = TerrainConstants.copyVertexSource;

    // 783 obf: e.dxt.a
    static readonly #method_5948 = TerrainConstants.copyVertexLocationAndNormal;
}

// 783 obf: e.dxt.e
const method_5949 = (
    arg0: {
        // 783 obf: e._bpf
        materialRgba: unknown;
        // 783 obf: e._gzu
        textureID: unknown;
        // 783 obf: e._gzv
        textureScale: unknown;
        // 783 obf: e.priority
        priority: unknown;
        // 783 obf: e._cnp
        blended: unknown;
        // 783 obf: e._cnq
        field_7177: unknown;
    },
    arg1: {
        // 783 obf: e._bpf
        materialRgba: unknown;
        // 783 obf: e._gzu
        textureID: unknown;
        // 783 obf: e._gzv
        textureScale: unknown;
        // 783 obf: e.priority
        priority: unknown;
        // 783 obf: e._cnp
        blended: unknown;
        // 783 obf: e._cnq
        field_7177: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_7177 = arg0.field_7177;
};
