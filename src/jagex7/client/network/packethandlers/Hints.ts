import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 855 obf: bootstrap.ze.a
let field_6327: typeof Client;

// 855 obf: bootstrap.ze.b
// 855 obf: bootstrap.ze
export class Hints {
    private constructor() {}

    // 855 obf: bootstrap.ze._bg
    static method_1(arg0: typeof Client): void {
        field_6327 = arg0;
    }
}

// 855 obf: bootstrap.zs._fhd._bdo
ServerProt.field_817.handler = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_6327.field_2488.method_3649(var2)) {
        field_6327.field_2488.remove(var2);
    }
    if (var3 === HintArrowType.field_3665) {
        return false;
    }
    const var4 = HardCodedSprites.method_1125(
        HardCodedSprites.field_1324.field_1332 as {
            field_149: { field_1323: unknown; width: unknown; height: unknown }[] | null;
            field_330: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_1324.field_1332 as { field_330: number } & { field_149: { length: number } }).field_149.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3666 || var3 === HintArrowType.field_3668) {
            var6 = arg0.method_142();
            var8 = arg0.method_142();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_1418 / 2;
                var13 = MapConstants.field_1418 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_1418 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_1418;
                var13 = MapConstants.field_1418 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_1418 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_1418 / 2;
                var13 = MapConstants.field_1418;
            }
            var3 = HintArrowType.field_3667;
            var12 += arg0.method_142() * MapConstants.field_1418;
            var13 += arg0.method_142() * MapConstants.field_1418;
            let var14 = arg0.g1() << MapConstants.field_1419;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_1636: var13
            });
            var9 = arg0.method_142();
        }

        var10 = arg0.g4s();
        if (!(field_6327.field_2488.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_6327.field_2488.add>) & typeof field_6327.field_2488.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 855 obf: bootstrap.zs._fhf._bdo
ServerProt.field_2529.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_6327.field_2491.add(arg0, var1, var2);
    } else if (field_6327.field_2491.method_3649(var1)) {
        field_6327.field_2491.remove(var1);
    }
};
