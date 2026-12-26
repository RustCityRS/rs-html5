import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_87 } from './class_87';

// 780 obf: bootstrap.yg.a
// 780 obf: bootstrap.yg
export const class_166 = (arg0: {
    // 780 obf: bootstrap._csr
    field_3784: number;
    // 780 obf: bootstrap._cmm
    field_1460: { method_1481: (arg0: unknown) => unknown };
    // 780 obf: bootstrap._ob
    field_3124: { method_2682: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_87 as ((arg0_2: typeof arg0) => class_87) & typeof class_87)(arg0);
    let var2: number;
    let var3: {
        // 780 obf: bootstrap._ifl
        method_1481: (arg0: unknown) => unknown;
    };
    let var4: {
        // 780 obf: bootstrap._si
        method_2682: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3784 !== undefined && arg0.field_1460 !== undefined && arg0.field_3124 !== undefined) {
        var2 = arg0.field_3784;
        var3 = arg0.field_1460;
        var4 = arg0.field_3124;
    } else {
        throw new Error('681 ');
    }
    var1.method_2787 = (): boolean => {
        const var1_2 = var3.method_1481(var2);
        if (var1_2 !== undefined) {
            var4.method_2682(ClientTriggerType.field_3116, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
