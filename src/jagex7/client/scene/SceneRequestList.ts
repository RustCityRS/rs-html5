import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 783 obf: bootstrap.bsy
export interface SceneRequestList {
    // 783 obf: bootstrap.bsy._lea
    method_2241: () => unknown;

    // 783 obf: bootstrap.bsy._pba
    method_3550: (
        arg0:
            | { readonly field_2651: false; readonly field_2652: false }
            | { readonly field_2651: true; readonly field_2652: false }
            | { readonly field_2651: true; readonly field_2652: true }
    ) => void;

    // 783 obf: bootstrap.bsy._cag
    method_2501: (arg0?: unknown, arg1?: unknown) => void;

    // 783 obf: bootstrap.bsy._pbb
    method_3308: (arg0: {
        // 783 obf: bootstrap._gqk
        field_1452: number[];
    }) => boolean;

    // 783 obf: bootstrap.bsy._hqe
    method_3806: (arg0: {
        // 783 obf: bootstrap._hqa
        method_3768: () => unknown;
    }) => void;

    // 783 obf: bootstrap.bsy._pbc
    method_3262: (arg0: {
        // 783 obf: bootstrap._bep
        method_1759: (arg0: unknown) => unknown;
    }) => {} | null;

    // 783 obf: bootstrap.bsy._hqf
    method_3807: (arg0: {
        // 783 obf: bootstrap._bep
        method_1759: (arg0: unknown) => boolean;
    }) => {} | null;

    // 783 obf: bootstrap.bsy._pbd
    method_3551: () => undefined;

    // 783 obf: bootstrap.bsy._pbe
    method_3307: (arg0: CoordFine, arg1: CoordFine) => void;

    // 783 obf: bootstrap.bsy._rq
    method_698: () => void;

    // 783 obf: bootstrap.bsy._io
    mainDraw: () => void;

    // 783 obf: bootstrap.bsy.toString
    toString: () => string;

    // 783 obf: bootstrap.bsy._blf
    method_386: () => unknown;

    // 783 obf: bootstrap.bsy._blh
    method_387: () => unknown;

    // 783 obf: bootstrap.bsy.remove
    remove: () => unknown;
}

// 783 obf: bootstrap.bsy.a
// 783 obf: bootstrap.bsy
export const SceneRequestList = (arg0: {
    // 783 obf: bootstrap._hk
    field_2814: { field_1691: typeof MainLogicManager };
    // 783 obf: bootstrap._pax
    field_3983?: boolean;
}) => {
    let var1: {
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_1038;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 783 obf: bootstrap.bsy._lea
        method_2241() {
            return var3;
        },

        // 783 obf: bootstrap.bsy._pba
        method_3550(
            arg0:
                | { readonly field_2651: false; readonly field_2652: false }
                | { readonly field_2651: true; readonly field_2652: false }
                | { readonly field_2651: true; readonly field_2652: true }
        ): void {
            var3 = arg0;
        },

        // 783 obf: bootstrap.bsy._cag
        method_2501(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.method_386(); var1 !== undefined; var1 = var4.method_387()) {
                (var1 as typeof var1 & { method_68: () => void }).method_68();
            }
            var4.method_388();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_3308(arg0): boolean {
            const var1 = arg0.field_1452;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_3806(arg0): void {
            if (!var2) {
                if (
                    method_7764(
                        arg0.method_3768() as {
                            // 783 obf: bootstrap._bep
                            method_1759: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1585 ');
                }
            }
            var4.method_384(arg0);
        },

        // 783 obf: bootstrap.bsy._pbc
        method_3262(arg0: {
            // 783 obf: bootstrap._bep
            method_1759: (arg0: unknown) => unknown;
        }) {
            return method_7764(arg0);
        },

        // 783 obf: bootstrap.bsy._hqf
        method_3807(arg0: {
            // 783 obf: bootstrap._bep
            method_1759: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.method_386(); var2_2 !== undefined; var2_2 = var4.method_387()) {
                if (arg0.method_1759((var2_2 as typeof var2_2 & { method_3768: () => unknown }).method_3768())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_68: () => void }).method_68();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 783 obf: bootstrap.bsy._pbd
        method_3551() {
            if (var3 === BuildMode.field_2656) {
                return;
            }
            const var1_2 = var1.field_1691.method_1702();
            const var2 = var1.field_1691.method_3553();
            var5 = var1_2.x * MapConstants.field_1586;
            var6 = (var1_2.x + var2) * MapConstants.field_1586;
            var7 = var1_2.field_1784 * MapConstants.field_1586;
            var8 = (var1_2.field_1784 + var2) * MapConstants.field_1586;
            for (let var3_2 = var4.method_386(); var3_2 !== undefined; var3_2 = var4.method_387()) {
                if (!var11((var3_2 as typeof var3_2 & { method_3768: () => { field_1452: number[] } }).method_3768())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_68: () => void }).method_68();
                }
            }
        },

        method_3307(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_1452;
            const var4_2 = arg1.field_1452;
            for (let var5 = var4.method_386(); var5 !== undefined; var5 = var4.method_387()) {
                const var6 = (var5 as typeof var5 & { method_3768: () => unknown }).method_3768();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_1452: unknown }).field_1452;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_68: () => void }).method_68();
            }
        },

        // 783 obf: bootstrap.bsy._rq
        method_698(): void {},

        // 783 obf: bootstrap.bsy._io
        mainDraw(): void {
            for (let var1 = var4.method_386(); var1 !== undefined; var1 = var4.method_387()) {
                if (var11((var1 as typeof var1 & { method_3768: () => { field_1452: number[] } }).method_3768())) {
                    (var1 as typeof var1 & { method_2043: () => void }).method_2043();
                }
            }
        },

        // 783 obf: bootstrap.bsy.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.method_386(); var2 !== undefined; var2 = var4.method_387()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 783 obf: bootstrap.bsy._blf
        method_386() {
            return var4.method_386();
        },

        // 783 obf: bootstrap.bsy._blh
        method_387() {
            return var4.method_387();
        },

        // 783 obf: bootstrap.bsy.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.method_2501;

    const var11 = var9.method_3308;
    const method_7764 = (arg0: {
        // 783 obf: bootstrap._bep
        method_1759: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.method_386(); var2_2 !== undefined; var2_2 = var4.method_387()) {
            if (arg0.method_1759((var2_2 as typeof var2_2 & { method_3768: () => unknown }).method_3768())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_3806;

    const var14 = var9.method_3551;

    const var15 = var9.method_3307;

    if (arg0.field_2814 !== undefined) {
        var1 = arg0.field_2814;
        var2 = arg0.field_3983 !== undefined && arg0.field_3983;
        var14();
    }
    return var9;
};
