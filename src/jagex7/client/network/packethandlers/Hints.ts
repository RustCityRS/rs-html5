import type { HintTrailList } from '../../scene/HintTrailList';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { HintArrowType } from '../../scene/HintArrowType';

// 858 obf: bootstrap.ni.a
let field_4239: {
    // 858 obf: bootstrap._cou
    hintArrowList: {
        method_2165: (arg0: number) => boolean;
        remove: (arg0: number) => void;
        add: (
            arg0: number,
            arg1: number,
            arg2: number,
            arg3: number | undefined,
            arg4: number | undefined,
            arg5: number | undefined,
            arg6: CoordFine | undefined,
            arg7: number | undefined
        ) => boolean;
    };
    // 858 obf: bootstrap._cor
    hintTrailList: typeof HintTrailList;
};

// 858 obf: bootstrap.ni.b
// 858 obf: bootstrap.ni
export class Hints {
    private constructor() {}

    // 858 obf: bootstrap.ni._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cou
        hintArrowList: {
            method_2165: (arg0: number) => boolean;
            remove: (arg0: number) => void;
            add: (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number | undefined,
                arg4: number | undefined,
                arg5: number | undefined,
                arg6: CoordFine | undefined,
                arg7: number | undefined
            ) => boolean;
        };
        // 858 obf: bootstrap._cor
        hintTrailList: typeof HintTrailList;
    }): void {
        field_4239 = arg0;
    }
}

// 858 obf: bootstrap.bih._fgz._bec
ServerProt.HINT_ARROW.handler = (arg0: Packet, arg1): boolean => {
    const var1 = arg0.g1();
    const var2 = var1 >> 5;
    let var3 = var1 & 31;
    if (field_4239.hintArrowList.method_2165(var2)) {
        field_4239.hintArrowList.remove(var2);
    }
    if (var3 === HintArrowType.TARGET_NONE) {
        return false;
    }
    const var4 = HardCodedSprites.method_1434(
        HardCodedSprites.field_1435.field_1443 as {
            field_409: { field_923: unknown; width: unknown; height: unknown }[] | null;
            groupId: number;
        }
    );
    if (var4 === null) {
        return true;
    }
    const var5 = arg0.g1();
    if (var5 >= 0 && var5 < (HardCodedSprites.field_1435.field_1443 as { groupId: number } & { field_409: { length: number } }).field_409.length) {
        let var6: number | undefined = undefined;
        let var7: CoordFine | undefined = undefined;
        let var8: number | undefined = undefined;
        let var9: number | undefined = undefined;
        let var10: number | undefined = undefined;
        if (var3 === HintArrowType.TARGET_NPC || var3 === HintArrowType.TARGET_PLAYER) {
            var6 = arg0.g2();
            var8 = arg0.g2();
            arg0.pos += 4;
        } else if (var3 >= 2 && var3 <= 6) {
            const var11 = arg0.g1();
            let var12 = 0;
            let var13 = 0;
            if (var3 === 2) {
                var12 = MapConstants.FINE_PER_TILE / 2;
                var13 = MapConstants.FINE_PER_TILE / 2;
            }
            if (var3 === 3) {
                var12 = 0;
                var13 = MapConstants.FINE_PER_TILE / 2;
            }
            if (var3 === 4) {
                var12 = MapConstants.FINE_PER_TILE;
                var13 = MapConstants.FINE_PER_TILE / 2;
            }
            if (var3 === 5) {
                var12 = MapConstants.FINE_PER_TILE / 2;
                var13 = 0;
            }
            if (var3 === 6) {
                var12 = MapConstants.FINE_PER_TILE / 2;
                var13 = MapConstants.FINE_PER_TILE;
            }
            var3 = HintArrowType.TARGET_COORD;
            var12 += arg0.g2() * MapConstants.FINE_PER_TILE;
            var13 += arg0.g2() * MapConstants.FINE_PER_TILE;
            let var14 = arg0.g1() << MapConstants.TILE_BITS_SCALE;
            var14 *= 2;
            var7 = CoordFine({
                level: var11,
                x: var12,
                y: var14,
                z: var13
            });
            var9 = arg0.g2();
        }

        var10 = arg0.g4s();
        if (!field_4239.hintArrowList.add(var2, var3, var5, var10, var6, var8, var7, var9)) {
            return true;
        }
    }
    return false;
};

// 858 obf: bootstrap.bih._fhb._bec
ServerProt.HINT_TRAIL.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.gSmart2or4null();
    if (var2 !== -1) {
        return field_4239.hintTrailList.add(arg0, var1, var2);
    } else if (field_4239.hintTrailList.method_2165(var1)) {
        field_4239.hintTrailList.remove(var1);
    }
};
