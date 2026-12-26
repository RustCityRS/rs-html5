import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_35 } from './class_35';

// 789 obf: bootstrap.brp.a
// 789 obf: bootstrap.brp
export const class_84 = (arg0: {
    // 789 obf: bootstrap._oa
    field_3560: number;
    // 789 obf: bootstrap._oc
    field_1662: { method_1638: (arg0: unknown) => unknown };
    // 789 obf: bootstrap._oe
    field_1707: { method_3204: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);
    let var2: number;
    let var3: {
        // 789 obf: bootstrap._cti
        method_1638: (arg0: unknown) => unknown;
    };
    let var4: {
        // 789 obf: bootstrap._si
        method_3204: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3560 !== undefined && arg0.field_1662 !== undefined && arg0.field_1707 !== undefined) {
        var2 = arg0.field_3560;
        var3 = arg0.field_1662;
        var4 = arg0.field_1707;
    } else {
        throw new Error('450 ');
    }
    var1.method_2072 = (): boolean => {
        const var1_2 = var3.method_1638(var2);
        if (var1_2 !== undefined) {
            var4.method_3204(ClientTriggerType.field_1893, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
