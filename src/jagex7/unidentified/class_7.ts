import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_35 } from './class_35';

// 831 obf: bootstrap.bbp.a
// 831 obf: bootstrap.bbp
export const class_7 = (arg0: {
    // 831 obf: bootstrap._cum
    field_3693: number;
    // 831 obf: bootstrap._cnv
    field_2178: { method_1690: (arg0: unknown) => unknown };
    // 831 obf: bootstrap._on
    field_2256: { method_3350: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);
    let var2: number;
    let var3: {
        // 831 obf: bootstrap._iru
        method_1690: (arg0: unknown) => unknown;
    };
    let var4: {
        // 831 obf: bootstrap._te
        method_3350: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3693 !== undefined && arg0.field_2178 !== undefined && arg0.field_2256 !== undefined) {
        var2 = arg0.field_3693;
        var3 = arg0.field_2178;
        var4 = arg0.field_2256;
    } else {
        throw new Error('55 ');
    }
    var1._or = (): boolean => {
        const var1_2 = var3.method_1690(var2);
        if (var1_2 !== undefined) {
            var4.method_3350(ClientTriggerType.field_2372, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
