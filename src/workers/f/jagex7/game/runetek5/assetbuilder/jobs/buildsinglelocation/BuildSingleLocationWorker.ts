import { HillChange } from '../../../../../graphics/runetek7/model/HillChange';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';

// 855 obf: f.ecs
export interface BuildSingleLocationWorker {
    // 855 obf: f.ecs.name
    name: string;

    // 855 obf: f.ecs._hnl
    method_6068: (arg0?: unknown, arg1?: unknown, arg2?: unknown) => void;

    // 855 obf: f.ecs._cws
    method_5826: (arg0?: unknown, arg1?: unknown) => void;

    // 855 obf: f.ecs._qf
    service: (arg0?: unknown) => {
        field_7604: {
            hillTransform:
                | {
                      // 855 obf: f.arrayBuffer
                      arrayBuffer: unknown;
                  }
                | undefined;
            renderModel: {
                geometryBatches: unknown[];
                billboardBatches: unknown[];
                particleEmitter: unknown[] | undefined;
                textureAtlasesInfo: unknown;
                modelBounds: unknown;
            };
        };
        field_7605: unknown[];
    };
}

// 855 obf: f.ecs
export const BuildSingleLocationWorker = (arg0: {
    // 855 obf: f.request
    request: {
        locationModel: unknown;
        hillChangeMode: number;
        hillChangeValue: number;
        angle: number;
        locationWidth: number;
        locationLength: number;
        centreHeight: number;
        contourHeights: { floorHeights: number[][]; ceilingHeights: number[][] };
    };
}) => {
    const var1 = {} as BuildSingleLocationWorker;
    let var2: unknown;
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;
    let var9: {
        // 855 obf: f._xep
        floorHeights: number[][];
        // 855 obf: f._xer
        ceilingHeights: number[][];
    };
    if (arg0.request.locationModel !== undefined && arg0.request.hillChangeMode !== undefined && arg0.request.hillChangeValue !== undefined) {
        var2 = arg0.request.locationModel;
        var7 = arg0.request.hillChangeMode;
        var8 = arg0.request.hillChangeValue;
        var3 = arg0.request.angle;
        var4 = arg0.request.locationWidth;
        var5 = arg0.request.locationLength;
        var6 = arg0.request.centreHeight;
        var9 = arg0.request.contourHeights;
        {
            var1.name = '';
        }
    } else {
        throw new Error('2064 ');
    }
    const method_8143 = (arg0?: unknown, arg1?: unknown, arg2?: unknown): void => {};
    var1.method_6068 = method_8143;
    const method_8144 = (arg0?: unknown, arg1?: unknown): void => {};
    var1.method_5826 = method_8144;
    const method_8145 = (arg0?: unknown) => {
        const var1 = new (
            ModelRT7 as (new (
                arg0: undefined,
                arg1: undefined,
                arg2: undefined,
                arg3: undefined,
                arg4: undefined,
                arg5: undefined,
                arg6: typeof var2
            ) => ModelRT7) &
                typeof ModelRT7
        )(undefined, undefined, undefined, undefined, undefined, undefined, var2);
        let var2_2:
            | {
                  // 855 obf: f.arrayBuffer
                  arrayBuffer: unknown;
              }
            | undefined = undefined;
        if (var9 !== null && var7 !== HillChange.field_7655) {
            const method_8146 = (arg0: number, arg1: number): number => {
                if (var3 === 1) {
                    const var1 = arg0;
                    arg0 = arg1;
                    arg1 = -var1;
                } else if (var3 === 2) {
                    arg0 = -arg0;
                    arg1 = -arg1;
                } else if (var3 === 3) {
                    const var2 = arg0;
                    arg0 = -arg1;
                    arg1 = var2;
                }

                arg0 += var4 / 2;
                if (arg0 < 0) {
                    arg0 = 0;
                } else if (arg0 >= var4) {
                    arg0 = var4 - 1;
                }

                arg1 += var5 / 2;
                if (arg1 < 0) {
                    arg1 = 0;
                } else if (arg1 >= var5) {
                    arg1 = var5 - 1;
                }

                const var3_2 = 512;
                const var4_2 = Math.floor(arg0 / var3_2);
                const var5_2 = Math.floor(arg1 / var3_2);
                const var6_2 = arg0 & (var3_2 - 1);
                const var7 = arg1 & (var3_2 - 1);
                const var8 =
                    (var9.floorHeights[var4_2][var5_2] * (var3_2 - var6_2) + var9.floorHeights[var4_2 + 1][var5_2] * var6_2) / var3_2;
                const var9_2 =
                    (var9.floorHeights[var4_2][var5_2 + 1] * (var3_2 - var6_2) + var9.floorHeights[var4_2 + 1][var5_2 + 1] * var6_2) /
                    var3_2;
                return (var8 * (var3_2 - var7) + var9_2 * var7) / var3_2 - var6;
            };

            const method_8147 = (arg0: number, arg1: number) => {
                if (var9.ceilingHeights === undefined) {
                    return undefined;
                }
                if (var3 === 1) {
                    const var1 = arg0;
                    arg0 = arg1;
                    arg1 = -var1;
                } else if (var3 === 2) {
                    arg0 = -arg0;
                    arg1 = -arg1;
                } else if (var3 === 3) {
                    const var2 = arg0;
                    arg0 = -arg1;
                    arg1 = var2;
                }

                arg0 += var4 / 2;
                if (arg0 < 0) {
                    arg0 = 0;
                } else if (arg0 >= var4) {
                    arg0 = var4 - 1;
                }

                arg1 += var5 / 2;
                if (arg1 < 0) {
                    arg1 = 0;
                } else if (arg1 >= var5) {
                    arg1 = var5 - 1;
                }

                const var3_2 = 512;
                const var4_2 = Math.floor(arg0 / var3_2);
                const var5_2 = Math.floor(arg1 / var3_2);
                const var6_2 = arg0 & (var3_2 - 1);
                const var7 = arg1 & (var3_2 - 1);
                const var8 =
                    (var9.ceilingHeights[var4_2][var5_2] * (var3_2 - var6_2) + var9.ceilingHeights[var4_2 + 1][var5_2] * var6_2) / var3_2;
                const var9_2 =
                    (var9.ceilingHeights[var4_2][var5_2 + 1] * (var3_2 - var6_2) + var9.ceilingHeights[var4_2 + 1][var5_2 + 1] * var6_2) /
                    var3_2;
                return (var8 * (var3_2 - var7) + var9_2 * var7) / var3_2 - var6;
            };
            if (var7 === HillChange.ROTATE$1) {
                const var5_2 = (var8 & 255) * 4;
                const var6_2 = ((var8 >> 8) & 255) * 4;
                const var7_2 = ((var8 >> 16) & 255) << 2;
                const var8_2 = ((var8 >> 24) & 255) << 2;
                var2_2 = var1.method_6013(var5_2, var6_2, var7_2, var8_2, method_8146) as
                    | {
                          // 855 obf: f.arrayBuffer
                          arrayBuffer: unknown;
                      }
                    | undefined;
            } else {
                var1._internal_hwp(var7, var8, method_8146, method_8147 as (arg0: number, arg1: number) => number);
            }
        }
        const var9_2: unknown[] = [];
        const var10 = var1.serialize(false, var9_2);
        const var11 = {
            hillTransform: var2_2,
            renderModel: var10
        };
        if (var2_2 !== undefined && var2_2.arrayBuffer !== undefined) {
            var9_2.push(var2_2.arrayBuffer);
        }
        return {
            field_7604: var11,
            field_7605: var9_2
        };
    };
    var1.service = method_8145;
    return var1;
};
