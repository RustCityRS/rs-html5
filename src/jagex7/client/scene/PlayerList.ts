import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 854 obf: bootstrap.bff.v
let method_5399: () => PlayerEntity | undefined;
// 854 obf: bootstrap.bff.u
let method_5400: (arg0: Packet) => void;
// 854 obf: bootstrap.bff.m
let method_5401: (arg0: Packet) => void;
// 854 obf: bootstrap.bff.i
let method_5402: () => void;

// 854 obf: bootstrap.bff.s
let field_7043: {
    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2312: () => number };
    // 854 obf: bootstrap._coq
    field_2582: typeof MainLogicManager;
};
// 854 obf: bootstrap.bff.A
const field_7044 = CoordFine();

// 854 obf: bootstrap.bff.y
// 854 obf: bootstrap.bff
export class PlayerList {
    // 854 obf: bootstrap.bff.z
    static readonly #field_7045 = false;

    private constructor() {}

    // 854 obf: bootstrap.bff._qrq
    static readonly field_4214: number = 2048;

    // 854 obf: bootstrap.bff._qrr
    static method_3897(): number {
        return field_7049;
    }

    // 854 obf: bootstrap.bff._bg
    // 854 obf: bootstrap.bff.B
    static method_1(arg0: {
        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2312: () => number };
        // 854 obf: bootstrap._coq
        field_2582: typeof MainLogicManager;
    }): void {
        field_7043 = arg0;
    }

    // 854 obf: bootstrap.bff._cau
    // 854 obf: bootstrap.bff.q
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_7049 = 0;
        for (let var1 = 0; var1 < field_7047; var1++) {
            if (field_7048[var1] !== undefined) {
                if (field_7048[var1]!.field_4215 !== undefined) {
                    const var2 = field_7048[var1]!.field_4215!.method_3098();
                    if (var2 !== null && var2 !== undefined) {
                        (var2 as typeof var2 & { method_302: () => void }).method_302();
                    }
                    field_7048[var1]!.field_4215!.method_302();
                }
                field_7048[var1] = undefined;
            }
        }
    }

    // 854 obf: bootstrap.bff._rz
    // 854 obf: bootstrap.bff.D
    static method_291(): void {
        if (field_7053.length > 0) {
            method_5402();
        }
        for (let var1 = 0; var1 < field_7049; var1++) {
            const var2 = field_7050[var1];
            const var3 = field_7048[var2]!.field_4215;
            if (var3 === undefined) {
                throw new Error('1734 ' + var2);
            }
            var3.method_3841();
            if (var3.method_1580()) {
                var3.method_3850();
            }
        }
    }

    // 854 obf: bootstrap.bff._jg
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_7049; var1++) {
            const var2 = field_7050[var1];
            const var3 = field_7048[var2]!.field_4215;
            if (var3 === undefined) {
                throw new Error('1735 ' + var2);
            }
            var3.method_3841();
            var3.method_1616();
        }
    }

    // 854 obf: bootstrap.bff._qrt
    static method_2120(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_7049; var1++) {
            const var2 = field_7050[var1];
            const var3 = field_7048[var2]!.field_4215;
            if (var3 === undefined) {
                throw new Error('1736 ' + var2);
            }
            arg0(var3);
        }
    }

    // 854 obf: bootstrap.bff._blp
    static method_517(): PlayerEntity | undefined {
        field_7056 = 0;
        return method_5399();
    }

    // 854 obf: bootstrap.bff._blr
    static method_518(): PlayerEntity | undefined {
        if (field_7056 >= field_7049) {
            return undefined;
        }
        const var1 = field_7050[field_7056];
        const var2 = field_7048[var1]!.field_4215;
        if (var2 === undefined) {
            throw new Error('1737 ' + var1);
        }
        field_7056++;
        return var2;
    }

    // 854 obf: bootstrap.bff._qrv
    static method_3263(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_7049; var1++) {
            const var2 = field_7050[var1];
            const var3 = field_7048[var2]!.field_4215;
            if (var3 === undefined) {
                throw new Error('1738 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 854 obf: bootstrap.bff._ipv
    static method_2315(arg0: number): PlayerEntity | undefined {
        if (field_7048[arg0] !== undefined) {
            return field_7048[arg0].field_4215;
        } else {
            return undefined;
        }
    }

    // 854 obf: bootstrap.bff._qrx
    static method_4015(arg0: number): number {
        if (field_7048[arg0] !== undefined) {
            return field_7048[arg0].field_4001;
        } else {
            return -1;
        }
    }

    // 854 obf: bootstrap.bff._qry
    static method_4016(arg0: number, arg1: number): void {
        if (field_7048[arg0] !== undefined) {
            field_7048[arg0].field_4001 = arg1;
        }
    }

    // 854 obf: bootstrap.bff._qsc
    static method_3896(arg0: number, arg1: unknown): void {
        if (field_7048[arg0] !== undefined) {
            field_7048[arg0].field_4216 = arg1;
        }
    }

    // 854 obf: bootstrap.bff._qsg
    static method_3895(arg0: number, arg1: unknown): void {
        if (field_7048[arg0] !== undefined) {
            field_7048[arg0].field_4217 = arg1;
        }
    }

    // 854 obf: bootstrap.bff._qsv
    // 854 obf: bootstrap.bff.g
    static method_3454(arg0: Packet, arg1?: unknown): void {
        arg0.method_181();
        const var1 = field_7043.method_2311().method_2312();
        const var2 = arg0.method_182(30);
        (field_7048[var1] as
            | {
                  field_4215: PlayerEntity | undefined;
                  field_4001: number;
                  field_4216: unknown;
                  field_4217: unknown;
                  position: CoordGrid;
                  field_4218: boolean;
                  field_4219: boolean;
                  field_865: number;
                  field_4025: number;
                  field_4220: number;
                  field_4221: number;
                  field_4222: boolean;
              }
            | {
                  position: CoordGrid;
                  field_4025: number;
                  field_4220: number;
                  field_4221: 0;
                  field_4222: false;
                  field_4219: false;
                  field_4218: false;
                  field_4001: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_4025: 0,
            field_4220: -1,
            field_4221: PlayerGroupMembershipStatus.field_2326,
            field_4222: false,
            field_4219: false,
            field_4218: false,
            field_4001: 0
        };
        {
            const var3 = new GraphNode();
            const var4 = (field_7048[var1]!.field_4215 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2833: {
                        // 854 obf: bootstrap._ckq
                        method_2311: () => { method_2312: () => number };
                        // 854 obf: bootstrap._coq
                        field_2582: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var3,
                parent: null,
                world: null,
                level: field_7048[var1]!.position.level,
                field_2833: field_7043,
                slotID: var1
            }));
            (var4.method_3857 as ((arg0: CoordFine) => ReturnType<typeof var4.method_3857>) & typeof var4.method_3857)(
                CoordFine(
                    field_7048[var1]!.position.level,
                    field_7048[var1]!.position.x * MapConstants.field_982 + (var4.method_2043() * MapConstants.field_982) / 2,
                    field_7048[var1]!.position.field_948 * MapConstants.field_982 + (var4.method_2043() * MapConstants.field_982) / 2
                )
            );
            var3.method_1761(var4);
        }
        field_7049 = 0;
        field_7050[field_7049++] = var1;
        field_7051 = 0;
        for (let var5 = 1; var5 < field_7047; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_182(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_7048[var5] as
                | {
                      field_4215: PlayerEntity | undefined;
                      field_4001: number;
                      field_4216: unknown;
                      field_4217: unknown;
                      position: CoordGrid;
                      field_4218: boolean;
                      field_4219: boolean;
                      field_865: number;
                      field_4025: number;
                      field_4220: number;
                      field_4221: number;
                      field_4222: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_4025: number;
                      field_4220: number;
                      field_4221: 0;
                      field_4222: false;
                      field_4219: false;
                      field_4218: false;
                      field_4001: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_4025: 0,
                field_4220: -1,
                field_4221: PlayerGroupMembershipStatus.field_2326,
                field_4222: false,
                field_4219: false,
                field_4218: false,
                field_4001: MoveSpeed.field_2202
            };
            field_7052[field_7051++] = var5;
        }
        arg0.method_184();
    }

    // 854 obf: bootstrap.bff._qsw
    // 854 obf: bootstrap.bff.d
    static method_3967(arg0: Packet, arg1: unknown): void {
        field_7054 = 0;
        method_5400(arg0);
        method_5401(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1739 ' + arg0.getPos() + '1739 ' + arg1);
        }
    }
}

// 854 obf: bootstrap.bff.a
const field_7047 = PlayerList.field_4214;
// 854 obf: bootstrap.bff.E
const field_7048 = new Array<
    | {
          field_4215: PlayerEntity | undefined;
          field_4001: number;
          field_4216: unknown;
          field_4217: unknown;
          position: CoordGrid;
          field_4218: boolean;
          field_4219: boolean;
          field_865: number;
          field_4025: number;
          field_4220: number;
          field_4221: number;
          field_4222: boolean;
      }
    | undefined
>(field_7047);
// 854 obf: bootstrap.bff.h
let field_7049 = 0;

// 854 obf: bootstrap.bff.j
const field_7050 = new Array<number>(field_7047);
// 854 obf: bootstrap.bff.e
let field_7051 = 0;
// 854 obf: bootstrap.bff.k
const field_7052 = new Array<number>(field_7047);
// 854 obf: bootstrap.bff.c
const field_7053 = new Array<number>(0);
// 854 obf: bootstrap.bff.r
let field_7054 = 0;
// 854 obf: bootstrap.bff.x
const field_7055 = new Array<number>(field_7047);
// 854 obf: bootstrap.bff.n
let field_7056 = 0;

// 854 obf: bootstrap.bff.C
const method_5406 = PlayerList.method_517;

// 854 obf: bootstrap.bff.v
method_5399 = PlayerList.method_518;

// 854 obf: bootstrap.bff.u
method_5400 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_181();
    for (let var2 = 0; var2 < field_7049; var2++) {
        const var3 = field_7050[var2];
        if (!field_7048[var3]!.field_4218) {
            if (var1 > 0) {
                var1--;
                field_7048[var3]!.field_4219 = true;
                continue;
            }
            const var4 = arg0.method_182(1);
            if (var4 === 0) {
                var1 = method_5409(arg0);
                field_7048[var3]!.field_4219 = true;
                continue;
            }
            method_5410(arg0, var3);
        }
    }
    arg0.method_184();
    if (var1 !== 0) {
        throw new Error('1740 ' + var1);
    }
    arg0.method_181();
    for (let var5 = 0; var5 < field_7049; var5++) {
        const var6 = field_7050[var5];
        if (field_7048[var6]!.field_4218) {
            if (var1 > 0) {
                var1--;
                field_7048[var6]!.field_4219 = true;
                continue;
            }
            const var7 = arg0.method_182(1);
            if (var7 === 0) {
                var1 = method_5409(arg0);
                field_7048[var6]!.field_4219 = true;
                continue;
            }
            method_5410(arg0, var6);
        }
    }
    arg0.method_184();
    if (var1 !== 0) {
        throw new Error('1741 ' + var1);
    }
    arg0.method_181();
    for (let var8 = 0; var8 < field_7051; var8++) {
        const var9 = field_7052[var8];
        if (field_7048[var9]!.field_4218) {
            if (var1 > 0) {
                var1--;
                field_7048[var9]!.field_4219 = true;
                continue;
            }
            const var10 = arg0.method_182(1);
            if (var10 === 0) {
                var1 = method_5409(arg0);
                field_7048[var9]!.field_4219 = true;
                continue;
            }
            if (method_5411(arg0, var9)) {
                field_7048[var9]!.field_4219 = true;
            }
        }
    }
    arg0.method_184();
    if (var1 !== 0) {
        throw new Error('1742 ' + var1);
    }
    arg0.method_181();
    for (let var11 = 0; var11 < field_7051; var11++) {
        const var12 = field_7052[var11];
        if (!field_7048[var12]!.field_4218) {
            if (var1 > 0) {
                var1--;
                field_7048[var12]!.field_4219 = true;
                continue;
            }
            const var13 = arg0.method_182(1);
            if (var13 === 0) {
                var1 = method_5409(arg0);
                field_7048[var12]!.field_4219 = true;
                continue;
            }
            if (method_5411(arg0, var12)) {
                field_7048[var12]!.field_4219 = true;
            }
        }
    }
    arg0.method_184();
    if (var1 !== 0) {
        throw new Error('1743 ' + var1);
    }
    field_7049 = 0;
    field_7051 = 0;
    for (let var14 = 1; var14 < field_7047; var14++) {
        if (field_7048[var14]!.field_4219) {
            field_7048[var14]!.field_4218 = true;
        } else {
            field_7048[var14]!.field_4218 = false;
        }
        field_7048[var14]!.field_4219 = false;
        if (field_7048[var14]!.field_4215 !== undefined) {
            field_7050[field_7049++] = var14;
        } else {
            field_7052[field_7051++] = var14;
        }
    }
};

// 854 obf: bootstrap.bff.G
const method_5409 = (arg0: Packet): number => {
    const var1 = arg0.method_182(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_182(5);
    } else if (var1 === 2) {
        var2 = arg0.method_182(8);
    } else {
        var2 = arg0.method_182(11);
    }

    return var2;
};

// 854 obf: bootstrap.bff.t
const method_5410 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_7043.field_2582.method_2302();
    const var7 = arg0.method_182(1) === 1;
    if (var7) {
        field_7055[field_7054++] = arg1;
    }
    const var8 = arg0.method_182(2);
    const var9 = field_7048[arg1]!.field_4215;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_7043.method_2311().method_2312()) {
            throw new Error('1744 ');
        }
        field_7048[arg1]!.field_4215!.method_2402(field_7044);
        const var10 = field_7048[arg1]!.position;
        var10.x = Math.floor(field_7044.field_1468[0] / MapConstants.field_994);
        var10.field_948 = Math.floor(field_7044.field_1468[2] / MapConstants.field_994);
        (var10 as typeof var10 & { field_865: number }).field_865 = field_7048[arg1]!.field_4001;
        (field_7048[arg1]!.field_4215!.method_1079() as { method_1764: () => void }).method_1764();
        field_7048[arg1]!.field_4215!.method_302();
        field_7048[arg1]!.field_4215 = undefined;
        if (arg0.method_182(1) !== 0) {
            method_5411(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_182(3);
        const var12 = arg0.method_182(1) === 1;
        var9!.method_3847(field_7044);
        var1 = field_7044.field_1468[0];
        var2 = field_7044.field_1468[2];
        if (var12) {
            const var13 = arg0.method_182(2);
            if (var13 === 0) {
                var2 += MapConstants.field_982;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_982;
            } else if (var13 === 2) {
                var1 += MapConstants.field_982;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_982;
            }

            var1 = field_7044.field_1468[0];
            var2 = field_7044.field_1468[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_982;
            var2 -= MapConstants.field_982;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_982;
        } else if (var11 === 2) {
            var1 += MapConstants.field_982;
            var2 -= MapConstants.field_982;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_982;
        } else if (var11 === 4) {
            var1 += MapConstants.field_982;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_982;
            var2 += MapConstants.field_982;
        } else if (var11 === 6) {
            var2 += MapConstants.field_982;
        } else if (var11 === 7) {
            var1 += MapConstants.field_982;
            var2 += MapConstants.field_982;
        }

        var3 = CoordFine(field_7044.level, var1, var2);
        var9!.method_3828(var3, field_7048[arg1]!.field_4001);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_182(4);
        var9!.method_3847(field_7044);
        var1 = field_7044.field_1468[0];
        var2 = field_7044.field_1468[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_982 * 2;
            var2 -= MapConstants.field_982 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_982;
            var2 -= MapConstants.field_982 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_982 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_982;
            var2 -= MapConstants.field_982 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_982 * 2;
            var2 -= MapConstants.field_982 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_982 * 2;
            var2 -= MapConstants.field_982;
        } else if (var14 === 6) {
            var1 += MapConstants.field_982 * 2;
            var2 -= MapConstants.field_982;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_982 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_982 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_982 * 2;
            var2 += MapConstants.field_982;
        } else if (var14 === 10) {
            var1 += MapConstants.field_982 * 2;
            var2 += MapConstants.field_982;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_982 * 2;
            var2 += MapConstants.field_982 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_982;
            var2 += MapConstants.field_982 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_982 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_982;
            var2 += MapConstants.field_982 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_982 * 2;
            var2 += MapConstants.field_982 * 2;
        }

        var3 = CoordFine(field_7044.level, var1, var2);
        var9!.method_3828(var3, field_7048[arg1]!.field_4001);
        return;
    }
    const var15 = arg0.method_182(1);
    if (var15 === 0) {
        const var16 = arg0.method_182(15);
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
        var9!.method_3847(field_7044);
        var1 = field_7044.field_1468[0] + var17 * MapConstants.field_982;
        var2 = field_7044.field_1468[2] + var18 * MapConstants.field_982;
        var3 = CoordFine((field_7044.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_2206) {
            var9!.method_3857(var3, true);
        } else {
            field_7048[arg1]!.field_4001 = var4 - 1;
            var9!.method_3828(var3, field_7048[arg1]!.field_4001);
        }
        var9!.method_1447((field_7044.level + var5) & 3);
        return;
    }
    var4 = arg0.method_182(3);
    const var19 = arg0.method_182(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_982;
    const var21 = (var19 & 16383) * MapConstants.field_982;
    var9!.method_3847(field_7044);
    var1 = (field_7044.field_1468[0] + var20) & (16384 * MapConstants.field_982 - 1);
    var2 = (field_7044.field_1468[2] + var21) & (16384 * MapConstants.field_982 - 1);
    var3 = CoordFine((field_7044.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_2206) {
        var9!.method_3857(var3, true);
    } else {
        field_7048[arg1]!.field_4001 = var4 - 1;
        var9!.method_3828(var3, field_7048[arg1]!.field_4001);
    }
    var9!.method_1447((field_7044.level + var5) & 3);
};

// 854 obf: bootstrap.bff.b
const method_5411 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_182(2);
    if (var5 === 0) {
        if (arg0.method_182(1) !== 0) {
            method_5411(arg0, arg1);
        }
        const var6 = arg0.method_182(6);
        const var7 = arg0.method_182(6);
        const var8 = arg0.method_182(1) === 1;
        if (var8) {
            field_7055[field_7054++] = arg1;
        }
        if (field_7048[arg1]!.field_4215 !== undefined) {
            throw new Error('1745 ');
        }
        {
            const var9 = field_7048[arg1]!.position;
            const var10 = (var9.x << 6) + var6;
            const var11 = (var9.field_948 << 6) + var7;
            const var12 = new GraphNode();
            const var13 = (field_7048[arg1]!.field_4215 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2833: {
                        // 854 obf: bootstrap._ckq
                        method_2311: () => { method_2312: () => number };
                        // 854 obf: bootstrap._coq
                        field_2582: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var12,
                parent: null,
                world: null,
                level: var9.level,
                field_2833: field_7043,
                slotID: arg1
            }));
            var12.method_1761(var13);
            if (field_7048[arg1]!.field_4216 !== undefined && !(var13.method_3894 as ((arg0: {} | null) => boolean) & typeof var13.method_3894)(field_7048[arg1]!.field_4216)) {
                field_7053.push(arg1);
            }
            if (field_7048[arg1]!.field_4217 !== undefined) {
                (var13.method_3875 as ((arg0: {} | null) => void) & typeof var13.method_3875)(field_7048[arg1]!.field_4217);
            }
            (var13.method_3857 as ((arg0: CoordFine) => ReturnType<typeof var13.method_3857>) & typeof var13.method_3857)(
                CoordFine(
                    field_7048[arg1]!.position.level,
                    var10 * MapConstants.field_982 + (var13.method_2043() * MapConstants.field_982) / 2,
                    var11 * MapConstants.field_982 + (var13.method_2043() * MapConstants.field_982) / 2
                )
            );
        }
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_182(2);
        field_7048[arg1]!.position.level = (field_7048[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_182(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_7048[arg1]!.position.level + var1) & 3;
        var3 = field_7048[arg1]!.position.x & 255;
        var4 = field_7048[arg1]!.position.field_948 & 255;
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
        field_7048[arg1]!.position.level = var2;
        field_7048[arg1]!.position.x = var3;
        field_7048[arg1]!.position.field_948 = var4;
        return false;
    }
    const var16 = arg0.method_182(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_7048[arg1]!.position.level + var1) & 3;
    var3 = (field_7048[arg1]!.position.x + var18) & 255;
    var4 = (field_7048[arg1]!.position.field_948 + var19) & 255;
    field_7048[arg1]!.field_865 = var17 - 1;
    field_7048[arg1]!.position.level = var2;
    field_7048[arg1]!.position.x = var3;
    field_7048[arg1]!.position.field_948 = var4;
    return false;
};

// 854 obf: bootstrap.bff.m
method_5401 = (arg0): void => {
    for (let var1 = 0; var1 < field_7054; var1++) {
        const var2 = field_7055[var1];
        const var3 = field_7048[var2]!.field_4215;
        const var4 = arg0.method_112();
        var3!.method_3826(arg0, var4);
    }
};

// 854 obf: bootstrap.bff.i
method_5402 = (): void => {
    for (let var1 = 0; var1 < field_7053.length; var1++) {
        const var2 = field_7053[var1];
        if (var2 === undefined || field_7048[var2]!.field_4216 === undefined || field_7048[var2]!.field_4215 == undefined || (field_7048[var2]!.field_4215.method_3894 as (arg0: unknown) => boolean)(field_7048[var2]!.field_4216)) {
            field_7053.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
