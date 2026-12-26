// Candidate method: _dsb = getDominantSource
// Candidate method: _nel = copyVertexSource
// Candidate method: _nem = copyVertexLocationAndNormal
// Candidate method: _nep = createTriangle

// 855 obf: bootstrap.bsw.d
// 855 obf: bootstrap.bsw
export class TerrainConstants {
    private constructor() {}

    // 855 obf: bootstrap.bsw._ndt
    static readonly field_2851: number = 0;

    // 855 obf: bootstrap.bsw._ndv
    static readonly field_2852: number = 1;

    // 855 obf: bootstrap.bsw._ndx
    static readonly field_2853: number = 2;

    // 855 obf: bootstrap.bsw._ndy
    static readonly field_2854: number = 3;

    // 855 obf: bootstrap.bsw._ndz
    static readonly field_2855: number = 4;

    // 855 obf: bootstrap.bsw._neb
    static readonly field_2856: number = 5;

    // 855 obf: bootstrap.bsw._nec
    static readonly field_2857: number = 6;

    // 855 obf: bootstrap.bsw._ned
    static readonly field_2858: number = 7;

    // 855 obf: bootstrap.bsw._nef
    static readonly field_2859: {
        priority: number;
        materialRgba: number;
        textureID: number;
        textureScale: number;
        textureSlot: number;
        textureSize: number;
        underwaterColour: number;
        underwaterHeight: number;
    } = {
        // 855 obf: bootstrap.bsw.priority
        priority: -1,
        // 855 obf: bootstrap.bsw._bpn
        materialRgba: 0,
        // 855 obf: bootstrap.bsw._hgs
        textureID: -1,
        // 855 obf: bootstrap.bsw._hgt
        textureScale: 512,
        // 855 obf: bootstrap.bsw._bow
        textureSlot: -1,
        // 855 obf: bootstrap.bsw._boy
        textureSize: -1,
        // 855 obf: bootstrap.bsw._dsa
        underwaterColour: 0,
        // 855 obf: bootstrap.bsw._bpy
        underwaterHeight: 0
    };

    // 855 obf: bootstrap.bsw._icv
    static readonly field_2860: number = 0;

    // 855 obf: bootstrap.bsw._icn
    static readonly field_2861: number = 1;

    // 855 obf: bootstrap.bsw._ics
    static readonly field_2862: number = 2;

    // 855 obf: bootstrap.bsw._neh
    static method_2552(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5847[(arg1 + arg0) & 3];
    }

    // 855 obf: bootstrap.bsw._nej
    static method_2553(arg0: number, arg1: number): number[] {
        return TerrainConstants.#field_5846[(arg0 + arg1) & 3];
    }

    // 855 obf: bootstrap.bsw._nel
    static method_2554(
        arg0: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._ijj
            field_920: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap._dsa
            underwaterColour: unknown;
            // 855 obf: bootstrap._bpy
            underwaterHeight: unknown;
        },
        arg1: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._ijj
            field_920: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap._dsa
            underwaterColour: unknown;
            // 855 obf: bootstrap._bpy
            underwaterHeight: unknown;
        }
    ): void {
        arg1.materialRgba = arg0.materialRgba;
        arg1.field_920 = arg0.field_920;
        arg1.textureID = arg0.textureID;
        arg1.textureScale = arg0.textureScale;
        arg1.underwaterColour = arg0.underwaterColour;
        arg1.underwaterHeight = arg0.underwaterHeight;
    }

    // 855 obf: bootstrap.bsw._nem
    static method_2555(
        arg0: {
            // 855 obf: bootstrap.x
            x: unknown;
            // 855 obf: bootstrap.y
            y: unknown;
            // 855 obf: bootstrap._bmz
            field_1636: unknown;
            // 855 obf: bootstrap._bmx
            tileNormal: unknown[];
        },
        arg1: {
            // 855 obf: bootstrap.x
            x: unknown;
            // 855 obf: bootstrap.y
            y: unknown;
            // 855 obf: bootstrap._bmz
            field_1636: unknown;
            // 855 obf: bootstrap._bmx
            tileNormal: unknown[];
        }
    ): void {
        arg1.x = arg0.x;
        arg1.y = arg0.y;
        arg1.field_1636 = arg0.field_1636;
        arg1.tileNormal[0] = arg0.tileNormal[0];
        arg1.tileNormal[1] = arg0.tileNormal[1];
        arg1.tileNormal[2] = arg0.tileNormal[2];
    }

    // 855 obf: bootstrap.bsw._neo
    static method_2556(
        arg0: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._ijj
            field_920: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap._dsa
            underwaterColour: unknown;
            // 855 obf: bootstrap._bpy
            underwaterHeight: unknown;
            // 855 obf: bootstrap.x
            x: unknown;
            // 855 obf: bootstrap.y
            y: unknown;
            // 855 obf: bootstrap._bmz
            field_1636: unknown;
            // 855 obf: bootstrap._bmx
            tileNormal: unknown[];
        },
        arg1: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._ijj
            field_920: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap._dsa
            underwaterColour: unknown;
            // 855 obf: bootstrap._bpy
            underwaterHeight: unknown;
            // 855 obf: bootstrap.x
            x: unknown;
            // 855 obf: bootstrap.y
            y: unknown;
            // 855 obf: bootstrap._bmz
            field_1636: unknown;
            // 855 obf: bootstrap._bmx
            tileNormal: unknown[];
        }
    ): void {
        TerrainConstants.#method_4762(arg0, arg1);
        TerrainConstants.#method_4761(arg0, arg1);
    }

    // 855 obf: bootstrap.bsw._nep
    static method_2557(
        arg0: unknown,
        arg1: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap.priority
            priority: unknown;
            // 855 obf: bootstrap._icx
            field_2849: unknown;
            // 855 obf: bootstrap._drx
            field_2850: unknown;
        },
        arg2: {
            // 855 obf: bootstrap._bpn
            materialRgba: unknown;
            // 855 obf: bootstrap._hgs
            textureID: unknown;
            // 855 obf: bootstrap._hgt
            textureScale: unknown;
            // 855 obf: bootstrap.priority
            priority: unknown;
            // 855 obf: bootstrap._icx
            field_2849: unknown;
            // 855 obf: bootstrap._drx
            field_2850: unknown;
        }
    ):
        | {
              // 855 obf: bootstrap._bpn
              materialRgba: unknown;
              // 855 obf: bootstrap._hgs
              textureID: unknown;
              // 855 obf: bootstrap._hgt
              textureScale: unknown;
              // 855 obf: bootstrap.priority
              priority: unknown;
              // 855 obf: bootstrap._icx
              field_2849: unknown;
              // 855 obf: bootstrap._drx
              field_2850: unknown;
          }
        | undefined {
        let var1:
            | {
                  // 855 obf: bootstrap._bpn
                  materialRgba: unknown;
                  // 855 obf: bootstrap._hgs
                  textureID: unknown;
                  // 855 obf: bootstrap._hgt
                  textureScale: unknown;
                  // 855 obf: bootstrap.priority
                  priority: unknown;
                  // 855 obf: bootstrap._icx
                  field_2849: unknown;
                  // 855 obf: bootstrap._drx
                  field_2850: unknown;
              }
            | undefined;
        if (arg0) {
            var1 = {} as
                | {
                      // 855 obf: bootstrap._bpn
                      materialRgba: unknown;
                      // 855 obf: bootstrap._hgs
                      textureID: unknown;
                      // 855 obf: bootstrap._hgt
                      textureScale: unknown;
                      // 855 obf: bootstrap.priority
                      priority: unknown;
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                      // 855 obf: bootstrap._drx
                      field_2850: unknown;
                  }
                | undefined;
            (method_4763 as ((arg0: typeof arg1, arg1_2: typeof var1) => void) & typeof method_4763)(arg1, var1);
        } else if (arg2 !== null) {
            var1 = {} as
                | {
                      // 855 obf: bootstrap._bpn
                      materialRgba: unknown;
                      // 855 obf: bootstrap._hgs
                      textureID: unknown;
                      // 855 obf: bootstrap._hgt
                      textureScale: unknown;
                      // 855 obf: bootstrap.priority
                      priority: unknown;
                      // 855 obf: bootstrap._icx
                      field_2849: unknown;
                      // 855 obf: bootstrap._drx
                      field_2850: unknown;
                  }
                | undefined;
            (method_4763 as ((arg0: typeof arg2, arg1: typeof var1) => void) & typeof method_4763)(arg2, var1);
        }

        return var1;
    }

    // 855 obf: bootstrap.bsw._dsb
    static method_2558(arg0: boolean): { priority: number } | null | undefined {
        let var1: { priority: number } | null | undefined = arguments[1];

        for (let var2 = 2; var2 < arguments.length; var2++) {
            const var3: {
                // 855 obf: bootstrap._icx
                field_2849: unknown;
                // 855 obf: bootstrap.priority
                priority: number;
            } = arguments[var2];
            if (var3 === undefined || var3 === null) {
                continue;
            }
            if (var1 !== undefined && var1 !== null) {
                if (!var3.field_2849) {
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

    // 855 obf: bootstrap.bsw.a
    static readonly #field_5846 = [
        [-1, 0],
        [0, 1],
        [1, 0],
        [0, -1]
    ];

    // 855 obf: bootstrap.bsw.g
    static readonly #field_5847 = [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0]
    ];

    // 855 obf: bootstrap.bsw.c
    static readonly #method_4761 = TerrainConstants.method_2554;

    // 855 obf: bootstrap.bsw.b
    static readonly #method_4762 = TerrainConstants.method_2555;
}

// 855 obf: bootstrap.bsw.e
const method_4763 = (
    arg0: {
        // 855 obf: bootstrap._bpn
        materialRgba: unknown;
        // 855 obf: bootstrap._hgs
        textureID: unknown;
        // 855 obf: bootstrap._hgt
        textureScale: unknown;
        // 855 obf: bootstrap.priority
        priority: unknown;
        // 855 obf: bootstrap._icx
        field_2849: unknown;
        // 855 obf: bootstrap._drx
        field_2850: unknown;
    },
    arg1: {
        // 855 obf: bootstrap._bpn
        materialRgba: unknown;
        // 855 obf: bootstrap._hgs
        textureID: unknown;
        // 855 obf: bootstrap._hgt
        textureScale: unknown;
        // 855 obf: bootstrap.priority
        priority: unknown;
        // 855 obf: bootstrap._icx
        field_2849: unknown;
        // 855 obf: bootstrap._drx
        field_2850: unknown;
    }
): void => {
    arg1.materialRgba = arg0.materialRgba;
    arg1.textureID = arg0.textureID;
    arg1.textureScale = arg0.textureScale;
    arg1.priority = arg0.priority;
    arg1.field_2849 = arg0.field_2849;
    arg1.field_2850 = arg0.field_2850;
};
