import { MapConstants } from '../../../../../constants/MapConstants';
import { WaterPatchRenderer } from '../../../../../graphics/runetek7/water/WaterPatchRenderer';

// 831 obf: d.ddn
export interface BuildWaterWorker {
    // 831 obf: d.ddn.name
    name: string;

    // 831 obf: d.ddn._cws
    method_5804: (arg0: unknown, arg1: number) => void;

    // 831 obf: d.ddn._qf
    service: (
        arg0: {
            // 831 obf: d._btp
            method_5805: (arg0: { length: number }, arg1: unknown, arg2: number) => void;
        },
        arg1: unknown
    ) => { field_7675: { patchData: { arrayBufferData: unknown; indexBufferData: unknown } }[]; field_7676: unknown[] } | null;
}

// 831 obf: d.ddn
export const BuildWaterWorker = (arg0: {
    // 831 obf: d.request
    request: { requestedLod: unknown; waterPatches: unknown[]; tilesPerSquare: number; tileHeights: number[][] };
}) => {
    const var1 = {} as BuildWaterWorker;
    const var2 = false;
    let var3:
        { setup: { textureAtlasesInfo: unknown; field_7677: boolean; field_7678: { length: number } }; waterPatch: unknown }[] | null =
        null;
    let var4: unknown[];

    let var5: number;
    let var6: number[][];
    const var7 = null;
    if (arg0.request.requestedLod !== undefined && arg0.request.waterPatches !== undefined && arg0.request.tilesPerSquare !== undefined && arg0.request.tileHeights !== undefined) {
        const var8: unknown = arg0.request.requestedLod;
        var4 = arg0.request.waterPatches;
        var5 = arg0.request.tilesPerSquare;
        var6 = arg0.request.tileHeights;
        {
            var1.name = '';
        }
    } else {
        throw new Error('2154 ');
    }
    const method_8133 = (arg0: unknown, arg1: number): void => {
        var3![arg1].setup.textureAtlasesInfo = arg0;
        var3![arg1].setup.field_7677 = false;
    };
    var1.method_5804 = method_8133;
    const method_8134 = (
        arg0: {
            // 831 obf: d._btp
            method_5805: (arg0: { length: number }, arg1: unknown, arg2: number) => void;
        },
        arg1: unknown
    ) => {
        let var1:
            | {
                  // 831 obf: d.setup
                  setup: { field_7678: unknown[]; textureAtlasesInfo: null };
                  // 831 obf: d._ljs
                  waterPatch: {
                      diffuseMaterialId: unknown;
                      normalMaterialId: unknown;
                      secondaryDiffuseMaterialId: unknown;
                      secondaryNormalMaterialId: unknown;
                      foamMaterialId: unknown;
                      blendMaskMaterialId: unknown;
                      patchOrigin: number[];
                  };
              }
            | undefined = undefined;

        if (var3 === null) {
            const var2 = var4.length;
            var3 = new Array<{
                setup: { textureAtlasesInfo: null; field_7677: boolean; field_7678: { length: number } };
                waterPatch: unknown;
            }>(var2);
            for (let var3_2 = 0; var3_2 < var2; var3_2++) {
                var1 = var3[var3_2] = {
                    waterPatch: var4[var3_2],
                    setup: {
                        textureAtlasesInfo: null,
                        field_7677: false
                    }
                } as {
                    setup: { textureAtlasesInfo: null; field_7677: boolean; field_7678: { length: number } };
                    waterPatch: unknown;
                } & {
                    // 831 obf: d.setup
                    setup: { field_7678: unknown[]; textureAtlasesInfo: null };
                    // 831 obf: d._ljs
                    waterPatch: {
                        diffuseMaterialId: unknown;
                        normalMaterialId: unknown;
                        secondaryDiffuseMaterialId: unknown;
                        secondaryNormalMaterialId: unknown;
                        foamMaterialId: unknown;
                        blendMaskMaterialId: unknown;
                        patchOrigin: number[];
                    };
                };
                var1.setup.field_7678 = [
                    var1.waterPatch.diffuseMaterialId,
                    var1.waterPatch.normalMaterialId,
                    var1.waterPatch.secondaryDiffuseMaterialId,
                    var1.waterPatch.secondaryNormalMaterialId,
                    var1.waterPatch.foamMaterialId,
                    var1.waterPatch.blendMaskMaterialId
                ];
            }
        }
        let var4_2 = true;
        for (let var5_2 = 0; var5_2 < var3.length; var5_2++) {
            if (var3[var5_2].setup.textureAtlasesInfo === null && var3[var5_2].setup.field_7678.length > 0) {
                if (!var3[var5_2].setup.field_7677) {
                    arg0.method_5805(var3[var5_2].setup.field_7678, arg1, var5_2);
                    var3[var5_2].setup.field_7677 = true;
                }
                var4_2 = false;
            }
        }
        if (!var4_2) {
            return null;
        }
        const var6_2 = new Array<{ patchData: { arrayBufferData: unknown; indexBufferData: unknown } }>(var3.length);
        const var7 = new Array<unknown>(var3.length * 2);
        let var8 = 0;
        for (let var9 = 0; var9 < var3.length; var9++) {
            (var1 as
                | {
                      // 831 obf: d.setup
                      setup: { field_7678: unknown[]; textureAtlasesInfo: null };
                      // 831 obf: d._ljs
                      waterPatch: {
                          diffuseMaterialId: unknown;
                          normalMaterialId: unknown;
                          secondaryDiffuseMaterialId: unknown;
                          secondaryNormalMaterialId: unknown;
                          foamMaterialId: unknown;
                          blendMaskMaterialId: unknown;
                          patchOrigin: number[];
                      };
                  }
                | { setup: { textureAtlasesInfo: unknown; field_7677: boolean; field_7678: { length: number } }; waterPatch: unknown }
                | undefined) = var3[var9];
            const var10 = new WaterPatchRenderer({
                textureAtlasesInfo: var1!.setup.textureAtlasesInfo,
                waterPatch: var1!.waterPatch,

                // 831 obf: d.ddn._rsu
                method_6058(arg0: number, arg1: number): number {
                    arg0 += var1!.waterPatch.patchOrigin[0];
                    arg1 += var1!.waterPatch.patchOrigin[2];
                    const var1_2 = Math.floor(MapConstants.TILES_PER_SQUARE / var5) * MapConstants.FINE_PER_TILE;
                    let var2 = Math.floor(arg0 / var1_2) + 1;
                    if (var2 < 0) {
                        var2 = 0;
                    }
                    let var3 = var2 + 1;
                    if (var3 >= var6.length) {
                        var3 = var6.length - 1;
                        var2 = var6.length - 1;
                    }
                    let var4 = Math.floor(arg1 / var1_2) + 1;
                    if (var4 < 0) {
                        var4 = 0;
                    }
                    let var5_2 = var4 + 1;
                    if (var5_2 >= var6[var2].length) {
                        var5_2 = var6[var2].length - 1;
                        var4 = var6[var2].length - 1;
                    }
                    const var6_2 = arg0 & (var1_2 - 1);
                    const var7 = arg1 & (var1_2 - 1);
                    const var8 = (var6[var2][var4] * (var1_2 - var6_2) + var6[var3][var4] * var6_2) / var1_2;
                    const var9 = (var6[var2][var5_2] * (var1_2 - var6_2) + var6[var3][var5_2] * var6_2) / var1_2;
                    return (var8 * (var1_2 - var7) + var9 * var7) / var1_2;
                }
            });
            var6_2[var9] = {} as { patchData: { arrayBufferData: unknown; indexBufferData: unknown } };
            var6_2[var9].patchData = var10.serialize();
            var7[var8++] = var6_2[var9].patchData.arrayBufferData;
            var7[var8++] = var6_2[var9].patchData.indexBufferData;
        }
        var7.length = var8;
        return {
            field_7675: var6_2,
            field_7676: var7
        };
    };
    var1.service = method_8134;
    return var1;
};
