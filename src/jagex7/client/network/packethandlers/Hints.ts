import type { Client } from '../../../../Client';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 854 obf: bootstrap.qf.a
let field_6158: typeof Client;

// 854 obf: bootstrap.qf.b
// 854 obf: bootstrap.qf
export class Hints {
    private constructor() {}

    // 854 obf: bootstrap.qf._bg
    static method_1(arg0: typeof Client): void {
        field_6158 = arg0;
    }
}

// 854 obf: bootstrap.vu._fhu._bds
ServerProt.field_717.handler = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_6158.field_3215.method_2323(var2)) {
        field_6158.field_3215.remove(var2);
    }
    if (var3 === HintArrowType.field_2829) {
        return false;
    }
    const var4 = HardCodedSprites.method_2105(
        HardCodedSprites.field_2330.field_2338 as {
            field_696: { field_1378: unknown; width: unknown; height: unknown }[] | null;
            field_587: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_2330.field_2338 as { field_587: number } & { field_696: { length: number } }).field_696.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.field_2830 || var3 === HintArrowType.field_2832) {
            var6 = arg0.method_112();
            var8 = arg0.method_112();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.field_982 / 2;
                var13 = MapConstants.field_982 / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.field_982 / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.field_982;
                var13 = MapConstants.field_982 / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.field_982 / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.field_982 / 2;
                var13 = MapConstants.field_982;
            }
            var3 = HintArrowType.field_2831;
            var12 += arg0.method_112() * MapConstants.field_982;
            var13 += arg0.method_112() * MapConstants.field_982;
            let var14 = arg0.g1() << MapConstants.field_983;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                field_948: var13
            });
            var9 = arg0.method_112();
        }

        var10 = arg0.g4s();
        if (!(field_6158.field_3215.add as ((arg0: number, arg1: number, arg2: number, arg3: number, arg4: typeof var6, arg5: typeof var8, arg6: typeof var7, arg7: typeof var9) => ReturnType<typeof field_6158.field_3215.add>) & typeof field_6158.field_3215.add)(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 854 obf: bootstrap.vu._fhw._bds
ServerProt.field_2420.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_6158.field_3430.add(arg0, var1, var2);
    } else if (field_6158.field_3430.method_2323(var1)) {
        field_6158.field_3430.remove(var1);
    }
};
