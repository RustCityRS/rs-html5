import type { MainLogicManager } from '../logic/MainLogicManager';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { PlayerEntity } from './entities/PlayerEntity';

// 780 obf: bootstrap.bte.y
let method_4664: () => PlayerEntity | undefined;
// 780 obf: bootstrap.bte.r
let method_4665: (arg0: Packet) => void;
// 780 obf: bootstrap.bte.m
let method_4666: (arg0: Packet) => void;
// 780 obf: bootstrap.bte.i
let method_4667: () => void;

// 780 obf: bootstrap.bte.D
let field_5919: {
    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1524: () => number };
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
};
// 780 obf: bootstrap.bte.A
const field_5920 = CoordFine();

// 780 obf: bootstrap.bte.x
// 780 obf: bootstrap.bte
export class PlayerList {
    // 780 obf: bootstrap.bte.z
    static readonly #field_5921 = false;

    private constructor() {}

    // 780 obf: bootstrap.bte._prl
    static readonly field_3571: number = 2048;

    // 780 obf: bootstrap.bte._prn
    static method_3227(): number {
        return field_5925;
    }

    // 780 obf: bootstrap.bte._bi
    // 780 obf: bootstrap.bte.u
    static method_7(arg0: {
        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1524: () => number };
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
    }): void {
        field_5919 = arg0;
    }

    // 780 obf: bootstrap.bte._can
    // 780 obf: bootstrap.bte.q
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        field_5925 = 0;
        for (let var1 = 0; var1 < field_5923; var1++) {
            if (field_5924[var1] !== undefined) {
                if (field_5924[var1]!.field_3572 !== undefined) {
                    (field_5924[var1]!.field_3572!.method_2426() as { method_607: () => void }).method_607();
                    field_5924[var1]!.field_3572!.method_607();
                }
                field_5924[var1] = undefined;
            }
        }
    }

    // 780 obf: bootstrap.bte._rn
    // 780 obf: bootstrap.bte.b
    static method_567(): void {
        if (field_5929.length > 0) {
            method_4667();
        }
        for (let var1 = 0; var1 < field_5925; var1++) {
            const var2 = field_5926[var1];
            const var3 = field_5924[var2]!.field_3572;
            if (var3 === undefined) {
                throw new Error('1325 ' + var2);
            }
            var3.method_3020();
            if (var3.method_1346()) {
                var3.method_3029();
            }
        }
    }

    // 780 obf: bootstrap.bte._ij
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_5925; var1++) {
            const var2 = field_5926[var1];
            const var3 = field_5924[var2]!.field_3572;
            if (var3 === undefined) {
                throw new Error('1326 ' + var2);
            }
            var3.method_3020();
            var3.method_1470();
        }
    }

    // 780 obf: bootstrap.bte._pro
    static method_3086(arg0: (arg0: PlayerEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_5925; var1++) {
            const var2 = field_5926[var1];
            const var3 = field_5924[var2]!.field_3572;
            if (var3 === undefined) {
                throw new Error('1327 ' + var2);
            }
            arg0(var3);
        }
    }

    // 780 obf: bootstrap.bte._blo
    static method_382(): PlayerEntity | undefined {
        field_5932 = 0;
        return method_4664();
    }

    // 780 obf: bootstrap.bte._blq
    static method_383(): PlayerEntity | undefined {
        if (field_5932 >= field_5925) {
            return undefined;
        }
        const var1 = field_5926[field_5932];
        const var2 = field_5924[var1]!.field_3572;
        if (var2 === undefined) {
            throw new Error('1328 ' + var1);
        }
        field_5932++;
        return var2;
    }

    // 780 obf: bootstrap.bte._prp
    static method_2796(arg0: (arg0: PlayerEntity | undefined, arg1: unknown) => unknown, arg1: unknown): PlayerEntity | null | undefined {
        for (let var1 = 0; var1 < field_5925; var1++) {
            const var2 = field_5926[var1];
            const var3 = field_5924[var2]!.field_3572;
            if (var3 === undefined) {
                throw new Error('1329 ' + var2);
            }
            if (arg0(var3, arg1)) {
                return var3;
            }
        }
        return null;
    }

    // 780 obf: bootstrap.bte._ifl
    static method_1481(arg0: number): PlayerEntity | undefined {
        if (field_5924[arg0] !== undefined) {
            return field_5924[arg0].field_3572;
        } else {
            return undefined;
        }
    }

    // 780 obf: bootstrap.bte._prq
    static method_3228(arg0: number): number {
        if (field_5924[arg0] !== undefined) {
            return field_5924[arg0].field_3311;
        } else {
            return -1;
        }
    }

    // 780 obf: bootstrap.bte._prr
    static method_3229(arg0: number, arg1: number): void {
        if (field_5924[arg0] !== undefined) {
            field_5924[arg0].field_3311 = arg1;
        }
    }

    // 780 obf: bootstrap.bte._prt
    static method_3226(arg0: number, arg1: unknown): void {
        if (field_5924[arg0] !== undefined) {
            field_5924[arg0].field_3573 = arg1;
        }
    }

    // 780 obf: bootstrap.bte._psg
    // 780 obf: bootstrap.bte.d
    static method_3230(arg0: Packet, arg1?: unknown): void {
        arg0.method_322();
        const var1 = field_5919.method_1523().method_1524();
        const var2 = arg0.method_323(30);
        (field_5924[var1] as
            | {
                  field_3572: PlayerEntity | undefined;
                  field_3311: number;
                  field_3573: unknown;
                  position: CoordGrid;
                  field_3574: boolean;
                  field_3575: boolean;
                  field_1009: number;
                  field_3341: number;
                  field_3576: number;
                  field_3577: boolean;
                  field_3578: boolean;
              }
            | {
                  position: CoordGrid;
                  field_3341: number;
                  field_3576: number;
                  field_3577: false;
                  field_3578: false;
                  field_3575: false;
                  field_3574: false;
                  field_3311: number;
              }
            | undefined) = {
            position: new CoordGrid(var2),
            field_3341: 0,
            field_3576: -1,
            field_3577: false,
            field_3578: false,
            field_3575: false,
            field_3574: false,
            field_3311: 0
        };
        const var3 = new GraphNode();
        const var4 = (field_5924[var1]!.field_3572 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_1457: {
                    // 780 obf: bootstrap._cjq
                    method_1523: () => { method_1524: () => number };
                    // 780 obf: bootstrap._cnh
                    field_1689: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var3,
            parent: null,
            world: null,
            level: field_5924[var1]!.position.level,
            field_1457: field_5919,
            slotID: var1
        }));
        (var4.method_3035 as ((arg0: CoordFine) => ReturnType<typeof var4.method_3035>) & typeof var4.method_3035)(
            CoordFine(
                field_5924[var1]!.position.level,
                field_5924[var1]!.position.x * MapConstants.field_937 + (var4.method_2179() * MapConstants.field_937) / 2,
                field_5924[var1]!.position.field_954 * MapConstants.field_937 + (var4.method_2179() * MapConstants.field_937) / 2
            )
        );
        var3.method_1537(var4);
        field_5925 = 0;
        field_5926[field_5925++] = var1;
        field_5927 = 0;
        for (let var5 = 1; var5 < field_5923; var5++) {
            if (var5 === var1) {
                continue;
            }
            const var6 = arg0.method_323(18);
            const var7 = (var6 >> 16) & 3;
            const var8 = (var6 >> 8) & 255;
            const var9 = var6 & 255;
            (field_5924[var5] as
                | {
                      field_3572: PlayerEntity | undefined;
                      field_3311: number;
                      field_3573: unknown;
                      position: CoordGrid;
                      field_3574: boolean;
                      field_3575: boolean;
                      field_1009: number;
                      field_3341: number;
                      field_3576: number;
                      field_3577: boolean;
                      field_3578: boolean;
                  }
                | {
                      position: CoordGrid;
                      field_3341: number;
                      field_3576: number;
                      field_3577: false;
                      field_3578: false;
                      field_3575: false;
                      field_3574: false;
                      field_3311: number;
                  }
                | undefined) = {
                position: new CoordGrid((var7 << 28) | (var8 << 14) | var9),
                field_3341: 0,
                field_3576: -1,
                field_3577: false,
                field_3578: false,
                field_3575: false,
                field_3574: false,
                field_3311: MoveSpeed.field_1502
            };
            field_5928[field_5927++] = var5;
        }
        arg0.method_325();
    }

    // 780 obf: bootstrap.bte._psi
    // 780 obf: bootstrap.bte.a
    static method_3231(arg0: Packet, arg1: unknown): void {
        field_5930 = 0;
        method_4665(arg0);
        method_4666(arg0);
        if (arg0.getPos() !== arg1) {
            throw new Error('1330 ' + arg0.getPos() + '1330 ' + arg1);
        }
    }
}

// 780 obf: bootstrap.bte.s
const field_5923 = PlayerList.field_3571;
// 780 obf: bootstrap.bte.C
const field_5924 = new Array<
    | {
          field_3572: PlayerEntity | undefined;
          field_3311: number;
          field_3573: unknown;
          position: CoordGrid;
          field_3574: boolean;
          field_3575: boolean;
          field_1009: number;
          field_3341: number;
          field_3576: number;
          field_3577: boolean;
          field_3578: boolean;
      }
    | undefined
>(field_5923);
// 780 obf: bootstrap.bte.h
let field_5925 = 0;

// 780 obf: bootstrap.bte.j
const field_5926 = new Array<number>(field_5923);
// 780 obf: bootstrap.bte.g
let field_5927 = 0;
// 780 obf: bootstrap.bte.k
const field_5928 = new Array<number>(field_5923);
// 780 obf: bootstrap.bte.f
const field_5929 = new Array<number>(0);
// 780 obf: bootstrap.bte.o
let field_5930 = 0;
// 780 obf: bootstrap.bte.v
const field_5931 = new Array<number>(field_5923);
// 780 obf: bootstrap.bte.n
let field_5932 = 0;

// 780 obf: bootstrap.bte.B
const method_4671 = PlayerList.method_382;

// 780 obf: bootstrap.bte.y
method_4664 = PlayerList.method_383;

// 780 obf: bootstrap.bte.r
method_4665 = (arg0: Packet): void => {
    let var1 = 0;
    arg0.method_322();
    for (let var2 = 0; var2 < field_5925; var2++) {
        const var3 = field_5926[var2];
        if (!field_5924[var3]!.field_3574) {
            if (var1 > 0) {
                var1--;
                field_5924[var3]!.field_3575 = true;
                continue;
            }
            const var4 = arg0.method_323(1);
            if (var4 === 0) {
                var1 = method_4674(arg0);
                field_5924[var3]!.field_3575 = true;
                continue;
            }
            method_4675(arg0, var3);
        }
    }
    arg0.method_325();
    if (var1 !== 0) {
        throw new Error('1331 ' + var1);
    }
    arg0.method_322();
    for (let var5 = 0; var5 < field_5925; var5++) {
        const var6 = field_5926[var5];
        if (field_5924[var6]!.field_3574) {
            if (var1 > 0) {
                var1--;
                field_5924[var6]!.field_3575 = true;
                continue;
            }
            const var7 = arg0.method_323(1);
            if (var7 === 0) {
                var1 = method_4674(arg0);
                field_5924[var6]!.field_3575 = true;
                continue;
            }
            method_4675(arg0, var6);
        }
    }
    arg0.method_325();
    if (var1 !== 0) {
        throw new Error('1332 ' + var1);
    }
    arg0.method_322();
    for (let var8 = 0; var8 < field_5927; var8++) {
        const var9 = field_5928[var8];
        if (field_5924[var9]!.field_3574) {
            if (var1 > 0) {
                var1--;
                field_5924[var9]!.field_3575 = true;
                continue;
            }
            const var10 = arg0.method_323(1);
            if (var10 === 0) {
                var1 = method_4674(arg0);
                field_5924[var9]!.field_3575 = true;
                continue;
            }
            if (method_4676(arg0, var9)) {
                field_5924[var9]!.field_3575 = true;
            }
        }
    }
    arg0.method_325();
    if (var1 !== 0) {
        throw new Error('1333 ' + var1);
    }
    arg0.method_322();
    for (let var11 = 0; var11 < field_5927; var11++) {
        const var12 = field_5928[var11];
        if (!field_5924[var12]!.field_3574) {
            if (var1 > 0) {
                var1--;
                field_5924[var12]!.field_3575 = true;
                continue;
            }
            const var13 = arg0.method_323(1);
            if (var13 === 0) {
                var1 = method_4674(arg0);
                field_5924[var12]!.field_3575 = true;
                continue;
            }
            if (method_4676(arg0, var12)) {
                field_5924[var12]!.field_3575 = true;
            }
        }
    }
    arg0.method_325();
    if (var1 !== 0) {
        throw new Error('1334 ' + var1);
    }
    field_5925 = 0;
    field_5927 = 0;
    for (let var14 = 1; var14 < field_5923; var14++) {
        if (field_5924[var14]!.field_3575) {
            field_5924[var14]!.field_3574 = true;
        } else {
            field_5924[var14]!.field_3574 = false;
        }
        field_5924[var14]!.field_3575 = false;
        if (field_5924[var14]!.field_3572 !== undefined) {
            field_5926[field_5925++] = var14;
        } else {
            field_5928[field_5927++] = var14;
        }
    }
};

// 780 obf: bootstrap.bte.E
const method_4674 = (arg0: Packet): number => {
    const var1 = arg0.method_323(2);
    let var2: number;
    if (var1 === 0) {
        var2 = 0;
    } else if (var1 === 1) {
        var2 = arg0.method_323(5);
    } else if (var1 === 2) {
        var2 = arg0.method_323(8);
    } else {
        var2 = arg0.method_323(11);
    }

    return var2;
};

// 780 obf: bootstrap.bte.p
const method_4675 = (arg0: Packet, arg1: number) => {
    let var1: number;
    let var2: number;
    let var3: CoordFine;
    let var4: number;
    let var5: number;

    const var6 = field_5919.field_1689.method_1511();
    const var7 = arg0.method_323(1) === 1;
    if (var7) {
        field_5931[field_5930++] = arg1;
    }
    const var8 = arg0.method_323(2);
    const var9 = field_5924[arg1]!.field_3572;
    if (var8 === 0) {
        if (var7) {
            return;
        }
        if (arg1 === field_5919.method_1523().method_1524()) {
            throw new Error('1335 ');
        }
        field_5924[arg1]!.field_3572!.method_2308(field_5920);
        const var10 = field_5924[arg1]!.position;
        var10.x = Math.floor(field_5920.field_953[0] / MapConstants.field_949);
        var10.field_954 = Math.floor(field_5920.field_953[2] / MapConstants.field_949);
        (var10 as typeof var10 & { field_1009: number }).field_1009 = field_5924[arg1]!.field_3311;
        (field_5924[arg1]!.field_3572!.method_1100() as { method_1488: () => void }).method_1488();
        field_5924[arg1]!.field_3572!.method_607();
        field_5924[arg1]!.field_3572 = undefined;
        if (arg0.method_323(1) !== 0) {
            method_4676(arg0, arg1);
        }
        return;
    }
    if (var8 === 1) {
        const var11 = arg0.method_323(3);
        const var12 = arg0.method_323(1) === 1;
        var9!.method_3026(field_5920);
        var1 = field_5920.field_953[0];
        var2 = field_5920.field_953[2];
        if (var12) {
            const var13 = arg0.method_323(2);
            if (var13 === 0) {
                var2 += MapConstants.field_937;
            } else if (var13 === 1) {
                var1 -= MapConstants.field_937;
            } else if (var13 === 2) {
                var1 += MapConstants.field_937;
            } else if (var13 === 3) {
                var2 -= MapConstants.field_937;
            }

            var1 = field_5920.field_953[0];
            var2 = field_5920.field_953[2];
        }
        if (var11 === 0) {
            var1 -= MapConstants.field_937;
            var2 -= MapConstants.field_937;
        } else if (var11 === 1) {
            var2 -= MapConstants.field_937;
        } else if (var11 === 2) {
            var1 += MapConstants.field_937;
            var2 -= MapConstants.field_937;
        } else if (var11 === 3) {
            var1 -= MapConstants.field_937;
        } else if (var11 === 4) {
            var1 += MapConstants.field_937;
        } else if (var11 === 5) {
            var1 -= MapConstants.field_937;
            var2 += MapConstants.field_937;
        } else if (var11 === 6) {
            var2 += MapConstants.field_937;
        } else if (var11 === 7) {
            var1 += MapConstants.field_937;
            var2 += MapConstants.field_937;
        }

        var3 = CoordFine(field_5920.level, var1, var2);
        var9!.method_3003(var3, field_5924[arg1]!.field_3311);
        return;
    }
    if (var8 == 2) {
        const var14 = arg0.method_323(4);
        var9!.method_3026(field_5920);
        var1 = field_5920.field_953[0];
        var2 = field_5920.field_953[2];
        if (var14 === 0) {
            var1 -= MapConstants.field_937 * 2;
            var2 -= MapConstants.field_937 * 2;
        } else if (var14 === 1) {
            var1 -= MapConstants.field_937;
            var2 -= MapConstants.field_937 * 2;
        } else if (var14 === 2) {
            var2 -= MapConstants.field_937 * 2;
        } else if (var14 === 3) {
            var1 += MapConstants.field_937;
            var2 -= MapConstants.field_937 * 2;
        } else if (var14 === 4) {
            var1 += MapConstants.field_937 * 2;
            var2 -= MapConstants.field_937 * 2;
        } else if (var14 === 5) {
            var1 -= MapConstants.field_937 * 2;
            var2 -= MapConstants.field_937;
        } else if (var14 === 6) {
            var1 += MapConstants.field_937 * 2;
            var2 -= MapConstants.field_937;
        } else if (var14 === 7) {
            var1 -= MapConstants.field_937 * 2;
        } else if (var14 === 8) {
            var1 += MapConstants.field_937 * 2;
        } else if (var14 === 9) {
            var1 -= MapConstants.field_937 * 2;
            var2 += MapConstants.field_937;
        } else if (var14 === 10) {
            var1 += MapConstants.field_937 * 2;
            var2 += MapConstants.field_937;
        } else if (var14 === 11) {
            var1 -= MapConstants.field_937 * 2;
            var2 += MapConstants.field_937 * 2;
        } else if (var14 === 12) {
            var1 -= MapConstants.field_937;
            var2 += MapConstants.field_937 * 2;
        } else if (var14 === 13) {
            var2 += MapConstants.field_937 * 2;
        } else if (var14 === 14) {
            var1 += MapConstants.field_937;
            var2 += MapConstants.field_937 * 2;
        } else if (var14 === 15) {
            var1 += MapConstants.field_937 * 2;
            var2 += MapConstants.field_937 * 2;
        }

        var3 = CoordFine(field_5920.level, var1, var2);
        var9!.method_3003(var3, field_5924[arg1]!.field_3311);
        return;
    }
    const var15 = arg0.method_323(1);
    if (var15 === 0) {
        const var16 = arg0.method_323(15);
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
        var9!.method_3026(field_5920);
        var1 = field_5920.field_953[0] + var17 * MapConstants.field_937;
        var2 = field_5920.field_953[2] + var18 * MapConstants.field_937;
        var3 = CoordFine((field_5920.level + var5) & 3, var1, var2);
        if (var4 - 1 == MoveSpeed.field_1506) {
            var9!.method_3035(var3, true);
        } else {
            field_5924[arg1]!.field_3311 = var4 - 1;
            var9!.method_3003(var3, field_5924[arg1]!.field_3311);
        }
        var9!.method_1395((field_5920.level + var5) & 3);
        return;
    }
    var4 = arg0.method_323(3);
    const var19 = arg0.method_323(30);
    var5 = (var19 >> 28) & 3;
    const var20 = ((var19 >> 14) & 16383) * MapConstants.field_937;
    const var21 = (var19 & 16383) * MapConstants.field_937;
    var9!.method_3026(field_5920);
    var1 = (field_5920.field_953[0] + var20) & (16384 * MapConstants.field_937 - 1);
    var2 = (field_5920.field_953[2] + var21) & (16384 * MapConstants.field_937 - 1);
    var3 = CoordFine((field_5920.level + var5) & 3, var1, var2);
    if (var4 - 1 == MoveSpeed.field_1506) {
        var9!.method_3035(var3, true);
    } else {
        field_5924[arg1]!.field_3311 = var4 - 1;
        var9!.method_3003(var3, field_5924[arg1]!.field_3311);
    }
    var9!.method_1395((field_5920.level + var5) & 3);
};

// 780 obf: bootstrap.bte.e
const method_4676 = (arg0: Packet, arg1: number): boolean => {
    let var1: number;
    let var2: number;
    let var3: number;
    let var4: number;

    const var5 = arg0.method_323(2);
    if (var5 === 0) {
        if (arg0.method_323(1) !== 0) {
            method_4676(arg0, arg1);
        }
        const var6 = arg0.method_323(6);
        const var7 = arg0.method_323(6);
        const var8 = arg0.method_323(1) === 1;
        if (var8) {
            field_5931[field_5930++] = arg1;
        }
        if (field_5924[arg1]!.field_3572 !== undefined) {
            throw new Error('1336 ');
        }
        const var9 = field_5924[arg1]!.position;
        const var10 = (var9.x << 6) + var6;
        const var11 = (var9.field_954 << 6) + var7;
        const var12 = new GraphNode();
        const var13 = (field_5924[arg1]!.field_3572 = new (
            PlayerEntity as (new (arg0: {
                node: GraphNode;
                parent: null;
                world: null;
                level: number;
                field_1457: {
                    // 780 obf: bootstrap._cjq
                    method_1523: () => { method_1524: () => number };
                    // 780 obf: bootstrap._cnh
                    field_1689: typeof MainLogicManager;
                };
                slotID: number;
            }) => PlayerEntity) &
                typeof PlayerEntity
        )({
            node: var12,
            parent: null,
            world: null,
            level: var9.level,
            field_1457: field_5919,
            slotID: arg1
        }));
        var12.method_1537(var13);
        if (field_5924[arg1]!.field_3573 !== undefined && !(var13.method_3218 as ((arg0: {} | null) => boolean) & typeof var13.method_3218)(field_5924[arg1]!.field_3573)) {
            field_5929.push(arg1);
        }
        (var13.method_3035 as ((arg0: CoordFine) => ReturnType<typeof var13.method_3035>) & typeof var13.method_3035)(
            CoordFine(
                field_5924[arg1]!.position.level,
                var10 * MapConstants.field_937 + (var13.method_2179() * MapConstants.field_937) / 2,
                var11 * MapConstants.field_937 + (var13.method_2179() * MapConstants.field_937) / 2
            )
        );
        return true;
    }
    if (var5 === 1) {
        var1 = arg0.method_323(2);
        field_5924[arg1]!.position.level = (field_5924[arg1]!.position.level + var1) & 3;
        return false;
    }
    if (var5 === 2) {
        const var14 = arg0.method_323(5);
        var1 = (var14 >> 3) & 3;
        const var15 = var14 & 7;
        var2 = (field_5924[arg1]!.position.level + var1) & 3;
        var3 = field_5924[arg1]!.position.x & 255;
        var4 = field_5924[arg1]!.position.field_954 & 255;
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
        field_5924[arg1]!.position.level = var2;
        field_5924[arg1]!.position.x = var3;
        field_5924[arg1]!.position.field_954 = var4;
        return false;
    }
    const var16 = arg0.method_323(20);
    const var17 = (var16 >> 18) & 3;
    var1 = (var16 >> 16) & 3;
    const var18 = (var16 >> 8) & 255;
    const var19 = var16 & 255;
    var2 = (field_5924[arg1]!.position.level + var1) & 3;
    var3 = (field_5924[arg1]!.position.x + var18) & 255;
    var4 = (field_5924[arg1]!.position.field_954 + var19) & 255;
    field_5924[arg1]!.field_1009 = var17 - 1;
    field_5924[arg1]!.position.level = var2;
    field_5924[arg1]!.position.x = var3;
    field_5924[arg1]!.position.field_954 = var4;
    return false;
};

// 780 obf: bootstrap.bte.m
method_4666 = (arg0): void => {
    for (let var1 = 0; var1 < field_5930; var1++) {
        const var2 = field_5931[var1];
        const var3 = field_5924[var2]!.field_3572;
        const var4 = arg0.method_69();
        var3!.method_3001(arg0, var4);
    }
};

// 780 obf: bootstrap.bte.i
method_4667 = (): void => {
    for (let var1 = 0; var1 < field_5929.length; var1++) {
        const var2 = field_5929[var1];
        if (var2 === undefined || field_5924[var2]!.field_3573 === undefined || field_5924[var2]!.field_3572 == undefined || (field_5924[var2]!.field_3572.method_3218 as (arg0: unknown) => boolean)(field_5924[var2]!.field_3573)) {
            field_5929.splice(var1, 1);
            var1--;
            continue;
        }
    }
};
