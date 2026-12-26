import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_50 } from '../../../unidentified/class_50';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 780 obf: bootstrap.fh.a
let field_5873: typeof Client;

// 780 obf: bootstrap.fh.b
// 780 obf: bootstrap.fh
export class Hints {
    private constructor() {}

    // 780 obf: bootstrap.fh._bi
    static method_7(arg0: typeof Client): void {
        field_5873 = arg0;
    }
}

// 780 obf: bootstrap.blh._fey._beb
class_50.field_827.method_1526 = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_5873.field_3093.method_3182(var2)) {
        field_5873.field_3093.remove(var2);
    }
    if (var3 === HintArrowType.field_3524) {
        return false;
    }
    const var4 = HardCodedSprites.method_2586(
        HardCodedSprites.field_3032.field_3042 as {
            field_1060: { field_465: unknown; width: unknown; height: unknown }[] | null;
            field_327: unknown;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_3032.field_3042 as { field_1060: { length: number } }).field_1060.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3525 || var3 === HintArrowType.field_3527) {
            var6 = arg0.method_69();
            var8 = arg0.method_69();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_937 / 2;
                var13 = MapConstants.field_937 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_937 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_937;
                var13 = MapConstants.field_937 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_937 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_937 / 2;
                var13 = MapConstants.field_937;
            }
            var3 = HintArrowType.field_3526;
            var12 += arg0.method_69() * MapConstants.field_937;
            var13 += arg0.method_69() * MapConstants.field_937;
            let var14 = arg0.g1() << MapConstants.field_938;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_954: var13
            });
            var9 = arg0.method_69();
        }

        var10 = arg0.g4s();
        if (!(field_5873.field_3093.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_5873.field_3093.add>) & typeof field_5873.field_3093.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 780 obf: bootstrap.blh._ffa._beb
class_50.field_1565.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_5873.field_3095.add(arg0, var1, var2);
    } else if (field_5873.field_3095.method_3182(var1)) {
        field_5873.field_3095.remove(var1);
    }
};
