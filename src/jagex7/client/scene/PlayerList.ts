import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 822 obf: bootstrap.hy.z
let method_5286: () => PlayerEntity | undefined;
// 822 obf: bootstrap.hy.g
let method_5287: () => void;
// 822 obf: bootstrap.hy.x
let method_5288: (arg0: Packet) => void;
// 822 obf: bootstrap.hy.o
let method_5289: (arg0: Packet) => void;
// 822 obf: bootstrap.hy.k
let method_5290: () => void;

// 822 obf: bootstrap.hy.y
let field_6753: {
    // 822 obf: bootstrap._cke
    method_1809: () => { method_1737: () => number };

    // 822 obf: bootstrap._cki
    method_2922: () => unknown;

    // 822 obf: bootstrap._ckk
    method_3953: (arg0: PlayerEntity) => void;
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
};
// 822 obf: bootstrap.hy.E
const field_6754 = CoordFine();

// 822 obf: bootstrap.hy.C
// 822 obf: bootstrap.hy
export class PlayerList {
    private constructor() {}

    // 822 obf: bootstrap.hy._qio
    static readonly field_3245: number = -2;

    // 822 obf: bootstrap.hy._qip
    static readonly field_4099: number = 2048;

    // 822 obf: bootstrap.hy._qir
    static method_1864(): number {
        return field_6759;
    }

    // 822 obf: bootstrap.hy._bg
    // 822 obf: bootstrap.hy.F
    static method_1(arg0: {
        // 822 obf: bootstrap._cke
        method_1809: () => { method_1737: () => number };

        // 822 obf: bootstrap._cki
        method_2922: () => unknown;

        // 822 obf: bootstrap._ckk
        method_3953: (arg0: PlayerEntity) => void;
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
    }): void {
        field_6753 = arg0;
    }

    // 822 obf: bootstrap.hy._car
    // 822 obf: bootstrap.hy.u
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        field_6759 = 0;
        for (let var1 = 0; var1 < field_6757; var1++) {
            if (field_6758[var1] !== undefined) {
                if (field_6758[var1]!.field_4100 !== undefined) {
                    const var2 = field_6758[var1]!.field_4100!.method_1837();
                    if (var2 !== null && var2 !== undefined) {
                        (var2 as typeof var2 & { method_150: () => void }).method_150();
                    }
                    field_6758[var1]!.field_4100!.method_150();
                }
                field_6758[var1] = undefined;
            }
        }
    }

    // 822 obf: bootstrap.hy._rt
    // 822 obf: bootstrap.hy.H
    static method_196(): void {
        if (field_6763.length > 0) {
            method_5290();
        }
        for (let var1 = 0; var1 < field_6759; var1++) {
            const var2 = field_6760[var1];
            const var3 = field_6758[var2]!.field_4100;
            if (var3 === undefined) {
                throw new Error('1467 ' + var2);
            }
            var3.method_1776();
            if (var3.method_1176()) {
                var3.method_1787();
            }
        }
    }

    // 822 obf: bootstrap.hy._jf
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6759; var1++) {
            const var2 = field_6760[var1];
            const var3 = field_6758[var2]!.field_4100;
            if (var3 === undefined) {
                throw new Error('1468 ' + var2);
            }
            var3.method_1776();
            var3.method_1529();
        }
    }

    // 822 obf: bootstrap.hy._qit
    static method_2967(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6759; var1++) {
            const var2 = field_6760[var1];
            const var3 = field_6758[var2]!.field_4100;
            if (var3 === undefined) {
                throw new Error('1469 ' + var2);
            }
            arg0(var3);
        }
    }

    // 822 obf: bootstrap.hy._bls
    static method_474(): PlayerEntity | undefined {
        field_6766 = 0;
        return method_5286();
    }

    // 822 obf: bootstrap.hy._blt
    static method_475(): PlayerEntity | undefined {
        if (field_6766 >= field_6759) {
            return undefined;
        }
        const var1 = field_6760[field_6766];
        const var2 = field_6758[var1]!.field_4100;
        if (var2 === undefined) {
            throw new Error('1470 ' + var1);
        }
        field_6766++;
        return var2;
    }

    // 822 obf: bootstrap.hy._qiu
    static method_2998(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_6759; var1++) {
            const var2 = field_6760[var1];
            const var3 = field_6758[var2]!.field_4100;
            if (var3 === undefined) {
                throw new Error('1471 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 822 obf: bootstrap.hy._ily
    static method_1608(arg0: number): PlayerEntity | undefined {
        if (field_6758[arg0] !== undefined) {
            return field_6758[arg0].field_4100;
        } else {
            return undefined;
        }
    }

    // 822 obf: bootstrap.hy._qiv
    static method_3954(arg0: number): number {
        if (field_6758[arg0] !== undefined) {
            return field_6758[arg0].field_1652;
        } else {
            return -1;
        }
    }

    // 822 obf: bootstrap.hy._qiw
    static method_3955(arg0: number, arg1: number): void {
        if (field_6758[arg0] !== undefined) {
            field_6758[arg0].field_1652 = arg1;
        }
    }

    // 822 obf: bootstrap.hy._qja
    static method_1862(arg0: number, arg1: unknown): void {
        if (field_6758[arg0] !== undefined) {
            field_6758[arg0].field_4101 = arg1;
        }
    }

    // 822 obf: bootstrap.hy._qjd
    static method_1859(arg0: number, arg1: unknown): void {
        if (field_6758[arg0] !== undefined) {
            field_6758[arg0].field_4102 = arg1;
        }
    }

    // 822 obf: bootstrap.hy._qjs
    // 822 obf: bootstrap.hy.i
    static method_3376(arg0: Packet, arg1?: unknown): void {
        arg0.method_847();
        const var1 = field_6753.method_1809().method_1737();
        const var2 = arg0.method_848(30);
        (field_6758[var1] as
            | {
                  field_4100: PlayerEntity | undefined;
                  field_1652: number;
                  field_4101: unknown;
                  field_4102: unknown;
                  position: CoordGrid;
                  field_4103: boolean;
                  field_4104: boolean;
                  field_518: number;
                  field_1684: number;
                  field_4105: number;
                  field_4106: number;
                  field_4107: boolean;
              }
            | {
                  position: CoordGrid;
                  field_1684: number;
                  field_4105: number;
                  field_4106: 0;
                  field_4107: false;
                  field_4104: false;
                  field_4103: false;
                  field_1652: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_1684: 0,
            field_4105: -1,
            field_4106: PlayerGroupMembershipStatus.field_1636,
            field_4107: false,
            field_4104: false,
            field_4103: false,
            field_1652: 0
        };
        {
            if (field_6753.method_2922() === undefined) {
                method_5287();
            }
            const var3 = new GraphNode();
            const var4 = (field_6758[var1]!.field_4100 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1611: {
                        // 822 obf: bootstrap._cke
                        method_1809: () => { method_1737: () => number };

                        // 822 obf: bootstrap._cki
                        method_2922: () => unknown;

                        // 822 obf: bootstrap._ckk
                        method_3953: (arg0: PlayerEntity) => void;
                        // 822 obf: bootstrap._coc
                        field_1653: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var3,
                parent: null,
                world: null,
                level: field_6758[var1]!.position.level,
                field_1611: field_6753,
                slotID: var1
            }));
            (var4.method_1793 as ((arg0: CoordFine) => ReturnType<typeof var4.method_1793>) & typeof var4.method_1793)(
                CoordFine(
                    field_6758[var1]!.position.level,
                    field_6758[var1]!.position.x * MapConstants.field_1133 + (var4.method_1749() * MapConstants.field_1133) / 2,
                    field_6758[var1]!.position.field_1519 * MapConstants.field_1133 + (var4.method_1749() * MapConstants.field_1133) / 2
                )
            );
            var3.method_1872(var4);
        }
        field_6759 = 0;
        field_6760[field_6759++] = var1;
        field_6761 = 0;
        for (let var5 = 1; var5 < field_6757; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_848(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_6758[var5] as
                | {
                      field_4100: PlayerEntity | undefined;
                      field_1652: number;
                      field_4101: unknown;
                      field_4102: unknown;
                      position: CoordGrid;
                      field_4103: boolean;
                      field_4104: boolean;
                      field_518: number;
                      field_1684: number;
                      field_4105: number;
                      field_4106: number;
                      field_4107: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_1684: number;
                      field_4105: number;
                      field_4106: 0;
                      field_4107: false;
                      field_4104: false;
                      field_4103: false;
                      field_1652: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_1684: 0,
                field_4105: -1,
                field_4106: PlayerGroupMembershipStatus.field_1636,
                field_4107: false,
                field_4104: false,
                field_4103: false,
                field_1652: MoveSpeed.field_1644
            };
            field_6762[field_6761++] = var5;
        }
        arg0.method_850();
    }

    // 822 obf: bootstrap.hy._qjt
    static method_3956: () => void;

    // 822 obf: bootstrap.hy._qjv
    static method_3403: (arg0: Packet, arg1: unknown) => void;
}

// 822 obf: bootstrap.hy.b
const field_6755 = PlayerList.field_3245;
// 822 obf: bootstrap.hy.D
const field_6756 = false;

// 822 obf: bootstrap.hy.a
const field_6757 = PlayerList.field_4099;
// 822 obf: bootstrap.hy.G
const field_6758 = new Array<
    | {
          field_4100: PlayerEntity | undefined;
          field_1652: number;
          field_4101: unknown;
          field_4102: unknown;
          position: CoordGrid;
          field_4103: boolean;
          field_4104: boolean;
          field_518: number;
          field_1684: number;
          field_4105: number;
          field_4106: number;
          field_4107: boolean;
      }
    | undefined
>(field_6757);
// 822 obf: bootstrap.hy.j
let field_6759 = 0;

// 822 obf: bootstrap.hy.m
const field_6760 = new Array<number>(field_6757);
// 822 obf: bootstrap.hy.h
let field_6761 = 0;
// 822 obf: bootstrap.hy.n
const field_6762 = new Array<number>(field_6757);
// 822 obf: bootstrap.hy.e
const field_6763 = new Array<number>(0);
// 822 obf: bootstrap.hy.t
let field_6764 = 0;
// 822 obf: bootstrap.hy.B
const field_6765 = new Array<number>(field_6757);
// 822 obf: bootstrap.hy.r
let field_6766 = 0;

// 822 obf: bootstrap.hy.A
const method_5294 = PlayerList.method_474;

// 822 obf: bootstrap.hy.z
method_5286 = PlayerList.method_475;

// 822 obf: bootstrap.hy.g
method_5287 = (): void => {
    {
        const var1 = new GraphNode();
        const var2 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_1611: {
                    // 822 obf: bootstrap._cke
                    method_1809: () => { method_1737: () => number };

                    // 822 obf: bootstrap._cki
                    method_2922: () => unknown;

                    // 822 obf: bootstrap._ckk
                    method_3953: (arg0: PlayerEntity) => void;
                    // 822 obf: bootstrap._coc
                    field_1653: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var1,
            parent: null,
            world: null,
            level: 0,
            field_1611: field_6753,
            slotID: field_6755
        });
        field_6753.method_3953(var2);
    }
};
// 822 obf: bootstrap.hy._qjt
PlayerList.method_3956 = method_5287;

// 822 obf: bootstrap.hy.d
const method_5296 = (arg0: Packet, arg1: unknown): void => {
    field_6764 = 0;
    method_5288(arg0);
    method_5289(arg0);
    if (arg0.getPos() !== arg1) {
        throw new Error('1472 ' + arg0.getPos() + '1472 ' + arg1);
    }
};
// 822 obf: bootstrap.hy._qjv
PlayerList.method_3403 = method_5296;

// 822 obf: bootstrap.hy.x
method_5288 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_847();
    for (let var2 = 0; var2 < field_6759; var2++) {
        const var3 = field_6760[var2];
        if (!field_6758[var3]!.field_4103) {
            if (var1 > 0) {
                var1--;
                field_6758[var3]!.field_4104 = true;
                continue;
            }
            const var4 = arg0.method_848(1);
            if (var4 === 0) {
                var1 = method_5297(arg0);
                field_6758[var3]!.field_4104 = true;
                continue;
            }
            method_5298(arg0, var3);
        }
    }
    arg0.method_850();
    if (var1 !== 0) {
        throw new Error('1473 ' + var1);
    }
    arg0.method_847();
    for (let var5 = 0; var5 < field_6759; var5++) {
        const var6 = field_6760[var5];
        if (field_6758[var6]!.field_4103) {
            if (var1 > 0) {
                var1--;
                field_6758[var6]!.field_4104 = true;
                continue;
            }
            const var7 = arg0.method_848(1);
            if (var7 === 0) {
                var1 = method_5297(arg0);
                field_6758[var6]!.field_4104 = true;
                continue;
            }
            method_5298(arg0, var6);
        }
    }
    arg0.method_850();
    if (var1 !== 0) {
        throw new Error('1474 ' + var1);
    }
    arg0.method_847();
    for (let var8 = 0; var8 < field_6761; var8++) {
        const var9 = field_6762[var8];
        if (field_6758[var9]!.field_4103) {
            if (var1 > 0) {
                var1--;
                field_6758[var9]!.field_4104 = true;
                continue;
            }
            const var10 = arg0.method_848(1);
            if (var10 === 0) {
                var1 = method_5297(arg0);
                field_6758[var9]!.field_4104 = true;
                continue;
            }
            if (method_5299(arg0, var9)) {
                field_6758[var9]!.field_4104 = true;
            }
        }
    }
    arg0.method_850();
    if (var1 !== 0) {
        throw new Error('1475 ' + var1);
    }
    arg0.method_847();
    for (let var11 = 0; var11 < field_6761; var11++) {
        const var12 = field_6762[var11];
        if (!field_6758[var12]!.field_4103) {
            if (var1 > 0) {
                var1--;
                field_6758[var12]!.field_4104 = true;
                continue;
            }
            const var13 = arg0.method_848(1);
            if (var13 === 0) {
                var1 = method_5297(arg0);
                field_6758[var12]!.field_4104 = true;
                continue;
            }
            if (method_5299(arg0, var12)) {
                field_6758[var12]!.field_4104 = true;
            }
        }
    }
    arg0.method_850();
    if (var1 !== 0) {
        throw new Error('1476 ' + var1);
    }
    field_6759 = 0;
    field_6761 = 0;
    for (let var14 = 1; var14 < field_6757; var14++) {
        if (field_6758[var14]!.field_4104) {
            field_6758[var14]!.field_4103 = true;
        } else {
            field_6758[var14]!.field_4103 = false;
        }
        field_6758[var14]!.field_4104 = false;
        if (field_6758[var14]!.field_4100 !== undefined) {
            field_6760[field_6759++] = var14;
        } else {
            field_6762[field_6761++] = var14;
        }
    }
};

// 822 obf: bootstrap.hy.I
const method_5297 = (arg0: Packet): number => {
    const var1 = arg0.method_848(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_848(5);
    } else if (var1 === 2) {
        var2 = arg0.method_848(8);
    } else {
        var2 = arg0.method_848(11);
    }

    return var2;
};

// 822 obf: bootstrap.hy.v
const method_5298 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_6753.field_1653.method_2352();
    const var7 = arg0.method_848(1) === 1;
    if (var7) {
        field_6765[field_6764++] = arg1;
    }
    const var8 = arg0.method_848(2);
    const var9 = field_6758[arg1]!.field_4100;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_6753.method_1809().method_1737()) {
            throw new Error('1477 ');
        }
        field_6758[arg1]!.field_4100!.method_1783(field_6754);
        const var10 = field_6758[arg1]!.position;
        var10.x = Math.floor(field_6754.field_1460[0] / MapConstants.field_1145);
        var10.field_1519 = Math.floor(field_6754.field_1460[2] / MapConstants.field_1145);
        (var10 as typeof var10 & { field_518: number }).field_518 = field_6758[arg1]!.field_1652;
        (field_6758[arg1]!.field_4100!.method_1355() as { method_1816: () => void }).method_1816();
        field_6758[arg1]!.field_4100!.method_150();
        field_6758[arg1]!.field_4100 = undefined;
        if (arg0.method_848(1) !== 0) {
            method_5299(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_848(3);
        const var12 = arg0.method_848(1) === 1;
        var9!.method_1784(field_6754);
        var1 = field_6754.field_1460[0];
        var2 = field_6754.field_1460[2];
        if (var12) {
            const var13 = arg0.method_848(2);
            if (var13 === 0) {
                var2 += MapConstants.field_1133;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_1133;
            } else if (var13 === 2) {
                var1 += MapConstants.field_1133;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_1133;
            }

            var1 = field_6754.field_1460[0];
            var2 = field_6754.field_1460[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_1133;
            var2 -= MapConstants.field_1133;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_1133;
        } else if (var11 === 2) {
            var1 += MapConstants.field_1133;
            var2 -= MapConstants.field_1133;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_1133;
        } else if (var11 === 4) {
            var1 += MapConstants.field_1133;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_1133;
            var2 += MapConstants.field_1133;
        } else if (var11 === 6) {
            var2 += MapConstants.field_1133;
        } else if (var11 === 7) {
            var1 += MapConstants.field_1133;
            var2 += MapConstants.field_1133;
        }

        var3 = CoordFine(field_6754.level, var1, var2);
        var9!.method_1756(var3, field_6758[arg1]!.field_1652);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_848(4);
        var9!.method_1784(field_6754);
        var1 = field_6754.field_1460[0];
        var2 = field_6754.field_1460[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_1133 * 2;
            var2 -= MapConstants.field_1133 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_1133;
            var2 -= MapConstants.field_1133 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_1133 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_1133;
            var2 -= MapConstants.field_1133 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_1133 * 2;
            var2 -= MapConstants.field_1133 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_1133 * 2;
            var2 -= MapConstants.field_1133;
        } else if (var14 === 6) {
            var1 += MapConstants.field_1133 * 2;
            var2 -= MapConstants.field_1133;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_1133 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_1133 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_1133 * 2;
            var2 += MapConstants.field_1133;
        } else if (var14 === 10) {
            var1 += MapConstants.field_1133 * 2;
            var2 += MapConstants.field_1133;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_1133 * 2;
            var2 += MapConstants.field_1133 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_1133;
            var2 += MapConstants.field_1133 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_1133 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_1133;
            var2 += MapConstants.field_1133 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_1133 * 2;
            var2 += MapConstants.field_1133 * 2;
        }

        var3 = CoordFine(field_6754.level, var1, var2);
        var9!.method_1756(var3, field_6758[arg1]!.field_1652);
        return;
    }
    const var15 = arg0.method_848(1);
    if (var15 === 0) {
        const var16 = arg0.method_848(15);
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
        var9!.method_1784(field_6754);
        var1 = field_6754.field_1460[0] + var17 * MapConstants.field_1133;
        var2 = field_6754.field_1460[2] + var18 * MapConstants.field_1133;
        var3 = CoordFine((field_6754.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_1648) {
            var9!.method_1793(var3, true);
        } else {
            field_6758[arg1]!.field_1652 = var4 - 1;
            var9!.method_1756(var3, field_6758[arg1]!.field_1652);
        }
        var9!.method_1631((field_6754.level + var5) & 3);
        return;
    }
    var4 = arg0.method_848(3);
    const var19 = arg0.method_848(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_1133;
    const var21 = (var19 & 16383) * MapConstants.field_1133;
    var9!.method_1784(field_6754);
    var1 = (field_6754.field_1460[0] + var20) & (16384 * MapConstants.field_1133 - 1);
    var2 = (field_6754.field_1460[2] + var21) & (16384 * MapConstants.field_1133 - 1);
    var3 = CoordFine((field_6754.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_1648) {
        var9!.method_1793(var3, true);
    } else {
        field_6758[arg1]!.field_1652 = var4 - 1;
        var9!.method_1756(var3, field_6758[arg1]!.field_1652);
    }
    var9!.method_1631((field_6754.level + var5) & 3);
};

// 822 obf: bootstrap.hy.c
const method_5299 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_848(2);
    if (var5 === 0) {
        if (arg0.method_848(1) !== 0) {
            method_5299(arg0, arg1);
        }
        const var6 = arg0.method_848(6);
        const var7 = arg0.method_848(6);
        const var8 = arg0.method_848(1) === 1;
        if (var8) {
            field_6765[field_6764++] = arg1;
        }
        if (field_6758[arg1]!.field_4100 !== undefined) {
            throw new Error('1478 ');
        }
        {
            const var9 = field_6758[arg1]!.position;
            const var10 = (var9.x << 6) + var6;
            const var11 = (var9.field_1519 << 6) + var7;
            const var12 = new GraphNode();
            const var13 = (field_6758[arg1]!.field_4100 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1611: {
                        // 822 obf: bootstrap._cke
                        method_1809: () => { method_1737: () => number };

                        // 822 obf: bootstrap._cki
                        method_2922: () => unknown;

                        // 822 obf: bootstrap._ckk
                        method_3953: (arg0: PlayerEntity) => void;
                        // 822 obf: bootstrap._coc
                        field_1653: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var12,
                parent: null,
                world: null,
                level: var9.level,
                field_1611: field_6753,
                slotID: arg1
            }));
            var12.method_1872(var13);
            if (field_6758[arg1]!.field_4101 !== undefined && !(var13.method_1846 as ((arg0: {} | null) => boolean) & typeof var13.method_1846)(field_6758[arg1]!.field_4101)) {
                field_6763.push(arg1);
            }
            if (field_6758[arg1]!.field_4102 !== undefined) {
                (var13.method_1847 as ((arg0: {} | null) => void) & typeof var13.method_1847)(field_6758[arg1]!.field_4102);
            }
            (var13.method_1793 as ((arg0: CoordFine) => ReturnType<typeof var13.method_1793>) & typeof var13.method_1793)(
                CoordFine(
                    field_6758[arg1]!.position.level,
                    var10 * MapConstants.field_1133 + (var13.method_1749() * MapConstants.field_1133) / 2,
                    var11 * MapConstants.field_1133 + (var13.method_1749() * MapConstants.field_1133) / 2
                )
            );
        }
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_848(2);
        field_6758[arg1]!.position.level = (field_6758[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_848(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_6758[arg1]!.position.level + var1) & 3;
        var3 = field_6758[arg1]!.position.x & 255;
        var4 = field_6758[arg1]!.position.field_1519 & 255;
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
        field_6758[arg1]!.position.level = var2;
        field_6758[arg1]!.position.x = var3;
        field_6758[arg1]!.position.field_1519 = var4;
        return false;
    }
    const var16 = arg0.method_848(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_6758[arg1]!.position.level + var1) & 3;
    var3 = (field_6758[arg1]!.position.x + var18) & 255;
    var4 = (field_6758[arg1]!.position.field_1519 + var19) & 255;
    field_6758[arg1]!.field_518 = var17 - 1;
    field_6758[arg1]!.position.level = var2;
    field_6758[arg1]!.position.x = var3;
    field_6758[arg1]!.position.field_1519 = var4;
    return false;
};

// 822 obf: bootstrap.hy.o
method_5289 = (arg0): void => {
    for (let var1 = 0; var1 < field_6764; var1++) {
        const var2 = field_6765[var1];
        const var3 = field_6758[var2]!.field_4100;
        const var4 = arg0.method_116();
        var3!.method_1754(arg0, var4);
    }
};

// 822 obf: bootstrap.hy.k
method_5290 = (): void => {
    for (let var1 = 0; var1 < field_6763.length; var1++) {
        const var2 = field_6763[var1];
        if (var2 === undefined || field_6758[var2]!.field_4101 === undefined || field_6758[var2]!.field_4100 == undefined || (field_6758[var2]!.field_4100.method_1846 as (arg0: unknown) => boolean)(field_6758[var2]!.field_4101)) {
            field_6763.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
