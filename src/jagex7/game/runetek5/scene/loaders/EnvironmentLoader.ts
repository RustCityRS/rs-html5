import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapFileType } from '../../map/MapFileType';

// 789 obf: bootstrap.yx.a
const field_6115 = MapEnvironmentSettings({
    // 789 obf: bootstrap.yx._man
    field_3570: true
});

// 789 obf: bootstrap.yx
// 789 obf: bootstrap.yx.b
export class EnvironmentLoader {
    // 789 obf: bootstrap.yx._maq
    readonly method_3338: (arg0: number, arg1: number) => unknown;

    // 789 obf: bootstrap.yx._fci
    readonly method_2051: () => boolean;

    // 789 obf: bootstrap.yx.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 789 obf: bootstrap.yx._jc
    method_135: () => void;

    // 789 obf: bootstrap.yx.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._ctn
        squareX: number | undefined;
        // 789 obf: bootstrap._ctp
        squareZ: number | undefined;
        // 789 obf: bootstrap._fcg
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('906 ');
        }
        let var1: () => boolean;
        let method_7775: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => MapEnvironmentSettings | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 789 obf: bootstrap._hbl
                  squareList: { squareX: number; squareZ: number }[];
                  // 789 obf: bootstrap._hbj
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 789 obf: bootstrap._hbl
                  squareList: { squareX: number; squareZ: number }[];
                  // 789 obf: bootstrap._hbj
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_3338 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_2051 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_7775> | null) = method_7775(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_7775(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.field_99);
                for (let var5_2 = 0; var5_2 < MapConstants.field_99; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.field_99);
                    for (let var6_2 = 0; var6_2 < MapConstants.field_99; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_6115;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.method_135 = (): void => {
            var6 = null;
        };
        var1 = var7.method_2051;
        method_7775 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_858(Js5Archive.field_276, var1, MapFileType.field_3277);
            if (var2 === undefined) {
                return field_6115;
            } else if (var2 === false) {
                return null;
            } else {
                return (MapEnvironmentSettings as ((arg0: { data: unknown }) => MapEnvironmentSettings) & typeof MapEnvironmentSettings)({
                    data: arg0.getFile(Js5Archive.field_276, var1, MapFileType.field_3277, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
