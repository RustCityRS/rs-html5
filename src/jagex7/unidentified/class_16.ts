import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_144 } from './class_144';

// 783 obf: bootstrap.bfh.a
// 783 obf: bootstrap.bfh
export const class_16 = (arg0: {
    // 783 obf: bootstrap._ob
    field_3691: number;
    // 783 obf: bootstrap._od
    field_2701: { method_2343: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._of
    field_2840: { method_3072: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_144 as ((arg0_2: typeof arg0) => class_144) & typeof class_144)(arg0);
    let var2: number;
    let var3: {
        // 783 obf: bootstrap._csp
        method_2343: (arg0: unknown) => unknown;
    };
    let var4: {
        // 783 obf: bootstrap._sl
        method_3072: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3691 !== undefined && arg0.field_2701 !== undefined && arg0.field_2840 !== undefined) {
        var2 = arg0.field_3691;
        var3 = arg0.field_2701;
        var4 = arg0.field_2840;
    } else {
        throw new Error('912 ');
    }
    var1.method_3071 = (): boolean => {
        const var1_2 = var3.method_2343(var2);
        if (var1_2 !== undefined) {
            var4.method_3072(ClientTriggerType.field_3033, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
