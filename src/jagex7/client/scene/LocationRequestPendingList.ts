import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 783 obf: bootstrap.bxl.a
// 783 obf: bootstrap.bxl
export const LocationRequestPendingList = (arg0: {
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2814: {
                // 783 obf: bootstrap._cjz
                sceneManager: { method_1745: () => { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_2814: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 783 obf: bootstrap._pei
            method_2891: unknown;

            // 783 obf: bootstrap._peb
            method_2204: () => number;

            // 783 obf: bootstrap._pec
            method_2205: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_2204: () => number;
        method_2205: () => number;
        method_2891: (arg0: { method_2213: () => boolean } | null) => void;
    }[] = [];
    var1.method_698 = () => {
        const var1_2 = var2.sceneManager.method_1745();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_2204();
            const var5 = var3_2.method_2205();
            const var6 = var1_2.method_3312(Math.floor(var4_2 / MapConstants.field_1597), Math.floor(var5 / MapConstants.field_1597));
            let var7: {
                // 783 obf: bootstrap._ijt
                method_2213: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_3192 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_1597,
                    var5 % MapConstants.field_1597
                );
            }
            if (var7 !== null && var7.method_2213()) {
                var3_2.method_2891(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_1452[0] = var4_2 * MapConstants.field_1586;
                var3.field_1452[2] = var5 * MapConstants.field_1586;
                if (!(var1.method_2241() as { field_2652: unknown }).field_2652 && !(var1.method_3308 as ((arg0: typeof var3) => boolean) & typeof var1.method_3308)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_2891 === undefined) {
            throw new Error('1346 ');
        }
        var4.push(
            arg0 as {
                method_2204: () => number;
                method_2205: () => number;
                method_2891: (arg0: { method_2213: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
