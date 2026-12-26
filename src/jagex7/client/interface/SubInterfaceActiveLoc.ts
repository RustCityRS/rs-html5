import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_88 } from '../../unidentified/class_88';

// 822 obf: bootstrap.btq.a
// 822 obf: bootstrap.btq
export const SubInterfaceActiveLoc = (arg0: {
    // 822 obf: bootstrap._plo
    field_3408: { method_2118: () => number; method_2119: () => number };
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } } };
    // 822 obf: bootstrap._og
    field_1654: { method_3095: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_88 as ((arg0_2: typeof arg0) => class_88) & typeof class_88)(arg0);
    let var2: {
        // 822 obf: bootstrap._ptk
        method_2118: () => number;

        // 822 obf: bootstrap._ptl
        method_2119: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 822 obf: bootstrap._so
        method_3095: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_3408 !== undefined && arg0.sceneManager !== undefined && arg0.field_1654 !== undefined) {
        var2 = arg0.field_3408;
        var7 = arg0.sceneManager;
        var8 = arg0.field_1654;
        var3 = Math.floor(var2.method_2118() / MapConstants.field_1144);
        var4 = Math.floor(var2.method_2119() / MapConstants.field_1144);
        var5 = var2.method_2118() % MapConstants.field_1144;
        var6 = var2.method_2119() % MapConstants.field_1144;
    } else {
        throw new Error('1424 ');
    }
    var1.method_3039 = (): boolean => {
        const var1_2 = var7.method_1810();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_2369(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_2376 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_2149: (arg0: {
                                // 822 obf: bootstrap._ptk
                                method_2118: () => number;

                                // 822 obf: bootstrap._ptl
                                method_2119: () => number;
                            }) => unknown;
                        }
                    ).method_2149(var2);
                    if (var4_2 !== null) {
                        var8.method_3095(ClientTriggerType.field_3346, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
