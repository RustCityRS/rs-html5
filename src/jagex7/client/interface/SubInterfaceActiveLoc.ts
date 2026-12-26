import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_74 } from '../../unidentified/class_74';

// 854 obf: bootstrap.cam.a
// 854 obf: bootstrap.cam
export const SubInterfaceActiveLoc = (arg0: {
    // 854 obf: bootstrap._puk
    field_3522: { method_1802: () => number; method_1803: () => number };
    // 854 obf: bootstrap._clo
    sceneManager: { method_2308: () => { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } } };
    // 854 obf: bootstrap._om
    field_3123: { method_3185: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_74 as ((arg0_2: typeof arg0) => class_74) & typeof class_74)(arg0);
    let var2: {
        // 854 obf: bootstrap._qci
        method_1802: () => number;

        // 854 obf: bootstrap._qcj
        method_1803: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 854 obf: bootstrap._sx
        method_3185: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_3522 !== undefined && arg0.sceneManager !== undefined && arg0.field_3123 !== undefined) {
        var2 = arg0.field_3522;
        var7 = arg0.sceneManager;
        var8 = arg0.field_3123;
        var3 = Math.floor(var2.method_1802() / MapConstants.field_993);
        var4 = Math.floor(var2.method_1803() / MapConstants.field_993);
        var5 = var2.method_1802() % MapConstants.field_993;
        var6 = var2.method_1803() % MapConstants.field_993;
    } else {
        throw new Error('1692 ');
    }
    var1.method_2772 = (): boolean => {
        const var1_2 = var7.method_2308();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_2197(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_1979 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_1833: (arg0: {
                                // 854 obf: bootstrap._qci
                                method_1802: () => number;

                                // 854 obf: bootstrap._qcj
                                method_1803: () => number;
                            }) => unknown;
                        }
                    ).method_1833(var2);
                    if (var4_2 !== null) {
                        var8.method_3185(ClientTriggerType.field_3119, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
