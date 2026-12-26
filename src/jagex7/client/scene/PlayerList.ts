import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 858 obf: bootstrap.bng.d
let method_3705: () => PlayerEntity | undefined;
// 858 obf: bootstrap.bng.s
let method_3706: (arg0: Packet) => void;
// 858 obf: bootstrap.bng.n
let method_3707: (arg0: Packet) => void;
// 858 obf: bootstrap.bng.j
let method_3708: () => void;

// 858 obf: bootstrap.bng.z
let field_4201: {
    // 858 obf: bootstrap._cll
    getUserDetails: () => { getSlotID: () => number };
    // 858 obf: bootstrap._cpb
    mainLogicManager: typeof MainLogicManager;
};
// 858 obf: bootstrap.bng.x
const field_4202 = CoordFine();

// 858 obf: bootstrap.bng.u
// 858 obf: bootstrap.bng
export class PlayerList {
    // 858 obf: bootstrap.bng.v
    static readonly #field_4203 = false;

    private constructor() {}

    // 858 obf: bootstrap.bng._qqm
    static readonly field_1791: number = 2048;

    // 858 obf: bootstrap.bng._qqo
    static method_1976(): number {
        return field_4207;
    }

    // 858 obf: bootstrap.bng._bf
    // 858 obf: bootstrap.bng.y
    static method_7(arg0: {
        // 858 obf: bootstrap._cll
        getUserDetails: () => { getSlotID: () => number };
        // 858 obf: bootstrap._cpb
        mainLogicManager: typeof MainLogicManager;
    }): void {
        field_4201 = arg0;
    }

    // 858 obf: bootstrap.bng._cbq
    // 858 obf: bootstrap.bng.D
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_4207 = 0;
        for (let var1 = 0; var1 < field_4205; var1++) {
            if (field_4206[var1] !== undefined) {
                if (field_4206[var1]!.field_1792 !== undefined) {
                    const var2 = field_4206[var1]!.field_1792!.method_1633();
                    if (var2 !== null && var2 !== undefined) {
                        (var2 as typeof var2 & { destroy: () => void }).destroy();
                    }
                    field_4206[var1]!.field_1792!.destroy();
                }
                field_4206[var1] = undefined;
            }
        }
    }

    // 858 obf: bootstrap.bng._rv
    // 858 obf: bootstrap.bng.C
    static mainLogic(): void {
        if (field_4211.length > 0) {
            method_3708();
        }
        for (let var1 = 0; var1 < field_4207; var1++) {
            const var2 = field_4208[var1];
            const var3 = field_4206[var2]!.field_1792;
            if (var3 === undefined) {
                throw new Error('1598 ' + var2);
            }
            var3.method_1895();
            if (var3.method_804()) {
                var3.method_1906();
            }
        }
    }

    // 858 obf: bootstrap.bng._il
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_4207; var1++) {
            const var2 = field_4208[var1];
            const var3 = field_4206[var2]!.field_1792;
            if (var3 === undefined) {
                throw new Error('1599 ' + var2);
            }
            var3.method_1895();
            var3.build();
        }
    }

    // 858 obf: bootstrap.bng._qqp
    static iteratePlayers(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_4207; var1++) {
            const var2 = field_4208[var1];
            const var3 = field_4206[var2]!.field_1792;
            if (var3 === undefined) {
                throw new Error('1600 ' + var2);
            }
            arg0(var3);
        }
    }

    // 858 obf: bootstrap.bng._bmi
    static getFirst(): PlayerEntity | undefined {
        field_4214 = 0;
        return method_3705();
    }

    // 858 obf: bootstrap.bng._bmk
    static getNext(): PlayerEntity | undefined {
        if (field_4214 >= field_4207) {
            return undefined;
        }
        const var1 = field_4208[field_4214];
        const var2 = field_4206[var1]!.field_1792;
        if (var2 === undefined) {
            throw new Error('1601 ' + var1);
        }
        field_4214++;
        return var2;
    }

    // 858 obf: bootstrap.bng._qqq
    static method_2101(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_4207; var1++) {
            const var2 = field_4208[var1];
            const var3 = field_4206[var2]!.field_1792;
            if (var3 === undefined) {
                throw new Error('1602 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 858 obf: bootstrap.bng._ips
    static getPlayer(arg0: number): PlayerEntity | undefined {
        if (field_4206[arg0] !== undefined) {
            return field_4206[arg0].field_1792;
        } else {
            return undefined;
        }
    }

    // 858 obf: bootstrap.bng._qqr
    static method_2102(arg0: number): number {
        if (field_4206[arg0] !== undefined) {
            return field_4206[arg0].field_1689;
        } else {
            return -1;
        }
    }

    // 858 obf: bootstrap.bng._qqt
    static method_2103(arg0: number, arg1: number): void {
        if (field_4206[arg0] !== undefined) {
            field_4206[arg0].field_1689 = arg1;
        }
    }

    // 858 obf: bootstrap.bng._qqw
    static method_1972(arg0: number, arg1: unknown): void {
        if (field_4206[arg0] !== undefined) {
            field_4206[arg0].field_1793 = arg1;
        }
    }

    // 858 obf: bootstrap.bng._qqy
    static method_1973(arg0: number, arg1: unknown): void {
        if (field_4206[arg0] !== undefined) {
            field_4206[arg0].field_1794 = arg1;
        }
    }

    // 858 obf: bootstrap.bng._qrn
    // 858 obf: bootstrap.bng.b
    static handleAbsolutePlayerPositions(arg0: Packet, arg1?: unknown): void {
        arg0.enterBitMode();
        const var1 = field_4201.getUserDetails().getSlotID();
        const var2 = arg0.gBit(30);
        (field_4206[var1] as
            | {
                  field_1792: PlayerEntity | undefined;
                  field_1689: number;
                  field_1793: unknown;
                  field_1794: unknown;
                  position: CoordGrid;
                  field_1795: boolean;
                  field_1796: boolean;
                  field_456: number;
                  field_1711: number;
                  field_1797: number;
                  field_1798: number;
                  field_1799: boolean;
              }
            | {
                  position: CoordGrid;
                  field_1711: number;
                  field_1797: number;
                  field_1798: 0;
                  field_1799: false;
                  field_1796: false;
                  field_1795: false;
                  field_1689: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_1711: 0,
            field_1797: -1,
            field_1798: PlayerGroupMembershipStatus.NO,
            field_1799: false,
            field_1796: false,
            field_1795: false,
            field_1689: 0
        };
        {
            const var3 = new GraphNode();
            const var4 = (field_4206[var1]!.field_1792 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1686: {
                        // 858 obf: bootstrap._cll
                        getUserDetails: () => { getSlotID: () => number };
                        // 858 obf: bootstrap._cpb
                        mainLogicManager: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var3,
                parent: null,
                world: null,
                level: field_4206[var1]!.position.level,
                field_1686: field_4201,
                slotID: var1
            }));
            (var4.method_1913 as ((arg0: CoordFine) => ReturnType<typeof var4.method_1913>) & typeof var4.method_1913)(
                CoordFine(
                    field_4206[var1]!.position.level,
                    field_4206[var1]!.position.x * MapConstants.FINE_PER_TILE + (var4.method_1868() * MapConstants.FINE_PER_TILE) / 2,
                    field_4206[var1]!.position.z * MapConstants.FINE_PER_TILE + (var4.method_1868() * MapConstants.FINE_PER_TILE) / 2
                )
            );
            var3.setEntity(var4);
        }
        field_4207 = 0;
        field_4208[field_4207++] = var1;
        field_4209 = 0;
        for (let var5 = 1; var5 < field_4205; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.gBit(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_4206[var5] as
                | {
                      field_1792: PlayerEntity | undefined;
                      field_1689: number;
                      field_1793: unknown;
                      field_1794: unknown;
                      position: CoordGrid;
                      field_1795: boolean;
                      field_1796: boolean;
                      field_456: number;
                      field_1711: number;
                      field_1797: number;
                      field_1798: number;
                      field_1799: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_1711: number;
                      field_1797: number;
                      field_1798: 0;
                      field_1799: false;
                      field_1796: false;
                      field_1795: false;
                      field_1689: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_1711: 0,
                field_1797: -1,
                field_1798: PlayerGroupMembershipStatus.NO,
                field_1799: false,
                field_1796: false,
                field_1795: false,
                field_1689: MoveSpeed.field_1491
            };
            field_4210[field_4209++] = var5;
        }
        arg0.leaveBitMode();
    }

    // 858 obf: bootstrap.bng._qrp
    // 858 obf: bootstrap.bng.a
    static getPlayerInfo(arg0: Packet, arg1: unknown): void {
        field_4212 = 0;
        method_3706(arg0);
        method_3707(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1603 ' + arg0.getPos() + '1603 ' + arg1);
        }
    }
}

// 858 obf: bootstrap.bng.A
const field_4205 = PlayerList.field_1791;
// 858 obf: bootstrap.bng.B
const field_4206 = new Array<
    | {
          field_1792: PlayerEntity | undefined;
          field_1689: number;
          field_1793: unknown;
          field_1794: unknown;
          position: CoordGrid;
          field_1795: boolean;
          field_1796: boolean;
          field_456: number;
          field_1711: number;
          field_1797: number;
          field_1798: number;
          field_1799: boolean;
      }
    | undefined
>(field_4205);
// 858 obf: bootstrap.bng.i
let field_4207 = 0;

// 858 obf: bootstrap.bng.k
const field_4208 = new Array<number>(field_4205);
// 858 obf: bootstrap.bng.h
let field_4209 = 0;
// 858 obf: bootstrap.bng.m
const field_4210 = new Array<number>(field_4205);
// 858 obf: bootstrap.bng.g
const field_4211 = new Array<number>(0);
// 858 obf: bootstrap.bng.q
let field_4212 = 0;
// 858 obf: bootstrap.bng.t
const field_4213 = new Array<number>(field_4205);
// 858 obf: bootstrap.bng.o
let field_4214 = 0;

// 858 obf: bootstrap.bng.e
const method_3712 = PlayerList.getFirst;

// 858 obf: bootstrap.bng.d
method_3705 = PlayerList.getNext;

// 858 obf: bootstrap.bng.s
method_3706 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.enterBitMode();
    for (let var2 = 0; var2 < field_4207; var2++) {
        const var3 = field_4208[var2];
        if (!field_4206[var3]!.field_1795) {
            if (var1 > 0) {
                var1--;
                field_4206[var3]!.field_1796 = true;
                continue;
            }
            const var4 = arg0.gBit(1);
            if (var4 === 0) {
                var1 = method_3715(arg0);
                field_4206[var3]!.field_1796 = true;
                continue;
            }
            method_3716(arg0, var3);
        }
    }
    arg0.leaveBitMode();
    if (var1 !== 0) {
        throw new Error('1604 ' + var1);
    }
    arg0.enterBitMode();
    for (let var5 = 0; var5 < field_4207; var5++) {
        const var6 = field_4208[var5];
        if (field_4206[var6]!.field_1795) {
            if (var1 > 0) {
                var1--;
                field_4206[var6]!.field_1796 = true;
                continue;
            }
            const var7 = arg0.gBit(1);
            if (var7 === 0) {
                var1 = method_3715(arg0);
                field_4206[var6]!.field_1796 = true;
                continue;
            }
            method_3716(arg0, var6);
        }
    }
    arg0.leaveBitMode();
    if (var1 !== 0) {
        throw new Error('1605 ' + var1);
    }
    arg0.enterBitMode();
    for (let var8 = 0; var8 < field_4209; var8++) {
        const var9 = field_4210[var8];
        if (field_4206[var9]!.field_1795) {
            if (var1 > 0) {
                var1--;
                field_4206[var9]!.field_1796 = true;
                continue;
            }
            const var10 = arg0.gBit(1);
            if (var10 === 0) {
                var1 = method_3715(arg0);
                field_4206[var9]!.field_1796 = true;
                continue;
            }
            if (method_3717(arg0, var9)) {
                field_4206[var9]!.field_1796 = true;
            }
        }
    }
    arg0.leaveBitMode();
    if (var1 !== 0) {
        throw new Error('1606 ' + var1);
    }
    arg0.enterBitMode();
    for (let var11 = 0; var11 < field_4209; var11++) {
        const var12 = field_4210[var11];
        if (!field_4206[var12]!.field_1795) {
            if (var1 > 0) {
                var1--;
                field_4206[var12]!.field_1796 = true;
                continue;
            }
            const var13 = arg0.gBit(1);
            if (var13 === 0) {
                var1 = method_3715(arg0);
                field_4206[var12]!.field_1796 = true;
                continue;
            }
            if (method_3717(arg0, var12)) {
                field_4206[var12]!.field_1796 = true;
            }
        }
    }
    arg0.leaveBitMode();
    if (var1 !== 0) {
        throw new Error('1607 ' + var1);
    }
    field_4207 = 0;
    field_4209 = 0;
    for (let var14 = 1; var14 < field_4205; var14++) {
        if (field_4206[var14]!.field_1796) {
            field_4206[var14]!.field_1795 = true;
        } else {
            field_4206[var14]!.field_1795 = false;
        }
        field_4206[var14]!.field_1796 = false;
        if (field_4206[var14]!.field_1792 !== undefined) {
            field_4208[field_4207++] = var14;
        } else {
            field_4210[field_4209++] = var14;
        }
    }
};

// 858 obf: bootstrap.bng.F
const method_3715 = (arg0: Packet): number => {
    const var1 = arg0.gBit(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.gBit(5);
    } else if (var1 === 2) {
        var2 = arg0.gBit(8);
    } else {
        var2 = arg0.gBit(11);
    }

    return var2;
};

// 858 obf: bootstrap.bng.r
const method_3716 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_4201.mainLogicManager.getWorldOrigin();
    const var7 = arg0.gBit(1) === 1;
    if (var7) {
        field_4213[field_4212++] = arg1;
    }
    const var8 = arg0.gBit(2);
    const var9 = field_4206[arg1]!.field_1792;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_4201.getUserDetails().getSlotID()) {
            throw new Error('1608 ');
        }
        field_4206[arg1]!.field_1792!.method_1902(field_4202);
        const var10 = field_4206[arg1]!.position;
        var10.x = Math.floor(field_4202.field_851[0] / MapConstants.FINE_PER_SQUARE);
        var10.z = Math.floor(field_4202.field_851[2] / MapConstants.FINE_PER_SQUARE);
        (var10 as typeof var10 & { field_456: number }).field_456 = field_4206[arg1]!.field_1689;
        (field_4206[arg1]!.field_1792!.getNode() as { removeFromParent: () => void }).removeFromParent();
        field_4206[arg1]!.field_1792!.destroy();
        field_4206[arg1]!.field_1792 = undefined;
        if (arg0.gBit(1) !== 0) {
            method_3717(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.gBit(3);
        const var12 = arg0.gBit(1) === 1;
        var9!.method_1903(field_4202);
        var1 = field_4202.field_851[0];
        var2 = field_4202.field_851[2];
        if (var12) {
            const var13 = arg0.gBit(2);
            if (var13 === 0) {
                var2 += MapConstants.FINE_PER_TILE;
            } else if (var13 === 1) {
                var1 -= MapConstants.FINE_PER_TILE;
            } else if (var13 === 2) {
                var1 += MapConstants.FINE_PER_TILE;
            } else if (var13 === 3) {
                var2 -= MapConstants.FINE_PER_TILE;
            }

            var1 = field_4202.field_851[0];
            var2 = field_4202.field_851[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.FINE_PER_TILE;
            var2 -= MapConstants.FINE_PER_TILE;
        } else if (var11 === 1) {
            var2 -= MapConstants.FINE_PER_TILE;
        } else if (var11 === 2) {
            var1 += MapConstants.FINE_PER_TILE;
            var2 -= MapConstants.FINE_PER_TILE;
        } else if (var11 === 3) {
            var1 -= MapConstants.FINE_PER_TILE;
        } else if (var11 === 4) {
            var1 += MapConstants.FINE_PER_TILE;
        } else if (var11 === 5) {
            var1 -= MapConstants.FINE_PER_TILE;
            var2 += MapConstants.FINE_PER_TILE;
        } else if (var11 === 6) {
            var2 += MapConstants.FINE_PER_TILE;
        } else if (var11 === 7) {
            var1 += MapConstants.FINE_PER_TILE;
            var2 += MapConstants.FINE_PER_TILE;
        }

        var3 = CoordFine(field_4202.level, var1, var2);
        var9!.method_1875(var3, field_4206[arg1]!.field_1689);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.gBit(4);
        var9!.method_1903(field_4202);
        var1 = field_4202.field_851[0];
        var2 = field_4202.field_851[2];
        if (var14 === 0) {
            var1 -= MapConstants.FINE_PER_TILE * 2;
            var2 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.FINE_PER_TILE;
            var2 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.FINE_PER_TILE;
            var2 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.FINE_PER_TILE * 2;
            var2 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.FINE_PER_TILE * 2;
            var2 -= MapConstants.FINE_PER_TILE;
        } else if (var14 === 6) {
            var1 += MapConstants.FINE_PER_TILE * 2;
            var2 -= MapConstants.FINE_PER_TILE;
        } else if (var14 === 7) {
            var1 -= MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.FINE_PER_TILE * 2;
            var2 += MapConstants.FINE_PER_TILE;
        } else if (var14 === 10) {
            var1 += MapConstants.FINE_PER_TILE * 2;
            var2 += MapConstants.FINE_PER_TILE;
        } else if (var14 === 11) {
            var1 -= MapConstants.FINE_PER_TILE * 2;
            var2 += MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.FINE_PER_TILE;
            var2 += MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.FINE_PER_TILE;
            var2 += MapConstants.FINE_PER_TILE * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.FINE_PER_TILE * 2;
            var2 += MapConstants.FINE_PER_TILE * 2;
        }

        var3 = CoordFine(field_4202.level, var1, var2);
        var9!.method_1875(var3, field_4206[arg1]!.field_1689);
        return;
    }
    const var15 = arg0.gBit(1);
    if (var15 === 0) {
        const var16 = arg0.gBit(15);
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
        var9!.method_1903(field_4202);
        var1 = field_4202.field_851[0] + var17 * MapConstants.FINE_PER_TILE;
        var2 = field_4202.field_851[2] + var18 * MapConstants.FINE_PER_TILE;
        var3 = CoordFine((field_4202.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_1494) {
            var9!.method_1913(var3, true);
        } else {
            field_4206[arg1]!.field_1689 = var4 - 1;
            var9!.method_1875(var3, field_4206[arg1]!.field_1689);
        }
        var9!.setLevel((field_4202.level + var5) & 3);
        return;
    }
    var4 = arg0.gBit(3);
    const var19 = arg0.gBit(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.FINE_PER_TILE;
    const var21 = (var19 & 16383) * MapConstants.FINE_PER_TILE;
    var9!.method_1903(field_4202);
    var1 = (field_4202.field_851[0] + var20) & (16384 * MapConstants.FINE_PER_TILE - 1);
    var2 = (field_4202.field_851[2] + var21) & (16384 * MapConstants.FINE_PER_TILE - 1);
    var3 = CoordFine((field_4202.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_1494) {
        var9!.method_1913(var3, true);
    } else {
        field_4206[arg1]!.field_1689 = var4 - 1;
        var9!.method_1875(var3, field_4206[arg1]!.field_1689);
    }
    var9!.setLevel((field_4202.level + var5) & 3);
};

// 858 obf: bootstrap.bng.c
const method_3717 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.gBit(2);
    if (var5 === 0) {
        if (arg0.gBit(1) !== 0) {
            method_3717(arg0, arg1);
        }
        const var6 = arg0.gBit(6);
        const var7 = arg0.gBit(6);
        const var8 = arg0.gBit(1) === 1;
        if (var8) {
            field_4213[field_4212++] = arg1;
        }
        if (field_4206[arg1]!.field_1792 !== undefined) {
            throw new Error('1609 ');
        }
        {
            const var9 = field_4206[arg1]!.position;
            const var10 = (var9.x << 6) + var6;
            const var11 = (var9.z << 6) + var7;
            const var12 = new GraphNode();
            const var13 = (field_4206[arg1]!.field_1792 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1686: {
                        // 858 obf: bootstrap._cll
                        getUserDetails: () => { getSlotID: () => number };
                        // 858 obf: bootstrap._cpb
                        mainLogicManager: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var12,
                parent: null,
                world: null,
                level: var9.level,
                field_1686: field_4201,
                slotID: arg1
            }));
            var12.setEntity(var13);
            if (field_4206[arg1]!.field_1793 !== undefined && !(var13.method_1964 as ((arg0: {} | null) => boolean) & typeof var13.method_1964)(field_4206[arg1]!.field_1793)) {
                field_4211.push(arg1);
            }
            if (field_4206[arg1]!.field_1794 !== undefined) {
                (var13.setHeadIcons as ((arg0: {} | null) => void) & typeof var13.setHeadIcons)(field_4206[arg1]!.field_1794);
            }
            (var13.method_1913 as ((arg0: CoordFine) => ReturnType<typeof var13.method_1913>) & typeof var13.method_1913)(
                CoordFine(
                    field_4206[arg1]!.position.level,
                    var10 * MapConstants.FINE_PER_TILE + (var13.method_1868() * MapConstants.FINE_PER_TILE) / 2,
                    var11 * MapConstants.FINE_PER_TILE + (var13.method_1868() * MapConstants.FINE_PER_TILE) / 2
                )
            );
        }
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.gBit(2);
        field_4206[arg1]!.position.level = (field_4206[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.gBit(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_4206[arg1]!.position.level + var1) & 3;
        var3 = field_4206[arg1]!.position.x & 255;
        var4 = field_4206[arg1]!.position.z & 255;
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
        field_4206[arg1]!.position.level = var2;
        field_4206[arg1]!.position.x = var3;
        field_4206[arg1]!.position.z = var4;
        return false;
    }
    const var16 = arg0.gBit(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_4206[arg1]!.position.level + var1) & 3;
    var3 = (field_4206[arg1]!.position.x + var18) & 255;
    var4 = (field_4206[arg1]!.position.z + var19) & 255;
    field_4206[arg1]!.field_456 = var17 - 1;
    field_4206[arg1]!.position.level = var2;
    field_4206[arg1]!.position.x = var3;
    field_4206[arg1]!.position.z = var4;
    return false;
};

// 858 obf: bootstrap.bng.n
method_3707 = (arg0): void => {
    for (let var1 = 0; var1 < field_4212; var1++) {
        const var2 = field_4213[var1];
        const var3 = field_4206[var2]!.field_1792;
        const var4 = arg0.g2();
        var3!.method_1873(arg0, var4);
    }
};

// 858 obf: bootstrap.bng.j
method_3708 = (): void => {
    for (let var1 = 0; var1 < field_4211.length; var1++) {
        const var2 = field_4211[var1];
        if (var2 === undefined || field_4206[var2]!.field_1793 === undefined || field_4206[var2]!.field_1792 == undefined || (field_4206[var2]!.field_1792.method_1964 as (arg0: unknown) => boolean)(field_4206[var2]!.field_1793)) {
            field_4211.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
