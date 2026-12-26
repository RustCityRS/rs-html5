import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 831 obf: bootstrap.fg
export interface SceneRequestList {
    // 831 obf: bootstrap.fg._ltg
    method_2671: () => unknown;

    // 831 obf: bootstrap.fg._pxx
    method_2672: (
        arg0:
            | { readonly field_3141: false; readonly field_3142: false }
            | { readonly field_3141: true; readonly field_3142: false }
            | { readonly field_3141: true; readonly field_3142: true }
    ) => void;

    // 831 obf: bootstrap.fg._cbr
    method_1898: (arg0?: unknown, arg1?: unknown) => void;

    // 831 obf: bootstrap.fg._pxy
    method_2673: (arg0: {
        // 831 obf: bootstrap._gzb
        field_1920: number[];
    }) => boolean;

    // 831 obf: bootstrap.fg._icr
    method_2478: (arg0: {
        // 831 obf: bootstrap._icn
        method_2475: () => unknown;
    }) => void;

    // 831 obf: bootstrap.fg._pxz
    method_1913: (arg0: {
        // 831 obf: bootstrap._bfu
        method_336: (arg0: unknown) => unknown;
    }) => {} | null;

    // 831 obf: bootstrap.fg._ics
    method_2479: (arg0: {
        // 831 obf: bootstrap._bfu
        method_336: (arg0: unknown) => boolean;
    }) => {} | null;

    // 831 obf: bootstrap.fg._pya
    method_2674: () => undefined;

    // 831 obf: bootstrap.fg._pyc
    method_2675: (arg0: CoordFine, arg1: CoordFine) => void;

    // 831 obf: bootstrap.fg._sg
    method_434: () => void;

    // 831 obf: bootstrap.fg._iv
    mainDraw: () => void;

    // 831 obf: bootstrap.fg.toString
    toString: () => string;

    // 831 obf: bootstrap.fg._bmn
    getFirst: () => unknown;

    // 831 obf: bootstrap.fg._bmo
    getNext: () => unknown;

    // 831 obf: bootstrap.fg.remove
    remove: () => unknown;
}

// 831 obf: bootstrap.fg.a
// 831 obf: bootstrap.fg
export const SceneRequestList = (arg0: {
    // 831 obf: bootstrap._hn
    field_2118: { field_2255: typeof MainLogicManager };
    // 831 obf: bootstrap._pxs
    field_3147?: boolean;
}) => {
    let var1: {
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_1234;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 831 obf: bootstrap.fg._ltg
        method_2671() {
            return var3;
        },

        // 831 obf: bootstrap.fg._pxx
        method_2672(
            arg0:
                | { readonly field_3141: false; readonly field_3142: false }
                | { readonly field_3141: true; readonly field_3142: false }
                | { readonly field_3141: true; readonly field_3142: true }
        ): void {
            var3 = arg0;
        },

        // 831 obf: bootstrap.fg._cbr
        method_1898(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                (var1 as typeof var1 & { method_420: () => void }).method_420();
            }
            var4.method_154();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_2673(arg0): boolean {
            const var1 = arg0.field_1920;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_2478(arg0): void {
            if (!var2) {
                if (
                    method_7878(
                        arg0.method_2475() as {
                            // 831 obf: bootstrap._bfu
                            method_336: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('698 ');
                }
            }
            var4.method_979(arg0);
        },

        // 831 obf: bootstrap.fg._pxz
        method_1913(arg0: {
            // 831 obf: bootstrap._bfu
            method_336: (arg0: unknown) => unknown;
        }) {
            return method_7878(arg0);
        },

        // 831 obf: bootstrap.fg._ics
        method_2479(arg0: {
            // 831 obf: bootstrap._bfu
            method_336: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
                if (arg0.method_336((var2_2 as typeof var2_2 & { method_2475: () => unknown }).method_2475())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_420: () => void }).method_420();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 831 obf: bootstrap.fg._pya
        method_2674() {
            if (var3 === BuildMode.field_3146) {
                return;
            }
            const var1_2 = var1.field_2255.method_1897();
            const var2 = var1.field_2255.method_2676();
            var5 = var1_2.x * MapConstants.field_912;
            var6 = (var1_2.x + var2) * MapConstants.field_912;
            var7 = var1_2.field_1989 * MapConstants.field_912;
            var8 = (var1_2.field_1989 + var2) * MapConstants.field_912;
            for (let var3_2 = var4.getFirst(); var3_2 !== undefined; var3_2 = var4.getNext()) {
                if (!var11((var3_2 as typeof var3_2 & { method_2475: () => { field_1920: number[] } }).method_2475())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_420: () => void }).method_420();
                }
            }
        },

        method_2675(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_1920;
            const var4_2 = arg1.field_1920;
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                const var6 = (var5 as typeof var5 & { method_2475: () => unknown }).method_2475();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_1920: unknown }).field_1920;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_420: () => void }).method_420();
            }
        },

        // 831 obf: bootstrap.fg._sg
        method_434(): void {},

        // 831 obf: bootstrap.fg._iv
        mainDraw(): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                if (var11((var1 as typeof var1 & { method_2475: () => { field_1920: number[] } }).method_2475())) {
                    (var1 as typeof var1 & { method_1507: () => void }).method_1507();
                }
            }
        },

        // 831 obf: bootstrap.fg.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.getFirst(); var2 !== undefined; var2 = var4.getNext()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 831 obf: bootstrap.fg._bmn
        getFirst() {
            return var4.getFirst();
        },

        // 831 obf: bootstrap.fg._bmo
        getNext() {
            return var4.getNext();
        },

        // 831 obf: bootstrap.fg.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.method_1898;

    const var11 = var9.method_2673;
    const method_7878 = (arg0: {
        // 831 obf: bootstrap._bfu
        method_336: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
            if (arg0.method_336((var2_2 as typeof var2_2 & { method_2475: () => unknown }).method_2475())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_2478;

    const var14 = var9.method_2674;

    const var15 = var9.method_2675;

    if (arg0.field_2118 !== undefined) {
        var1 = arg0.field_2118;
        var2 = arg0.field_3147 !== undefined && arg0.field_3147;
        var14();
    }
    return var9;
};
