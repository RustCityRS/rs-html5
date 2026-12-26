import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 789 obf: bootstrap.ug.a
// 789 obf: bootstrap.ug
export const LocationRequestPendingList = (arg0: {
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1481: {
                // 789 obf: bootstrap._ckr
                sceneManager: { method_1785: () => { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_1481: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 789 obf: bootstrap._pls
            method_2293: unknown;

            // 789 obf: bootstrap._plm
            method_2073: () => number;

            // 789 obf: bootstrap._pln
            method_2074: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_2073: () => number;
        method_2074: () => number;
        method_2293: (arg0: { method_3313: () => boolean } | null) => void;
    }[] = [];
    var1.method_142 = () => {
        const var1_2 = var2.sceneManager.method_1785();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_2073();
            const var5 = var3_2.method_2074();
            const var6 = var1_2.method_1899(Math.floor(var4_2 / MapConstants.field_112), Math.floor(var5 / MapConstants.field_112));
            let var7: {
                // 789 obf: bootstrap._ilp
                method_3313: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_2052 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_112,
                    var5 % MapConstants.field_112
                );
            }
            if (var7 !== null && var7.method_3313()) {
                var3_2.method_2293(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_117[0] = var4_2 * MapConstants.field_101;
                var3.field_117[2] = var5 * MapConstants.field_101;
                if (!(var1.method_2299() as { field_2690: unknown }).field_2690 && !(var1.method_2301 as ((arg0: typeof var3) => boolean) & typeof var1.method_2301)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_2293 === undefined) {
            throw new Error('884 ');
        }
        var4.push(
            arg0 as {
                method_2073: () => number;
                method_2074: () => number;
                method_2293: (arg0: { method_3313: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
