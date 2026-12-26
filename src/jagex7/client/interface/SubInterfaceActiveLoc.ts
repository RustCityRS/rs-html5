import { MapConstants } from '../../constants/MapConstants';
import { ClientTriggerType } from '../../game/runetek5/script/ClientTriggerType';
import { class_144 } from '../../unidentified/class_144';

// 783 obf: bootstrap.zb.a
// 783 obf: bootstrap.zb
export const SubInterfaceActiveLoc = (arg0: {
    // 783 obf: bootstrap._owg
    field_3690: { method_2204: () => number; method_2205: () => number };
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } } };
    // 783 obf: bootstrap._of
    field_2840: { method_3451: (arg0: unknown, arg1: unknown, arg2: number, arg3: unknown) => void };
}) => {
    const var1 = (class_144 as ((arg0_2: typeof arg0) => class_144) & typeof class_144)(arg0);
    let var2: {
        // 783 obf: bootstrap._peb
        method_2204: () => number;

        // 783 obf: bootstrap._pec
        method_2205: () => number;
    };
    let var3: number;
    let var4: number;
    let var5: number;
    let var6: number;
    let var7: typeof arg0.sceneManager;
    let var8: {
        // 783 obf: bootstrap._sp
        method_3451: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
    };
    if (arg0.field_3690 !== undefined && arg0.sceneManager !== undefined && arg0.field_2840 !== undefined) {
        var2 = arg0.field_3690;
        var7 = arg0.sceneManager;
        var8 = arg0.field_2840;
        var3 = Math.floor(var2.method_2204() / MapConstants.field_1597);
        var4 = Math.floor(var2.method_2205() / MapConstants.field_1597);
        var5 = var2.method_2204() % MapConstants.field_1597;
        var6 = var2.method_2205() % MapConstants.field_1597;
    } else {
        throw new Error('1574 ');
    }
    var1.method_3071 = (): boolean => {
        const var1_2 = var7.method_1745();
        if (var1_2 !== null) {
            const var2_2 = var1_2.method_3312(var3, var4);
            if (var2_2 !== undefined) {
                const var3_2 = (var2_2.method_3192 as (arg0: number, arg1: number) => unknown)(var5, var6);
                if (var3_2 !== undefined && var3_2 !== null) {
                    const var4_2 = (
                        var3_2 as typeof var3_2 & {
                            method_2235: (arg0: {
                                // 783 obf: bootstrap._peb
                                method_2204: () => number;

                                // 783 obf: bootstrap._pec
                                method_2205: () => number;
                            }) => unknown;
                        }
                    ).method_2235(var2);
                    if (var4_2 !== null) {
                        var8.method_3451(ClientTriggerType.field_3035, var1.getInterfaceID(), -1, var4_2);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    return var1;
};
