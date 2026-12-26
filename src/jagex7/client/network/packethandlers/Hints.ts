import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_137 } from '../../../unidentified/class_137';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 822 obf: bootstrap.boc.a
let field_6018: typeof Client;

// 822 obf: bootstrap.boc.b
// 822 obf: bootstrap.boc
export class Hints {
    private constructor() {}

    // 822 obf: bootstrap.boc._bg
    static method_1(arg0: typeof Client): void {
        field_6018 = arg0;
    }
}

// 822 obf: bootstrap.tk._fkk._bdy
class_137.field_444.method_2159 = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_6018.field_3259.method_3067(var2)) {
        field_6018.field_3259.remove(var2);
    }
    if (var3 === HintArrowType.field_3081) {
        return false;
    }
    const var4 = HardCodedSprites.method_1834(
        HardCodedSprites.field_1746.field_1754 as {
            field_548: { field_837: unknown; width: unknown; height: unknown }[] | null;
            field_614: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_1746.field_1754 as { field_548: { length: number } }).field_548.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3082 || var3 === HintArrowType.field_3084) {
            var6 = arg0.method_116();
            var8 = arg0.method_116();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_1133 / 2;
                var13 = MapConstants.field_1133 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_1133 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_1133;
                var13 = MapConstants.field_1133 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_1133 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_1133 / 2;
                var13 = MapConstants.field_1133;
            }
            var3 = HintArrowType.field_3083;
            var12 += arg0.method_116() * MapConstants.field_1133;
            var13 += arg0.method_116() * MapConstants.field_1133;
            let var14 = arg0.g1() << MapConstants.field_1134;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_1519: var13
            });
            var9 = arg0.method_116();
        }

        var10 = arg0.g4s();
        if (!(field_6018.field_3259.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_6018.field_3259.add>) & typeof field_6018.field_3259.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 822 obf: bootstrap.tk._fkm._bdy
class_137.field_2210.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_6018.field_3393.add(arg0, var1, var2);
    } else if (field_6018.field_3393.method_3067(var1)) {
        field_6018.field_3393.remove(var1);
    }
};
