import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 780 obf: bootstrap.pi
export interface SceneRequestList {
    // 780 obf: bootstrap.pi._lem
    method_1512: () => unknown;

    // 780 obf: bootstrap.pi._pbq
    method_2629: (
        arg0:
            | { readonly field_2994: false; readonly field_1690: false }
            | { readonly field_2994: true; readonly field_1690: false }
            | { readonly field_2994: true; readonly field_1690: true }
    ) => void;

    // 780 obf: bootstrap.pi._can
    method_1549: (arg0?: unknown, arg1?: unknown) => void;

    // 780 obf: bootstrap.pi._pbr
    method_1514: (arg0: {
        // 780 obf: bootstrap._gqs
        field_953: number[];
    }) => boolean;

    // 780 obf: bootstrap.pi._hqv
    method_3397: (arg0: {
        // 780 obf: bootstrap._hqr
        method_3396: () => unknown;
    }) => void;

    // 780 obf: bootstrap.pi._pbt
    method_3400: (arg0: {
        // 780 obf: bootstrap._bez
        method_779: (arg0: unknown) => unknown;
    }) => {} | null;

    // 780 obf: bootstrap.pi._hqw
    method_3398: (arg0: {
        // 780 obf: bootstrap._bez
        method_779: (arg0: unknown) => boolean;
    }) => {} | null;

    // 780 obf: bootstrap.pi._pbv
    method_2630: () => undefined;

    // 780 obf: bootstrap.pi._pbw
    method_1513: (arg0: CoordFine, arg1: CoordFine) => void;

    // 780 obf: bootstrap.pi._rn
    method_567: () => void;

    // 780 obf: bootstrap.pi._ij
    mainDraw: () => void;

    // 780 obf: bootstrap.pi.toString
    toString: () => string;

    // 780 obf: bootstrap.pi._blo
    method_382: () => unknown;

    // 780 obf: bootstrap.pi._blq
    method_383: () => unknown;

    // 780 obf: bootstrap.pi.remove
    remove: () => unknown;
}

// 780 obf: bootstrap.pi.a
// 780 obf: bootstrap.pi
export const SceneRequestList = (arg0: {
    // 780 obf: bootstrap._hd
    field_1457: { field_1689: typeof MainLogicManager };
    // 780 obf: bootstrap._pbk
    field_3744?: boolean;
}) => {
    let var1: {
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_959;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 780 obf: bootstrap.pi._lem
        method_1512() {
            return var3;
        },

        // 780 obf: bootstrap.pi._pbq
        method_2629(
            arg0:
                | { readonly field_2994: false; readonly field_1690: false }
                | { readonly field_2994: true; readonly field_1690: false }
                | { readonly field_2994: true; readonly field_1690: true }
        ): void {
            var3 = arg0;
        },

        // 780 obf: bootstrap.pi._can
        method_1549(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.method_382(); var1 !== undefined; var1 = var4.method_383()) {
                (var1 as typeof var1 & { method_607: () => void }).method_607();
            }
            var4.method_179();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_1514(arg0): boolean {
            const var1 = arg0.field_953;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_3397(arg0): void {
            if (!var2) {
                if (
                    method_7670(
                        arg0.method_3396() as {
                            // 780 obf: bootstrap._bez
                            method_779: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1301 ');
                }
            }
            var4.method_473(arg0);
        },

        // 780 obf: bootstrap.pi._pbt
        method_3400(arg0: {
            // 780 obf: bootstrap._bez
            method_779: (arg0: unknown) => unknown;
        }) {
            return method_7670(arg0);
        },

        // 780 obf: bootstrap.pi._hqw
        method_3398(arg0: {
            // 780 obf: bootstrap._bez
            method_779: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.method_382(); var2_2 !== undefined; var2_2 = var4.method_383()) {
                if (arg0.method_779((var2_2 as typeof var2_2 & { method_3396: () => unknown }).method_3396())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_607: () => void }).method_607();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 780 obf: bootstrap.pi._pbv
        method_2630() {
            if (var3 === BuildMode.field_2998) {
                return;
            }
            const var1_2 = var1.field_1689.method_1511();
            const var2 = var1.field_1689.method_2649();
            var5 = var1_2.x * MapConstants.field_937;
            var6 = (var1_2.x + var2) * MapConstants.field_937;
            var7 = var1_2.field_954 * MapConstants.field_937;
            var8 = (var1_2.field_954 + var2) * MapConstants.field_937;
            for (let var3_2 = var4.method_382(); var3_2 !== undefined; var3_2 = var4.method_383()) {
                if (!var11((var3_2 as typeof var3_2 & { method_3396: () => { field_953: number[] } }).method_3396())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_607: () => void }).method_607();
                }
            }
        },

        method_1513(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_953;
            const var4_2 = arg1.field_953;
            for (let var5 = var4.method_382(); var5 !== undefined; var5 = var4.method_383()) {
                const var6 = (var5 as typeof var5 & { method_3396: () => unknown }).method_3396();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_953: unknown }).field_953;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_607: () => void }).method_607();
            }
        },

        // 780 obf: bootstrap.pi._rn
        method_567(): void {},

        // 780 obf: bootstrap.pi._ij
        mainDraw(): void {
            for (let var1 = var4.method_382(); var1 !== undefined; var1 = var4.method_383()) {
                if (var11((var1 as typeof var1 & { method_3396: () => { field_953: number[] } }).method_3396())) {
                    (var1 as typeof var1 & { method_1470: () => void }).method_1470();
                }
            }
        },

        // 780 obf: bootstrap.pi.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.method_382(); var2 !== undefined; var2 = var4.method_383()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 780 obf: bootstrap.pi._blo
        method_382() {
            return var4.method_382();
        },

        // 780 obf: bootstrap.pi._blq
        method_383() {
            return var4.method_383();
        },

        // 780 obf: bootstrap.pi.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.method_1549;

    const var11 = var9.method_1514;
    const method_7670 = (arg0: {
        // 780 obf: bootstrap._bez
        method_779: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.method_382(); var2_2 !== undefined; var2_2 = var4.method_383()) {
            if (arg0.method_779((var2_2 as typeof var2_2 & { method_3396: () => unknown }).method_3396())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_3397;

    const var14 = var9.method_2630;

    const var15 = var9.method_1513;

    if (arg0.field_1457 !== undefined) {
        var1 = arg0.field_1457;
        var2 = arg0.field_3744 !== undefined && arg0.field_3744;
        var14();
    }
    return var9;
};
