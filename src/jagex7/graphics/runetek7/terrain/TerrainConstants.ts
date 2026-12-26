// 858 obf: bootstrap.btw.d
// 858 obf: bootstrap.btw
export class TerrainConstants {
    private constructor() {}

    // 858 obf: bootstrap.btw._ndg
    static readonly CORNER_0: number = 0;

    // 858 obf: bootstrap.btw._ndi
    static readonly CORNER_1: number = 1;

    // 858 obf: bootstrap.btw._ndj
    static readonly CORNER_2: number = 2;

    // 858 obf: bootstrap.btw._ndl
    static readonly CORNER_3: number = 3;

    // 858 obf: bootstrap.btw._ndn
    static readonly CORNER_4: number = 4;

    // 858 obf: bootstrap.btw._ndo
    static readonly CORNER_5: number = 5;

    // 858 obf: bootstrap.btw._ndp
    static readonly CORNER_6: number = 6;

    // 858 obf: bootstrap.btw._ndr
    static readonly CORNER_7: number = 7;

    // 858 obf: bootstrap.btw._ndt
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
        // 858 obf: bootstrap.btw.priority
        priority: -1,
        // 858 obf: bootstrap.btw._bqf
        materialRgba: 0,
        // 858 obf: bootstrap.btw._hfr
        textureID: -1,
        // 858 obf: bootstrap.btw._hft
        textureScale: 512,
        // 858 obf: bootstrap.btw._bpo
        textureSlot: -1,
        // 858 obf: bootstrap.btw._bpq
        textureSize: -1,
        // 858 obf: bootstrap.btw._dsq
        underwaterColour: 0,
        // 858 obf: bootstrap.btw._bqr
        underwaterHeight: 0
    };

    // 858 obf: bootstrap.btw._ico
    static readonly field_1307: number = 0;

    // 858 obf: bootstrap.btw._ich
    static readonly field_1308: number = 1;

    // 858 obf: bootstrap.btw._icl
    static readonly field_1309: number = 2;

    // 858 obf: bootstrap.btw._ndu
    static getCornerCoord(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_3710[(arg1 + arg0) & 3];
    }

    // 858 obf: bootstrap.btw._ndv
    static getEdgeCentreOffset(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_3709[(arg0 + arg1) & 3];
    }

    // 858 obf: bootstrap.btw._ndx
    static copyVertexSource(
        arg0: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._iis
            field_64: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap._dsq
            underwaterColour: unknown;
            // 858 obf: bootstrap._bqr
            underwaterHeight: unknown;
        },
        arg1: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._iis
            field_64: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap._dsq
            underwaterColour: unknown;
            // 858 obf: bootstrap._bqr
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_64 = arg0.field_64;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 858 obf: bootstrap.btw._ndy
    static copyVertexLocationAndNormal(
        arg0: {
            // 858 obf: bootstrap.x
            x: unknown;
            // 858 obf: bootstrap.y
            y: unknown;
            // 858 obf: bootstrap._bnu
            z: unknown;
            // 858 obf: bootstrap._bnt
            tileNormal: unknown[];
        },
        arg1: {
            // 858 obf: bootstrap.x
            x: unknown;
            // 858 obf: bootstrap.y
            y: unknown;
            // 858 obf: bootstrap._bnu
            z: unknown;
            // 858 obf: bootstrap._bnt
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

    // 858 obf: bootstrap.btw._nea
    static copyVertex(
        arg0: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._iis
            field_64: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap._dsq
            underwaterColour: unknown;
            // 858 obf: bootstrap._bqr
            underwaterHeight: unknown;
            // 858 obf: bootstrap.x
            x: unknown;
            // 858 obf: bootstrap.y
            y: unknown;
            // 858 obf: bootstrap._bnu
            z: unknown;
            // 858 obf: bootstrap._bnt
            tileNormal: unknown[];
        },
        arg1: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._iis
            field_64: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap._dsq
            underwaterColour: unknown;
            // 858 obf: bootstrap._bqr
            underwaterHeight: unknown;
            // 858 obf: bootstrap.x
            x: unknown;
            // 858 obf: bootstrap.y
            y: unknown;
            // 858 obf: bootstrap._bnu
            z: unknown;
            // 858 obf: bootstrap._bnt
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_3453(arg0, arg1);
        TerrainConstants.#method_3452(arg0, arg1);
    }

    // 858 obf: bootstrap.btw._nec
    static createTriangle(
        arg0: unknown,
        arg1: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap.priority
            priority: unknown;
            // 858 obf: bootstrap._icq
            blended: unknown;
            // 858 obf: bootstrap._dsl
            field_1306: unknown;
        },
        arg2: {
            // 858 obf: bootstrap._bqf
            materialRgba: unknown;
            // 858 obf: bootstrap._hfr
            textureID: unknown;
            // 858 obf: bootstrap._hft
            textureScale: unknown;
            // 858 obf: bootstrap.priority
            priority: unknown;
            // 858 obf: bootstrap._icq
            blended: unknown;
            // 858 obf: bootstrap._dsl
            field_1306: unknown;
        }
    ):
        | {
              // 858 obf: bootstrap._bqf
              materialRgba: unknown;
              // 858 obf: bootstrap._hfr
              textureID: unknown;
              // 858 obf: bootstrap._hft
              textureScale: unknown;
              // 858 obf: bootstrap.priority
              priority: unknown;
              // 858 obf: bootstrap._icq
              blended: unknown;
              // 858 obf: bootstrap._dsl
              field_1306: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 858 obf: bootstrap._bqf
                  materialRgba: unknown;
                  // 858 obf: bootstrap._hfr
                  textureID: unknown;
                  // 858 obf: bootstrap._hft
                  textureScale: unknown;
                  // 858 obf: bootstrap.priority
                  priority: unknown;
                  // 858 obf: bootstrap._icq
                  blended: unknown;
                  // 858 obf: bootstrap._dsl
                  field_1306: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 858 obf: bootstrap._bqf
                      materialRgba: unknown;
                      // 858 obf: bootstrap._hfr
                      textureID: unknown;
                      // 858 obf: bootstrap._hft
                      textureScale: unknown;
                      // 858 obf: bootstrap.priority
                      priority: unknown;
                      // 858 obf: bootstrap._icq
                      blended: unknown;
                      // 858 obf: bootstrap._dsl
                      field_1306: unknown;
                  }
                | undefined;
            (method_3454 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_3454)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 858 obf: bootstrap._bqf
                      materialRgba: unknown;
                      // 858 obf: bootstrap._hfr
                      textureID: unknown;
                      // 858 obf: bootstrap._hft
                      textureScale: unknown;
                      // 858 obf: bootstrap.priority
                      priority: unknown;
                      // 858 obf: bootstrap._icq
                      blended: unknown;
                      // 858 obf: bootstrap._dsl
                      field_1306: unknown;
                  }
                | undefined;
            (method_3454 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_3454)(arg2, var1);
        }

        return var1;
    }

    // 858 obf: bootstrap.btw._dsr
    static getDominantSource(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 858 obf: bootstrap._icq
                blended: unknown;
                // 858 obf: bootstrap.priority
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

    // 858 obf: bootstrap.btw.a
    static readonly #field_3709 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 858 obf: bootstrap.btw.g
    static readonly #field_3710 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 858 obf: bootstrap.btw.c
    static readonly #method_3452 = TerrainConstants.copyVertexSource;

    // 858 obf: bootstrap.btw.b
    static readonly #method_3453 = TerrainConstants.copyVertexLocationAndNormal;
}

// 858 obf: bootstrap.btw.e
const method_3454 = (
    arg0: {
        // 858 obf: bootstrap._bqf
        materialRgba: unknown;
        // 858 obf: bootstrap._hfr
        textureID: unknown;
        // 858 obf: bootstrap._hft
        textureScale: unknown;
        // 858 obf: bootstrap.priority
        priority: unknown;
        // 858 obf: bootstrap._icq
        blended: unknown;
        // 858 obf: bootstrap._dsl
        field_1306: unknown;
    },
    arg1: {
        // 858 obf: bootstrap._bqf
        materialRgba: unknown;
        // 858 obf: bootstrap._hfr
        textureID: unknown;
        // 858 obf: bootstrap._hft
        textureScale: unknown;
        // 858 obf: bootstrap.priority
        priority: unknown;
        // 858 obf: bootstrap._icq
        blended: unknown;
        // 858 obf: bootstrap._dsl
        field_1306: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.blended = arg0.blended;
    arg1.field_1306 = arg0.field_1306;
};
