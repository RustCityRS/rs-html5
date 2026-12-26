import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapFileType } from '../../map/MapFileType';

// 822 obf: bootstrap.bou.a
const field_5777 = MapEnvironmentSettings({
    // 822 obf: bootstrap.bou._mgi
    field_2683: true
});

// 822 obf: bootstrap.bou
// 822 obf: bootstrap.bou.b
export class EnvironmentLoader {
    // 822 obf: bootstrap.bou._mgk
    readonly method_2249: (arg0: number, arg1: number) => unknown;

    // 822 obf: bootstrap.bou._ffw
    readonly method_2250: () => boolean;

    // 822 obf: bootstrap.bou.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 822 obf: bootstrap.bou._jk
    method_150: () => void;

    // 822 obf: bootstrap.bou.<init>
    constructor(arg0: {
        // 822 obf: bootstrap._cuk
        squareX: number | undefined;
        // 822 obf: bootstrap._cul
        squareZ: number | undefined;
        // 822 obf: bootstrap._ffu
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1214 ');
        }
        let var1: () => boolean;
        let method_7858: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => MapEnvironmentSettings | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 822 obf: bootstrap._hfe
                  squareList: { squareX: number; squareZ: number }[];
                  // 822 obf: bootstrap._hfd
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 822 obf: bootstrap._hfe
                  squareList: { squareX: number; squareZ: number }[];
                  // 822 obf: bootstrap._hfd
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_2249 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_2250 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_7858> | null) = method_7858(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_7858(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.field_1131);
                for (let var5_2 = 0; var5_2 < MapConstants.field_1131; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.field_1131);
                    for (let var6_2 = 0; var6_2 < MapConstants.field_1131; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_5777;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.method_150 = (): void => {
            var6 = null;
        };
        var1 = var7.method_2250;
        method_7858 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_581(Js5Archive.field_567, var1, MapFileType.field_2690);
            if (var2 === undefined) {
                return field_5777;
            } else if (var2 === false) {
                return null;
            } else {
                return (MapEnvironmentSettings as ((arg0: { data: unknown }) => MapEnvironmentSettings) & typeof MapEnvironmentSettings)({
                    data: arg0.getFile(Js5Archive.field_567, var1, MapFileType.field_2690, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
