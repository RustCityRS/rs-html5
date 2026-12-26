import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 854 obf: bootstrap.bad
export interface SceneRequestList {
    // 854 obf: bootstrap.bad._lsh
    method_1839: () => unknown;

    // 854 obf: bootstrap.bad._pyz
    method_3421: (
        arg0:
            | { readonly field_1813: false; readonly field_1814: false }
            | { readonly field_1813: true; readonly field_1814: false }
            | { readonly field_1813: true; readonly field_1814: true }
    ) => void;

    // 854 obf: bootstrap.bad._cau
    changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 854 obf: bootstrap.bad._pza
    method_2304: (arg0: {
        // 854 obf: bootstrap._gxi
        field_1468: number[];
    }) => boolean;

    // 854 obf: bootstrap.bad._iau
    method_3441: (arg0: {
        // 854 obf: bootstrap._iap
        method_3440: () => unknown;
    }) => void;

    // 854 obf: bootstrap.bad._pzb
    method_3186: (arg0: {
        // 854 obf: bootstrap._bew
        method_1494: (arg0: unknown) => unknown;
    }) => {} | null;

    // 854 obf: bootstrap.bad._iaw
    method_3442: (arg0: {
        // 854 obf: bootstrap._bew
        method_1494: (arg0: unknown) => boolean;
    }) => {} | null;

    // 854 obf: bootstrap.bad._pzd
    method_3422: () => undefined;

    // 854 obf: bootstrap.bad._pze
    method_2303: (arg0: CoordFine, arg1: CoordFine) => void;

    // 854 obf: bootstrap.bad._rz
    method_291: () => void;

    // 854 obf: bootstrap.bad._jg
    mainDraw: () => void;

    // 854 obf: bootstrap.bad.toString
    toString: () => string;

    // 854 obf: bootstrap.bad._blp
    method_517: () => unknown;

    // 854 obf: bootstrap.bad._blr
    method_518: () => unknown;

    // 854 obf: bootstrap.bad.remove
    remove: () => unknown;
}

// 854 obf: bootstrap.bad.a
// 854 obf: bootstrap.bad
export const SceneRequestList = (arg0: {
    // 854 obf: bootstrap._hq
    field_2833: { field_2582: typeof MainLogicManager };
    // 854 obf: bootstrap._pyu
    field_3734?: boolean;
}) => {
    let var1: {
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_501;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 854 obf: bootstrap.bad._lsh
        method_1839() {
            return var3;
        },

        // 854 obf: bootstrap.bad._pyz
        method_3421(
            arg0:
                | { readonly field_1813: false; readonly field_1814: false }
                | { readonly field_1813: true; readonly field_1814: false }
                | { readonly field_1813: true; readonly field_1814: true }
        ): void {
            var3 = arg0;
        },

        // 854 obf: bootstrap.bad._cau
        changeMainState(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.method_517(); var1 !== undefined; var1 = var4.method_518()) {
                (var1 as typeof var1 & { method_302: () => void }).method_302();
            }
            var4.method_64();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_2304(arg0): boolean {
            const var1 = arg0.field_1468;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_3441(arg0): void {
            if (!var2) {
                if (
                    method_7940(
                        arg0.method_3440() as {
                            // 854 obf: bootstrap._bew
                            method_1494: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1703 ');
                }
            }
            var4.method_842(arg0);
        },

        // 854 obf: bootstrap.bad._pzb
        method_3186(arg0: {
            // 854 obf: bootstrap._bew
            method_1494: (arg0: unknown) => unknown;
        }) {
            return method_7940(arg0);
        },

        // 854 obf: bootstrap.bad._iaw
        method_3442(arg0: {
            // 854 obf: bootstrap._bew
            method_1494: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.method_517(); var2_2 !== undefined; var2_2 = var4.method_518()) {
                if (arg0.method_1494((var2_2 as typeof var2_2 & { method_3440: () => unknown }).method_3440())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_302: () => void }).method_302();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 854 obf: bootstrap.bad._pzd
        method_3422() {
            if (var3 === BuildMode.field_1819) {
                return;
            }
            const var1_2 = var1.field_2582.method_2302();
            const var2 = var1.field_2582.method_3427();
            var5 = var1_2.x * MapConstants.field_982;
            var6 = (var1_2.x + var2) * MapConstants.field_982;
            var7 = var1_2.field_948 * MapConstants.field_982;
            var8 = (var1_2.field_948 + var2) * MapConstants.field_982;
            for (let var3_2 = var4.method_517(); var3_2 !== undefined; var3_2 = var4.method_518()) {
                if (!var11((var3_2 as typeof var3_2 & { method_3440: () => { field_1468: number[] } }).method_3440())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_302: () => void }).method_302();
                }
            }
        },

        method_2303(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_1468;
            const var4_2 = arg1.field_1468;
            for (let var5 = var4.method_517(); var5 !== undefined; var5 = var4.method_518()) {
                const var6 = (var5 as typeof var5 & { method_3440: () => unknown }).method_3440();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_1468: unknown }).field_1468;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_302: () => void }).method_302();
            }
        },

        // 854 obf: bootstrap.bad._rz
        method_291(): void {},

        // 854 obf: bootstrap.bad._jg
        mainDraw(): void {
            for (let var1 = var4.method_517(); var1 !== undefined; var1 = var4.method_518()) {
                if (var11((var1 as typeof var1 & { method_3440: () => { field_1468: number[] } }).method_3440())) {
                    (var1 as typeof var1 & { method_1616: () => void }).method_1616();
                }
            }
        },

        // 854 obf: bootstrap.bad.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.method_517(); var2 !== undefined; var2 = var4.method_518()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 854 obf: bootstrap.bad._blp
        method_517() {
            return var4.method_517();
        },

        // 854 obf: bootstrap.bad._blr
        method_518() {
            return var4.method_518();
        },

        // 854 obf: bootstrap.bad.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.changeMainState;

    const var11 = var9.method_2304;
    const method_7940 = (arg0: {
        // 854 obf: bootstrap._bew
        method_1494: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.method_517(); var2_2 !== undefined; var2_2 = var4.method_518()) {
            if (arg0.method_1494((var2_2 as typeof var2_2 & { method_3440: () => unknown }).method_3440())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_3441;

    const var14 = var9.method_3422;

    const var15 = var9.method_2303;

    if (arg0.field_2833 !== undefined) {
        var1 = arg0.field_2833;
        var2 = arg0.field_3734 !== undefined && arg0.field_3734;
        var14();
    }
    return var9;
};
