import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { PlayerGroupMembershipStatus } from '../../game/runetek5/group/PlayerGroupMembershipStatus';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 831 obf: bootstrap.bhf.b
let method_4659: () => PlayerEntity | undefined;
// 831 obf: bootstrap.bhf.h
let method_4660: () => void;
// 831 obf: bootstrap.bhf.x
let method_4661: (arg0: Packet) => void;
// 831 obf: bootstrap.bhf.q
let method_4662: (arg0: Packet) => void;
// 831 obf: bootstrap.bhf.m
let method_4663: () => void;

// 831 obf: bootstrap.bhf.y
let field_5544: {
    // 831 obf: bootstrap._clb
    method_1810: () => { method_1734: () => number };

    // 831 obf: bootstrap._cld
    method_1895: () => unknown;

    // 831 obf: bootstrap._cle
    method_1896: (arg0: PlayerEntity) => void;
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
};
// 831 obf: bootstrap.bhf.C
const field_5545 = CoordFine();

// 831 obf: bootstrap.bhf.A
// 831 obf: bootstrap.bhf
export class PlayerList {
    private constructor() {}

    // 831 obf: bootstrap.bhf._qqc
    static readonly field_2330: number = -2;

    // 831 obf: bootstrap.bhf._qqd
    static readonly field_2331: number = 2048;

    // 831 obf: bootstrap.bhf._qqf
    static method_1879(): number {
        return field_5550;
    }

    // 831 obf: bootstrap.bhf._bg
    // 831 obf: bootstrap.bhf.D
    static method_21(arg0: {
        // 831 obf: bootstrap._clb
        method_1810: () => { method_1734: () => number };

        // 831 obf: bootstrap._cld
        method_1895: () => unknown;

        // 831 obf: bootstrap._cle
        method_1896: (arg0: PlayerEntity) => void;
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
    }): void {
        field_5544 = arg0;
    }

    // 831 obf: bootstrap.bhf._cbr
    // 831 obf: bootstrap.bhf.G
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        field_5550 = 0;
        for (let var1 = 0; var1 < field_5548; var1++) {
            if (field_5549[var1] !== undefined) {
                if (field_5549[var1]!.field_2332 !== undefined) {
                    const var2 = field_5549[var1]!.field_2332!.method_1852();
                    if (var2 !== null && var2 !== undefined) {
                        (var2 as typeof var2 & { method_420: () => void }).method_420();
                    }
                    field_5549[var1]!.field_2332!.method_420();
                }
                field_5549[var1] = undefined;
            }
        }
    }

    // 831 obf: bootstrap.bhf._sg
    // 831 obf: bootstrap.bhf.t
    static method_434(): void {
        if (field_5554.length > 0) {
            method_4663();
        }
        for (let var1 = 0; var1 < field_5550; var1++) {
            const var2 = field_5551[var1];
            const var3 = field_5549[var2]!.field_2332;
            if (var3 === undefined) {
                throw new Error('729 ' + var2);
            }
            var3.method_1777();
            if (var3.method_1361()) {
                var3.method_1788();
            }
        }
    }

    // 831 obf: bootstrap.bhf._iv
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_5550; var1++) {
            const var2 = field_5551[var1];
            const var3 = field_5549[var2]!.field_2332;
            if (var3 === undefined) {
                throw new Error('730 ' + var2);
            }
            var3.method_1777();
            var3.method_1507();
        }
    }

    // 831 obf: bootstrap.bhf._qqh
    static method_1899(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_5550; var1++) {
            const var2 = field_5551[var1];
            const var3 = field_5549[var2]!.field_2332;
            if (var3 === undefined) {
                throw new Error('731 ' + var2);
            }
            arg0(var3);
        }
    }

    // 831 obf: bootstrap.bhf._bmn
    static getFirst(): PlayerEntity | undefined {
        field_5557 = 0;
        return method_4659();
    }

    // 831 obf: bootstrap.bhf._bmo
    static getNext(): PlayerEntity | undefined {
        if (field_5557 >= field_5550) {
            return undefined;
        }
        const var1 = field_5551[field_5557];
        const var2 = field_5549[var1]!.field_2332;
        if (var2 === undefined) {
            throw new Error('732 ' + var1);
        }
        field_5557++;
        return var2;
    }

    // 831 obf: bootstrap.bhf._qqi
    static method_1900(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_5550; var1++) {
            const var2 = field_5551[var1];
            const var3 = field_5549[var2]!.field_2332;
            if (var3 === undefined) {
                throw new Error('733 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 831 obf: bootstrap.bhf._iru
    static method_1690(arg0: number): PlayerEntity | undefined {
        if (field_5549[arg0] !== undefined) {
            return field_5549[arg0].field_2332;
        } else {
            return undefined;
        }
    }

    // 831 obf: bootstrap.bhf._qqj
    static method_1901(arg0: number): number {
        if (field_5549[arg0] !== undefined) {
            return field_5549[arg0].field_2254;
        } else {
            return -1;
        }
    }

    // 831 obf: bootstrap.bhf._qql
    static method_1902(arg0: number, arg1: number): void {
        if (field_5549[arg0] !== undefined) {
            field_5549[arg0].field_2254 = arg1;
        }
    }

    // 831 obf: bootstrap.bhf._qqo
    static method_1877(arg0: number, arg1: unknown): void {
        if (field_5549[arg0] !== undefined) {
            field_5549[arg0].field_2333 = arg1;
        }
    }

    // 831 obf: bootstrap.bhf._qqr
    static method_1876(arg0: number, arg1: unknown): void {
        if (field_5549[arg0] !== undefined) {
            field_5549[arg0].field_2334 = arg1;
        }
    }

    // 831 obf: bootstrap.bhf._qrf
    // 831 obf: bootstrap.bhf.j
    static method_1903(arg0: Packet, arg1?: unknown): void {
        arg0.method_248();
        const var1 = field_5544.method_1810().method_1734();
        const var2 = arg0.method_249(30);
        (field_5549[var1] as
            | {
                  field_2332: PlayerEntity | undefined;
                  field_2254: number;
                  field_2333: unknown;
                  field_2334: unknown;
                  position: CoordGrid;
                  field_2335: boolean;
                  field_2336: boolean;
                  field_1441: number;
                  field_2286: number;
                  field_2337: number;
                  field_2338: number;
                  field_2339: boolean;
              }
            | {
                  position: CoordGrid;
                  field_2286: number;
                  field_2337: number;
                  field_2338: 0;
                  field_2339: false;
                  field_2336: false;
                  field_2335: false;
                  field_2254: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_2286: 0,
            field_2337: -1,
            field_2338: PlayerGroupMembershipStatus.field_2120,
            field_2339: false,
            field_2336: false,
            field_2335: false,
            field_2254: 0
        };
        {
            if (field_5544.method_1895() === undefined) {
                method_4660();
            }
            const var3 = new GraphNode();
            const var4 = (field_5549[var1]!.field_2332 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2118: {
                        // 831 obf: bootstrap._clb
                        method_1810: () => { method_1734: () => number };

                        // 831 obf: bootstrap._cld
                        method_1895: () => unknown;

                        // 831 obf: bootstrap._cle
                        method_1896: (arg0: PlayerEntity) => void;
                        // 831 obf: bootstrap._coy
                        field_2255: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var3,
                parent: null,
                world: null,
                level: field_5549[var1]!.position.level,
                field_2118: field_5544,
                slotID: var1
            }));
            (var4.method_1794 as ((arg0: CoordFine) => ReturnType<typeof var4.method_1794>) & typeof var4.method_1794)(
                CoordFine(
                    field_5549[var1]!.position.level,
                    field_5549[var1]!.position.x * MapConstants.field_912 + (var4.method_1750() * MapConstants.field_912) / 2,
                    field_5549[var1]!.position.field_1989 * MapConstants.field_912 + (var4.method_1750() * MapConstants.field_912) / 2
                )
            );
            var3.method_1886(var4);
        }
        field_5550 = 0;
        field_5551[field_5550++] = var1;
        field_5552 = 0;
        for (let var5 = 1; var5 < field_5548; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_249(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_5549[var5] as
                | {
                      field_2332: PlayerEntity | undefined;
                      field_2254: number;
                      field_2333: unknown;
                      field_2334: unknown;
                      position: CoordGrid;
                      field_2335: boolean;
                      field_2336: boolean;
                      field_1441: number;
                      field_2286: number;
                      field_2337: number;
                      field_2338: number;
                      field_2339: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_2286: number;
                      field_2337: number;
                      field_2338: 0;
                      field_2339: false;
                      field_2336: false;
                      field_2335: false;
                      field_2254: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_2286: 0,
                field_2337: -1,
                field_2338: PlayerGroupMembershipStatus.field_2120,
                field_2339: false,
                field_2336: false,
                field_2335: false,
                field_2254: MoveSpeed.field_98
            };
            field_5553[field_5552++] = var5;
        }
        arg0.method_251();
    }

    // 831 obf: bootstrap.bhf._qrg
    static method_1904: () => void;

    // 831 obf: bootstrap.bhf._qri
    static method_1905: (arg0: Packet, arg1: unknown) => void;
}

// 831 obf: bootstrap.bhf.a
const field_5546 = PlayerList.field_2330;
// 831 obf: bootstrap.bhf.B
const field_5547 = false;

// 831 obf: bootstrap.bhf.I
const field_5548 = PlayerList.field_2331;
// 831 obf: bootstrap.bhf.F
const field_5549 = new Array<
    | {
          field_2332: PlayerEntity | undefined;
          field_2254: number;
          field_2333: unknown;
          field_2334: unknown;
          position: CoordGrid;
          field_2335: boolean;
          field_2336: boolean;
          field_1441: number;
          field_2286: number;
          field_2337: number;
          field_2338: number;
          field_2339: boolean;
      }
    | undefined
>(field_5548);
// 831 obf: bootstrap.bhf.k
let field_5550 = 0;

// 831 obf: bootstrap.bhf.n
const field_5551 = new Array<number>(field_5548);
// 831 obf: bootstrap.bhf.i
let field_5552 = 0;
// 831 obf: bootstrap.bhf.o
const field_5553 = new Array<number>(field_5548);
// 831 obf: bootstrap.bhf.g
const field_5554 = new Array<number>(0);
// 831 obf: bootstrap.bhf.s
let field_5555 = 0;
// 831 obf: bootstrap.bhf.z
const field_5556 = new Array<number>(field_5548);
// 831 obf: bootstrap.bhf.r
let field_5557 = 0;

// 831 obf: bootstrap.bhf.c
const method_4667 = PlayerList.getFirst;

// 831 obf: bootstrap.bhf.b
method_4659 = PlayerList.getNext;

// 831 obf: bootstrap.bhf.h
method_4660 = (): void => {
    {
        const var1 = new GraphNode();
        const var2 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_2118: {
                    // 831 obf: bootstrap._clb
                    method_1810: () => { method_1734: () => number };

                    // 831 obf: bootstrap._cld
                    method_1895: () => unknown;

                    // 831 obf: bootstrap._cle
                    method_1896: (arg0: PlayerEntity) => void;
                    // 831 obf: bootstrap._coy
                    field_2255: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var1,
            parent: null,
            world: null,
            level: 0,
            field_2118: field_5544,
            slotID: field_5546
        });
        field_5544.method_1896(var2);
    }
};
// 831 obf: bootstrap.bhf._qrg
PlayerList.method_1904 = method_4660;

// 831 obf: bootstrap.bhf.e
const method_4669 = (arg0: Packet, arg1: unknown): void => {
    field_5555 = 0;
    method_4661(arg0);
    method_4662(arg0);
    if (arg0.getPos() !== arg1) {
        throw new Error('734 ' + arg0.getPos() + '734 ' + arg1);
    }
};
// 831 obf: bootstrap.bhf._qri
PlayerList.method_1905 = method_4669;

// 831 obf: bootstrap.bhf.x
method_4661 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_248();
    for (let var2 = 0; var2 < field_5550; var2++) {
        const var3 = field_5551[var2];
        if (!field_5549[var3]!.field_2335) {
            if (var1 > 0) {
                var1--;
                field_5549[var3]!.field_2336 = true;
                continue;
            }
            const var4 = arg0.method_249(1);
            if (var4 === 0) {
                var1 = method_4670(arg0);
                field_5549[var3]!.field_2336 = true;
                continue;
            }
            method_4671(arg0, var3);
        }
    }
    arg0.method_251();
    if (var1 !== 0) {
        throw new Error('735 ' + var1);
    }
    arg0.method_248();
    for (let var5 = 0; var5 < field_5550; var5++) {
        const var6 = field_5551[var5];
        if (field_5549[var6]!.field_2335) {
            if (var1 > 0) {
                var1--;
                field_5549[var6]!.field_2336 = true;
                continue;
            }
            const var7 = arg0.method_249(1);
            if (var7 === 0) {
                var1 = method_4670(arg0);
                field_5549[var6]!.field_2336 = true;
                continue;
            }
            method_4671(arg0, var6);
        }
    }
    arg0.method_251();
    if (var1 !== 0) {
        throw new Error('736 ' + var1);
    }
    arg0.method_248();
    for (let var8 = 0; var8 < field_5552; var8++) {
        const var9 = field_5553[var8];
        if (field_5549[var9]!.field_2335) {
            if (var1 > 0) {
                var1--;
                field_5549[var9]!.field_2336 = true;
                continue;
            }
            const var10 = arg0.method_249(1);
            if (var10 === 0) {
                var1 = method_4670(arg0);
                field_5549[var9]!.field_2336 = true;
                continue;
            }
            if (method_4672(arg0, var9)) {
                field_5549[var9]!.field_2336 = true;
            }
        }
    }
    arg0.method_251();
    if (var1 !== 0) {
        throw new Error('737 ' + var1);
    }
    arg0.method_248();
    for (let var11 = 0; var11 < field_5552; var11++) {
        const var12 = field_5553[var11];
        if (!field_5549[var12]!.field_2335) {
            if (var1 > 0) {
                var1--;
                field_5549[var12]!.field_2336 = true;
                continue;
            }
            const var13 = arg0.method_249(1);
            if (var13 === 0) {
                var1 = method_4670(arg0);
                field_5549[var12]!.field_2336 = true;
                continue;
            }
            if (method_4672(arg0, var12)) {
                field_5549[var12]!.field_2336 = true;
            }
        }
    }
    arg0.method_251();
    if (var1 !== 0) {
        throw new Error('738 ' + var1);
    }
    field_5550 = 0;
    field_5552 = 0;
    for (let var14 = 1; var14 < field_5548; var14++) {
        if (field_5549[var14]!.field_2336) {
            field_5549[var14]!.field_2335 = true;
        } else {
            field_5549[var14]!.field_2335 = false;
        }
        field_5549[var14]!.field_2336 = false;
        if (field_5549[var14]!.field_2332 !== undefined) {
            field_5551[field_5550++] = var14;
        } else {
            field_5553[field_5552++] = var14;
        }
    }
};

// 831 obf: bootstrap.bhf.H
const method_4670 = (arg0: Packet): number => {
    const var1 = arg0.method_249(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_249(5);
    } else if (var1 === 2) {
        var2 = arg0.method_249(8);
    } else {
        var2 = arg0.method_249(11);
    }

    return var2;
};

// 831 obf: bootstrap.bhf.v
const method_4671 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_5544.field_2255.method_1897();
    const var7 = arg0.method_249(1) === 1;
    if (var7) {
        field_5556[field_5555++] = arg1;
    }
    const var8 = arg0.method_249(2);
    const var9 = field_5549[arg1]!.field_2332;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_5544.method_1810().method_1734()) {
            throw new Error('739 ');
        }
        field_5549[arg1]!.field_2332!.method_1784(field_5545);
        const var10 = field_5549[arg1]!.position;
        var10.x = Math.floor(field_5545.field_1920[0] / MapConstants.field_924);
        var10.field_1989 = Math.floor(field_5545.field_1920[2] / MapConstants.field_924);
        (var10 as typeof var10 & { field_1441: number }).field_1441 = field_5549[arg1]!.field_2254;
        (field_5549[arg1]!.field_2332!.method_1290() as { method_1817: () => void }).method_1817();
        field_5549[arg1]!.field_2332!.method_420();
        field_5549[arg1]!.field_2332 = undefined;
        if (arg0.method_249(1) !== 0) {
            method_4672(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_249(3);
        const var12 = arg0.method_249(1) === 1;
        var9!.method_1785(field_5545);
        var1 = field_5545.field_1920[0];
        var2 = field_5545.field_1920[2];
        if (var12) {
            const var13 = arg0.method_249(2);
            if (var13 === 0) {
                var2 += MapConstants.field_912;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_912;
            } else if (var13 === 2) {
                var1 += MapConstants.field_912;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_912;
            }

            var1 = field_5545.field_1920[0];
            var2 = field_5545.field_1920[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_912;
            var2 -= MapConstants.field_912;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_912;
        } else if (var11 === 2) {
            var1 += MapConstants.field_912;
            var2 -= MapConstants.field_912;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_912;
        } else if (var11 === 4) {
            var1 += MapConstants.field_912;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_912;
            var2 += MapConstants.field_912;
        } else if (var11 === 6) {
            var2 += MapConstants.field_912;
        } else if (var11 === 7) {
            var1 += MapConstants.field_912;
            var2 += MapConstants.field_912;
        }

        var3 = CoordFine(field_5545.level, var1, var2);
        var9!.method_1757(var3, field_5549[arg1]!.field_2254);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_249(4);
        var9!.method_1785(field_5545);
        var1 = field_5545.field_1920[0];
        var2 = field_5545.field_1920[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_912 * 2;
            var2 -= MapConstants.field_912 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_912;
            var2 -= MapConstants.field_912 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_912 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_912;
            var2 -= MapConstants.field_912 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_912 * 2;
            var2 -= MapConstants.field_912 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_912 * 2;
            var2 -= MapConstants.field_912;
        } else if (var14 === 6) {
            var1 += MapConstants.field_912 * 2;
            var2 -= MapConstants.field_912;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_912 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_912 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_912 * 2;
            var2 += MapConstants.field_912;
        } else if (var14 === 10) {
            var1 += MapConstants.field_912 * 2;
            var2 += MapConstants.field_912;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_912 * 2;
            var2 += MapConstants.field_912 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_912;
            var2 += MapConstants.field_912 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_912 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_912;
            var2 += MapConstants.field_912 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_912 * 2;
            var2 += MapConstants.field_912 * 2;
        }

        var3 = CoordFine(field_5545.level, var1, var2);
        var9!.method_1757(var3, field_5549[arg1]!.field_2254);
        return;
    }
    const var15 = arg0.method_249(1);
    if (var15 === 0) {
        const var16 = arg0.method_249(15);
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
        var9!.method_1785(field_5545);
        var1 = field_5545.field_1920[0] + var17 * MapConstants.field_912;
        var2 = field_5545.field_1920[2] + var18 * MapConstants.field_912;
        var3 = CoordFine((field_5545.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_102) {
            var9!.method_1794(var3, true);
        } else {
            field_5549[arg1]!.field_2254 = var4 - 1;
            var9!.method_1757(var3, field_5549[arg1]!.field_2254);
        }
        var9!.method_1638((field_5545.level + var5) & 3);
        return;
    }
    var4 = arg0.method_249(3);
    const var19 = arg0.method_249(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_912;
    const var21 = (var19 & 16383) * MapConstants.field_912;
    var9!.method_1785(field_5545);
    var1 = (field_5545.field_1920[0] + var20) & (16384 * MapConstants.field_912 - 1);
    var2 = (field_5545.field_1920[2] + var21) & (16384 * MapConstants.field_912 - 1);
    var3 = CoordFine((field_5545.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_102) {
        var9!.method_1794(var3, true);
    } else {
        field_5549[arg1]!.field_2254 = var4 - 1;
        var9!.method_1757(var3, field_5549[arg1]!.field_2254);
    }
    var9!.method_1638((field_5545.level + var5) & 3);
};

// 831 obf: bootstrap.bhf.d
const method_4672 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_249(2);
    if (var5 === 0) {
        if (arg0.method_249(1) !== 0) {
            method_4672(arg0, arg1);
        }
        const var6 = arg0.method_249(6);
        const var7 = arg0.method_249(6);
        const var8 = arg0.method_249(1) === 1;
        if (var8) {
            field_5556[field_5555++] = arg1;
        }
        if (field_5549[arg1]!.field_2332 !== undefined) {
            throw new Error('740 ');
        }
        {
            const var9 = field_5549[arg1]!.position;
            const var10 = (var9.x << 6) + var6;
            const var11 = (var9.field_1989 << 6) + var7;
            const var12 = new GraphNode();
            const var13 = (field_5549[arg1]!.field_2332 = new (
                PlayerEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2118: {
                        // 831 obf: bootstrap._clb
                        method_1810: () => { method_1734: () => number };

                        // 831 obf: bootstrap._cld
                        method_1895: () => unknown;

                        // 831 obf: bootstrap._cle
                        method_1896: (arg0: PlayerEntity) => void;
                        // 831 obf: bootstrap._coy
                        field_2255: typeof MainLogicManager;
                    };
                    slotID: number;
                }) => PlayerEntity) &
                    typeof PlayerEntity
            )({
                node: var12,
                parent: null,
                world: null,
                level: var9.level,
                field_2118: field_5544,
                slotID: arg1
            }));
            var12.method_1886(var13);
            if (field_5549[arg1]!.field_2333 !== undefined && !(var13.method_1861 as ((arg0: {} | null) => boolean) & typeof var13.method_1861)(field_5549[arg1]!.field_2333)) {
                field_5554.push(arg1);
            }
            if (field_5549[arg1]!.field_2334 !== undefined) {
                (var13.method_1862 as ((arg0: {} | null) => void) & typeof var13.method_1862)(field_5549[arg1]!.field_2334);
            }
            (var13.method_1794 as ((arg0: CoordFine) => ReturnType<typeof var13.method_1794>) & typeof var13.method_1794)(
                CoordFine(
                    field_5549[arg1]!.position.level,
                    var10 * MapConstants.field_912 + (var13.method_1750() * MapConstants.field_912) / 2,
                    var11 * MapConstants.field_912 + (var13.method_1750() * MapConstants.field_912) / 2
                )
            );
        }
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_249(2);
        field_5549[arg1]!.position.level = (field_5549[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_249(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_5549[arg1]!.position.level + var1) & 3;
        var3 = field_5549[arg1]!.position.x & 255;
        var4 = field_5549[arg1]!.position.field_1989 & 255;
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
        field_5549[arg1]!.position.level = var2;
        field_5549[arg1]!.position.x = var3;
        field_5549[arg1]!.position.field_1989 = var4;
        return false;
    }
    const var16 = arg0.method_249(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_5549[arg1]!.position.level + var1) & 3;
    var3 = (field_5549[arg1]!.position.x + var18) & 255;
    var4 = (field_5549[arg1]!.position.field_1989 + var19) & 255;
    field_5549[arg1]!.field_1441 = var17 - 1;
    field_5549[arg1]!.position.level = var2;
    field_5549[arg1]!.position.x = var3;
    field_5549[arg1]!.position.field_1989 = var4;
    return false;
};

// 831 obf: bootstrap.bhf.q
method_4662 = (arg0): void => {
    for (let var1 = 0; var1 < field_5555; var1++) {
        const var2 = field_5556[var1];
        const var3 = field_5549[var2]!.field_2332;
        const var4 = arg0.method_226();
        var3!.method_1755(arg0, var4);
    }
};

// 831 obf: bootstrap.bhf.m
method_4663 = (): void => {
    for (let var1 = 0; var1 < field_5554.length; var1++) {
        const var2 = field_5554[var1];
        if (var2 === undefined || field_5549[var2]!.field_2333 === undefined || field_5549[var2]!.field_2332 == undefined || (field_5549[var2]!.field_2332.method_1861 as (arg0: unknown) => boolean)(field_5549[var2]!.field_2333)) {
            field_5554.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
