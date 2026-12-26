import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { SubInterface } from './SubInterface';

// 858 obf: bootstrap.bhn.a
// 858 obf: bootstrap.bhn
export const SubInterfaceActiveObj = (arg0: {
    // 858 obf: bootstrap._npy
    field_1724: number;
    // 858 obf: bootstrap.position
    position: { level: unknown; x: number; z: number };
    // 858 obf: bootstrap._crn
    objStackManager: { method_2115: (arg0: CoordFine) => { getLength: () => number } };
    // 858 obf: bootstrap._of
    scriptRunner: { method_2613: (arg0: unknown, arg1: unknown, arg2: number, arg3: { getLength: () => number }) => void };
}) => {
    const var1 = (SubInterface as ((arg0_2: typeof arg0) => SubInterface) & typeof SubInterface)(arg0);

    let var2: CoordFine;
    let var3: {
        // 858 obf: bootstrap._pyr
        method_2115: (arg0: CoordFine) => { getLength: () => number };
    };
    let var4: {
        // 858 obf: bootstrap._tf
        method_2613: (arg0: unknown, arg1: number, arg2: number, arg3: { getLength: () => number }) => void;
    };
    if (arg0.field_1724 !== undefined && arg0.position !== undefined && arg0.objStackManager !== undefined && arg0.scriptRunner !== undefined) {
        const var5: number = arg0.field_1724;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; z: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.FINE_PER_TILE,
            z: arg0.position.z * MapConstants.FINE_PER_TILE
        });
        var3 = arg0.objStackManager;
        var4 = arg0.scriptRunner;
    } else {
        throw new Error('1422 ');
    }
    var1.method_2195 = (): boolean => {
        const var1_2 = var3.method_2115(var2);
        if (var1_2 !== null && var1_2.getLength() > 0) {
            var4.method_2613(ClientTriggerType.IF_PROCESS_ACTIVE_OBJ, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
