import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_88 } from './class_88';

// 822 obf: bootstrap.bum.a
// 822 obf: bootstrap.bum
export const class_66 = (arg0: {
    // 822 obf: bootstrap._nle
    field_1094: number;
    // 822 obf: bootstrap.position
    position: { level: unknown; x: number; field_1519: number };
    // 822 obf: bootstrap._cqz
    field_2997: { method_2348: (arg0: CoordFine) => { method_481: () => number } };
    // 822 obf: bootstrap._og
    field_1654: { method_3386: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_481: () => number }) => void };
}) => {
    const var1 = (class_88 as ((arg0_2: typeof arg0) => class_88) & typeof class_88)(arg0);

    let var2: CoordFine;
    let var3: {
        // 822 obf: bootstrap._pqr
        method_2348: (arg0: CoordFine) => { method_481: () => number };
    };
    let var4: {
        // 822 obf: bootstrap._sy
        method_3386: (arg0: unknown, arg1: number, arg2: number, arg3: { method_481: () => number }) => void;
    };
    if (arg0.field_1094 !== undefined && arg0.position !== undefined && arg0.field_2997 !== undefined && arg0.field_1654 !== undefined) {
        const var5: number = arg0.field_1094;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_1519: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_1133,
            field_1519: arg0.position.field_1519 * MapConstants.field_1133
        });
        var3 = arg0.field_2997;
        var4 = arg0.field_1654;
    } else {
        throw new Error('1293 ');
    }
    var1.method_3039 = (): boolean => {
        const var1_2 = var3.method_2348(var2);
        if (var1_2 !== null && var1_2.method_481() > 0) {
            var4.method_3386(ClientTriggerType.field_3347, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
