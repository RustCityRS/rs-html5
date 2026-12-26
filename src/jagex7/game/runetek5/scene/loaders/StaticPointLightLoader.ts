import type { class_108 } from '../../../../unidentified/class_108';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { StaticPointLight } from '../StaticPointLight';
import { RegionRotate } from '../regions/RegionRotate';

// 831 obf: bootstrap.bnt
export class StaticPointLightLoader {
    // 831 obf: bootstrap.bnt._psx
    readonly method_3371: () => StaticPointLight[] | null;

    // 831 obf: bootstrap.bnt._fgf
    readonly method_1906: () => boolean;

    // 831 obf: bootstrap.bnt.load
    load: (
        arg0: {
            // 831 obf: bootstrap._uau
            method_834: (arg0: class_108, arg1: number, arg2: number) => boolean;

            // 831 obf: bootstrap.getFile
            getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => { g1: () => number };
        },
        arg1: unknown,
        arg2: { method_1682: (arg0: unknown, arg1: number, arg2: number, arg3: boolean) => number }
    ) => boolean;

    // 831 obf: bootstrap.bnt._je
    method_420: () => void;

    // 831 obf: bootstrap.bnt.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cux
        squareX: number | undefined;
        // 831 obf: bootstrap._cuy
        squareZ: number | undefined;
        // 831 obf: bootstrap._fgd
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('688 ');
        }
        let var1: number;
        let var2: number;
        let var3:
            | {
                  // 831 obf: bootstrap._hhg
                  squareList: { squareX: number; squareZ: number }[];
                  // 831 obf: bootstrap._hhf
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined = undefined;
        let var4: StaticPointLight[] | null = null;
        let var5: (StaticPointLight[] | null)[] | null = null;

        var1 = arg0.squareX;
        var2 = arg0.squareZ;
        var3 = arg0.compositeMap as
            | {
                  // 831 obf: bootstrap._hhg
                  squareList: { squareX: number; squareZ: number }[];
                  // 831 obf: bootstrap._hhf
                  clientCompositeZones: { zoneX: number; zoneZ: number; squareIndex: number; level: number; zoneAngle: number }[][][];
              }
            | undefined;

        this.method_3371 = () => {
            return var4;
        };
        this.method_1906 = (): boolean => {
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
                var5[0] = method_7929(arg0, var1, var2);
                if (var5[0] === null) {
                    var2_2 = false;
                }
            } else {
                for (let var3_2 = 0; var3_2 < var3.squareList.length; var3_2++) {
                    if (var5[var3_2] !== null && var5[var3_2] !== undefined) {
                        continue;
                    }
                    var5[var3_2] = method_7929(arg0, var3.squareList[var3_2].squareX, var3.squareList[var3_2].squareZ);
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
                for (let var4_2 = 0; var4_2 < MapConstants.field_649; var4_2++) {
                    for (let var5_2 = 0; var5_2 < MapConstants.field_910; var5_2++) {
                        for (let var6 = 0; var6 < MapConstants.field_910; var6++) {
                            const var7_2 = var3.clientCompositeZones[var4_2][var5_2][var6];
                            if (var7_2 !== undefined) {
                                const var8 = (var7_2.zoneX % MapConstants.field_910) * MapConstants.field_925;
                                const var9 = var8 + MapConstants.field_925 - 1;
                                const var10 = (var7_2.zoneZ % MapConstants.field_910) * MapConstants.field_925;
                                const var11 = var10 + MapConstants.field_925 - 1;
                                const var12 = var5[var7_2.squareIndex];
                                for (let var13 = 0; var13 < var12!.length; var13++) {
                                    const var14: StaticPointLight = var12![var13];
                                    const var15 = var14.method_942();
                                    if (var14.method_1637() === var7_2.level && var15[0] >= var8 && var15[0] <= var9 && var15[2] >= var10 && var15[2] <= var11) {
                                        const var16 = var15[0] % MapConstants.field_925;
                                        const var17 = var15[2] % MapConstants.field_925;
                                        const var18 = RegionRotate.method_2878(var16, var17, var7_2.zoneAngle);
                                        const var19 = RegionRotate.method_2879(var16, var17, var7_2.zoneAngle);
                                        var4.push(
                                            new StaticPointLight({
                                                field_3725: var14,
                                                field_3726: new Float32Array([
                                                    var5_2 * MapConstants.field_925 + var18,
                                                    var15[1],
                                                    var6 * MapConstants.field_925 + var19
                                                ]),
                                                field_3727: var4_2,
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
                const var22 = var1 * MapConstants.field_924 + var21.method_942()[0];
                const var23 = var2 * MapConstants.field_924 + var21.method_942()[2];
                var21.method_3365(arg2.method_1682(var21.method_1637(), var22, var23, true));
            }
            var5 = null;
            return true;
        };
        this.method_420 = (): void => {
            var4 = null;
            var5 = null;
        };
        const method_7929 = (
            arg0: {
                // 831 obf: bootstrap._uau
                method_834: (arg0: class_108, arg1: number, arg2: number) => boolean;

                // 831 obf: bootstrap.getFile
                getFile: (arg0: class_108, arg1: number, arg2: number, arg3: number) => { g1: () => number };
            },
            arg1: number,
            arg2: number
        ) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_834(Js5Archive.field_1062, var1, MapFileType.field_3432);
            if (var2 === undefined) {
                return new Array<StaticPointLight>(0);
            } else if (var2 === false) {
                return null;
            } else {
                const var3 = arg0.getFile(Js5Archive.field_1062, var1, MapFileType.field_3432, Js5FetchPriority.COPY);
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
