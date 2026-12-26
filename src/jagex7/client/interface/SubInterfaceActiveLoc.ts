import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_35 } from '../../unidentified/class_35';

// 831 obf: bootstrap.bnm.a
// 831 obf: bootstrap.bnm
export const SubInterfaceActiveLoc = (arg0: {
    // 831 obf: bootstrap._psv
    field_4209: { method_1944: () => number; method_1945: () => number };
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } } };
    // 831 obf: bootstrap._on
    field_2256: { method_3885: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);
    let var2: {
        // 831 obf: bootstrap._qas
        method_1944: () => number;

        // 831 obf: bootstrap._qau
        method_1945: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 831 obf: bootstrap._ti
        method_3885: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_4209 !== undefined && arg0.sceneManager !== undefined && arg0.field_2256 !== undefined) {
        var2 = arg0.field_4209;
        var7 = arg0.sceneManager;
        var8 = arg0.field_2256;
        var3 = Math.floor(var2.method_1944() / MapConstants.field_923);
        var4 = Math.floor(var2.method_1945() / MapConstants.field_923);
        var5 = var2.method_1944() % MapConstants.field_923;
        var6 = var2.method_1945() % MapConstants.field_923;
    } else {
        throw new Error('687 ');
    }
    var1._or = (): boolean => {
        const var1_2 = var7.method_1811();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_2425(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_2775 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_3438: (arg0: {
                                // 831 obf: bootstrap._qas
                                method_1944: () => number;

                                // 831 obf: bootstrap._qau
                                method_1945: () => number;
                            }) => unknown;
                        }
                    ).method_3438(var2);
                    if (var4_2 !== null) {
                        var8.method_3885(ClientTriggerType.field_2373, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
