import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_144 } from './class_144';

// 783 obf: bootstrap.zf.a
// 783 obf: bootstrap.zf
export const class_171 = (arg0: {
    // 783 obf: bootstrap._mvv
    field_2883: number;
    // 783 obf: bootstrap.position
    position: { level: unknown; x: number; field_1784: number };
    // 783 obf: bootstrap._cpo
    field_3554: { method_3262: (arg0: CoordFine) => { method_429: () => number } };
    // 783 obf: bootstrap._of
    field_2840: { method_3263: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_429: () => number }) => void };
}) => {
    const var1 = (class_144 as ((arg0_2: typeof arg0) => class_144) & typeof class_144)(arg0);

    let var2: CoordFine;
    let var3: {
        // 783 obf: bootstrap._pbc
        method_3262: (arg0: CoordFine) => { method_429: () => number };
    };
    let var4: {
        // 783 obf: bootstrap._su
        method_3263: (arg0: unknown, arg1: number, arg2: number, arg3: { method_429: () => number }) => void;
    };
    if (arg0.field_2883 !== undefined && arg0.position !== undefined && arg0.field_3554 !== undefined && arg0.field_2840 !== undefined) {
        const var5: number = arg0.field_2883;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_1784: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_1586,
            field_1784: arg0.position.field_1784 * MapConstants.field_1586
        });
        var3 = arg0.field_3554;
        var4 = arg0.field_2840;
    } else {
        throw new Error('1444 ');
    }
    var1.method_3071 = (): boolean => {
        const var1_2 = var3.method_3262(var2);
        if (var1_2 !== null && var1_2.method_429() > 0) {
            var4.method_3263(ClientTriggerType.field_3036, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
