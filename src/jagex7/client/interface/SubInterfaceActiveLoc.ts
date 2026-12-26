import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_87 } from '../../unidentified/class_87';

// 780 obf: bootstrap.je.a
// 780 obf: bootstrap.je
export const SubInterfaceActiveLoc = (arg0: {
    // 780 obf: bootstrap._owy
    field_3778: { method_1494: () => number; method_1495: () => number };
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } } };
    // 780 obf: bootstrap._ob
    field_3124: { method_3449: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_87 as ((arg0_2: typeof arg0) => class_87) & typeof class_87)(arg0);
    let var2: {
        // 780 obf: bootstrap._per
        method_1494: () => number;

        // 780 obf: bootstrap._pes
        method_1495: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 780 obf: bootstrap._sm
        method_3449: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_3778 !== undefined && arg0.sceneManager !== undefined && arg0.field_3124 !== undefined) {
        var2 = arg0.field_3778;
        var7 = arg0.sceneManager;
        var8 = arg0.field_3124;
        var3 = Math.floor(var2.method_1494() / MapConstants.field_948);
        var4 = Math.floor(var2.method_1495() / MapConstants.field_948);
        var5 = var2.method_1494() % MapConstants.field_948;
        var6 = var2.method_1495() % MapConstants.field_948;
    } else {
        throw new Error('1290 ');
    }
    var1.method_2787 = (): boolean => {
        const var1_2 = var7.method_1518();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_1519(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_1520 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_3450: (arg0: {
                                // 780 obf: bootstrap._per
                                method_1494: () => number;

                                // 780 obf: bootstrap._pes
                                method_1495: () => number;
                            }) => unknown;
                        }
                    ).method_3450(var2);
                    if (var4_2 !== null) {
                        var8.method_3449(ClientTriggerType.field_3117, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
