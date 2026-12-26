import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 855 obf: bootstrap.sm
export interface SceneRequestList {
    // 855 obf: bootstrap.sm._lsj
    method_2399: () => unknown;

    // 855 obf: bootstrap.sm._pzp
    method_2379: (
        arg0:
            | { readonly field_2465: false; readonly field_2466: false }
            | { readonly field_2465: true; readonly field_2466: false }
            | { readonly field_2465: true; readonly field_2466: true }
    ) => void;

    // 855 obf: bootstrap.sm._cag
    changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 855 obf: bootstrap.sm._pzr
    method_3633: (arg0: {
        // 855 obf: bootstrap._gxm
        field_1638: number[];
    }) => boolean;

    // 855 obf: bootstrap.sm._iay
    method_3979: (arg0: {
        // 855 obf: bootstrap._iat
        method_1356: () => unknown;
    }) => void;

    // 855 obf: bootstrap.sm._pzs
    method_3589: (arg0: {
        // 855 obf: bootstrap._beu
        method_1781: (arg0: unknown) => unknown;
    }) => {} | null;

    // 855 obf: bootstrap.sm._iba
    method_3980: (arg0: {
        // 855 obf: bootstrap._beu
        method_1781: (arg0: unknown) => boolean;
    }) => {} | null;

    // 855 obf: bootstrap.sm._pzu
    method_2380: () => undefined;

    // 855 obf: bootstrap.sm._pzv
    method_3632: (arg0: CoordFine, arg1: CoordFine) => void;

    // 855 obf: bootstrap.sm._rw
    method_124: () => void;

    // 855 obf: bootstrap.sm._iu
    mainDraw: () => void;

    // 855 obf: bootstrap.sm.toString
    toString: () => string;

    // 855 obf: bootstrap.sm._blk
    getFirst: () => unknown;

    // 855 obf: bootstrap.sm._blm
    getNext: () => unknown;

    // 855 obf: bootstrap.sm.remove
    remove: () => unknown;
}

// 855 obf: bootstrap.sm.a
// 855 obf: bootstrap.sm
export const SceneRequestList = (arg0: {
    // 855 obf: bootstrap._hn
    field_3189: { field_2774: typeof MainLogicManager };
    // 855 obf: bootstrap._pzm
    field_4136?: boolean;
}) => {
    let var1: {
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_49;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 855 obf: bootstrap.sm._lsj
        method_2399() {
            return var3;
        },

        // 855 obf: bootstrap.sm._pzp
        method_2379(
            arg0:
                | { readonly field_2465: false; readonly field_2466: false }
                | { readonly field_2465: true; readonly field_2466: false }
                | { readonly field_2465: true; readonly field_2466: true }
        ): void {
            var3 = arg0;
        },

        // 855 obf: bootstrap.sm._cag
        changeMainState(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                (var1 as typeof var1 & { method_93: () => void }).method_93();
            }
            var4.method_380();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_3633(arg0): boolean {
            const var1 = arg0.field_1638;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_3979(arg0): void {
            if (!var2) {
                if (
                    method_8030(
                        arg0.method_1356() as {
                            // 855 obf: bootstrap._beu
                            method_1781: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1494 ');
                }
            }
            var4.method_872(arg0);
        },

        // 855 obf: bootstrap.sm._pzs
        method_3589(arg0: {
            // 855 obf: bootstrap._beu
            method_1781: (arg0: unknown) => unknown;
        }) {
            return method_8030(arg0);
        },

        // 855 obf: bootstrap.sm._iba
        method_3980(arg0: {
            // 855 obf: bootstrap._beu
            method_1781: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
                if (arg0.method_1781((var2_2 as typeof var2_2 & { method_1356: () => unknown }).method_1356())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_93: () => void }).method_93();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 855 obf: bootstrap.sm._pzu
        method_2380() {
            if (var3 === BuildMode.field_2470) {
                return;
            }
            const var1_2 = var1.field_2774.method_2400();
            const var2 = var1.field_2774.method_2401();
            var5 = var1_2.x * MapConstants.field_1418;
            var6 = (var1_2.x + var2) * MapConstants.field_1418;
            var7 = var1_2.field_1636 * MapConstants.field_1418;
            var8 = (var1_2.field_1636 + var2) * MapConstants.field_1418;
            for (let var3_2 = var4.getFirst(); var3_2 !== undefined; var3_2 = var4.getNext()) {
                if (!var11((var3_2 as typeof var3_2 & { method_1356: () => { field_1638: number[] } }).method_1356())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_93: () => void }).method_93();
                }
            }
        },

        method_3632(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_1638;
            const var4_2 = arg1.field_1638;
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                const var6 = (var5 as typeof var5 & { method_1356: () => unknown }).method_1356();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_1638: unknown }).field_1638;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_93: () => void }).method_93();
            }
        },

        // 855 obf: bootstrap.sm._rw
        method_124(): void {},

        // 855 obf: bootstrap.sm._iu
        mainDraw(): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                if (var11((var1 as typeof var1 & { method_1356: () => { field_1638: number[] } }).method_1356())) {
                    (var1 as typeof var1 & { method_1712: () => void }).method_1712();
                }
            }
        },

        // 855 obf: bootstrap.sm.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.getFirst(); var2 !== undefined; var2 = var4.getNext()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 855 obf: bootstrap.sm._blk
        getFirst() {
            return var4.getFirst();
        },

        // 855 obf: bootstrap.sm._blm
        getNext() {
            return var4.getNext();
        },

        // 855 obf: bootstrap.sm.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.changeMainState;

    const var11 = var9.method_3633;
    const method_8030 = (arg0: {
        // 855 obf: bootstrap._beu
        method_1781: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
            if (arg0.method_1781((var2_2 as typeof var2_2 & { method_1356: () => unknown }).method_1356())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_3979;

    const var14 = var9.method_2380;

    const var15 = var9.method_3632;

    if (arg0.field_3189 !== undefined) {
        var1 = arg0.field_3189;
        var2 = arg0.field_4136 !== undefined && arg0.field_4136;
        var14();
    }
    return var9;
};
