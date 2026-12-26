import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 855 obf: bootstrap.xm.B
let method_4939: () => PlayerEntity | undefined;
// 855 obf: bootstrap.xm.r
let method_4940: (arg0: Packet) => void;
// 855 obf: bootstrap.xm.k
let method_4941: (arg0: Packet) => void;
// 855 obf: bootstrap.xm.g
let method_4942: () => void;

// 855 obf: bootstrap.xm.s
let field_6338: {
    // 855 obf: bootstrap._cka
    method_1149: () => { method_1153: () => number };
    // 855 obf: bootstrap._cnr
    field_2774: typeof MainLogicManager;
};
// 855 obf: bootstrap.xm.x
const field_6339 = CoordFine();

// 855 obf: bootstrap.xm.u
// 855 obf: bootstrap.xm
export class PlayerList {
    // 855 obf: bootstrap.xm.v
    static readonly #field_6340 = false;

    private constructor() {}

    // 855 obf: bootstrap.xm._qrl
    static readonly field_3700: number = 2048;

    // 855 obf: bootstrap.xm._qrm
    static method_3089(): number {
        return field_6344;
    }

    // 855 obf: bootstrap.xm._bg
    // 855 obf: bootstrap.xm.y
    static method_1(arg0: {
        // 855 obf: bootstrap._cka
        method_1149: () => { method_1153: () => number };
        // 855 obf: bootstrap._cnr
        field_2774: typeof MainLogicManager;
    }): void {
        field_6338 = arg0;
    }

    // 855 obf: bootstrap.xm._cag
    // 855 obf: bootstrap.xm.z
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_6344 = 0;
        for (let var1 = 0; var1 < field_6342; var1++) {
            if (field_6343[var1] !== undefined) {
                if (field_6343[var1]!.field_3701 !== undefined) {
                    const var2 = field_6343[var1]!.field_3701!.method_2286();
                    if (var2 !== null && var2 !== undefined) {
                        (var2 as typeof var2 & { method_93: () => void }).method_93();
                    }
                    field_6343[var1]!.field_3701!.method_93();
                }
                field_6343[var1] = undefined;
            }
        }
    }

    // 855 obf: bootstrap.xm._rw
    // 855 obf: bootstrap.xm.E
    static method_124(): void {
        if (field_6348.length > 0) {
            method_4942();
        }
        for (let var1 = 0; var1 < field_6344; var1++) {
            const var2 = field_6345[var1];
            const var3 = field_6343[var2]!.field_3701;
            if (var3 === undefined) {
                throw new Error('1525 ' + var2);
            }
            var3.method_3017();
            if (var3.method_1734()) {
                var3.method_3026();
            }
        }
    }

    // 855 obf: bootstrap.xm._iu
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6344; var1++) {
            const var2 = field_6345[var1];
            const var3 = field_6343[var2]!.field_3701;
            if (var3 === undefined) {
                throw new Error('1526 ' + var2);
            }
            var3.method_3017();
            var3.method_1712();
        }
    }

    // 855 obf: bootstrap.xm._qrn
    static method_2475(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6344; var1++) {
            const var2 = field_6345[var1];
            const var3 = field_6343[var2]!.field_3701;
            if (var3 === undefined) {
                throw new Error('1527 ' + var2);
            }
            arg0(var3);
        }
    }

    // 855 obf: bootstrap.xm._blk
    static getFirst(): PlayerEntity | undefined {
        field_6351 = 0;
        return method_4939();
    }

    // 855 obf: bootstrap.xm._blm
    static getNext(): PlayerEntity | undefined {
        if (field_6351 >= field_6344) {
            return undefined;
        }
        const var1 = field_6345[field_6351];
        const var2 = field_6343[var1]!.field_3701;
        if (var2 === undefined) {
            throw new Error('1528 ' + var1);
        }
        field_6351++;
        return var2;
    }

    // 855 obf: bootstrap.xm._qrp
    static method_1165(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_6344; var1++) {
            const var2 = field_6345[var1];
            const var3 = field_6343[var2]!.field_3701;
            if (var3 === undefined) {
                throw new Error('1529 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 855 obf: bootstrap.xm._ipy
    static method_1150(arg0: number): PlayerEntity | undefined {
        if (field_6343[arg0] !== undefined) {
            return field_6343[arg0].field_3701;
        } else {
            return undefined;
        }
    }

    // 855 obf: bootstrap.xm._qrr
    static method_3660(arg0: number): number {
        if (field_6343[arg0] !== undefined) {
            return field_6343[arg0].field_3257;
        } else {
            return -1;
        }
    }

    // 855 obf: bootstrap.xm._qrt
    static method_3661(arg0: number, arg1: number): void {
        if (field_6343[arg0] !== undefined) {
            field_6343[arg0].field_3257 = arg1;
        }
    }

    // 855 obf: bootstrap.xm._qrx
    static method_3087(arg0: number, arg1: unknown): void {
        if (field_6343[arg0] !== undefined) {
            field_6343[arg0].field_3702 = arg1;
        }
    }

    // 855 obf: bootstrap.xm._qsb
    static method_3086(arg0: number, arg1: unknown): void {
        if (field_6343[arg0] !== undefined) {
            field_6343[arg0].field_3703 = arg1;
        }
    }

    // 855 obf: bootstrap.xm._qsq
    // 855 obf: bootstrap.xm.m
    static method_3627(arg0: Packet, arg1?: unknown): void {
        arg0.method_668();
        const var1 = field_6338.method_1149().method_1153();
        const var2 = arg0.method_669(30);
        (field_6343[var1] as
            | {
                  field_3701: PlayerEntity | undefined;
                  field_3257: number;
                  field_3702: unknown;
                  field_3703: unknown;
                  position: CoordGrid;
                  field_3704: boolean;
                  field_3705: boolean;
                  field_950: number;
                  field_3283: number;
                  field_3706: number;
                  field_3707: number;
                  field_3708: boolean;
              }
            | {
                  position: CoordGrid;
                  field_3283: number;
                  field_3706: number;
                  field_3707: 0;
                  field_3708: false;
                  field_3705: false;
                  field_3704: false;
                  field_3257: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_3283: 0,
            field_3706: -1,
            field_3707: PlayerGroupMembershipStatus.field_3159,
            field_3708: false,
            field_3705: false,
            field_3704: false,
            field_3257: 0
        };
        {
            const var3 = new GraphNode();
            const var4 = (field_6343[var1]!.field_3701 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_3189: {
                        // 855 obf: bootstrap._cka
                        method_1149: () => { method_1153: () => number };
                        // 855 obf: bootstrap._cnr
                        field_2774: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var3,
                parent: null,
                world: null,
                level: field_6343[var1]!.position.level,
                field_3189: field_6338,
                slotID: var1
            }));
            (var4.method_3033 as ((arg0: CoordFine) => ReturnType<typeof var4.method_3033>) & typeof var4.method_3033)(
                CoordFine(
                    field_6343[var1]!.position.level,
                    field_6343[var1]!.position.x * MapConstants.field_1418 + (var4.method_1318() * MapConstants.field_1418) / 2,
                    field_6343[var1]!.position.field_1636 * MapConstants.field_1418 + (var4.method_1318() * MapConstants.field_1418) / 2
                )
            );
            var3.method_2190(var4);
        }
        field_6344 = 0;
        field_6345[field_6344++] = var1;
        field_6346 = 0;
        for (let var5 = 1; var5 < field_6342; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_669(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_6343[var5] as
                | {
                      field_3701: PlayerEntity | undefined;
                      field_3257: number;
                      field_3702: unknown;
                      field_3703: unknown;
                      position: CoordGrid;
                      field_3704: boolean;
                      field_3705: boolean;
                      field_950: number;
                      field_3283: number;
                      field_3706: number;
                      field_3707: number;
                      field_3708: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_3283: number;
                      field_3706: number;
                      field_3707: 0;
                      field_3708: false;
                      field_3705: false;
                      field_3704: false;
                      field_3257: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_3283: 0,
                field_3706: -1,
                field_3707: PlayerGroupMembershipStatus.field_3159,
                field_3708: false,
                field_3705: false,
                field_3704: false,
                field_3257: MoveSpeed.field_2496
            };
            field_6347[field_6346++] = var5;
        }
        arg0.method_671();
    }

    // 855 obf: bootstrap.xm._qss
    // 855 obf: bootstrap.xm.j
    static method_3581(arg0: Packet, arg1: unknown): void {
        field_6349 = 0;
        method_4940(arg0);
        method_4941(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1530 ' + arg0.getPos() + '1530 ' + arg1);
        }
    }
}

// 855 obf: bootstrap.xm.b
const field_6342 = PlayerList.field_3700;
// 855 obf: bootstrap.xm.D
const field_6343 = new Array<
    | {
          field_3701: PlayerEntity | undefined;
          field_3257: number;
          field_3702: unknown;
          field_3703: unknown;
          position: CoordGrid;
          field_3704: boolean;
          field_3705: boolean;
          field_950: number;
          field_3283: number;
          field_3706: number;
          field_3707: number;
          field_3708: boolean;
      }
    | undefined
>(field_6342);
// 855 obf: bootstrap.xm.e
let field_6344 = 0;

// 855 obf: bootstrap.xm.h
const field_6345 = new Array<number>(field_6342);
// 855 obf: bootstrap.xm.d
let field_6346 = 0;
// 855 obf: bootstrap.xm.i
const field_6347 = new Array<number>(field_6342);
// 855 obf: bootstrap.xm.c
const field_6348 = new Array<number>(0);
// 855 obf: bootstrap.xm.o
let field_6349 = 0;
// 855 obf: bootstrap.xm.t
const field_6350 = new Array<number>(field_6342);
// 855 obf: bootstrap.xm.n
let field_6351 = 0;

// 855 obf: bootstrap.xm.F
const method_4946 = PlayerList.getFirst;

// 855 obf: bootstrap.xm.B
method_4939 = PlayerList.getNext;

// 855 obf: bootstrap.xm.r
method_4940 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_668();
    for (let var2 = 0; var2 < field_6344; var2++) {
        const var3 = field_6345[var2];
        if (!field_6343[var3]!.field_3704) {
            if (var1 > 0) {
                var1--;
                field_6343[var3]!.field_3705 = true;
                continue;
            }
            const var4 = arg0.method_669(1);
            if (var4 === 0) {
                var1 = method_4949(arg0);
                field_6343[var3]!.field_3705 = true;
                continue;
            }
            method_4950(arg0, var3);
        }
    }
    arg0.method_671();
    if (var1 !== 0) {
        throw new Error('1531 ' + var1);
    }
    arg0.method_668();
    for (let var5 = 0; var5 < field_6344; var5++) {
        const var6 = field_6345[var5];
        if (field_6343[var6]!.field_3704) {
            if (var1 > 0) {
                var1--;
                field_6343[var6]!.field_3705 = true;
                continue;
            }
            const var7 = arg0.method_669(1);
            if (var7 === 0) {
                var1 = method_4949(arg0);
                field_6343[var6]!.field_3705 = true;
                continue;
            }
            method_4950(arg0, var6);
        }
    }
    arg0.method_671();
    if (var1 !== 0) {
        throw new Error('1532 ' + var1);
    }
    arg0.method_668();
    for (let var8 = 0; var8 < field_6346; var8++) {
        const var9 = field_6347[var8];
        if (field_6343[var9]!.field_3704) {
            if (var1 > 0) {
                var1--;
                field_6343[var9]!.field_3705 = true;
                continue;
            }
            const var10 = arg0.method_669(1);
            if (var10 === 0) {
                var1 = method_4949(arg0);
                field_6343[var9]!.field_3705 = true;
                continue;
            }
            if (method_4951(arg0, var9)) {
                field_6343[var9]!.field_3705 = true;
            }
        }
    }
    arg0.method_671();
    if (var1 !== 0) {
        throw new Error('1533 ' + var1);
    }
    arg0.method_668();
    for (let var11 = 0; var11 < field_6346; var11++) {
        const var12 = field_6347[var11];
        if (!field_6343[var12]!.field_3704) {
            if (var1 > 0) {
                var1--;
                field_6343[var12]!.field_3705 = true;
                continue;
            }
            const var13 = arg0.method_669(1);
            if (var13 === 0) {
                var1 = method_4949(arg0);
                field_6343[var12]!.field_3705 = true;
                continue;
            }
            if (method_4951(arg0, var12)) {
                field_6343[var12]!.field_3705 = true;
            }
        }
    }
    arg0.method_671();
    if (var1 !== 0) {
        throw new Error('1534 ' + var1);
    }
    field_6344 = 0;
    field_6346 = 0;
    for (let var14 = 1; var14 < field_6342; var14++) {
        if (field_6343[var14]!.field_3705) {
            field_6343[var14]!.field_3704 = true;
        } else {
            field_6343[var14]!.field_3704 = false;
        }
        field_6343[var14]!.field_3705 = false;
        if (field_6343[var14]!.field_3701 !== undefined) {
            field_6345[field_6344++] = var14;
        } else {
            field_6347[field_6346++] = var14;
        }
    }
};

// 855 obf: bootstrap.xm.G
const method_4949 = (arg0: Packet): number => {
    const var1 = arg0.method_669(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_669(5);
    } else if (var1 === 2) {
        var2 = arg0.method_669(8);
    } else {
        var2 = arg0.method_669(11);
    }

    return var2;
};

// 855 obf: bootstrap.xm.q
const method_4950 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_6338.field_2774.method_2400();
    const var7 = arg0.method_669(1) === 1;
    if (var7) {
        field_6350[field_6349++] = arg1;
    }
    const var8 = arg0.method_669(2);
    const var9 = field_6343[arg1]!.field_3701;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_6338.method_1149().method_1153()) {
            throw new Error('1535 ');
        }
        field_6343[arg1]!.field_3701!.method_2215(field_6339);
        const var10 = field_6343[arg1]!.position;
        var10.x = Math.floor(field_6339.field_1638[0] / MapConstants.field_1430);
        var10.field_1636 = Math.floor(field_6339.field_1638[2] / MapConstants.field_1430);
        (var10 as typeof var10 & { field_950: number }).field_950 = field_6343[arg1]!.field_3257;
        (field_6343[arg1]!.field_3701!.method_1336() as { method_2192: () => void }).method_2192();
        field_6343[arg1]!.field_3701!.method_93();
        field_6343[arg1]!.field_3701 = undefined;
        if (arg0.method_669(1) !== 0) {
            method_4951(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_669(3);
        const var12 = arg0.method_669(1) === 1;
        var9!.method_3023(field_6339);
        var1 = field_6339.field_1638[0];
        var2 = field_6339.field_1638[2];
        if (var12) {
            const var13 = arg0.method_669(2);
            if (var13 === 0) {
                var2 += MapConstants.field_1418;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_1418;
            } else if (var13 === 2) {
                var1 += MapConstants.field_1418;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_1418;
            }

            var1 = field_6339.field_1638[0];
            var2 = field_6339.field_1638[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_1418;
            var2 -= MapConstants.field_1418;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_1418;
        } else if (var11 === 2) {
            var1 += MapConstants.field_1418;
            var2 -= MapConstants.field_1418;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_1418;
        } else if (var11 === 4) {
            var1 += MapConstants.field_1418;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_1418;
            var2 += MapConstants.field_1418;
        } else if (var11 === 6) {
            var2 += MapConstants.field_1418;
        } else if (var11 === 7) {
            var1 += MapConstants.field_1418;
            var2 += MapConstants.field_1418;
        }

        var3 = CoordFine(field_6339.level, var1, var2);
        var9!.method_3000(var3, field_6343[arg1]!.field_3257);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_669(4);
        var9!.method_3023(field_6339);
        var1 = field_6339.field_1638[0];
        var2 = field_6339.field_1638[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_1418 * 2;
            var2 -= MapConstants.field_1418 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_1418;
            var2 -= MapConstants.field_1418 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_1418 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_1418;
            var2 -= MapConstants.field_1418 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_1418 * 2;
            var2 -= MapConstants.field_1418 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_1418 * 2;
            var2 -= MapConstants.field_1418;
        } else if (var14 === 6) {
            var1 += MapConstants.field_1418 * 2;
            var2 -= MapConstants.field_1418;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_1418 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_1418 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_1418 * 2;
            var2 += MapConstants.field_1418;
        } else if (var14 === 10) {
            var1 += MapConstants.field_1418 * 2;
            var2 += MapConstants.field_1418;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_1418 * 2;
            var2 += MapConstants.field_1418 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_1418;
            var2 += MapConstants.field_1418 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_1418 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_1418;
            var2 += MapConstants.field_1418 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_1418 * 2;
            var2 += MapConstants.field_1418 * 2;
        }

        var3 = CoordFine(field_6339.level, var1, var2);
        var9!.method_3000(var3, field_6343[arg1]!.field_3257);
        return;
    }
    const var15 = arg0.method_669(1);
    if (var15 === 0) {
        const var16 = arg0.method_669(15);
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
        var9!.method_3023(field_6339);
        var1 = field_6339.field_1638[0] + var17 * MapConstants.field_1418;
        var2 = field_6339.field_1638[2] + var18 * MapConstants.field_1418;
        var3 = CoordFine((field_6339.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_2499) {
            var9!.method_3033(var3, true);
        } else {
            field_6343[arg1]!.field_3257 = var4 - 1;
            var9!.method_3000(var3, field_6343[arg1]!.field_3257);
        }
        var9!.method_1811((field_6339.level + var5) & 3);
        return;
    }
    var4 = arg0.method_669(3);
    const var19 = arg0.method_669(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_1418;
    const var21 = (var19 & 16383) * MapConstants.field_1418;
    var9!.method_3023(field_6339);
    var1 = (field_6339.field_1638[0] + var20) & (16384 * MapConstants.field_1418 - 1);
    var2 = (field_6339.field_1638[2] + var21) & (16384 * MapConstants.field_1418 - 1);
    var3 = CoordFine((field_6339.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_2499) {
        var9!.method_3033(var3, true);
    } else {
        field_6343[arg1]!.field_3257 = var4 - 1;
        var9!.method_3000(var3, field_6343[arg1]!.field_3257);
    }
    var9!.method_1811((field_6339.level + var5) & 3);
};

// 855 obf: bootstrap.xm.a
const method_4951 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_669(2);
    if (var5 === 0) {
        if (arg0.method_669(1) !== 0) {
            method_4951(arg0, arg1);
        }
        const var6 = arg0.method_669(6);
        const var7 = arg0.method_669(6);
        const var8 = arg0.method_669(1) === 1;
        if (var8) {
            field_6350[field_6349++] = arg1;
        }
        if (field_6343[arg1]!.field_3701 !== undefined) {
            throw new Error('1536 ');
        }
        {
            const var9 = field_6343[arg1]!.position;
            const var10 = (var9.x << 6) + var6;
            const var11 = (var9.field_1636 << 6) + var7;
            const var12 = new GraphNode();
            const var13 = (field_6343[arg1]!.field_3701 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_3189: {
                        // 855 obf: bootstrap._cka
                        method_1149: () => { method_1153: () => number };
                        // 855 obf: bootstrap._cnr
                        field_2774: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var12,
                parent: null,
                world: null,
                level: var9.level,
                field_3189: field_6338,
                slotID: arg1
            }));
            var12.method_2190(var13);
            if (field_6343[arg1]!.field_3702 !== undefined && !(var13.method_3078 as ((arg0: {} | null) => boolean) & typeof var13.method_3078)(field_6343[arg1]!.field_3702)) {
                field_6348.push(arg1);
            }
            if (field_6343[arg1]!.field_3703 !== undefined) {
                (var13.method_3079 as ((arg0: {} | null) => void) & typeof var13.method_3079)(field_6343[arg1]!.field_3703);
            }
            (var13.method_3033 as ((arg0: CoordFine) => ReturnType<typeof var13.method_3033>) & typeof var13.method_3033)(
                CoordFine(
                    field_6343[arg1]!.position.level,
                    var10 * MapConstants.field_1418 + (var13.method_1318() * MapConstants.field_1418) / 2,
                    var11 * MapConstants.field_1418 + (var13.method_1318() * MapConstants.field_1418) / 2
                )
            );
        }
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_669(2);
        field_6343[arg1]!.position.level = (field_6343[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_669(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_6343[arg1]!.position.level + var1) & 3;
        var3 = field_6343[arg1]!.position.x & 255;
        var4 = field_6343[arg1]!.position.field_1636 & 255;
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
        field_6343[arg1]!.position.level = var2;
        field_6343[arg1]!.position.x = var3;
        field_6343[arg1]!.position.field_1636 = var4;
        return false;
    }
    const var16 = arg0.method_669(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_6343[arg1]!.position.level + var1) & 3;
    var3 = (field_6343[arg1]!.position.x + var18) & 255;
    var4 = (field_6343[arg1]!.position.field_1636 + var19) & 255;
    field_6343[arg1]!.field_950 = var17 - 1;
    field_6343[arg1]!.position.level = var2;
    field_6343[arg1]!.position.x = var3;
    field_6343[arg1]!.position.field_1636 = var4;
    return false;
};

// 855 obf: bootstrap.xm.k
method_4941 = (arg0): void => {
    for (let var1 = 0; var1 < field_6349; var1++) {
        const var2 = field_6350[var1];
        const var3 = field_6343[var2]!.field_3701;
        const var4 = arg0.method_142();
        var3!.method_2998(arg0, var4);
    }
};

// 855 obf: bootstrap.xm.g
method_4942 = (): void => {
    for (let var1 = 0; var1 < field_6348.length; var1++) {
        const var2 = field_6348[var1];
        if (var2 === undefined || field_6343[var2]!.field_3702 === undefined || field_6343[var2]!.field_3701 == undefined || (field_6343[var2]!.field_3701.method_3078 as (arg0: unknown) => boolean)(field_6343[var2]!.field_3702)) {
            field_6348.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
