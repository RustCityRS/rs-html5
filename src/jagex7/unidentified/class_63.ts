import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_113 } from './class_113';

// 855 obf: bootstrap.cbc.a
// 855 obf: bootstrap.cbc
export const class_63 = (arg0: {
    // 855 obf: bootstrap._oj
    field_3639: number;
    // 855 obf: bootstrap._ol
    field_2318: { method_2010: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._om
    field_1584: { method_3260: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_113 as ((arg0_2: typeof arg0) => class_113) & typeof class_113)(arg0);
    let var2: number;
    let var3: {
        // 855 obf: bootstrap._cty
        method_2010: (arg0: unknown) => unknown;
    };
    let var4: {
        // 855 obf: bootstrap._sp
        method_3260: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3639 !== undefined && arg0.field_2318 !== undefined && arg0.field_1584 !== undefined) {
        var2 = arg0.field_3639;
        var3 = arg0.field_2318;
        var4 = arg0.field_1584;
    } else {
        throw new Error('793 ');
    }
    var1.method_2907 = (): boolean => {
        const var1_2 = var3.method_2010(var2);
        if (var1_2 !== undefined) {
            var4.method_3260(ClientTriggerType.field_1572, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
