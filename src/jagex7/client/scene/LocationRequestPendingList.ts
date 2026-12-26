import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 822 obf: bootstrap.bvm.a
// 822 obf: bootstrap.bvm
export const LocationRequestPendingList = (arg0: {
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1611: {
                // 822 obf: bootstrap._cla
                sceneManager: { method_1810: () => { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_1611: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 822 obf: bootstrap._pts
            method_2487: unknown;

            // 822 obf: bootstrap._ptk
            method_2118: () => number;

            // 822 obf: bootstrap._ptl
            method_2119: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_2118: () => number;
        method_2119: () => number;
        method_2487: (arg0: { method_2127: () => boolean } | null) => void;
    }[] = [];
    var1.method_196 = () => {
        const var1_2 = var2.sceneManager.method_1810();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_2118();
            const var5 = var3_2.method_2119();
            const var6 = var1_2.method_2369(Math.floor(var4_2 / MapConstants.field_1144), Math.floor(var5 / MapConstants.field_1144));
            let var7: {
                // 822 obf: bootstrap._iqv
                method_2127: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_2376 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_1144,
                    var5 % MapConstants.field_1144
                );
            }
            if (var7 !== null && var7.method_2127()) {
                var3_2.method_2487(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_1460[0] = var4_2 * MapConstants.field_1133;
                var3.field_1460[2] = var5 * MapConstants.field_1133;
                if (!(var1.method_2155() as { field_2175: unknown }).field_2175 && !(var1.method_2346 as ((arg0: typeof var3) => boolean) & typeof var1.method_2346)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_2487 === undefined) {
            throw new Error('1191 ');
        }
        var4.push(
            arg0 as {
                method_2118: () => number;
                method_2119: () => number;
                method_2487: (arg0: { method_2127: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
