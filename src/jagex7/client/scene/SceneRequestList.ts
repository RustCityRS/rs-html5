import type { CoordFine } from '../../game/shared/movement/CoordFine';
import type { MainLogicManager } from '../logic/MainLogicManager';
import { MapConstants } from '../../constants/MapConstants';
import { IndexedList } from '../../datastructure/IndexedList';
import { BuildMode } from '../../game/runetek5/scene/BuildMode';

// 858 obf: bootstrap.vn
export interface SceneRequestList {
    // 858 obf: bootstrap.vn._lsa
    method_1340: () => unknown;

    // 858 obf: bootstrap.vn._pyp
    method_2112: (
        arg0:
            | { readonly field_1300: false; readonly field_1301: false }
            | { readonly field_1300: true; readonly field_1301: false }
            | { readonly field_1300: true; readonly field_1301: true }
    ) => void;

    // 858 obf: bootstrap.vn._cbq
    changeMainState: (arg0?: unknown, arg1?: unknown) => void;

    // 858 obf: bootstrap.vn._pyq
    method_2113: (arg0: {
        // 858 obf: bootstrap._gwe
        field_851: number[];
    }) => boolean;

    // 858 obf: bootstrap.vn._iav
    method_2114: (arg0: {
        // 858 obf: bootstrap._iap
        method_2111: () => unknown;
    }) => void;

    // 858 obf: bootstrap.vn._pyr
    method_2115: (arg0: {
        // 858 obf: bootstrap._bfn
        equals: (arg0: unknown) => unknown;
    }) => {} | null;

    // 858 obf: bootstrap.vn._iaw
    method_2116: (arg0: {
        // 858 obf: bootstrap._bfn
        equals: (arg0: unknown) => boolean;
    }) => {} | null;

    // 858 obf: bootstrap.vn._pyt
    method_2117: () => undefined;

    // 858 obf: bootstrap.vn._pyu
    method_2118: (arg0: CoordFine, arg1: CoordFine) => void;

    // 858 obf: bootstrap.vn._rv
    mainLogic: () => void;

    // 858 obf: bootstrap.vn._il
    mainDraw: () => void;

    // 858 obf: bootstrap.vn.toString
    toString: () => string;

    // 858 obf: bootstrap.vn._bmi
    getFirst: () => unknown;

    // 858 obf: bootstrap.vn._bmk
    getNext: () => unknown;

    // 858 obf: bootstrap.vn.remove
    remove: () => unknown;
}

// 858 obf: bootstrap.vn.a
// 858 obf: bootstrap.vn
export const SceneRequestList = (arg0: {
    // 858 obf: bootstrap._hf
    field_1686: { mainLogicManager: typeof MainLogicManager };
    // 858 obf: bootstrap._pyl
    field_1812?: boolean;
}) => {
    let var1: {
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    };
    let var2: boolean;
    let var3: (typeof BuildMode)[keyof typeof BuildMode] = BuildMode.NORMAL;

    const var4 = new IndexedList();
    let var5: number;
    let var6: number;
    let var7: number;
    let var8: number;

    const var9 = {
        // 858 obf: bootstrap.vn._lsa
        method_1340() {
            return var3;
        },

        // 858 obf: bootstrap.vn._pyp
        method_2112(
            arg0:
                | { readonly field_1300: false; readonly field_1301: false }
                | { readonly field_1300: true; readonly field_1301: false }
                | { readonly field_1300: true; readonly field_1301: true }
        ): void {
            var3 = arg0;
        },

        // 858 obf: bootstrap.vn._cbq
        changeMainState(arg0?: unknown, arg1?: unknown): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                (var1 as typeof var1 & { destroy: () => void }).destroy();
            }
            var4.reset();
            var5 = 0;
            var6 = 0;
            var7 = 0;
            var8 = 0;
        },

        method_2113(arg0): boolean {
            const var1 = arg0.field_851;
            return var1[0] >= var5 && var1[0] <= var6 && var1[2] >= var7 && var1[2] <= var8;
        },

        method_2114(arg0): void {
            if (!var2) {
                if (
                    method_6618(
                        arg0.method_2111() as {
                            // 858 obf: bootstrap._bfn
                            equals: (arg0: unknown) => unknown;
                        }
                    ) !== null
                ) {
                    throw new Error('1567 ');
                }
            }
            var4.method_499(arg0);
        },

        // 858 obf: bootstrap.vn._pyr
        method_2115(arg0: {
            // 858 obf: bootstrap._bfn
            equals: (arg0: unknown) => unknown;
        }) {
            return method_6618(arg0);
        },

        // 858 obf: bootstrap.vn._iaw
        method_2116(arg0: {
            // 858 obf: bootstrap._bfn
            equals: (arg0: unknown) => unknown;
        }) {
            const var1 = var2 ? [] : null;
            for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
                if (arg0.equals((var2_2 as typeof var2_2 & { method_2111: () => unknown }).method_2111())) {
                    var4.remove();
                    (var2_2 as typeof var2_2 & { destroy: () => void }).destroy();
                    if (var2) {
                        (var1!.push as (arg0: typeof var2_2) => number)(var2_2);
                    } else {
                        return var2_2;
                    }
                }
            }
            return var1;
        },

        // 858 obf: bootstrap.vn._pyt
        method_2117() {
            if (var3 === BuildMode.field_1305) {
                return;
            }
            const var1_2 = var1.mainLogicManager.getWorldOrigin();
            const var2 = var1.mainLogicManager.getMapSize();
            var5 = var1_2.x * MapConstants.FINE_PER_TILE;
            var6 = (var1_2.x + var2) * MapConstants.FINE_PER_TILE;
            var7 = var1_2.z * MapConstants.FINE_PER_TILE;
            var8 = (var1_2.z + var2) * MapConstants.FINE_PER_TILE;
            for (let var3_2 = var4.getFirst(); var3_2 !== undefined; var3_2 = var4.getNext()) {
                if (!var11((var3_2 as typeof var3_2 & { method_2111: () => { field_851: number[] } }).method_2111())) {
                    var4.remove();
                    (var3_2 as typeof var3_2 & { destroy: () => void }).destroy();
                }
            }
        },

        method_2118(arg0: CoordFine, arg1: CoordFine): void {
            const var1 = arg0.level;
            const var2 = arg1.level;
            const var3 = arg0.field_851;
            const var4_2 = arg1.field_851;
            for (let var5 = var4.getFirst(); var5 !== undefined; var5 = var4.getNext()) {
                const var6 = (var5 as typeof var5 & { method_2111: () => unknown }).method_2111();
                if ((var6 as { level: number }).level < var1 || (var6 as { level: number }).level > var2) {
                    continue;
                }
                const var7 = (var6 as { field_851: unknown }).field_851;
                if ((var7 as number[])[0] < var3[0] || (var7 as number[])[2] < var3[2]) {
                    continue;
                }
                if ((var7 as number[])[0] > var4_2[0] || (var7 as number[])[2] > var4_2[2]) {
                    continue;
                }
                var4.remove();
                (var5 as typeof var5 & { destroy: () => void }).destroy();
            }
        },

        // 858 obf: bootstrap.vn._rv
        mainLogic(): void {},

        // 858 obf: bootstrap.vn._il
        mainDraw(): void {
            for (let var1 = var4.getFirst(); var1 !== undefined; var1 = var4.getNext()) {
                if (var11((var1 as typeof var1 & { method_2111: () => { field_851: number[] } }).method_2111())) {
                    (var1 as typeof var1 & { build: () => void }).build();
                }
            }
        },

        // 858 obf: bootstrap.vn.toString
        toString(): string {
            let var1 = '[\n';
            for (let var2 = var4.getFirst(); var2 !== undefined; var2 = var4.getNext()) {
                var1 += var2!.toString();
                var1 += '\n';
            }
            var1 += ']\n';
            return var1;
        },

        // 858 obf: bootstrap.vn._bmi
        getFirst() {
            return var4.getFirst();
        },

        // 858 obf: bootstrap.vn._bmk
        getNext() {
            return var4.getNext();
        },

        // 858 obf: bootstrap.vn.remove
        remove() {
            return var4.remove();
        }
    } as SceneRequestList;

    const var10 = var9.changeMainState;

    const var11 = var9.method_2113;
    const method_6618 = (arg0: {
        // 858 obf: bootstrap._bfn
        equals: (arg0: unknown) => unknown;
    }) => {
        const var1 = var2 ? new Array<unknown>() : null;
        for (let var2_2 = var4.getFirst(); var2_2 !== undefined; var2_2 = var4.getNext()) {
            if (arg0.equals((var2_2 as typeof var2_2 & { method_2111: () => unknown }).method_2111())) {
                if (var2) {
                    var1!.push(var2_2);
                } else {
                    return var2_2;
                }
            }
        }
        return var1;
    };

    const var13 = var9.method_2114;

    const var14 = var9.method_2117;

    const var15 = var9.method_2118;

    if (arg0.field_1686 !== undefined) {
        var1 = arg0.field_1686;
        var2 = arg0.field_1812 !== undefined && arg0.field_1812;
        var14();
    }
    return var9;
};
