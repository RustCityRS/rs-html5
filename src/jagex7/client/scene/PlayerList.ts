import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 783 obf: bootstrap.ku.A
let method_4521: () => PlayerEntity | undefined;
// 783 obf: bootstrap.ku.o
let method_4522: (arg0: Packet) => void;
// 783 obf: bootstrap.ku.j
let method_4523: (arg0: Packet) => void;
// 783 obf: bootstrap.ku.g
let method_4524: () => void;

// 783 obf: bootstrap.ku.q
let field_5584: {
    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2373: () => number };
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
};
// 783 obf: bootstrap.ku.v
const field_5585 = CoordFine();

// 783 obf: bootstrap.ku.t
// 783 obf: bootstrap.ku
export class PlayerList {
    // 783 obf: bootstrap.ku.u
    static readonly #field_5586 = false;

    private constructor() {}

    // 783 obf: bootstrap.ku._prh
    static readonly field_3001: number = 2048;

    // 783 obf: bootstrap.ku._prj
    static method_2500(): number {
        return field_5590;
    }

    // 783 obf: bootstrap.ku._bg
    // 783 obf: bootstrap.ku.x
    static method_1(arg0: {
        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2373: () => number };
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
    }): void {
        field_5584 = arg0;
    }

    // 783 obf: bootstrap.ku._cag
    // 783 obf: bootstrap.ku.y
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        field_5590 = 0;
        for (let var1 = 0; var1 < field_5588; var1++) {
            if (field_5589[var1] !== undefined) {
                if (field_5589[var1]!.field_3002 !== undefined) {
                    (field_5589[var1]!.field_3002!.method_2478() as { method_68: () => void }).method_68();
                    field_5589[var1]!.field_3002!.method_68();
                }
                field_5589[var1] = undefined;
            }
        }
    }

    // 783 obf: bootstrap.ku._rq
    // 783 obf: bootstrap.ku.E
    static method_698(): void {
        if (field_5594.length > 0) {
            method_4524();
        }
        for (let var1 = 0; var1 < field_5590; var1++) {
            const var2 = field_5591[var1];
            const var3 = field_5589[var2]!.field_3002;
            if (var3 === undefined) {
                throw new Error('1609 ' + var2);
            }
            var3.method_2406();
            if (var3.method_1988()) {
                var3.method_2416();
            }
        }
    }

    // 783 obf: bootstrap.ku._io
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_5590; var1++) {
            const var2 = field_5591[var1];
            const var3 = field_5589[var2]!.field_3002;
            if (var3 === undefined) {
                throw new Error('1610 ' + var2);
            }
            var3.method_2406();
            var3.method_2043();
        }
    }

    // 783 obf: bootstrap.ku._prk
    static method_2289(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_5590; var1++) {
            const var2 = field_5591[var1];
            const var3 = field_5589[var2]!.field_3002;
            if (var3 === undefined) {
                throw new Error('1611 ' + var2);
            }
            arg0(var3);
        }
    }

    // 783 obf: bootstrap.ku._blf
    static method_386(): PlayerEntity | undefined {
        field_5597 = 0;
        return method_4521();
    }

    // 783 obf: bootstrap.ku._blh
    static method_387(): PlayerEntity | undefined {
        if (field_5597 >= field_5590) {
            return undefined;
        }
        const var1 = field_5591[field_5597];
        const var2 = field_5589[var1]!.field_3002;
        if (var2 === undefined) {
            throw new Error('1612 ' + var1);
        }
        field_5597++;
        return var2;
    }

    // 783 obf: bootstrap.ku._prl
    static method_2502(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_5590; var1++) {
            const var2 = field_5591[var1];
            const var3 = field_5589[var2]!.field_3002;
            if (var3 === undefined) {
                throw new Error('1613 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 783 obf: bootstrap.ku._ieu
    static method_1748(arg0: number): PlayerEntity | undefined {
        if (field_5589[arg0] !== undefined) {
            return field_5589[arg0].field_3002;
        } else {
            return undefined;
        }
    }

    // 783 obf: bootstrap.ku._prn
    static method_2503(arg0: number): number {
        if (field_5589[arg0] !== undefined) {
            return field_5589[arg0].field_2839;
        } else {
            return -1;
        }
    }

    // 783 obf: bootstrap.ku._prp
    static method_2504(arg0: number, arg1: number): void {
        if (field_5589[arg0] !== undefined) {
            field_5589[arg0].field_2839 = arg1;
        }
    }

    // 783 obf: bootstrap.ku._prt
    static method_2496(arg0: number, arg1: unknown): void {
        if (field_5589[arg0] !== undefined) {
            field_5589[arg0].field_3003 = arg1;
        }
    }

    // 783 obf: bootstrap.ku._psi
    // 783 obf: bootstrap.ku.a
    static method_2505(arg0: Packet, arg1?: unknown): void {
        arg0.method_489();
        const var1 = field_5584.method_1744().method_2373();
        const var2 = arg0.method_490(30);
        (field_5589[var1] as
            | {
                  field_3002: PlayerEntity | undefined;
                  field_2839: number;
                  field_3003: unknown;
                  position: CoordGrid;
                  field_3004: boolean;
                  field_3005: boolean;
                  field_1377: number;
                  field_2868: number;
                  field_3006: number;
                  field_3007: boolean;
                  field_3008: boolean;
              }
            | {
                  position: CoordGrid;
                  field_2868: number;
                  field_3006: number;
                  field_3007: false;
                  field_3008: false;
                  field_3005: false;
                  field_3004: false;
                  field_2839: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_2868: 0,
            field_3006: -1,
            field_3007: false,
            field_3008: false,
            field_3005: false,
            field_3004: false,
            field_2839: 0
        };
        const var3 = new GraphNode();
        const var4 = (field_5589[var1]!.field_3002 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_2814: {
                    // 783 obf: bootstrap._cjd
                    method_1744: () => { method_2373: () => number };
                    // 783 obf: bootstrap._cmu
                    field_1691: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var3,
            parent: null,
            world: null,
            level: field_5589[var1]!.position.level,
            field_2814: field_5584,
            slotID: var1
        }));
        (var4.method_2422 as ((arg0: CoordFine) => ReturnType<typeof var4.method_2422>) & typeof var4.method_2422)(
            CoordFine(
                field_5589[var1]!.position.level,
                field_5589[var1]!.position.x * MapConstants.field_1586 + (var4.method_1862() * MapConstants.field_1586) / 2,
                field_5589[var1]!.position.field_1784 * MapConstants.field_1586 + (var4.method_1862() * MapConstants.field_1586) / 2
            )
        );
        var3.method_1440(var4);
        field_5590 = 0;
        field_5591[field_5590++] = var1;
        field_5592 = 0;
        for (let var5 = 1; var5 < field_5588; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_490(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_5589[var5] as
                | {
                      field_3002: PlayerEntity | undefined;
                      field_2839: number;
                      field_3003: unknown;
                      position: CoordGrid;
                      field_3004: boolean;
                      field_3005: boolean;
                      field_1377: number;
                      field_2868: number;
                      field_3006: number;
                      field_3007: boolean;
                      field_3008: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_2868: number;
                      field_3006: number;
                      field_3007: false;
                      field_3008: false;
                      field_3005: false;
                      field_3004: false;
                      field_2839: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_2868: 0,
                field_3006: -1,
                field_3007: false,
                field_3008: false,
                field_3005: false,
                field_3004: false,
                field_2839: MoveSpeed.field_1738
            };
            field_5593[field_5592++] = var5;
        }
        arg0.method_492();
    }

    // 783 obf: bootstrap.ku._psk
    // 783 obf: bootstrap.ku.F
    static method_2506(arg0: Packet, arg1: unknown): void {
        field_5595 = 0;
        method_4522(arg0);
        method_4523(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1614 ' + arg0.getPos() + '1614 ' + arg1);
        }
    }
}

// 783 obf: bootstrap.ku.s
const field_5588 = PlayerList.field_3001;
// 783 obf: bootstrap.ku.z
const field_5589 = new Array<
    | {
          field_3002: PlayerEntity | undefined;
          field_2839: number;
          field_3003: unknown;
          position: CoordGrid;
          field_3004: boolean;
          field_3005: boolean;
          field_1377: number;
          field_2868: number;
          field_3006: number;
          field_3007: boolean;
          field_3008: boolean;
      }
    | undefined
>(field_5588);
// 783 obf: bootstrap.ku.f
let field_5590 = 0;

// 783 obf: bootstrap.ku.h
const field_5591 = new Array<number>(field_5588);
// 783 obf: bootstrap.ku.e
let field_5592 = 0;
// 783 obf: bootstrap.ku.i
const field_5593 = new Array<number>(field_5588);
// 783 obf: bootstrap.ku.d
const field_5594 = new Array<number>(0);
// 783 obf: bootstrap.ku.m
let field_5595 = 0;
// 783 obf: bootstrap.ku.r
const field_5596 = new Array<number>(field_5588);
// 783 obf: bootstrap.ku.k
let field_5597 = 0;

// 783 obf: bootstrap.ku.D
const method_4528 = PlayerList.method_386;

// 783 obf: bootstrap.ku.A
method_4521 = PlayerList.method_387;

// 783 obf: bootstrap.ku.o
method_4522 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_489();
    for (let var2 = 0; var2 < field_5590; var2++) {
        const var3 = field_5591[var2];
        if (!field_5589[var3]!.field_3004) {
            if (var1 > 0) {
                var1--;
                field_5589[var3]!.field_3005 = true;
                continue;
            }
            const var4 = arg0.method_490(1);
            if (var4 === 0) {
                var1 = method_4531(arg0);
                field_5589[var3]!.field_3005 = true;
                continue;
            }
            method_4532(arg0, var3);
        }
    }
    arg0.method_492();
    if (var1 !== 0) {
        throw new Error('1615 ' + var1);
    }
    arg0.method_489();
    for (let var5 = 0; var5 < field_5590; var5++) {
        const var6 = field_5591[var5];
        if (field_5589[var6]!.field_3004) {
            if (var1 > 0) {
                var1--;
                field_5589[var6]!.field_3005 = true;
                continue;
            }
            const var7 = arg0.method_490(1);
            if (var7 === 0) {
                var1 = method_4531(arg0);
                field_5589[var6]!.field_3005 = true;
                continue;
            }
            method_4532(arg0, var6);
        }
    }
    arg0.method_492();
    if (var1 !== 0) {
        throw new Error('1616 ' + var1);
    }
    arg0.method_489();
    for (let var8 = 0; var8 < field_5592; var8++) {
        const var9 = field_5593[var8];
        if (field_5589[var9]!.field_3004) {
            if (var1 > 0) {
                var1--;
                field_5589[var9]!.field_3005 = true;
                continue;
            }
            const var10 = arg0.method_490(1);
            if (var10 === 0) {
                var1 = method_4531(arg0);
                field_5589[var9]!.field_3005 = true;
                continue;
            }
            if (method_4533(arg0, var9)) {
                field_5589[var9]!.field_3005 = true;
            }
        }
    }
    arg0.method_492();
    if (var1 !== 0) {
        throw new Error('1617 ' + var1);
    }
    arg0.method_489();
    for (let var11 = 0; var11 < field_5592; var11++) {
        const var12 = field_5593[var11];
        if (!field_5589[var12]!.field_3004) {
            if (var1 > 0) {
                var1--;
                field_5589[var12]!.field_3005 = true;
                continue;
            }
            const var13 = arg0.method_490(1);
            if (var13 === 0) {
                var1 = method_4531(arg0);
                field_5589[var12]!.field_3005 = true;
                continue;
            }
            if (method_4533(arg0, var12)) {
                field_5589[var12]!.field_3005 = true;
            }
        }
    }
    arg0.method_492();
    if (var1 !== 0) {
        throw new Error('1618 ' + var1);
    }
    field_5590 = 0;
    field_5592 = 0;
    for (let var14 = 1; var14 < field_5588; var14++) {
        if (field_5589[var14]!.field_3005) {
            field_5589[var14]!.field_3004 = true;
        } else {
            field_5589[var14]!.field_3004 = false;
        }
        field_5589[var14]!.field_3005 = false;
        if (field_5589[var14]!.field_3002 !== undefined) {
            field_5591[field_5590++] = var14;
        } else {
            field_5593[field_5592++] = var14;
        }
    }
};

// 783 obf: bootstrap.ku.B
const method_4531 = (arg0: Packet): number => {
    const var1 = arg0.method_490(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_490(5);
    } else if (var1 === 2) {
        var2 = arg0.method_490(8);
    } else {
        var2 = arg0.method_490(11);
    }

    return var2;
};

// 783 obf: bootstrap.ku.n
const method_4532 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_5584.field_1691.method_1702();
    const var7 = arg0.method_490(1) === 1;
    if (var7) {
        field_5596[field_5595++] = arg1;
    }
    const var8 = arg0.method_490(2);
    const var9 = field_5589[arg1]!.field_3002;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_5584.method_1744().method_2373()) {
            throw new Error('1619 ');
        }
        field_5589[arg1]!.field_3002!.method_2412(field_5585);
        const var10 = field_5589[arg1]!.position;
        var10.x = Math.floor(field_5585.field_1452[0] / MapConstants.field_1598);
        var10.field_1784 = Math.floor(field_5585.field_1452[2] / MapConstants.field_1598);
        (var10 as typeof var10 & { field_1377: number }).field_1377 = field_5589[arg1]!.field_2839;
        (field_5589[arg1]!.field_3002!.method_1337() as { method_1446: () => void }).method_1446();
        field_5589[arg1]!.field_3002!.method_68();
        field_5589[arg1]!.field_3002 = undefined;
        if (arg0.method_490(1) !== 0) {
            method_4533(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_490(3);
        const var12 = arg0.method_490(1) === 1;
        var9!.method_2413(field_5585);
        var1 = field_5585.field_1452[0];
        var2 = field_5585.field_1452[2];
        if (var12) {
            const var13 = arg0.method_490(2);
            if (var13 === 0) {
                var2 += MapConstants.field_1586;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_1586;
            } else if (var13 === 2) {
                var1 += MapConstants.field_1586;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_1586;
            }

            var1 = field_5585.field_1452[0];
            var2 = field_5585.field_1452[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_1586;
            var2 -= MapConstants.field_1586;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_1586;
        } else if (var11 === 2) {
            var1 += MapConstants.field_1586;
            var2 -= MapConstants.field_1586;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_1586;
        } else if (var11 === 4) {
            var1 += MapConstants.field_1586;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_1586;
            var2 += MapConstants.field_1586;
        } else if (var11 === 6) {
            var2 += MapConstants.field_1586;
        } else if (var11 === 7) {
            var1 += MapConstants.field_1586;
            var2 += MapConstants.field_1586;
        }

        var3 = CoordFine(field_5585.level, var1, var2);
        var9!.method_2390(var3, field_5589[arg1]!.field_2839);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_490(4);
        var9!.method_2413(field_5585);
        var1 = field_5585.field_1452[0];
        var2 = field_5585.field_1452[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_1586 * 2;
            var2 -= MapConstants.field_1586 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_1586;
            var2 -= MapConstants.field_1586 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_1586 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_1586;
            var2 -= MapConstants.field_1586 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_1586 * 2;
            var2 -= MapConstants.field_1586 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_1586 * 2;
            var2 -= MapConstants.field_1586;
        } else if (var14 === 6) {
            var1 += MapConstants.field_1586 * 2;
            var2 -= MapConstants.field_1586;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_1586 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_1586 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_1586 * 2;
            var2 += MapConstants.field_1586;
        } else if (var14 === 10) {
            var1 += MapConstants.field_1586 * 2;
            var2 += MapConstants.field_1586;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_1586 * 2;
            var2 += MapConstants.field_1586 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_1586;
            var2 += MapConstants.field_1586 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_1586 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_1586;
            var2 += MapConstants.field_1586 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_1586 * 2;
            var2 += MapConstants.field_1586 * 2;
        }

        var3 = CoordFine(field_5585.level, var1, var2);
        var9!.method_2390(var3, field_5589[arg1]!.field_2839);
        return;
    }
    const var15 = arg0.method_490(1);
    if (var15 === 0) {
        const var16 = arg0.method_490(15);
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
        var9!.method_2413(field_5585);
        var1 = field_5585.field_1452[0] + var17 * MapConstants.field_1586;
        var2 = field_5585.field_1452[2] + var18 * MapConstants.field_1586;
        var3 = CoordFine((field_5585.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_1742) {
            var9!.method_2422(var3, true);
        } else {
            field_5589[arg1]!.field_2839 = var4 - 1;
            var9!.method_2390(var3, field_5589[arg1]!.field_2839);
        }
        var9!.method_1629((field_5585.level + var5) & 3);
        return;
    }
    var4 = arg0.method_490(3);
    const var19 = arg0.method_490(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_1586;
    const var21 = (var19 & 16383) * MapConstants.field_1586;
    var9!.method_2413(field_5585);
    var1 = (field_5585.field_1452[0] + var20) & (16384 * MapConstants.field_1586 - 1);
    var2 = (field_5585.field_1452[2] + var21) & (16384 * MapConstants.field_1586 - 1);
    var3 = CoordFine((field_5585.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_1742) {
        var9!.method_2422(var3, true);
    } else {
        field_5589[arg1]!.field_2839 = var4 - 1;
        var9!.method_2390(var3, field_5589[arg1]!.field_2839);
    }
    var9!.method_1629((field_5585.level + var5) & 3);
};

// 783 obf: bootstrap.ku.c
const method_4533 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_490(2);
    if (var5 === 0) {
        if (arg0.method_490(1) !== 0) {
            method_4533(arg0, arg1);
        }
        const var6 = arg0.method_490(6);
        const var7 = arg0.method_490(6);
        const var8 = arg0.method_490(1) === 1;
        if (var8) {
            field_5596[field_5595++] = arg1;
        }
        if (field_5589[arg1]!.field_3002 !== undefined) {
            throw new Error('1620 ');
        }
        const var9 = field_5589[arg1]!.position;
        const var10 = (var9.x << 6) + var6;
        const var11 = (var9.field_1784 << 6) + var7;
        const var12 = new GraphNode();
        const var13 = (field_5589[arg1]!.field_3002 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_2814: {
                    // 783 obf: bootstrap._cjd
                    method_1744: () => { method_2373: () => number };
                    // 783 obf: bootstrap._cmu
                    field_1691: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var12,
            parent: null,
            world: null,
            level: var9.level,
            field_2814: field_5584,
            slotID: arg1
        }));
        var12.method_1440(var13);
        if (field_5589[arg1]!.field_3003 !== undefined && !(var13.method_2486 as ((arg0: {} | null) => boolean) & typeof var13.method_2486)(field_5589[arg1]!.field_3003)) {
            field_5594.push(arg1);
        }
        (var13.method_2422 as ((arg0: CoordFine) => ReturnType<typeof var13.method_2422>) & typeof var13.method_2422)(
            CoordFine(
                field_5589[arg1]!.position.level,
                var10 * MapConstants.field_1586 + (var13.method_1862() * MapConstants.field_1586) / 2,
                var11 * MapConstants.field_1586 + (var13.method_1862() * MapConstants.field_1586) / 2
            )
        );
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_490(2);
        field_5589[arg1]!.position.level = (field_5589[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_490(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_5589[arg1]!.position.level + var1) & 3;
        var3 = field_5589[arg1]!.position.x & 255;
        var4 = field_5589[arg1]!.position.field_1784 & 255;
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
        field_5589[arg1]!.position.level = var2;
        field_5589[arg1]!.position.x = var3;
        field_5589[arg1]!.position.field_1784 = var4;
        return false;
    }
    const var16 = arg0.method_490(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_5589[arg1]!.position.level + var1) & 3;
    var3 = (field_5589[arg1]!.position.x + var18) & 255;
    var4 = (field_5589[arg1]!.position.field_1784 + var19) & 255;
    field_5589[arg1]!.field_1377 = var17 - 1;
    field_5589[arg1]!.position.level = var2;
    field_5589[arg1]!.position.x = var3;
    field_5589[arg1]!.position.field_1784 = var4;
    return false;
};

// 783 obf: bootstrap.ku.j
method_4523 = (arg0): void => {
    for (let var1 = 0; var1 < field_5595; var1++) {
        const var2 = field_5596[var1];
        const var3 = field_5589[var2]!.field_3002;
        const var4 = arg0.method_171();
        var3!.method_2388(arg0, var4);
    }
};

// 783 obf: bootstrap.ku.g
method_4524 = (): void => {
    for (let var1 = 0; var1 < field_5594.length; var1++) {
        const var2 = field_5594[var1];
        if (var2 === undefined || field_5589[var2]!.field_3003 === undefined || field_5589[var2]!.field_3002 == undefined || (field_5589[var2]!.field_3002.method_2486 as (arg0: unknown) => boolean)(field_5589[var2]!.field_3003)) {
            field_5594.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
