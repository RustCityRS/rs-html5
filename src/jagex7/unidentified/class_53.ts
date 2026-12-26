import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_35 } from './class_35';

// 789 obf: bootstrap.bky.a
// 789 obf: bootstrap.bky
export const class_53 = (arg0: {
    // 789 obf: bootstrap._ndq
    field_1561: number;
    // 789 obf: bootstrap.position
    position: { level: unknown; x: number; field_118: number };
    // 789 obf: bootstrap._cqk
    field_2691: { method_3202: (arg0: CoordFine) => { method_527: () => number } };
    // 789 obf: bootstrap._oe
    field_1707: { method_3203: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_527: () => number }) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);

    let var2: CoordFine;
    let var3: {
        // 789 obf: bootstrap._pir
        method_3202: (arg0: CoordFine) => { method_527: () => number };
    };
    let var4: {
        // 789 obf: bootstrap._so
        method_3203: (arg0: unknown, arg1: number, arg2: number, arg3: { method_527: () => number }) => void;
    };
    if (arg0.field_1561 !== undefined && arg0.position !== undefined && arg0.field_2691 !== undefined && arg0.field_1707 !== undefined) {
        const var5: number = arg0.field_1561;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_118: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_101,
            field_118: arg0.position.field_118 * MapConstants.field_101
        });
        var3 = arg0.field_2691;
        var4 = arg0.field_1707;
    } else {
        throw new Error('984 ');
    }
    var1.method_2072 = (): boolean => {
        const var1_2 = var3.method_3202(var2);
        if (var1_2 !== null && var1_2.method_527() > 0) {
            var4.method_3203(ClientTriggerType.field_1896, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
