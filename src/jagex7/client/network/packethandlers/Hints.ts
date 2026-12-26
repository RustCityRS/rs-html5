import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 831 obf: bootstrap.bqt.a
let field_6548: typeof Client;

// 831 obf: bootstrap.bqt.b
// 831 obf: bootstrap.bqt
export class Hints {
    private constructor() {}

    // 831 obf: bootstrap.bqt._bg
    static method_21(arg0: typeof Client): void {
        field_6548 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fkv._bel
ServerProt.field_136.handler = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_6548.field_3534.method_3581(var2)) {
        field_6548.field_3534.remove(var2);
    }
    if (var3 === HintArrowType.field_3370) {
        return false;
    }
    const var4 = HardCodedSprites.method_1700(
        HardCodedSprites.field_2179.field_2187 as {
            field_1263: { field_1838: unknown; width: unknown; height: unknown }[] | null;
            field_1267: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_2179.field_2187 as { field_1263: { length: number } }).field_1263.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_3371 || var3 === HintArrowType.field_3373) {
            var6 = arg0.method_226();
            var8 = arg0.method_226();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_912 / 2;
                var13 = MapConstants.field_912 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_912 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_912;
                var13 = MapConstants.field_912 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_912 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_912 / 2;
                var13 = MapConstants.field_912;
            }
            var3 = HintArrowType.field_3372;
            var12 += arg0.method_226() * MapConstants.field_912;
            var13 += arg0.method_226() * MapConstants.field_912;
            let var14 = arg0.g1() << MapConstants.field_913;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_1989: var13
            });
            var9 = arg0.method_226();
        }

        var10 = arg0.g4s();
        if (!(field_6548.field_3534.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_6548.field_3534.add>) & typeof field_6548.field_3534.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 831 obf: bootstrap.cbl._fkx._bel
ServerProt.field_137.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_6548.field_3535.add(arg0, var1, var2);
    } else if (field_6548.field_3535.method_3581(var1)) {
        field_6548.field_3535.remove(var1);
    }
};
