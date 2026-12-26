import type { class_65 } from '../../../../unidentified/class_65';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { StaticPointLight } from '../StaticPointLight';
import { RegionRotate } from '../regions/RegionRotate';

// 855 obf: bootstrap.bzn
export class StaticPointLightLoader {
    // 855 obf: bootstrap.bzn._puw
    readonly method_2681: () => StaticPointLight[] | null;

    // 855 obf: bootstrap.bzn._fcg
    readonly method_2680: () => boolean;

    // 855 obf: bootstrap.bzn.load
    load: (
        arg0: {
            // 855 obf: bootstrap._ucu
            method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

            // 855 obf: bootstrap.getFile
            getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => { g1: () => number };
        },
        arg1: unknown,
        arg2: { method_1331: (arg0: unknown, arg1: number, arg2: number, arg3: boolean) => number }
    ) => boolean;

    // 855 obf: bootstrap.bzn._jd
    method_93: () => void;

    // 855 obf: bootstrap.bzn.<init>
    constructor(arg0: {
        // 855 obf: bootstrap._cui
        squareX: number | undefined;
        // 855 obf: bootstrap._cuj
        squareZ: number | undefined;
        // 855 obf: bootstrap._fce
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1484 ');
        }
        let var1: number;
        let var2: number;
        let var3:
            | {
                  // 855 obf: bootstrap._hfx
                  squareList: { squareX: number; squareZ: number }[];
                  // 855 obf: bootstrap._hfv
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var4: StaticPointLight[] | null = null;
        let var5: (StaticPointLight[] | null)[] | null = null;

        var1 = arg0.squareX;
        var2 = arg0.squareZ;
        var3 = arg0.compositeMap as
            | {
                  // 855 obf: bootstrap._hfx
                  squareList: { squareX: number; squareZ: number }[];
                  // 855 obf: bootstrap._hfv
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined;

        this.method_2681 = () => {
            return var4;
        };
        this.method_2680 = (): boolean => {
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
                var5[0] = method_7864(arg0, var1, var2);
                if (var5[0] === null) {
                    var2_2 = false;
                }
            } else {
                for (let var3_2 = 0; var3_2 < var3.squareList.length; var3_2++) {
                    if (var5[var3_2] !== null && var5[var3_2] !== undefined) {
                        continue;
                    }
                    var5[var3_2] = method_7864(arg0, var3.squareList[var3_2].squareX, var3.squareList[var3_2].squareZ);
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
                for (let var4_2 = 0; var4_2 < MapConstants.field_722; var4_2++) {
                    for (let var5_2 = 0; var5_2 < MapConstants.field_1416; var5_2++) {
                        for (let var6 = 0; var6 < MapConstants.field_1416; var6++) {
                            const var7_2 = var3.clientCompositeZones[var4_2][var5_2][var6];
                            if (var7_2 !== undefined) {
                                const var8 = (var7_2.zoneX % MapConstants.field_1416) * MapConstants.field_1431;
                                const var9 = var8 + MapConstants.field_1431 - 1;
                                const var10 = (var7_2.zoneZ % MapConstants.field_1416) * MapConstants.field_1431;
                                const var11 = var10 + MapConstants.field_1431 - 1;
                                const var12 = var5[var7_2.squareIndex];
                                for (let var13 = 0; var13 < var12!.length; var13++) {
                                    const var14: StaticPointLight = var12![var13];
                                    const var15 = var14.method_229();
                                    if (var14.method_1151() === var7_2.level && var15[0] >= var8 && var15[0] <= var9 && var15[2] >= var10 && var15[2] <= var11) {
                                        const var16 = var15[0] % MapConstants.field_1431;
                                        const var17 = var15[2] % MapConstants.field_1431;
                                        const var18 = RegionRotate.method_2645(var16, var17, var7_2.zoneAngle);
                                        const var19 = RegionRotate.method_2646(var16, var17, var7_2.zoneAngle);
                                        var4.push(
                                            new StaticPointLight({
                                                field_2839: var14,
                                                field_2840: new Float32Array([
                                                    var5_2 * MapConstants.field_1431 + var18,
                                                    var15[1],
                                                    var6 * MapConstants.field_1431 + var19
                                                ]),
                                                field_2841: var4_2,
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
                const var22 = var1 * MapConstants.field_1430 + var21.method_229()[0];
                const var23 = var2 * MapConstants.field_1430 + var21.method_229()[2];
                var21.method_2545(arg2.method_1331(var21.method_1151(), var22, var23, true));
            }
            var5 = null;
            return true;
        };
        this.method_93 = (): void => {
            var4 = null;
            var5 = null;
        };
        const method_7864 = (
            arg0: {
                // 855 obf: bootstrap._ucu
                method_778: (arg0: class_65, arg1: number, arg2: number) => boolean;

                // 855 obf: bootstrap.getFile
                getFile: (arg0: class_65, arg1: number, arg2: number, arg3: number) => { g1: () => number };
            },
            arg1: number,
            arg2: number
        ) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_778(Js5Archive.field_393, var1, MapFileType.field_2791);
            if (var2 === undefined) {
                return new Array<StaticPointLight>(0);
            } else if (var2 === false) {
                return null;
            } else {
                const var3 = arg0.getFile(Js5Archive.field_393, var1, MapFileType.field_2791, Js5FetchPriority.COPY);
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
