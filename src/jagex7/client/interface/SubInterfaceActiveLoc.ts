import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_35 } from '../../unidentified/class_35';

// 789 obf: bootstrap.cx.a
// 789 obf: bootstrap.cx
export const SubInterfaceActiveLoc = (arg0: {
    // 789 obf: bootstrap._pdu
    field_2230: { method_2073: () => number; method_2074: () => number };
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } } };
    // 789 obf: bootstrap._oe
    field_1707: { method_2075: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);
    let var2: {
        // 789 obf: bootstrap._plm
        method_2073: () => number;

        // 789 obf: bootstrap._pln
        method_2074: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 789 obf: bootstrap._sl
        method_2075: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_2230 !== undefined && arg0.sceneManager !== undefined && arg0.field_1707 !== undefined) {
        var2 = arg0.field_2230;
        var7 = arg0.sceneManager;
        var8 = arg0.field_1707;
        var3 = Math.floor(var2.method_2073() / MapConstants.field_112);
        var4 = Math.floor(var2.method_2074() / MapConstants.field_112);
        var5 = var2.method_2073() % MapConstants.field_112;
        var6 = var2.method_2074() % MapConstants.field_112;
    } else {
        throw new Error('1114 ');
    }
    var1.method_2072 = (): boolean => {
        const var1_2 = var7.method_1785();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_1899(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_2052 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_2076: (arg0: {
                                // 789 obf: bootstrap._plm
                                method_2073: () => number;

                                // 789 obf: bootstrap._pln
                                method_2074: () => number;
                            }) => unknown;
                        }
                    ).method_2076(var2);
                    if (var4_2 !== null) {
                        var8.method_2075(ClientTriggerType.field_1895, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
