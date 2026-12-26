import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_113 } from '../../unidentified/class_113';

// 855 obf: bootstrap.qj.a
// 855 obf: bootstrap.qj
export const SubInterfaceActiveLoc = (arg0: {
    // 855 obf: bootstrap._puu
    field_3138: { method_2605: () => number; method_2606: () => number };
    // 855 obf: bootstrap._ckv
    sceneManager: { method_1323: () => { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } } };
    // 855 obf: bootstrap._om
    field_1584: { method_2909: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_113 as ((arg0_2: typeof arg0) => class_113) & typeof class_113)(arg0);
    let var2: {
        // 855 obf: bootstrap._qcv
        method_2605: () => number;

        // 855 obf: bootstrap._qcx
        method_2606: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 855 obf: bootstrap._sy
        method_2909: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_3138 !== undefined && arg0.sceneManager !== undefined && arg0.field_1584 !== undefined) {
        var2 = arg0.field_3138;
        var7 = arg0.sceneManager;
        var8 = arg0.field_1584;
        var3 = Math.floor(var2.method_2605() / MapConstants.field_1429);
        var4 = Math.floor(var2.method_2606() / MapConstants.field_1429);
        var5 = var2.method_2605() % MapConstants.field_1429;
        var6 = var2.method_2606() % MapConstants.field_1429;
    } else {
        throw new Error('1483 ');
    }
    var1.method_2907 = (): boolean => {
        const var1_2 = var7.method_1323();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_2908(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_2749 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_2636: (arg0: {
                                // 855 obf: bootstrap._qcv
                                method_2605: () => number;

                                // 855 obf: bootstrap._qcx
                                method_2606: () => number;
                            }) => unknown;
                        }
                    ).method_2636(var2);
                    if (var4_2 !== null) {
                        var8.method_2909(ClientTriggerType.field_1574, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
