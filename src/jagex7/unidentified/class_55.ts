import { MapConstants } from '../constants/MapConstants';
import { ClientTriggerType } from '../game/runetek5/script/ClientTriggerType';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_113 } from './class_113';

// 855 obf: bootstrap.byv.a
// 855 obf: bootstrap.byv
export const class_55 = (arg0: {
    // 855 obf: bootstrap._nqb
    field_3294: number;
    // 855 obf: bootstrap.position
    position: { level: unknown; x: number; field_1636: number };
    // 855 obf: bootstrap._cqq
    field_2485: { method_3589: (arg0: CoordFine) => { method_449: () => number } };
    // 855 obf: bootstrap._om
    field_1584: { method_3590: (arg0: unknown, arg1: unknown, arg2: number, arg3: { method_449: () => number }) => void };
}) => {
    const var1 = (class_113 as ((arg0_2: typeof arg0) => class_113) & typeof class_113)(arg0);

    let var2: CoordFine;
    let var3: {
        // 855 obf: bootstrap._pzs
        method_3589: (arg0: CoordFine) => { method_449: () => number };
    };
    let var4: {
        // 855 obf: bootstrap._tc
        method_3590: (arg0: unknown, arg1: number, arg2: number, arg3: { method_449: () => number }) => void;
    };
    if (arg0.field_3294 !== undefined && arg0.position !== undefined && arg0.field_2485 !== undefined && arg0.field_1584 !== undefined) {
        const var5: number = arg0.field_3294;
        var2 = (CoordFine as ((arg0: { level: unknown; x: number; field_1636: number }) => CoordFine) & typeof CoordFine)({
            level: arg0.position.level,
            x: arg0.position.x * MapConstants.field_1418,
            field_1636: arg0.position.field_1636 * MapConstants.field_1418
        });
        var3 = arg0.field_2485;
        var4 = arg0.field_1584;
    } else {
        throw new Error('1349 ');
    }
    var1.method_2907 = (): boolean => {
        const var1_2 = var3.method_3589(var2);
        if (var1_2 !== null && var1_2.method_449() > 0) {
            var4.method_3590(ClientTriggerType.field_1575, var1.getInterfaceID(), -1, var1_2);
            return true;
        }
        return false;
    };
    return var1;
};
