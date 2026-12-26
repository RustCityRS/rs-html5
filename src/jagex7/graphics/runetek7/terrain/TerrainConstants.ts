// Candidate method: _dso = getDominantSource
// Candidate method: _nek = copyVertexSource
// Candidate method: _nel = copyVertexLocationAndNormal
// Candidate method: _neo = createTriangle

// 854 obf: bootstrap.gz.c
// 854 obf: bootstrap.gz
export class TerrainConstants {
    private constructor() {}

    // 854 obf: bootstrap.gz._nds
    static readonly field_951: number = 0;

    // 854 obf: bootstrap.gz._ndu
    static readonly field_952: number = 1;

    // 854 obf: bootstrap.gz._ndw
    static readonly field_953: number = 2;

    // 854 obf: bootstrap.gz._ndy
    static readonly field_954: number = 3;

    // 854 obf: bootstrap.gz._nea
    static readonly field_955: number = 4;

    // 854 obf: bootstrap.gz._neb
    static readonly field_956: number = 5;

    // 854 obf: bootstrap.gz._nec
    static readonly field_957: number = 6;

    // 854 obf: bootstrap.gz._nee
    static readonly field_958: number = 7;

    // 854 obf: bootstrap.gz._nef
    static readonly field_959: {
        priority: number;
        materialRgba: number;
        textureID: number;
        textureScale: number;
        textureSlot: number;
        textureSize: number;
        underwaterColour: number;
        underwaterHeight: number;
    } = {
        // 854 obf: bootstrap.gz.priority
        priority: -1,
        // 854 obf: bootstrap.gz._bpt
        materialRgba: 0,
        // 854 obf: bootstrap.gz._hgg
        textureID: -1,
        // 854 obf: bootstrap.gz._hgh
        textureScale: 512,
        // 854 obf: bootstrap.gz._bpd
        textureSlot: -1,
        // 854 obf: bootstrap.gz._bpf
        textureSize: -1,
        // 854 obf: bootstrap.gz._dsn
        underwaterColour: 0,
        // 854 obf: bootstrap.gz._bqg
        underwaterHeight: 0
    };

    // 854 obf: bootstrap.gz._ico
    static readonly field_960: number = 0;

    // 854 obf: bootstrap.gz._icg
    static readonly field_961: number = 1;

    // 854 obf: bootstrap.gz._icl
    static readonly field_962: number = 2;

    // 854 obf: bootstrap.gz._neh
    static method_949(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_4825[(arg1 + arg0) & 3];
    }

    // 854 obf: bootstrap.gz._nej
    static method_950(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_4824[(arg0 + arg1) & 3];
    }

    // 854 obf: bootstrap.gz._nek
    static method_951(
        arg0: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._iit
            field_545: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap._dsn
            underwaterColour: unknown;
            // 854 obf: bootstrap._bqg
            underwaterHeight: unknown;
        },
        arg1: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._iit
            field_545: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap._dsn
            underwaterColour: unknown;
            // 854 obf: bootstrap._bqg
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_545 = arg0.field_545;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 854 obf: bootstrap.gz._nel
    static method_952(
        arg0: {
            // 854 obf: bootstrap.x
            x: unknown;
            // 854 obf: bootstrap.y
            y: unknown;
            // 854 obf: bootstrap._bni
            field_948: unknown;
            // 854 obf: bootstrap._bnh
            tileNormal: unknown[];
        },
        arg1: {
            // 854 obf: bootstrap.x
            x: unknown;
            // 854 obf: bootstrap.y
            y: unknown;
            // 854 obf: bootstrap._bni
            field_948: unknown;
            // 854 obf: bootstrap._bnh
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_948 = arg0.field_948;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 854 obf: bootstrap.gz._nen
    static method_953(
        arg0: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._iit
            field_545: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap._dsn
            underwaterColour: unknown;
            // 854 obf: bootstrap._bqg
            underwaterHeight: unknown;
            // 854 obf: bootstrap.x
            x: unknown;
            // 854 obf: bootstrap.y
            y: unknown;
            // 854 obf: bootstrap._bni
            field_948: unknown;
            // 854 obf: bootstrap._bnh
            tileNormal: unknown[];
        },
        arg1: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._iit
            field_545: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap._dsn
            underwaterColour: unknown;
            // 854 obf: bootstrap._bqg
            underwaterHeight: unknown;
            // 854 obf: bootstrap.x
            x: unknown;
            // 854 obf: bootstrap.y
            y: unknown;
            // 854 obf: bootstrap._bni
            field_948: unknown;
            // 854 obf: bootstrap._bnh
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4327(arg0, arg1);
        TerrainConstants.#method_4326(arg0, arg1);
    }

    // 854 obf: bootstrap.gz._neo
    static method_954(
        arg0: unknown,
        arg1: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap.priority
            priority: unknown;
            // 854 obf: bootstrap._icq
            field_949: unknown;
            // 854 obf: bootstrap._dsj
            field_950: unknown;
        },
        arg2: {
            // 854 obf: bootstrap._bpt
            materialRgba: unknown;
            // 854 obf: bootstrap._hgg
            textureID: unknown;
            // 854 obf: bootstrap._hgh
            textureScale: unknown;
            // 854 obf: bootstrap.priority
            priority: unknown;
            // 854 obf: bootstrap._icq
            field_949: unknown;
            // 854 obf: bootstrap._dsj
            field_950: unknown;
        }
    ):
        | {
              // 854 obf: bootstrap._bpt
              materialRgba: unknown;
              // 854 obf: bootstrap._hgg
              textureID: unknown;
              // 854 obf: bootstrap._hgh
              textureScale: unknown;
              // 854 obf: bootstrap.priority
              priority: unknown;
              // 854 obf: bootstrap._icq
              field_949: unknown;
              // 854 obf: bootstrap._dsj
              field_950: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 854 obf: bootstrap._bpt
                  materialRgba: unknown;
                  // 854 obf: bootstrap._hgg
                  textureID: unknown;
                  // 854 obf: bootstrap._hgh
                  textureScale: unknown;
                  // 854 obf: bootstrap.priority
                  priority: unknown;
                  // 854 obf: bootstrap._icq
                  field_949: unknown;
                  // 854 obf: bootstrap._dsj
                  field_950: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 854 obf: bootstrap._bpt
                      materialRgba: unknown;
                      // 854 obf: bootstrap._hgg
                      textureID: unknown;
                      // 854 obf: bootstrap._hgh
                      textureScale: unknown;
                      // 854 obf: bootstrap.priority
                      priority: unknown;
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                      // 854 obf: bootstrap._dsj
                      field_950: unknown;
                  }
                | undefined;
            (method_4328 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4328)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 854 obf: bootstrap._bpt
                      materialRgba: unknown;
                      // 854 obf: bootstrap._hgg
                      textureID: unknown;
                      // 854 obf: bootstrap._hgh
                      textureScale: unknown;
                      // 854 obf: bootstrap.priority
                      priority: unknown;
                      // 854 obf: bootstrap._icq
                      field_949: unknown;
                      // 854 obf: bootstrap._dsj
                      field_950: unknown;
                  }
                | undefined;
            (method_4328 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4328)(arg2, var1);
        }

        return var1;
    }

    // 854 obf: bootstrap.gz._dso
    static method_955(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 854 obf: bootstrap._icq
                field_949: unknown;
                // 854 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_949) {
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

    // 854 obf: bootstrap.gz.a
    static readonly #field_4824 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 854 obf: bootstrap.gz.g
    static readonly #field_4825 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 854 obf: bootstrap.gz.d
    static readonly #method_4326 = TerrainConstants.method_951;

    // 854 obf: bootstrap.gz.b
    static readonly #method_4327 = TerrainConstants.method_952;
}

// 854 obf: bootstrap.gz.e
const method_4328 = (
    arg0: {
        // 854 obf: bootstrap._bpt
        materialRgba: unknown;
        // 854 obf: bootstrap._hgg
        textureID: unknown;
        // 854 obf: bootstrap._hgh
        textureScale: unknown;
        // 854 obf: bootstrap.priority
        priority: unknown;
        // 854 obf: bootstrap._icq
        field_949: unknown;
        // 854 obf: bootstrap._dsj
        field_950: unknown;
    },
    arg1: {
        // 854 obf: bootstrap._bpt
        materialRgba: unknown;
        // 854 obf: bootstrap._hgg
        textureID: unknown;
        // 854 obf: bootstrap._hgh
        textureScale: unknown;
        // 854 obf: bootstrap.priority
        priority: unknown;
        // 854 obf: bootstrap._icq
        field_949: unknown;
        // 854 obf: bootstrap._dsj
        field_950: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_949 = arg0.field_949;
    arg1.field_950 = arg0.field_950;
};
