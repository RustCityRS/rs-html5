import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 780 obf: bootstrap.bjg.a
// 780 obf: bootstrap.bjg
export const LocationRequestPendingList = (arg0: {
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1457: {
                // 780 obf: bootstrap._ckk
                sceneManager: { method_1518: () => { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_1457: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 780 obf: bootstrap._pey
            method_1501: unknown;

            // 780 obf: bootstrap._per
            method_1494: () => number;

            // 780 obf: bootstrap._pes
            method_1495: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        method_1494: () => number;
        method_1495: () => number;
        method_1501: (arg0: { method_3492: () => boolean } | null) => void;
    }[] = [];
    var1.method_567 = () => {
        const var1_2 = var2.sceneManager.method_1518();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.method_1494();
            const var5 = var3_2.method_1495();
            const var6 = var1_2.method_1519(Math.floor(var4_2 / MapConstants.field_948), Math.floor(var5 / MapConstants.field_948));
            let var7: {
                // 780 obf: bootstrap._ikf
                method_3492: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.method_1520 as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.field_948,
                    var5 % MapConstants.field_948
                );
            }
            if (var7 !== null && var7.method_3492()) {
                var3_2.method_1501(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_953[0] = var4_2 * MapConstants.field_937;
                var3.field_953[2] = var5 * MapConstants.field_937;
                if (!(var1.method_1512() as { field_1690: unknown }).field_1690 && !(var1.method_1514 as ((arg0: typeof var3) => boolean) & typeof var1.method_1514)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.method_1501 === undefined) {
            throw new Error('1069 ');
        }
        var4.push(
            arg0 as {
                method_1494: () => number;
                method_1495: () => number;
                method_1501: (arg0: { method_3492: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
