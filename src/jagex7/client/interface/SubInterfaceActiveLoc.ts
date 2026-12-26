import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { SubInterface } from './SubInterface';

// 858 obf: bootstrap.vm.a
// 858 obf: bootstrap.vm
export const SubInterfaceActiveLoc = (arg0: {
    // 858 obf: bootstrap._ptt
    field_2226: { getTileX: () => number; getTileZ: () => number };
    // 858 obf: bootstrap._cmi
    sceneManager: { getActiveWorld: () => { getSquare: (arg0: number, arg1: number) => { getLocationContainer: unknown } } };
    // 858 obf: bootstrap._of
    scriptRunner: { method_2612: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (SubInterface as ((arg0_2: typeof arg0) => SubInterface) & typeof SubInterface)(arg0);
    let var2: {
        // 858 obf: bootstrap._qbp
        getTileX: () => number;

        // 858 obf: bootstrap._qbr
        getTileZ: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 858 obf: bootstrap._tc
        method_2612: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_2226 !== undefined && arg0.sceneManager !== undefined && arg0.scriptRunner !== undefined) {
        var2 = arg0.field_2226;
        var7 = arg0.sceneManager;
        var8 = arg0.scriptRunner;
        var3 = Math.floor(var2.getTileX() / MapConstants.TILES_PER_SQUARE);
        var4 = Math.floor(var2.getTileZ() / MapConstants.TILES_PER_SQUARE);
        var5 = var2.getTileX() % MapConstants.TILES_PER_SQUARE;
        var6 = var2.getTileZ() % MapConstants.TILES_PER_SQUARE;
    } else {
        throw new Error('1556 ');
    }
    var1.method_2195 = (): boolean => {
        const var1_2 = var7.getActiveWorld();
        if (var1_2 !== null) {
            const var2_2 = var1_2.getSquare(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.getLocationContainer as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            findRequestLocation: (arg0: {
                                // 858 obf: bootstrap._qbp
                                getTileX: () => number;

                                // 858 obf: bootstrap._qbr
                                getTileZ: () => number;
                            }) => unknown;
                        }
                    ).findRequestLocation(var2);
                    if (var4_2 !== null) {
                        var8.method_2612(ClientTriggerType.IF_PROCESS_ACTIVE_LOC, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
