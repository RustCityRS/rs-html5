import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { class_22 } from '../../../../unidentified/class_22';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';

// 780 obf: bootstrap.vk.a
const field_6348 = class_22({
    // 780 obf: bootstrap.vk._lwj
    field_3907: true
});

// 780 obf: bootstrap.vk
// 780 obf: bootstrap.vk.b
export class EnvironmentLoader {
    // 780 obf: bootstrap.vk._lwk
    readonly method_3674: (arg0: number, arg1: number) => unknown;

    // 780 obf: bootstrap.vk._fai
    readonly method_1791: () => boolean;

    // 780 obf: bootstrap.vk.load
    load: (arg0: typeof Js5ResourceProvider, arg1?: unknown) => boolean;

    // 780 obf: bootstrap.vk._iq
    method_607: () => void;

    // 780 obf: bootstrap.vk.<init>
    constructor(arg0: {
        // 780 obf: bootstrap._csz
        squareX: number | undefined;
        // 780 obf: bootstrap._ctb
        squareZ: number | undefined;
        // 780 obf: bootstrap._fah
        compositeMap: unknown;
    }) {
        if (arg0.squareX === undefined || arg0.squareZ === undefined) {
            throw new Error('1091 ');
        }
        let var1: () => boolean;
        let method_7690: (arg0: typeof Js5ResourceProvider, arg1: number, arg2: number) => class_22 | null;
        let var3: number;
        let var4: number;
        let var5:
            | {
                  // 780 obf: bootstrap._gzj
                  squareList: { squareX: number; squareZ: number }[];
                  // 780 obf: bootstrap._gzi
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined = undefined;
        let var6: unknown[][] | null = null;

        var3 = arg0.squareX;
        var4 = arg0.squareZ;
        var5 = arg0.compositeMap as
            | {
                  // 780 obf: bootstrap._gzj
                  squareList: { squareX: number; squareZ: number }[];
                  // 780 obf: bootstrap._gzi
                  clientCompositeZones: { squareIndex: number }[][][];
              }
            | undefined;

        const var7: EnvironmentLoader = this;
        this.method_3674 = (arg0: number, arg1: number) => {
            if (!var1()) {
                return null;
            }
            if (var5 === undefined) {
                return var6;
            } else {
                return var6![arg0][arg1];
            }
        };
        this.method_1791 = (): boolean => {
            return var6 !== null;
        };
        this.load = (arg0: typeof Js5ResourceProvider, arg1?: unknown): boolean => {
            if (var5 === undefined) {
                (var6 as unknown[][] | ReturnType<typeof method_7690> | null) = method_7690(arg0, var3, var4);
            } else {
                let var1 = true;
                const var2_2 = new Array<null>(var5.squareList.length);
                for (let var3_2 = 0; var3_2 < var5.squareList.length; var3_2++) {
                    const var4_2 = method_7690(arg0, var5.squareList[var3_2].squareX, var5.squareList[var3_2].squareZ);
                    if (var4_2 === null) {
                        var1 = false;
                    } else {
                        (var2_2[var3_2] as typeof var4_2 | null) = var4_2;
                    }
                }
                if (!var1) {
                    return false;
                }
                var6 = new Array<unknown[]>(MapConstants.field_935);
                for (let var5_2 = 0; var5_2 < MapConstants.field_935; var5_2++) {
                    var6[var5_2] = new Array<null>(MapConstants.field_935);
                    for (let var6_2 = 0; var6_2 < MapConstants.field_935; var6_2++) {
                        const var7 = var5.clientCompositeZones[0][var5_2][var6_2];
                        if (var7 === undefined) {
                            var6[var5_2][var6_2] = field_6348;
                        } else {
                            var6[var5_2][var6_2] = var2_2[var7.squareIndex];
                        }
                    }
                }
            }
            return var6 !== null;
        };
        this.method_607 = (): void => {
            var6 = null;
        };
        var1 = var7.method_1791;
        method_7690 = (arg0, arg1: number, arg2: number) => {
            const var1 = arg1 | (arg2 << 7);
            const var2 = arg0.method_539(Js5Archive.field_875, var1, MapFileType.field_3464);
            if (var2 === undefined) {
                return field_6348;
            } else if (var2 === false) {
                return null;
            } else {
                return (class_22 as ((arg0: { data: unknown }) => class_22) & typeof class_22)({
                    data: arg0.getFile(Js5Archive.field_875, var1, MapFileType.field_3464, Js5FetchPriority.COPY)
                });
            }
        };
    }
}
