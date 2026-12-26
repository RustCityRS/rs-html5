import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapFileType } from '../../map/MapFileType';

// 831 obf: bootstrap.bvf.a
const field_6326 = MapEnvironmentSettings({
    // 831 obf: bootstrap.bvf._mmi
    field_3801: true
});

// 831 obf: bootstrap.bvf
// 831 obf: bootstrap.bvf.b
export class EnvironmentLoader {
    // 831 obf: bootstrap.bvf._mmj
    readonly method_3451: (arg0: number, arg1: number) => unknown;

    // 831 obf: bootstrap.bvf._fgf
    readonly method_1906: () => boolean;

    // 831 obf: bootstrap.bvf.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 831 obf: bootstrap.bvf._je
    method_420: () => void;

    // 831 obf: bootstrap.bvf.<init>
    constructor(arg0: {
        // 831 obf: bootstrap._cux
        squareX: number | undefined;
        // 831 obf: bootstrap._cuy
        squareZ: number | undefined;
        // 831 obf: bootstrap._fgd
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('477 ');
        }
        let var1: () => boolean;
        let method_7937: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => MapEnvironmentSettings | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 831 obf: bootstrap._hhg
                  squareList: { squareX: number; squareZ: number }[];
                  // 831 obf: bootstrap._hhf
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 831 obf: bootstrap._hhg
                  squareList: { squareX: number; squareZ: number }[];
                  // 831 obf: bootstrap._hhf
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_3451 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_1906 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_7937> | null) = method_7937(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_7937(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.field_910);
                for (let var5_2 = 0; var5_2 < MapConstants.field_910; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.field_910);
                    for (let var6_2 = 0; var6_2 < MapConstants.field_910; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_6326;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.method_420 = (): void => {
            var6 = null;
        };
        var1 = var7.method_1906;
        method_7937 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_834(Js5Archive.field_1062, var1, MapFileType.field_3431);
            if (var2 === undefined) {
                return field_6326;
            } else if (var2 === false) {
                return null;
            } else {
                return (MapEnvironmentSettings as ((arg0: { data: unknown }) => MapEnvironmentSettings) & typeof MapEnvironmentSettings)({
                    data: arg0.getFile(Js5Archive.field_1062, var1, MapFileType.field_3431, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
