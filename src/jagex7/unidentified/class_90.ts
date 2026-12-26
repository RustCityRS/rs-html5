import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_87 } from './class_87';

// 780 obf: bootstrap.bvb.a
// 780 obf: bootstrap.bvb
export const class_90 = (arg0: {
    // 780 obf: bootstrap._mwn
    field_2720: number;
    // 780 obf: bootstrap.position
    position: { level: unknown; x: number; field_954: number };
    // 780 obf: bootstrap._cpw
    field_1691: { method_3400: (arg0: CoordFine) => { method_515: () => number } };
    // 780 obf: bootstrap._ob
    field_3124: { method_3434: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_515: () => number }) => void };
}) => {
    const var1 = (class_87 as ((arg0_2: typeof arg0) => class_87) & typeof class_87)(arg0);

    let var2: CoordFine;
    let var3: {
        // 780 obf: bootstrap._pbt
        method_3400: (arg0: CoordFine) => { method_515: () => number };
    };
    let var4: {
        // 780 obf: bootstrap._so
        method_3434: (arg0: unknown, arg1: number, arg2: number, arg3: { method_515: () => number }) => void;
    };
    if (arg0.field_2720 !== undefined && arg0.position !== undefined && arg0.field_1691 !== undefined && arg0.field_3124 !== undefined) {
        const var5: number = arg0.field_2720;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_954: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_937,
            field_954: arg0.position.field_954 * MapConstants.field_937
        });
        var3 = arg0.field_1691;
        var4 = arg0.field_3124;
    } else {
        throw new Error('1160 ');
    }
    var1.method_2787 = (): boolean => {
        const var1_2 = var3.method_3400(var2);
        if (var1_2 !== null && var1_2.method_515() > 0) {
            var4.method_3434(ClientTriggerType.field_3118, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
