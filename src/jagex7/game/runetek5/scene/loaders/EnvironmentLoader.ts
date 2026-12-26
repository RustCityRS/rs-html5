import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapFileType } from '../../map/MapFileType';

// 783 obf: bootstrap.bye.a
const field_5912 = MapEnvironmentSettings({
    // 783 obf: bootstrap.bye._lvq
    field_3316: true
});

// 783 obf: bootstrap.bye
// 783 obf: bootstrap.bye.b
export class EnvironmentLoader {
    // 783 obf: bootstrap.bye._lvs
    readonly method_3064: (arg0: number, arg1: number) => unknown;

    // 783 obf: bootstrap.bye._faf
    readonly method_3065: () => boolean;

    // 783 obf: bootstrap.bye.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 783 obf: bootstrap.bye._it
    method_68: () => void;

    // 783 obf: bootstrap.bye.<init>
    constructor(arg0: {
        // 783 obf: bootstrap._cst
        squareX: number | undefined;
        // 783 obf: bootstrap._csu
        squareZ: number | undefined;
        // 783 obf: bootstrap._fad
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1368 ');
        }
        let var1: () => boolean;
        let method_7626: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => MapEnvironmentSettings | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 783 obf: bootstrap._gyx
                  squareList: { squareX: number; squareZ: number }[];
                  // 783 obf: bootstrap._gyw
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 783 obf: bootstrap._gyx
                  squareList: { squareX: number; squareZ: number }[];
                  // 783 obf: bootstrap._gyw
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_3064 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_3065 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_7626> | null) = method_7626(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_7626(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.field_1584);
                for (let var5_2 = 0; var5_2 < MapConstants.field_1584; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.field_1584);
                    for (let var6_2 = 0; var6_2 < MapConstants.field_1584; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_5912;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.method_68 = (): void => {
            var6 = null;
        };
        var1 = var7.method_3065;
        method_7626 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_582(Js5Archive.field_995, var1, MapFileType.field_3313);
            if (var2 === undefined) {
                return field_5912;
            } else if (var2 === false) {
                return null;
            } else {
                return (MapEnvironmentSettings as ((arg0: { data: unknown }) => MapEnvironmentSettings) & typeof MapEnvironmentSettings)({
                    data: arg0.getFile(Js5Archive.field_995, var1, MapFileType.field_3313, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
