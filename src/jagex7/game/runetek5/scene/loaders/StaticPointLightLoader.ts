import type { class_139 } from '../../../../unidentified/class_139';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { StaticPointLight } from '../StaticPointLight';
import { RegionRotate } from '../regions/RegionRotate';

// 780 obf: bootstrap.jc
export class StaticPointLightLoader {
    // 780 obf: bootstrap.jc._owz
    readonly method_3680: () => StaticPointLight[] | null;

    // 780 obf: bootstrap.jc._fai
    readonly method_1791: () => boolean;

    // 780 obf: bootstrap.jc.load
    load: (
        arg0: {
            // 780 obf: bootstrap._srg
            method_539: (arg0: class_139, arg1: number, arg2: number) => boolean;

            // 780 obf: bootstrap.getFile
            getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => { g1: () => number };
        },
        arg1: unknown,
        arg2: { method_1439: (arg0: unknown, arg1: number, arg2: number, arg3: boolean) => number }
    ) => boolean;

    // 780 obf: bootstrap.jc._iq
    method_607: () => void;

    // 780 obf: bootstrap.jc.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._csz
        squareX: number | undefined;
        // 780 obf: bootstrap._ctb
        squareZ: number | undefined;
        // 780 obf: bootstrap._fah
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1291 ');
        }
        let var1: number;
        let var2: number;
        let var3:
            | {
                  // 780 obf: bootstrap._gzj
                  squareList: { squareX: number; squareZ: number }[];
                  // 780 obf: bootstrap._gzi
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var4: StaticPointLight[] | null = null;
        let var5: (StaticPointLight[] | null)[] | null = null;

        var1 = arg0.squareX;
        var2 = arg0.squareZ;
        var3 = arg0.compositeMap as
            | {
                  // 780 obf: bootstrap._gzj
                  squareList: { squareX: number; squareZ: number }[];
                  // 780 obf: bootstrap._gzi
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined;

        this.method_3680 = () => {
            return var4;
        };
        this.method_1791 = (): boolean => {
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
                var5[0] = method_7691(arg0, var1, var2);
                if (var5[0] === null) {
                    var2_2 = false;
                }
            } else {
                for (let var3_2 = 0; var3_2 < var3.squareList.length; var3_2++) {
                    if (var5[var3_2] !== null && var5[var3_2] !== undefined) {
                        continue;
                    }
                    var5[var3_2] = method_7691(arg0, var3.squareList[var3_2].squareX, var3.squareList[var3_2].squareZ);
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
                for (let var4_2 = 0; var4_2 < MapConstants.field_389; var4_2++) {
                    for (let var5_2 = 0; var5_2 < MapConstants.field_935; var5_2++) {
                        for (let var6 = 0; var6 < MapConstants.field_935; var6++) {
                            const var7_2 = var3.clientCompositeZones[var4_2][var5_2][var6];
                            if (var7_2 !== undefined) {
                                const var8 = (var7_2.zoneX % MapConstants.field_935) * MapConstants.field_950;
                                const var9 = var8 + MapConstants.field_950 - 1;
                                const var10 = (var7_2.zoneZ % MapConstants.field_935) * MapConstants.field_950;
                                const var11 = var10 + MapConstants.field_950 - 1;
                                const var12 = var5[var7_2.squareIndex];
                                for (let var13 = 0; var13 < var12!.length; var13++) {
                                    const var14: StaticPointLight = var12![var13];
                                    const var15 = var14.method_842();
                                    if (var14.method_1394() === var7_2.level && var15[0] >= var8 && var15[0] <= var9 && var15[2] >= var10 && var15[2] <= var11) {
                                        const var16 = var15[0] % MapConstants.field_950;
                                        const var17 = var15[2] % MapConstants.field_950;
                                        const var18 = RegionRotate.method_3559(var16, var17, var7_2.zoneAngle);
                                        const var19 = RegionRotate.method_3560(var16, var17, var7_2.zoneAngle);
                                        var4.push(
                                            new StaticPointLight({
                                                field_3449: var14,
                                                field_3450: new Float32Array([
                                                    var5_2 * MapConstants.field_950 + var18,
                                                    var15[1],
                                                    var6 * MapConstants.field_950 + var19
                                                ]),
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
                const var22 = var1 * MapConstants.field_949 + var21.method_842()[0];
                const var23 = var2 * MapConstants.field_949 + var21.method_842()[2];
                var21.method_3129(arg2.method_1439(var21.method_1394(), var22, var23, true));
            }
            var5 = null;
            return true;
        };
        this.method_607 = (): void => {
            var4 = null;
            var5 = null;
        };
        const method_7691 = (
            arg0: {
                // 780 obf: bootstrap._srg
                method_539: (arg0: class_139, arg1: number, arg2: number) => boolean;

                // 780 obf: bootstrap.getFile
                getFile: (arg0: class_139, arg1: number, arg2: number, arg3: number) => { g1: () => number };
            },
            arg1: number,
            arg2: number
        ) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_539(Js5Archive.field_875, var1, MapFileType.field_3465);
            if (var2 === undefined) {
                return new Array<StaticPointLight>(0);
            } else if (var2 === false) {
                return null;
            } else {
                const var3 = arg0.getFile(Js5Archive.field_875, var1, MapFileType.field_3465, Js5FetchPriority.COPY);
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
