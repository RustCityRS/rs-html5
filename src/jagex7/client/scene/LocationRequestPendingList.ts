import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 854 obf: bootstrap.bwv.a
// 854 obf: bootstrap.bwv
export const LocationRequestPendingList = (arg0: {
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2833: {
                // 854 obf: bootstrap._clo
                sceneManager: { method_2308: () => { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_2833: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 854 obf: bootstrap._qco
            method_2301: unknown;

            // 854 obf: bootstrap._qci
            method_1802: () => number;

            // 854 obf: bootstrap._qcj
            method_1803: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_1802: () => number;
        method_1803: () => number;
        method_2301: (arg0: { method_1811: () => boolean } | null) => void;
    }[] = [];
    var1.method_291 = () => {
        const var1_2 = var2.sceneManager.method_2308();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_1802();
            const var5 = var3_2.method_1803();
            const var6 = var1_2.method_2197(Math.floor(var4_2 / MapConstants.field_993), Math.floor(var5 / MapConstants.field_993));
            let var7: {
                // 854 obf: bootstrap._iui
                method_1811: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_1979 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_993,
                    var5 % MapConstants.field_993
                );
            }
            if (var7 !== null && var7.method_1811()) {
                var3_2.method_2301(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_1468[0] = var4_2 * MapConstants.field_982;
                var3.field_1468[2] = var5 * MapConstants.field_982;
                if (!(var1.method_1839() as { field_1814: unknown }).field_1814 && !(var1.method_2304 as ((arg0: typeof var3) => boolean) & typeof var1.method_2304)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_2301 === undefined) {
            throw new Error('1455 ');
        }
        var4.push(
            arg0 as {
                method_1802: () => number;
                method_1803: () => number;
                method_2301: (arg0: { method_1811: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
