import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 789 obf: bootstrap.bgz.D
let method_5053: () => PlayerEntity | undefined;
// 789 obf: bootstrap.bgz.s
let method_5054: (arg0: Packet) => void;
// 789 obf: bootstrap.bgz.i
let method_5055: (arg0: Packet) => void;
// 789 obf: bootstrap.bgz.f
let method_5056: () => void;

// 789 obf: bootstrap.bgz.u
let field_6321: {
    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1712: () => number };
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
};
// 789 obf: bootstrap.bgz.z
const field_6322 = CoordFine();

// 789 obf: bootstrap.bgz.x
// 789 obf: bootstrap.bgz
export class PlayerList {
    // 789 obf: bootstrap.bgz.y
    static readonly #field_6323 = false;

    private constructor() {}

    // 789 obf: bootstrap.bgz._pzj
    static readonly field_3986: number = 2048;

    // 789 obf: bootstrap.bgz._pzk
    static method_1834(): number {
        return field_6327;
    }

    // 789 obf: bootstrap.bgz._bi
    // 789 obf: bootstrap.bgz.t
    static method_27(arg0: {
        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1712: () => number };
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
    }): void {
        field_6321 = arg0;
    }

    // 789 obf: bootstrap.bgz._cav
    // 789 obf: bootstrap.bgz.n
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        field_6327 = 0;
        for (let var1 = 0; var1 < field_6325; var1++) {
            if (field_6326[var1] !== undefined) {
                if (field_6326[var1]!.field_3987 !== undefined) {
                    (field_6326[var1]!.field_3987!.method_1808() as { method_135: () => void }).method_135();
                    field_6326[var1]!.field_3987!.method_135();
                }
                field_6326[var1] = undefined;
            }
        }
    }

    // 789 obf: bootstrap.bgz._rm
    // 789 obf: bootstrap.bgz.a
    static method_142(): void {
        if (field_6331.length > 0) {
            method_5056();
        }
        for (let var1 = 0; var1 < field_6327; var1++) {
            const var2 = field_6328[var1];
            const var3 = field_6326[var2]!.field_3987;
            if (var3 === undefined) {
                throw new Error('1150 ' + var2);
            }
            var3.method_1751();
            if (var3.method_1610()) {
                var3.method_1762();
            }
        }
    }

    // 789 obf: bootstrap.bgz._it
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6327; var1++) {
            const var2 = field_6328[var1];
            const var3 = field_6326[var2]!.field_3987;
            if (var3 === undefined) {
                throw new Error('1151 ' + var2);
            }
            var3.method_1751();
            var3.method_1537();
        }
    }

    // 789 obf: bootstrap.bgz._pzm
    static method_3591(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6327; var1++) {
            const var2 = field_6328[var1];
            const var3 = field_6326[var2]!.field_3987;
            if (var3 === undefined) {
                throw new Error('1152 ' + var2);
            }
            arg0(var3);
        }
    }

    // 789 obf: bootstrap.bgz._blg
    static method_150(): PlayerEntity | undefined {
        field_6334 = 0;
        return method_5053();
    }

    // 789 obf: bootstrap.bgz._blh
    static method_151(): PlayerEntity | undefined {
        if (field_6334 >= field_6327) {
            return undefined;
        }
        const var1 = field_6328[field_6334];
        const var2 = field_6326[var1]!.field_3987;
        if (var2 === undefined) {
            throw new Error('1153 ' + var1);
        }
        field_6334++;
        return var2;
    }

    // 789 obf: bootstrap.bgz._pzn
    static method_2798(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_6327; var1++) {
            const var2 = field_6328[var1];
            const var3 = field_6326[var2]!.field_3987;
            if (var3 === undefined) {
                throw new Error('1154 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 789 obf: bootstrap.bgz._igw
    static method_1629(arg0: number): PlayerEntity | undefined {
        if (field_6326[arg0] !== undefined) {
            return field_6326[arg0].field_3987;
        } else {
            return undefined;
        }
    }

    // 789 obf: bootstrap.bgz._pzp
    static method_3737(arg0: number): number {
        if (field_6326[arg0] !== undefined) {
            return field_6326[arg0].field_1705;
        } else {
            return -1;
        }
    }

    // 789 obf: bootstrap.bgz._pzq
    static method_3738(arg0: number, arg1: number): void {
        if (field_6326[arg0] !== undefined) {
            field_6326[arg0].field_1705 = arg1;
        }
    }

    // 789 obf: bootstrap.bgz._pzs
    static method_1831(arg0: number, arg1: unknown): void {
        if (field_6326[arg0] !== undefined) {
            field_6326[arg0].field_3988 = arg1;
        }
    }

    // 789 obf: bootstrap.bgz._pzv
    static method_1832(arg0: number, arg1: unknown): void {
        if (field_6326[arg0] !== undefined) {
            field_6326[arg0].field_3989 = arg1;
        }
    }

    // 789 obf: bootstrap.bgz._qaj
    // 789 obf: bootstrap.bgz.m
    static method_2241(arg0: Packet, arg1?: unknown): void {
        arg0.method_312();
        const var1 = field_6321.method_1784().method_1712();
        const var2 = arg0.method_313(30);
        (field_6326[var1] as
            | {
                  field_3987: PlayerEntity | undefined;
                  field_1705: number;
                  field_3988: unknown;
                  field_3989: unknown;
                  position: CoordGrid;
                  field_3990: boolean;
                  field_3991: boolean;
                  field_842: number;
                  field_1738: number;
                  field_3992: number;
                  field_3993: boolean;
                  field_3994: boolean;
              }
            | {
                  position: CoordGrid;
                  field_1738: number;
                  field_3992: number;
                  field_3993: false;
                  field_3994: false;
                  field_3991: false;
                  field_3990: false;
                  field_1705: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_1738: 0,
            field_3992: -1,
            field_3993: false,
            field_3994: false,
            field_3991: false,
            field_3990: false,
            field_1705: 0
        };
        const var3 = new GraphNode();
        const var4 = (field_6326[var1]!.field_3987 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_1481: {
                    // 789 obf: bootstrap._ckb
                    method_1784: () => { method_1712: () => number };
                    // 789 obf: bootstrap._cnp
                    field_1706: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var3,
            parent: null,
            world: null,
            level: field_6326[var1]!.position.level,
            field_1481: field_6321,
            slotID: var1
        }));
        (var4.method_1768 as ((arg0: CoordFine) => ReturnType<typeof var4.method_1768>) & typeof var4.method_1768)(
            CoordFine(
                field_6326[var1]!.position.level,
                field_6326[var1]!.position.x * MapConstants.field_101 + (var4.method_1724() * MapConstants.field_101) / 2,
                field_6326[var1]!.position.field_118 * MapConstants.field_101 + (var4.method_1724() * MapConstants.field_101) / 2
            )
        );
        var3.method_1951(var4);
        field_6327 = 0;
        field_6328[field_6327++] = var1;
        field_6329 = 0;
        for (let var5 = 1; var5 < field_6325; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_313(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_6326[var5] as
                | {
                      field_3987: PlayerEntity | undefined;
                      field_1705: number;
                      field_3988: unknown;
                      field_3989: unknown;
                      position: CoordGrid;
                      field_3990: boolean;
                      field_3991: boolean;
                      field_842: number;
                      field_1738: number;
                      field_3992: number;
                      field_3993: boolean;
                      field_3994: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_1738: number;
                      field_3992: number;
                      field_3993: false;
                      field_3994: false;
                      field_3991: false;
                      field_3990: false;
                      field_1705: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_1738: 0,
                field_3992: -1,
                field_3993: false,
                field_3994: false,
                field_3991: false,
                field_3990: false,
                field_1705: MoveSpeed.field_1422
            };
            field_6330[field_6329++] = var5;
        }
        arg0.method_315();
    }

    // 789 obf: bootstrap.bgz._qal
    // 789 obf: bootstrap.bgz.j
    static method_3739(arg0: Packet, arg1: unknown): void {
        field_6332 = 0;
        method_5054(arg0);
        method_5055(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1155 ' + arg0.getPos() + '1155 ' + arg1);
        }
    }
}

// 789 obf: bootstrap.bgz.k
const field_6325 = PlayerList.field_3986;
// 789 obf: bootstrap.bgz.B
const field_6326 = new Array<
    | {
          field_3987: PlayerEntity | undefined;
          field_1705: number;
          field_3988: unknown;
          field_3989: unknown;
          position: CoordGrid;
          field_3990: boolean;
          field_3991: boolean;
          field_842: number;
          field_1738: number;
          field_3992: number;
          field_3993: boolean;
          field_3994: boolean;
      }
    | undefined
>(field_6325);
// 789 obf: bootstrap.bgz.e
let field_6327 = 0;

// 789 obf: bootstrap.bgz.g
const field_6328 = new Array<number>(field_6325);
// 789 obf: bootstrap.bgz.d
let field_6329 = 0;
// 789 obf: bootstrap.bgz.h
const field_6330 = new Array<number>(field_6325);
// 789 obf: bootstrap.bgz.c
const field_6331 = new Array<number>(0);
// 789 obf: bootstrap.bgz.q
let field_6332 = 0;
// 789 obf: bootstrap.bgz.v
const field_6333 = new Array<number>(field_6325);
// 789 obf: bootstrap.bgz.o
let field_6334 = 0;

// 789 obf: bootstrap.bgz.F
const method_5060 = PlayerList.method_150;

// 789 obf: bootstrap.bgz.D
method_5053 = PlayerList.method_151;

// 789 obf: bootstrap.bgz.s
method_5054 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_312();
    for (let var2 = 0; var2 < field_6327; var2++) {
        const var3 = field_6328[var2];
        if (!field_6326[var3]!.field_3990) {
            if (var1 > 0) {
                var1--;
                field_6326[var3]!.field_3991 = true;
                continue;
            }
            const var4 = arg0.method_313(1);
            if (var4 === 0) {
                var1 = method_5063(arg0);
                field_6326[var3]!.field_3991 = true;
                continue;
            }
            method_5064(arg0, var3);
        }
    }
    arg0.method_315();
    if (var1 !== 0) {
        throw new Error('1156 ' + var1);
    }
    arg0.method_312();
    for (let var5 = 0; var5 < field_6327; var5++) {
        const var6 = field_6328[var5];
        if (field_6326[var6]!.field_3990) {
            if (var1 > 0) {
                var1--;
                field_6326[var6]!.field_3991 = true;
                continue;
            }
            const var7 = arg0.method_313(1);
            if (var7 === 0) {
                var1 = method_5063(arg0);
                field_6326[var6]!.field_3991 = true;
                continue;
            }
            method_5064(arg0, var6);
        }
    }
    arg0.method_315();
    if (var1 !== 0) {
        throw new Error('1157 ' + var1);
    }
    arg0.method_312();
    for (let var8 = 0; var8 < field_6329; var8++) {
        const var9 = field_6330[var8];
        if (field_6326[var9]!.field_3990) {
            if (var1 > 0) {
                var1--;
                field_6326[var9]!.field_3991 = true;
                continue;
            }
            const var10 = arg0.method_313(1);
            if (var10 === 0) {
                var1 = method_5063(arg0);
                field_6326[var9]!.field_3991 = true;
                continue;
            }
            if (method_5065(arg0, var9)) {
                field_6326[var9]!.field_3991 = true;
            }
        }
    }
    arg0.method_315();
    if (var1 !== 0) {
        throw new Error('1158 ' + var1);
    }
    arg0.method_312();
    for (let var11 = 0; var11 < field_6329; var11++) {
        const var12 = field_6330[var11];
        if (!field_6326[var12]!.field_3990) {
            if (var1 > 0) {
                var1--;
                field_6326[var12]!.field_3991 = true;
                continue;
            }
            const var13 = arg0.method_313(1);
            if (var13 === 0) {
                var1 = method_5063(arg0);
                field_6326[var12]!.field_3991 = true;
                continue;
            }
            if (method_5065(arg0, var12)) {
                field_6326[var12]!.field_3991 = true;
            }
        }
    }
    arg0.method_315();
    if (var1 !== 0) {
        throw new Error('1159 ' + var1);
    }
    field_6327 = 0;
    field_6329 = 0;
    for (let var14 = 1; var14 < field_6325; var14++) {
        if (field_6326[var14]!.field_3991) {
            field_6326[var14]!.field_3990 = true;
        } else {
            field_6326[var14]!.field_3990 = false;
        }
        field_6326[var14]!.field_3991 = false;
        if (field_6326[var14]!.field_3987 !== undefined) {
            field_6328[field_6327++] = var14;
        } else {
            field_6330[field_6329++] = var14;
        }
    }
};

// 789 obf: bootstrap.bgz.E
const method_5063 = (arg0: Packet): number => {
    const var1 = arg0.method_313(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_313(5);
    } else if (var1 === 2) {
        var2 = arg0.method_313(8);
    } else {
        var2 = arg0.method_313(11);
    }

    return var2;
};

// 789 obf: bootstrap.bgz.r
const method_5064 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_6321.field_1706.method_2298();
    const var7 = arg0.method_313(1) === 1;
    if (var7) {
        field_6333[field_6332++] = arg1;
    }
    const var8 = arg0.method_313(2);
    const var9 = field_6326[arg1]!.field_3987;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_6321.method_1784().method_1712()) {
            throw new Error('1160 ');
        }
        field_6326[arg1]!.field_3987!.method_1758(field_6322);
        const var10 = field_6326[arg1]!.position;
        var10.x = Math.floor(field_6322.field_117[0] / MapConstants.field_113);
        var10.field_118 = Math.floor(field_6322.field_117[2] / MapConstants.field_113);
        (var10 as typeof var10 & { field_842: number }).field_842 = field_6326[arg1]!.field_1705;
        (field_6326[arg1]!.field_3987!.method_1266() as { method_1791: () => void }).method_1791();
        field_6326[arg1]!.field_3987!.method_135();
        field_6326[arg1]!.field_3987 = undefined;
        if (arg0.method_313(1) !== 0) {
            method_5065(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_313(3);
        const var12 = arg0.method_313(1) === 1;
        var9!.method_1759(field_6322);
        var1 = field_6322.field_117[0];
        var2 = field_6322.field_117[2];
        if (var12) {
            const var13 = arg0.method_313(2);
            if (var13 === 0) {
                var2 += MapConstants.field_101;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_101;
            } else if (var13 === 2) {
                var1 += MapConstants.field_101;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_101;
            }

            var1 = field_6322.field_117[0];
            var2 = field_6322.field_117[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_101;
            var2 -= MapConstants.field_101;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_101;
        } else if (var11 === 2) {
            var1 += MapConstants.field_101;
            var2 -= MapConstants.field_101;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_101;
        } else if (var11 === 4) {
            var1 += MapConstants.field_101;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_101;
            var2 += MapConstants.field_101;
        } else if (var11 === 6) {
            var2 += MapConstants.field_101;
        } else if (var11 === 7) {
            var1 += MapConstants.field_101;
            var2 += MapConstants.field_101;
        }

        var3 = CoordFine(field_6322.level, var1, var2);
        var9!.method_1731(var3, field_6326[arg1]!.field_1705);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_313(4);
        var9!.method_1759(field_6322);
        var1 = field_6322.field_117[0];
        var2 = field_6322.field_117[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_101 * 2;
            var2 -= MapConstants.field_101 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_101;
            var2 -= MapConstants.field_101 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_101 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_101;
            var2 -= MapConstants.field_101 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_101 * 2;
            var2 -= MapConstants.field_101 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_101 * 2;
            var2 -= MapConstants.field_101;
        } else if (var14 === 6) {
            var1 += MapConstants.field_101 * 2;
            var2 -= MapConstants.field_101;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_101 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_101 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_101 * 2;
            var2 += MapConstants.field_101;
        } else if (var14 === 10) {
            var1 += MapConstants.field_101 * 2;
            var2 += MapConstants.field_101;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_101 * 2;
            var2 += MapConstants.field_101 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_101;
            var2 += MapConstants.field_101 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_101 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_101;
            var2 += MapConstants.field_101 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_101 * 2;
            var2 += MapConstants.field_101 * 2;
        }

        var3 = CoordFine(field_6322.level, var1, var2);
        var9!.method_1731(var3, field_6326[arg1]!.field_1705);
        return;
    }
    const var15 = arg0.method_313(1);
    if (var15 === 0) {
        const var16 = arg0.method_313(15);
        var4 = (var16 >> 12) & 7;
        var5 = (var16 >> 10) & 3;
        let var17 = (var16 >> 5) & 31;
        if (var17 > 15) {
            var17 -= 32;
        }
        let var18 = var16 & 31;
        if (var18 > 15) {
            var18 -= 32;
        }
        var9!.method_1759(field_6322);
        var1 = field_6322.field_117[0] + var17 * MapConstants.field_101;
        var2 = field_6322.field_117[2] + var18 * MapConstants.field_101;
        var3 = CoordFine((field_6322.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_1426) {
            var9!.method_1768(var3, true);
        } else {
            field_6326[arg1]!.field_1705 = var4 - 1;
            var9!.method_1731(var3, field_6326[arg1]!.field_1705);
        }
        var9!.method_1394((field_6322.level + var5) & 3);
        return;
    }
    var4 = arg0.method_313(3);
    const var19 = arg0.method_313(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_101;
    const var21 = (var19 & 16383) * MapConstants.field_101;
    var9!.method_1759(field_6322);
    var1 = (field_6322.field_117[0] + var20) & (16384 * MapConstants.field_101 - 1);
    var2 = (field_6322.field_117[2] + var21) & (16384 * MapConstants.field_101 - 1);
    var3 = CoordFine((field_6322.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_1426) {
        var9!.method_1768(var3, true);
    } else {
        field_6326[arg1]!.field_1705 = var4 - 1;
        var9!.method_1731(var3, field_6326[arg1]!.field_1705);
    }
    var9!.method_1394((field_6322.level + var5) & 3);
};

// 789 obf: bootstrap.bgz.b
const method_5065 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_313(2);
    if (var5 === 0) {
        if (arg0.method_313(1) !== 0) {
            method_5065(arg0, arg1);
        }
        const var6 = arg0.method_313(6);
        const var7 = arg0.method_313(6);
        const var8 = arg0.method_313(1) === 1;
        if (var8) {
            field_6333[field_6332++] = arg1;
        }
        if (field_6326[arg1]!.field_3987 !== undefined) {
            throw new Error('1161 ');
        }
        const var9 = field_6326[arg1]!.position;
        const var10 = (var9.x << 6) + var6;
        const var11 = (var9.field_118 << 6) + var7;
        const var12 = new GraphNode();
        const var13 = (field_6326[arg1]!.field_3987 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_1481: {
                    // 789 obf: bootstrap._ckb
                    method_1784: () => { method_1712: () => number };
                    // 789 obf: bootstrap._cnp
                    field_1706: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var12,
            parent: null,
            world: null,
            level: var9.level,
            field_1481: field_6321,
            slotID: arg1
        }));
        var12.method_1951(var13);
        if (field_6326[arg1]!.field_3988 !== undefined && !(var13.method_1816 as ((arg0: {} | null) => boolean) & typeof var13.method_1816)(field_6326[arg1]!.field_3988)) {
            field_6331.push(arg1);
        }
        if (field_6326[arg1]!.field_3989 !== undefined) {
            (var13.method_1817 as ((arg0: {} | null) => void) & typeof var13.method_1817)(field_6326[arg1]!.field_3989);
        }
        (var13.method_1768 as ((arg0: CoordFine) => ReturnType<typeof var13.method_1768>) & typeof var13.method_1768)(
            CoordFine(
                field_6326[arg1]!.position.level,
                var10 * MapConstants.field_101 + (var13.method_1724() * MapConstants.field_101) / 2,
                var11 * MapConstants.field_101 + (var13.method_1724() * MapConstants.field_101) / 2
            )
        );
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_313(2);
        field_6326[arg1]!.position.level = (field_6326[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_313(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_6326[arg1]!.position.level + var1) & 3;
        var3 = field_6326[arg1]!.position.x & 255;
        var4 = field_6326[arg1]!.position.field_118 & 255;
        if (var15 == 0) {
            var3--;
            var4--;
        }
        if (var15 == 1) {
            var4--;
        }
        if (var15 == 2) {
            var3++;
            var4--;
        }
        if (var15 == 3) {
            var3--;
        }
        if (var15 == 4) {
            var3++;
        }
        if (var15 == 5) {
            var3--;
            var4++;
        }
        if (var15 == 6) {
            var4++;
        }
        if (var15 == 7) {
            var3++;
            var4++;
        }
        field_6326[arg1]!.position.level = var2;
        field_6326[arg1]!.position.x = var3;
        field_6326[arg1]!.position.field_118 = var4;
        return false;
    }
    const var16 = arg0.method_313(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_6326[arg1]!.position.level + var1) & 3;
    var3 = (field_6326[arg1]!.position.x + var18) & 255;
    var4 = (field_6326[arg1]!.position.field_118 + var19) & 255;
    field_6326[arg1]!.field_842 = var17 - 1;
    field_6326[arg1]!.position.level = var2;
    field_6326[arg1]!.position.x = var3;
    field_6326[arg1]!.position.field_118 = var4;
    return false;
};

// 789 obf: bootstrap.bgz.i
method_5055 = (arg0): void => {
    for (let var1 = 0; var1 < field_6332; var1++) {
        const var2 = field_6333[var1];
        const var3 = field_6326[var2]!.field_3987;
        const var4 = arg0.method_46();
        var3!.method_1729(arg0, var4);
    }
};

// 789 obf: bootstrap.bgz.f
method_5056 = (): void => {
    for (let var1 = 0; var1 < field_6331.length; var1++) {
        const var2 = field_6331[var1];
        if (var2 === undefined || field_6326[var2]!.field_3988 === undefined || field_6326[var2]!.field_3987 == undefined || (field_6326[var2]!.field_3987.method_1816 as (arg0: unknown) => boolean)(field_6326[var2]!.field_3988)) {
            field_6331.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
