import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_74 } from './class_74';

// 854 obf: bootstrap.bc.a
// 854 obf: bootstrap.bc
export const class_5 = (arg0: {
    // 854 obf: bootstrap._nqa
    field_3524: number;
    // 854 obf: bootstrap.position
    position: { level: unknown; x: number; field_948: number };
    // 854 obf: bootstrap._cri
    field_2811: { method_3186: (arg0: CoordFine) => { method_68: () => number } };
    // 854 obf: bootstrap._om
    field_3123: { method_3187: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_68: () => number }) => void };
}) => {
    const var1 = (class_74 as ((arg0_2: typeof arg0) => class_74) & typeof class_74)(arg0);

    let var2: CoordFine;
    let var3: {
        // 854 obf: bootstrap._pzb
        method_3186: (arg0: CoordFine) => { method_68: () => number };
    };
    let var4: {
        // 854 obf: bootstrap._ta
        method_3187: (arg0: unknown, arg1: number, arg2: number, arg3: { method_68: () => number }) => void;
    };
    if (arg0.field_3524 !== undefined && arg0.position !== undefined && arg0.field_2811 !== undefined && arg0.field_3123 !== undefined) {
        const var5: number = arg0.field_3524;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_948: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_982,
            field_948: arg0.position.field_948 * MapConstants.field_982
        });
        var3 = arg0.field_2811;
        var4 = arg0.field_3123;
    } else {
        throw new Error('1558 ');
    }
    var1.method_2772 = (): boolean => {
        const var1_2 = var3.method_3186(var2);
        if (var1_2 !== null && var1_2.method_68() > 0) {
            var4.method_3187(ClientTriggerType.field_3120, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
