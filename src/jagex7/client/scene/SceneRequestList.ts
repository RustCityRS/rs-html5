import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 789 obf: bootstrap.bwh
export interface SceneRequestList {
    // 789 obf: bootstrap.bwh._lim
    method_2299: () => unknown;

    // 789 obf: bootstrap.bwh._pio
    method_3039: (
        arg0:
            | { readonly field_3346: false; readonly field_2690: false }
            | { readonly field_3346: true; readonly field_2690: false }
            | { readonly field_3346: true; readonly field_2690: true }
    ) => void;

    // 789 obf: bootstrap.bwh._cav
    method_1923: (arg0?: unknown, arg1?: unknown) => void;

    // 789 obf: bootstrap.bwh._pip
    method_2301: (arg0: {
        // 789 obf: bootstrap._gsz
        field_117: number[];
    }) => boolean;

    // 789 obf: bootstrap.bwh._hss
    method_3370: (arg0: {
        // 789 obf: bootstrap._hso
        method_3369: () => unknown;
    }) => void;

    // 789 obf: bootstrap.bwh._pir
    method_3202: (arg0: {
        // 789 obf: bootstrap._bek
        method_41: (arg0: unknown) => unknown;
    }) => {} | null;

    // 789 obf: bootstrap.bwh._hst
    method_3371: (arg0: {
        // 789 obf: bootstrap._bek
        method_41: (arg0: unknown) => boolean;
    }) => {} | null;

    // 789 obf: bootstrap.bwh._pit
    method_3040: () => undefined;

    // 789 obf: bootstrap.bwh._piu
    method_2300: (arg0: CoordFine, arg1: CoordFine) => void;

    // 789 obf: bootstrap.bwh._rm
    method_142: () => void;

    // 789 obf: bootstrap.bwh._it
    mainDraw: () => void;

    // 789 obf: bootstrap.bwh.toString
    toString: () => string;

    // 789 obf: bootstrap.bwh._blg
    method_150: () => unknown;

    // 789 obf: bootstrap.bwh._blh
    method_151: () => unknown;

    // 789 obf: bootstrap.bwh.remove
    remove: () => unknown;
}

// 789 obf: bootstrap.bwh.a
// 789 obf: bootstrap.bwh
export const SceneRequestList = (arg0: {
    // 789 obf: bootstrap._hk
    field_1481: { field_1706: typeof MainLogicManager };
    // 789 obf: bootstrap._pij
    field_3710?: boolean;
}) => {
    let var1: {
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_189;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 789 obf: bootstrap.bwh._lim
        method_2299() {
            return var3;
        },

        // 789 obf: bootstrap.bwh._pio
        method_3039(
            arg0:
                | { readonly field_3346: false; readonly field_2690: false }
                | { readonly field_3346: true; readonly field_2690: false }
                | { readonly field_3346: true; readonly field_2690: true }
        ): void {
            var3 = arg0;
        },

        // 789 obf: bootstrap.bwh._cav
        method_1923(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.method_150(); var1 !== undefined; var1 = var4.method_151()) {
                (var1 as typeof var1 & { method_135: () => void }).method_135();
            }
            var4.method_444();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_2301(arg0): boolean {
            const var1 = arg0.field_117;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_3370(arg0): void {
            if (!var2) {
                if (
                    method_7776(
                        arg0.method_3369() as {
                            // 789 obf: bootstrap._bek
                            method_41: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1125 ');
                }
            }
            var4.method_519(arg0);
        },

        // 789 obf: bootstrap.bwh._pir
        method_3202(arg0: {
            // 789 obf: bootstrap._bek
            method_41: (arg0: unknown) => unknown;
        }) {
            return method_7776(arg0);
        },

        // 789 obf: bootstrap.bwh._hst
        method_3371(arg0: {
            // 789 obf: bootstrap._bek
            method_41: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.method_150(); var2_2 !== undefined; var2_2 = var4.method_151()) {
                if (arg0.method_41((var2_2 as typeof var2_2 & { method_3369: () => unknown }).method_3369())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_135: () => void }).method_135();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 789 obf: bootstrap.bwh._pit
        method_3040() {
            if (var3 === BuildMode.field_3350) {
                return;
            }
            const var1_2 = var1.field_1706.method_2298();
            const var2 = var1.field_1706.method_3049();
            var5 = var1_2.x * MapConstants.field_101;
            var6 = (var1_2.x + var2) * MapConstants.field_101;
            var7 = var1_2.field_118 * MapConstants.field_101;
            var8 = (var1_2.field_118 + var2) * MapConstants.field_101;
            for (let var3_2 = var4.method_150(); var3_2 !== undefined; var3_2 = var4.method_151()) {
                if (!var11((var3_2 as typeof var3_2 & { method_3369: () => { field_117: number[] } }).method_3369())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_135: () => void }).method_135();
                }
            }
        },

        method_2300(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_117;
            const var4_2 = arg1.field_117;
            for (let var5 = var4.method_150(); var5 !== undefined; var5 = var4.method_151()) {
                const var6 = (var5 as typeof var5 & { method_3369: () => unknown }).method_3369();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_117: unknown }).field_117;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_135: () => void }).method_135();
            }
        },

        // 789 obf: bootstrap.bwh._rm
        method_142(): void {},

        // 789 obf: bootstrap.bwh._it
        mainDraw(): void {
            for (let var1 = var4.method_150(); var1 !== undefined; var1 = var4.method_151()) {
                if (var11((var1 as typeof var1 & { method_3369: () => { field_117: number[] } }).method_3369())) {
                    (var1 as typeof var1 & { method_1537: () => void }).method_1537();
                }
            }
        },

        // 789 obf: bootstrap.bwh.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.method_150(); var2 !== undefined; var2 = var4.method_151()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 789 obf: bootstrap.bwh._blg
        method_150() {
            return var4.method_150();
        },

        // 789 obf: bootstrap.bwh._blh
        method_151() {
            return var4.method_151();
        },

        // 789 obf: bootstrap.bwh.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.method_1923;

    const var11 = var9.method_2301;
    const method_7776 = (arg0: {
        // 789 obf: bootstrap._bek
        method_41: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.method_150(); var2_2 !== undefined; var2_2 = var4.method_151()) {
            if (arg0.method_41((var2_2 as typeof var2_2 & { method_3369: () => unknown }).method_3369())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_3370;

    const var14 = var9.method_3040;

    const var15 = var9.method_2300;

    if (arg0.field_1481 !== undefined) {
        var1 = arg0.field_1481;
        var2 = arg0.field_3710 !== undefined && arg0.field_3710;
        var14();
    }
    return var9;
};
