import type { LocationContainer } from '../../game/runetek5/scene/entities/LocationContainer';
import { MapConstants } from '../../constants/MapConstants';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SceneRequestList } from './SceneRequestList';

// 858 obf: bootstrap.bwj.a
// 858 obf: bootstrap.bwj
export const LocationRequestPendingList = (arg0: {
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } } };
}) => {
    const var1 = (
        SceneRequestList as ((arg0: {
            field_1686: {
                // 858 obf: bootstrap._cmi
                sceneManager: { getActiveWorld: () => { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } } };
            };
        }) => SceneRequestList) &
            typeof SceneRequestList
    )({ field_1686: arg0 }) as SceneRequestList & {
        addRequest: (arg0: {
            // 858 obf: bootstrap._qcb
            applyToLocationContainer: unknown;

            // 858 obf: bootstrap._qbp
            getTileX: () => number;

            // 858 obf: bootstrap._qbr
            getTileZ: () => number;
        }) => void;
    };
    const var2 = arg0;
    const var3 = CoordFine();
    const var4: {
        getTileX: () => number;
        getTileZ: () => number;
        applyToLocationContainer: (arg0: { method_1318: () => boolean } | null) => void;
    }[] = [];
    var1.mainLogic = () => {
        const var1_2 = var2.sceneManager.getActiveWorld();
        if (var1_2 === null) {
            return;
        }
        for (let var2_2 = 0; var2_2 < var4.length; var2_2++) {
            const var3_2 = var4[var2_2];
            const var4_2 = var3_2.getTileX();
            const var5 = var3_2.getTileZ();
            const var6 = var1_2.getSquare(
                Math.floor(var4_2 / MapConstants.TILES_PER_SQUARE),
                Math.floor(var5 / MapConstants.TILES_PER_SQUARE)
            );
            let var7: {
                // 858 obf: bootstrap._iui
                method_1318: () => boolean;
            } | null = null;
            if (var6 !== undefined) {
                var7 = (var6.getLocationContainer as (arg0: number, arg1: number) => LocationContainer | null)(
                    var4_2 % MapConstants.TILES_PER_SQUARE,
                    var5 % MapConstants.TILES_PER_SQUARE
                );
            }
            if (var7 !== null && var7.method_1318()) {
                var3_2.applyToLocationContainer(var7);
                var4.splice(var2_2, 1);
                var2_2--;
            } else {
                var3.field_851[0] = var4_2 * MapConstants.FINE_PER_TILE;
                var3.field_851[2] = var5 * MapConstants.FINE_PER_TILE;
                if (!(var1.method_1340() as { field_1301: unknown }).field_1301 && !(var1.method_2113 as ((arg0: typeof var3) => boolean) & typeof var1.method_2113)(var3)) {
                    var4.splice(var2_2, 1);
                    var2_2--;
                }
            }
        }
    };

    var1.addRequest = (arg0): void => {
        if (arg0.applyToLocationContainer === undefined) {
            throw new Error('1319 ');
        }
        var4.push(
            arg0 as {
                getTileX: () => number;
                getTileZ: () => number;
                applyToLocationContainer: (arg0: { method_1318: () => boolean } | null) => void;
            }
        );
    };
    return var1;
};
