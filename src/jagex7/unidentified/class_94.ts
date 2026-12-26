import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_35 } from './class_35';

// 831 obf: bootstrap.jm.a
// 831 obf: bootstrap.jm
export const class_94 = (arg0: {
    // 831 obf: bootstrap._nrc
    field_2193: number;
    // 831 obf: bootstrap.position
    position: { level: unknown; x: number; field_1989: number };
    // 831 obf: bootstrap._crv
    field_2377: { method_1913: (arg0: CoordFine) => { method_155: () => number } };
    // 831 obf: bootstrap._on
    field_2256: { method_1914: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_155: () => number }) => void };
}) => {
    const var1 = (class_35 as ((arg0_2: typeof arg0) => class_35) & typeof class_35)(arg0);

    let var2: CoordFine;
    let var3: {
        // 831 obf: bootstrap._pxz
        method_1913: (arg0: CoordFine) => { method_155: () => number };
    };
    let var4: {
        // 831 obf: bootstrap._tk
        method_1914: (arg0: unknown, arg1: number, arg2: number, arg3: { method_155: () => number }) => void;
    };
    if (arg0.field_2193 !== undefined && arg0.position !== undefined && arg0.field_2377 !== undefined && arg0.field_2256 !== undefined) {
        const var5: number = arg0.field_2193;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_1989: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_912,
            field_1989: arg0.position.field_1989 * MapConstants.field_912
        });
        var3 = arg0.field_2377;
        var4 = arg0.field_2256;
    } else {
        throw new Error('556 ');
    }
    var1._or = (): boolean => {
        const var1_2 = var3.method_1913(var2);
        if (var1_2 !== null && var1_2.method_155() > 0) {
            var4.method_1914(ClientTriggerType.field_2374, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
