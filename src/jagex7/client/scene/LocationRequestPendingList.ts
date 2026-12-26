import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 831 obf: bootstrap.rx.a
// 831 obf: bootstrap.rx
export const LocationRequestPendingList = (arg0: {
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_2118: {
                // 831 obf: bootstrap._clu
                sceneManager: { method_1811: () => { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_2118: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 831 obf: bootstrap._qbc
            method_1952: unknown;

            // 831 obf: bootstrap._qas
            method_1944: () => number;

            // 831 obf: bootstrap._qau
            method_1945: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_1944: () => number;
        method_1945: () => number;
        method_1952: (arg0: { method_3419: () => boolean } | null) => void;
    }[] = [];
    var1.method_434 = () => {
        const var1_2 = var2.sceneManager.method_1811();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_1944();
            const var5 = var3_2.method_1945();
            const var6 = var1_2.method_2425(Math.floor(var4_2 / MapConstants.field_923), Math.floor(var5 / MapConstants.field_923));
            let var7: {
                // 831 obf: bootstrap._iwn
                method_3419: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_2775 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_923,
                    var5 % MapConstants.field_923
                );
            }
            if (var7 !== null && var7.method_3419()) {
                var3_2.method_1952(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_1920[0] = var4_2 * MapConstants.field_912;
                var3.field_1920[2] = var5 * MapConstants.field_912;
                if (!(var1.method_2671() as { field_3142: unknown }).field_3142 && !(var1.method_2673 as ((arg0: typeof var3) => boolean) & typeof var1.method_2673)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_1952 === undefined) {
            throw new Error('454 ');
        }
        var4.push(
            arg0 as {
                method_1944: () => number;
                method_1945: () => number;
                method_1952: (arg0: { method_3419: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
