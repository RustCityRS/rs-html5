import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_74 } from './class_74';

// 854 obf: bootstrap.bgo.a
// 854 obf: bootstrap.bgo
export const class_18 = (arg0: {
    // 854 obf: bootstrap._cue
    field_3523: number;
    // 854 obf: bootstrap._cns
    field_2342: { method_2315: (arg0: unknown) => unknown };
    // 854 obf: bootstrap._om
    field_3123: { method_3184: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_74 as ((arg0_2: typeof arg0) => class_74) & typeof class_74)(arg0);
    let var2: number;
    let var3: {
        // 854 obf: bootstrap._ipv
        method_2315: (arg0: unknown) => unknown;
    };
    let var4: {
        // 854 obf: bootstrap._sp
        method_3184: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3523 !== undefined && arg0.field_2342 !== undefined && arg0.field_3123 !== undefined) {
        var2 = arg0.field_3523;
        var3 = arg0.field_2342;
        var4 = arg0.field_3123;
    } else {
        throw new Error('1050 ');
    }
    var1.method_2772 = (): boolean => {
        const var1_2 = var3.method_2315(var2);
        if (var1_2 !== undefined) {
            var4.method_3184(ClientTriggerType.field_3118, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
