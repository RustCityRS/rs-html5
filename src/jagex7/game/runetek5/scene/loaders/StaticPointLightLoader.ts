import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { StaticPointLight } from '../StaticPointLight';
import { RegionRotate } from '../regions/RegionRotate';

// 858 obf: bootstrap.bcp
export class StaticPointLightLoader {
    // 858 obf: bootstrap.bcp._ptv
    readonly method_1377: () => StaticPointLight[] | null;

    // 858 obf: bootstrap.bcp._fce
    readonly method_699: () => boolean;

    // 858 obf: bootstrap.bcp.load
    load: (
        arg0: {
            // 858 obf: bootstrap._ubj
            fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

            // 858 obf: bootstrap.getFile
            getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => { g1: () => number };
        },
        arg1: unknown,
        arg2: { method_1126: (arg0: unknown, arg1: number, arg2: number, arg3: boolean) => number }
    ) => boolean;

    // 858 obf: bootstrap.bcp._iv
    destroy: () => void;

    // 858 obf: bootstrap.bcp.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cvc
        squareX: number | undefined;
        // 858 obf: bootstrap._cvd
        squareZ: number | undefined;
        // 858 obf: bootstrap._fcc
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1557 ');
        }
        let var1: number;
        let var2: number;
        let var3:
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var4: StaticPointLight[] | null = null;
        let var5: (StaticPointLight[] | null)[] | null = null;

        var1 = arg0.squareX;
        var2 = arg0.squareZ;
        var3 = arg0.compositeMap as
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined;

        this.method_1377 = () => {
            return var4;
        };
        this.method_699 = (): boolean => {
            return var4 !== null;
        };
        this.load = (arg0, arg1: unknown, arg2): boolean => {
            let var1_2 = 1;
            if (var3 !== undefined) {
                var1_2 = var3.squareList.length;
            }
            if (var5 === null) {
                var5 = new Array<StaticPointLight[] | null>(var1_2);
            }
            let var2_2 = true;
            if (var3 === undefined) {
                var5[0] = method_6558(arg0, var1, var2);
                if (var5[0] === null) {
                    var2_2 = false;
                }
            } else {
                for (let var3_2 = 0; var3_2 < var3.squareList.length; var3_2++) {
                    if (var5[var3_2] !== null && var5[var3_2] !== undefined) {
                        continue;
                    }
                    var5[var3_2] = method_6558(arg0, var3.squareList[var3_2].squareX, var3.squareList[var3_2].squareZ);
                    if (var5[var3_2] === null) {
                        var2_2 = false;
                    }
                }
            }
            if (!var2_2) {
                return false;
            }
            if (var3 === undefined) {
                var4 = var5[0];
            } else {
                var4 = new Array<StaticPointLight>(0);
                for (let var4_2 = 0; var4_2 < MapConstants.LEVELS; var4_2++) {
                    for (let var5_2 = 0; var5_2 < MapConstants.ZONES_PER_SQUARE; var5_2++) {
                        for (let var6 = 0; var6 < MapConstants.ZONES_PER_SQUARE; var6++) {
                            const var7_2 = var3.clientCompositeZones[var4_2][var5_2][var6];
                            if (var7_2 !== undefined) {
                                const var8 = (var7_2.zoneX % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                                const var9 = var8 + MapConstants.FINE_PER_ZONE - 1;
                                const var10 = (var7_2.zoneZ % MapConstants.ZONES_PER_SQUARE) * MapConstants.FINE_PER_ZONE;
                                const var11 = var10 + MapConstants.FINE_PER_ZONE - 1;
                                const var12 = var5[var7_2.squareIndex];
                                for (let var13 = 0; var13 < var12!.length; var13++) {
                                    const var14: StaticPointLight = var12![var13];
                                    const var15 = var14.getPosition();
                                    if (var14.getLevel() === var7_2.level && var15[0] >= var8 && var15[0] <= var9 && var15[2] >= var10 && var15[2] <= var11) {
                                        const var16 = var15[0] % MapConstants.FINE_PER_ZONE;
                                        const var17 = var15[2] % MapConstants.FINE_PER_ZONE;
                                        const var18 = RegionRotate.regionRotateFineX(var16, var17, var7_2.zoneAngle);
                                        const var19 = RegionRotate.regionRotateFineZ(var16, var17, var7_2.zoneAngle);
                                        var4.push(
                                            new StaticPointLight({
                                                field_1389: var14,
                                                field_1390: new Float32Array([
                                                    var5_2 * MapConstants.FINE_PER_ZONE + var18,
                                                    var15[1],
                                                    var6 * MapConstants.FINE_PER_ZONE + var19
                                                ]),
                                                field_1391: var4_2,
                                                zoneAngle: var7_2.zoneAngle
                                            })
                                        );
                                    }
                                }
                            }
                        }
                    }
                }
            }
            for (let var20 = 0; var20 < var4!.length; var20++) {
                const var21: StaticPointLight = var4![var20];
                const var22 = var1 * MapConstants.FINE_PER_SQUARE + var21.getPosition()[0];
                const var23 = var2 * MapConstants.FINE_PER_SQUARE + var21.getPosition()[2];
                var21.method_1376(arg2.method_1126(var21.getLevel(), var22, var23, true));
            }
            var5 = null;
            return true;
        };
        this.destroy = (): void => {
            var4 = null;
            var5 = null;
        };
        const method_6558 = (
            arg0: {
                // 858 obf: bootstrap._ubj
                fileReady: (arg0: Js5ArchiveSettings, arg1: number, arg2: number) => boolean;

                // 858 obf: bootstrap.getFile
                getFile: (arg0: Js5ArchiveSettings, arg1: number, arg2: number, arg3: number) => { g1: () => number };
            },
            arg1: number,
            arg2: number
        ) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.fileReady(Js5Archive.JS5_MAPS, var1, MapFileType.POINTLIGHTS);
            if (var2 === undefined) {
                return new Array<StaticPointLight>(0);
            } else if (var2 === false) {
                return null;
            } else {
                const var3 = arg0.getFile(Js5Archive.JS5_MAPS, var1, MapFileType.POINTLIGHTS, Js5FetchPriority.COPY);
                const var4 = var3.g1();
                const var5 = new Array<StaticPointLight>(var4);
                for (let var6 = 0; var6 < var4; var6++) {
                    var5[var6] = new (
                        StaticPointLight as (new (arg0: { packet: { g1: () => number } }) => StaticPointLight) & typeof StaticPointLight
                    )({
                        packet: var3
                    });
                }
                return var5;
            }
        };
    }
}
