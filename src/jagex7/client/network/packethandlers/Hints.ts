import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_139 } from '../../../unidentified/class_139';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 789 obf: bootstrap.boe.a
let field_6775: typeof Client;

// 789 obf: bootstrap.boe.b
// 789 obf: bootstrap.boe
export class Hints {
    private constructor() {}

    // 789 obf: bootstrap.boe._bi
    static method_27(arg0: typeof Client): void {
        field_6775 = arg0;
    }
}

// 789 obf: bootstrap.ia._fgz._bdk
class_139.field_725.method_2309 = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_6775.field_3353.method_2314(var2)) {
        field_6775.field_3353.remove(var2);
    }
    if (var3 === HintArrowType.field_3540) {
        return false;
    }
    const var4 = HardCodedSprites.method_1481(
        HardCodedSprites.field_1498.field_1506 as {
            field_324: { field_855: unknown; width: unknown; height: unknown }[] | null;
            field_480: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_1498.field_1506 as { field_324: { length: number } }).field_324.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3541 || var3 === HintArrowType.field_3543) {
            var6 = arg0.method_46();
            var8 = arg0.method_46();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_101 / 2;
                var13 = MapConstants.field_101 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_101 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_101;
                var13 = MapConstants.field_101 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_101 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_101 / 2;
                var13 = MapConstants.field_101;
            }
            var3 = HintArrowType.field_3542;
            var12 += arg0.method_46() * MapConstants.field_101;
            var13 += arg0.method_46() * MapConstants.field_101;
            let var14 = arg0.g1() << MapConstants.field_102;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_118: var13
            });
            var9 = arg0.method_46();
        }

        var10 = arg0.g4s();
        if (!(field_6775.field_3353.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_6775.field_3353.add>) & typeof field_6775.field_3353.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 789 obf: bootstrap.ia._fhb._bdk
class_139.field_2566.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_6775.field_3354.add(arg0, var1, var2);
    } else if (field_6775.field_3354.method_2314(var1)) {
        field_6775.field_3354.remove(var1);
    }
};
