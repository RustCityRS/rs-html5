import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 855 obf: bootstrap.nh.a
// 855 obf: bootstrap.nh
export const LocationRequestPendingList = (arg0: {
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_3189: {
                // 855 obf: bootstrap._ckv
                sceneManager: { method_1323: () => { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_3189: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 855 obf: bootstrap._qdd
            method_3161: unknown;

            // 855 obf: bootstrap._qcv
            method_2605: () => number;

            // 855 obf: bootstrap._qcx
            method_2606: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_2605: () => number;
        method_2606: () => number;
        method_3161: (arg0: { method_2614: () => boolean } | null) => void;
    }[] = [];
    var1.method_124 = () => {
        const var1_2 = var2.sceneManager.method_1323();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_2605();
            const var5 = var3_2.method_2606();
            const var6 = var1_2.method_2908(Math.floor(var4_2 / MapConstants.field_1429), Math.floor(var5 / MapConstants.field_1429));
            let var7: {
                // 855 obf: bootstrap._iul
                method_2614: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_2749 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_1429,
                    var5 % MapConstants.field_1429
                );
            }
            if (var7 !== null && var7.method_2614()) {
                var3_2.method_3161(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_1638[0] = var4_2 * MapConstants.field_1418;
                var3.field_1638[2] = var5 * MapConstants.field_1418;
                if (!(var1.method_2399() as { field_2466: unknown }).field_2466 && !(var1.method_3633 as ((arg0: typeof var3) => boolean) & typeof var1.method_3633)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_3161 === undefined) {
            throw new Error('1246 ');
        }
        var4.push(
            arg0 as {
                method_2605: () => number;
                method_2606: () => number;
                method_3161: (arg0: { method_2614: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
