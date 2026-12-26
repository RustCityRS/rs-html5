import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { class_88 } from './class_88';

// 822 obf: bootstrap.bex.a
// 822 obf: bootstrap.bex
export const class_16 = (arg0: {
    // 822 obf: bootstrap._ctw
    field_3369: number;
    // 822 obf: bootstrap._cnc
    field_1592: { method_1608: (arg0: unknown) => unknown };
    // 822 obf: bootstrap._og
    field_1654: { method_3040: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown, arg4: unknown) => void };
}) => {
    const var1 = (class_88 as ((arg0_2: typeof arg0) => class_88) & typeof class_88)(arg0);
    let var2: number;
    let var3: {
        // 822 obf: bootstrap._ily
        method_1608: (arg0: unknown) => unknown;
    };
    let var4: {
        // 822 obf: bootstrap._sk
        method_3040: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
    };
    if (arg0.field_3369 !== undefined && arg0.field_1592 !== undefined && arg0.field_1654 !== undefined) {
        var2 = arg0.field_3369;
        var3 = arg0.field_1592;
        var4 = arg0.field_1654;
    } else {
        throw new Error('792 ');
    }
    var1.method_3039 = (): boolean => {
        const var1_2 = var3.method_1608(var2);
        if (var1_2 !== undefined) {
            var4.method_3040(ClientTriggerType.field_3345, var1.getInterfaceID(), -1, var1_2, var2);
            return true;
        }
        return false;
    };
    return var1;
};
