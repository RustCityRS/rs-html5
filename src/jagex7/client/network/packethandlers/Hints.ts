import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_110 } from '../../../unidentified/class_110';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 783 obf: bootstrap.bqa.a
let field_5955: typeof Client;

// 783 obf: bootstrap.bqa.b
// 783 obf: bootstrap.bqa
export class Hints {
    private constructor() {}

    // 783 obf: bootstrap.bqa._bg
    static method_1(arg0: typeof Client): void {
        field_5955 = arg0;
    }
}

// 783 obf: bootstrap.gn._ffe._bdr
class_110.field_1194.method_1925 = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_5955.field_3509.method_3239(var2)) {
        field_5955.field_3509.remove(var2);
    }
    if (var3 === HintArrowType.field_3505) {
        return false;
    }
    const var4 = HardCodedSprites.method_2169(
        HardCodedSprites.field_2635.field_2645 as {
            field_948: { field_970: unknown; width: unknown; height: unknown }[] | null;
            field_634: unknown;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_2635.field_2645 as { field_948: { length: number } }).field_948.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3506 || var3 === HintArrowType.field_3508) {
            var6 = arg0.method_171();
            var8 = arg0.method_171();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_1586 / 2;
                var13 = MapConstants.field_1586 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_1586 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_1586;
                var13 = MapConstants.field_1586 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_1586 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_1586 / 2;
                var13 = MapConstants.field_1586;
            }
            var3 = HintArrowType.field_3507;
            var12 += arg0.method_171() * MapConstants.field_1586;
            var13 += arg0.method_171() * MapConstants.field_1586;
            let var14 = arg0.g1() << MapConstants.field_1587;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_1784: var13
            });
            var9 = arg0.method_171();
        }

        var10 = arg0.g4s();
        if (!(field_5955.field_3509.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_5955.field_3509.add>) & typeof field_5955.field_3509.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 783 obf: bootstrap.gn._ffg._bdr
class_110.field_2097.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_5955.field_3510.add(arg0, var1, var2);
    } else if (field_5955.field_3510.method_3239(var1)) {
        field_5955.field_3510.remove(var1);
    }
};
