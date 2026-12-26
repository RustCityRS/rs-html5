import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Js5Archive } from '../../config/Js5Archive';
import { MapEnvironmentSettings } from '../../map/MapEnvironmentSettings';
import { MapFileType } from '../../map/MapFileType';

// 858 obf: bootstrap.bwl.a
const field_3080 = MapEnvironmentSettings({
    // 858 obf: bootstrap.bwl._mlb
    field_792: true
});

// 858 obf: bootstrap.bwl
// 858 obf: bootstrap.bwl.b
export class EnvironmentLoader {
    // 858 obf: bootstrap.bwl._mld
    readonly method_698: (arg0: number, arg1: number) => unknown;

    // 858 obf: bootstrap.bwl._fce
    readonly method_699: () => boolean;

    // 858 obf: bootstrap.bwl.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 858 obf: bootstrap.bwl._iv
    destroy: () => void;

    // 858 obf: bootstrap.bwl.<init>
    constructor(arg0: {
        // 858 obf: bootstrap._cvc
        squareX: number | undefined;
        // 858 obf: bootstrap._cvd
        squareZ: number | undefined;
        // 858 obf: bootstrap._fcc
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1342 ');
        }
        let var1: () => boolean;
        let method_6361: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => MapEnvironmentSettings | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 858 obf: bootstrap._hev
                  squareList: { squareX: number; squareZ: number }[];
                  // 858 obf: bootstrap._heu
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_698 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_699 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_6361> | null) = method_6361(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_6361(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.ZONES_PER_SQUARE);
                for (let var5_2 = 0; var5_2 < MapConstants.ZONES_PER_SQUARE; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.ZONES_PER_SQUARE);
                    for (let var6_2 = 0; var6_2 < MapConstants.ZONES_PER_SQUARE; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_3080;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.destroy = (): void => {
            var6 = null;
        };
        var1 = var7.method_699;
        method_6361 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.fileReady(Js5Archive.JS5_MAPS, var1, MapFileType.ENVIRONMENT);
            if (var2 === undefined) {
                return field_3080;
            } else if (var2 === false) {
                return null;
            } else {
                return (MapEnvironmentSettings as ((arg0: { data: unknown }) => MapEnvironmentSettings) & typeof MapEnvironmentSettings)({
                    data: arg0.getFile(Js5Archive.JS5_MAPS, var1, MapFileType.ENVIRONMENT, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
