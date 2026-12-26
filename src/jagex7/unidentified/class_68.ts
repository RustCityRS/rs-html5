import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_144 } from './class_144';

// 783 obf: bootstrap.btd.a
// 783 obf: bootstrap.btd
export const class_68 = (arg0: {
    // 783 obf: bootstrap._csl
    field_3384: number;
    // 783 obf: bootstrap._clx
    field_2702: { method_1748: (arg0: unknown) => unknown };
    // 783 obf: bootstrap._of
    field_2840: { method_3072: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_144 as ((arg0_2: typeof arg0) => class_144) & typeof class_144)(arg0);
    let var2: number;
    let var3: {
        // 783 obf: bootstrap._ieu
        method_1748: (arg0: unknown) => unknown;
    };
    let var4: {
        // 783 obf: bootstrap._sl
        method_3072: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3384 !== undefined && arg0.field_2702 !== undefined && arg0.field_2840 !== undefined) {
        var2 = arg0.field_3384;
        var3 = arg0.field_2702;
        var4 = arg0.field_2840;
    } else {
        throw new Error('957 ');
    }
    var1.method_3071 = (): boolean => {
        const var1_2 = var3.method_1748(var2);
        if (var1_2 !== undefined) {
            var4.method_3072(ClientTriggerType.field_3034, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
