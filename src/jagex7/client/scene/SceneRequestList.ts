import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 822 obf: bootstrap.wo
export interface SceneRequestList {
    // 822 obf: bootstrap.wo._lmw
    method_2155: () => unknown;

    // 822 obf: bootstrap.wo._pqo
    method_2345: (
        arg0:
            | { readonly field_2174: false; readonly field_2175: false }
            | { readonly field_2174: true; readonly field_2175: false }
            | { readonly field_2174: true; readonly field_2175: true }
    ) => void;

    // 822 obf: bootstrap.wo._car
    method_2255: (arg0?: unknown, arg1?: unknown) => void;

    // 822 obf: bootstrap.wo._pqp
    method_2346: (arg0: {
        // 822 obf: bootstrap._gxd
        field_1460: number[];
    }) => boolean;

    // 822 obf: bootstrap.wo._hxg
    method_2347: (arg0: {
        // 822 obf: bootstrap._hxa
        method_2344: () => unknown;
    }) => void;

    // 822 obf: bootstrap.wo._pqr
    method_2348: (arg0: {
        // 822 obf: bootstrap._bfd
        method_1124: (arg0: unknown) => unknown;
    }) => {} | null;

    // 822 obf: bootstrap.wo._hxi
    method_2349: (arg0: {
        // 822 obf: bootstrap._bfd
        method_1124: (arg0: unknown) => boolean;
    }) => {} | null;

    // 822 obf: bootstrap.wo._pqt
    method_2350: () => undefined;

    // 822 obf: bootstrap.wo._pqv
    method_2351: (arg0: CoordFine, arg1: CoordFine) => void;

    // 822 obf: bootstrap.wo._rt
    method_196: () => void;

    // 822 obf: bootstrap.wo._jf
    mainDraw: () => void;

    // 822 obf: bootstrap.wo.toString
    toString: () => string;

    // 822 obf: bootstrap.wo._bls
    method_474: () => unknown;

    // 822 obf: bootstrap.wo._blt
    method_475: () => unknown;

    // 822 obf: bootstrap.wo.remove
    remove: () => unknown;
}

// 822 obf: bootstrap.wo.a
// 822 obf: bootstrap.wo
export const SceneRequestList = (arg0: {
    // 822 obf: bootstrap._hn
    field_1611: { field_1653: typeof MainLogicManager };
    // 822 obf: bootstrap._pqj
    field_2871?: boolean;
}) => {
    let var1: {
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.field_52;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 822 obf: bootstrap.wo._lmw
        method_2155() {
            return var3;
        },

        // 822 obf: bootstrap.wo._pqo
        method_2345(
            arg0:
                | { readonly field_2174: false; readonly field_2175: false }
                | { readonly field_2174: true; readonly field_2175: false }
                | { readonly field_2174: true; readonly field_2175: true }
        ): void {
            var3 = arg0;
        },

        // 822 obf: bootstrap.wo._car
        method_2255(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.method_474(); var1 !== undefined; var1 = var4.method_475()) {
                (var1 as typeof var1 & { method_150: () => void }).method_150();
            }
            var4.method_33();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_2346(arg0): boolean {
            const var1 = arg0.field_1460;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_2347(arg0): void {
            if (!var2) {
                if (
                    method_7860(
                        arg0.method_2344() as {
                            // 822 obf: bootstrap._bfd
                            method_1124: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1435 ');
                }
            }
            var4.method_914(arg0);
        },

        // 822 obf: bootstrap.wo._pqr
        method_2348(arg0: {
            // 822 obf: bootstrap._bfd
            method_1124: (arg0: unknown) => unknown;
        }) {
            return method_7860(arg0);
        },

        // 822 obf: bootstrap.wo._hxi
        method_2349(arg0: {
            // 822 obf: bootstrap._bfd
            method_1124: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.method_474(); var2_2 !== undefined; var2_2 = var4.method_475()) {
                if (arg0.method_1124((var2_2 as typeof var2_2 & { method_2344: () => unknown }).method_2344())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { method_150: () => void }).method_150();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 822 obf: bootstrap.wo._pqt
        method_2350() {
            if (var3 === BuildMode.field_2180) {
                return;
            }
            const var1_2 = var1.field_1653.method_2352();
            const var2 = var1.field_1653.method_2353();
            var5 = var1_2.x * MapConstants.field_1133;
            var6 = (var1_2.x + var2) * MapConstants.field_1133;
            var7 = var1_2.field_1519 * MapConstants.field_1133;
            var8 = (var1_2.field_1519 + var2) * MapConstants.field_1133;
            for (let var3_2 = var4.method_474(); var3_2 !== undefined; var3_2 = var4.method_475()) {
                if (!var11((var3_2 as typeof var3_2 & { method_2344: () => { field_1460: number[] } }).method_2344())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { method_150: () => void }).method_150();
                }
            }
        },

        method_2351(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_1460;
            const var4_2 = arg1.field_1460;
            for (let var5 = var4.method_474(); var5 !== undefined; var5 = var4.method_475()) {
                const var6 = (var5 as typeof var5 & { method_2344: () => unknown }).method_2344();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_1460: unknown }).field_1460;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { method_150: () => void }).method_150();
            }
        },

        // 822 obf: bootstrap.wo._rt
        method_196(): void {},

        // 822 obf: bootstrap.wo._jf
        mainDraw(): void {
            for (let var1 = var4.method_474(); var1 !== undefined; var1 = var4.method_475()) {
                if (var11((var1 as typeof var1 & { method_2344: () => { field_1460: number[] } }).method_2344())) {
                    (var1 as typeof var1 & { method_1529: () => void }).method_1529();
                }
            }
        },

        // 822 obf: bootstrap.wo.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.method_474(); var2 !== undefined; var2 = var4.method_475()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 822 obf: bootstrap.wo._bls
        method_474() {
            return var4.method_474();
        },

        // 822 obf: bootstrap.wo._blt
        method_475() {
            return var4.method_475();
        },

        // 822 obf: bootstrap.wo.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.method_2255;

    const var11 = var9.method_2346;
    const method_7860 = (arg0: {
        // 822 obf: bootstrap._bfd
        method_1124: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.method_474(); var2_2 !== undefined; var2_2 = var4.method_475()) {
            if (arg0.method_1124((var2_2 as typeof var2_2 & { method_2344: () => unknown }).method_2344())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_2347;

    const var14 = var9.method_2350;

    const var15 = var9.method_2351;

    if (arg0.field_1611 !== undefined) {
        var1 = arg0.field_1611;
        var2 = arg0.field_2871 !== undefined && arg0.field_2871;
        var14();
    }
    return var9;
};
