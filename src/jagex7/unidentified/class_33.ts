import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_113 } from './class_113';

// 855 obf: bootstrap.bot.a
// 855 obf: bootstrap.bot
export const class_33 = (arg0: {
    // 855 obf: bootstrap._ctv
    field_3642: number;
    // 855 obf: bootstrap._cmw
    field_1583: { method_1150: (arg0: unknown) => unknown };
    // 855 obf: bootstrap._om
    field_1584: { method_3260: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_113 as ((arg0_2: typeof arg0) => class_113) & typeof class_113)(arg0);
    let var2: number;
    let var3: {
        // 855 obf: bootstrap._ipy
        method_1150: (arg0: unknown) => unknown;
    };
    let var4: {
        // 855 obf: bootstrap._sp
        method_3260: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3642 !== undefined && arg0.field_1583 !== undefined && arg0.field_1584 !== undefined) {
        var2 = arg0.field_3642;
        var3 = arg0.field_1583;
        var4 = arg0.field_1584;
    } else {
        throw new Error('841 ');
    }
    var1.method_2907 = (): boolean => {
        const var1_2 = var3.method_1150(var2);
        if (var1_2 !== undefined) {
            var4.method_3260(ClientTriggerType.field_1573, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
