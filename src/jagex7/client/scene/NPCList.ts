import type { MiniMenu } from '../minimenu/MiniMenu';
import type { Packet } from '../../bytepacking/Packet';
import { MapConstants } from '../../constants/MapConstants';
import { MoveSpeed } from '../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../game/shared/movement/CoordGrid';
import { Direction } from '../../game/shared/movement/Direction';
import { GraphNode } from '../../graphics/runetek7/scenegraph/GraphNode';
import { AngleConversion } from '../../math/conversion/AngleConversion';
import { NPCConstants } from './NPCConstants';
import { NPCEntity } from './entities/NPCEntity';

// 822 obf: bootstrap.rv.r
let method_5414: () => NPCEntity | undefined;
// 822 obf: bootstrap.rv.g
let method_5415: (arg0: Packet) => void;
// 822 obf: bootstrap.rv.y
let method_5416: (
    arg0: { method_849: (arg0: unknown) => number; method_848: (arg0: number) => number },
    arg1: unknown,
    arg2: unknown
) => void;
// 822 obf: bootstrap.rv.x
let method_5417: (arg0: Packet) => void;

// 822 obf: bootstrap.rv.n
let field_7073: {
    // 822 obf: bootstrap._cng
    field_3362: typeof MiniMenu;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1608: () => { method_1782: (arg0: unknown) => unknown } };
};
// 822 obf: bootstrap.rv.a
const field_7074 = new CoordGrid();
// 822 obf: bootstrap.rv.k
const field_7075 = true;
// 822 obf: bootstrap.rv.i
const field_7076 = 1024;
// 822 obf: bootstrap.rv.B
let field_7077 = 0;
// 822 obf: bootstrap.rv.m
let field_7078: Record<number, NPCEntity | undefined> = {};
// 822 obf: bootstrap.rv.A
let field_7079 = 0;
// 822 obf: bootstrap.rv.c
const field_7080 = new Array<number>(field_7076);
// 822 obf: bootstrap.rv.q
let field_7081 = 0;
// 822 obf: bootstrap.rv.C
const field_7082 = new Array<number>(field_7076);
// 822 obf: bootstrap.rv.h
let field_7083 = 0;
// 822 obf: bootstrap.rv.t
const field_7084 = new Array<number>(field_7076);

// 822 obf: bootstrap.rv.u
// 822 obf: bootstrap.rv
export class NPCList {
    // 822 obf: bootstrap.rv.d
    static #field_7085 = 0;

    private constructor() {}

    // 822 obf: bootstrap.rv._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cng
        field_3362: typeof MiniMenu;

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1608: () => { method_1782: (arg0: unknown) => unknown } };
    }): void {
        field_7073 = arg0;
    }

    // 822 obf: bootstrap.rv._car
    static method_2255(arg0?: unknown, arg1?: unknown): void {
        field_7078 = {};
        field_7079 = 0;
        field_7081 = 0;
    }

    // 822 obf: bootstrap.rv._rt
    static method_196(): void {
        for (let var1 = 0; var1 < field_7079; var1++) {
            const var2 = field_7080[var1];
            const var3 = field_7078[var2];
            if (var3 === undefined) {
                throw new Error('793 ' + var2);
            }
            var3.method_1776();
            if (var3.method_1176()) {
                var3.method_1787();
            }
        }
    }

    // 822 obf: bootstrap.rv._jf
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_7079; var1++) {
            const var2 = field_7080[var1];
            const var3 = field_7078[var2];
            if (var3 === undefined) {
                throw new Error('794 ' + var2);
            }
            var3.method_1776();
            var3.method_1529();
        }
    }

    // 822 obf: bootstrap.rv._cty
    static method_2966(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_7079; var1++) {
            const var2 = field_7080[var1];
            const var3 = field_7078[var2];
            if (var3 === undefined) {
                throw new Error('795 ' + var2);
            }
            arg0(var3);
        }
    }

    // 822 obf: bootstrap.rv.s
    // 822 obf: bootstrap.rv._bls
    static method_474(): NPCEntity | undefined {
        NPCList.#field_7085 = 0;
        return method_5414();
    }

    // 822 obf: bootstrap.rv._blt
    static method_475(): NPCEntity | undefined {
        if (NPCList.#field_7085 >= field_7079) {
            return undefined;
        }
        const var1 = field_7080[NPCList.#field_7085];
        const var2 = field_7078[var1];
        if (var2 === undefined) {
            throw new Error('796 ' + var1);
        }
        NPCList.#field_7085++;
        return var2;
    }

    // 822 obf: bootstrap.rv._cua
    static method_1617(arg0: number): NPCEntity | undefined {
        return field_7078[arg0];
    }

    // 822 obf: bootstrap.rv._cuc
    // 822 obf: bootstrap.rv.o
    static method_3301(arg0: Packet, arg1: unknown, arg2: unknown): void {
        field_7077++;
        field_7081 = 0;
        field_7083 = 0;
        arg0.method_847();
        method_5415(arg0);
        (method_5416 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof method_5416)(arg0, arg1, arg2);
        arg0.method_850();
        method_5417(arg0);
        for (let var1 = 0; var1 < field_7081; var1++) {
            const var2 = field_7082[var1];
            const var3: NPCEntity | undefined = field_7078[var2];
            if (var3 !== undefined && var3.method_1747() !== field_7077) {
                if (field_7073.field_3362.isOpen() && field_7073.field_3362.method_3477(var2)) {
                    field_7073.field_3362.method_3478();
                }
                (var3.method_1355() as { method_1816: () => void }).method_1816();
                var3.method_150();
                field_7078[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('797 ' + arg0.getPos() + '797 ' + arg1);
        }
        for (let var4 = 0; var4 < field_7079; var4++) {
            if (field_7078[field_7080[var4]] === undefined) {
                throw new Error('798 ' + var4 + '798 ' + field_7079);
            }
        }
        for (const var5 in field_7078) {
            const var6: NPCEntity | undefined = field_7078[var5];
            if (var6 !== undefined && var6.method_1747() !== field_7077) {
                throw new Error('799 ' + var6.slotID);
            }
        }
    }
}

// 822 obf: bootstrap.rv.r
method_5414 = NPCList.method_475;

// 822 obf: bootstrap.rv.g
method_5415 = (arg0): void => {
    const var1 = arg0.method_848(8);
    if (var1 < field_7079) {
        for (let var2 = var1; var2 < field_7079; var2++) {
            field_7082[field_7081++] = field_7080[var2];
        }
    }
    if (var1 > field_7079) {
        throw new Error('800 ');
    }
    field_7079 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_7080[var3];
        const var5 = field_7078[var4];
        const var6 = arg0.method_848(1);
        if (var6 === 0) {
            field_7080[field_7079++] = var4;
            var5!.method_1748(field_7077);
            continue;
        }
        const var7 = arg0.method_848(2);
        if (var7 === 0) {
            field_7080[field_7079++] = var4;
            var5!.method_1748(field_7077);
            field_7084[field_7083++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_7080[field_7079++] = var4;
            var5!.method_1748(field_7077);
            method_5420(var5, arg0.method_848(3), MoveSpeed.field_1646);
            const var8 = arg0.method_848(1);
            if (var8 === 1) {
                field_7084[field_7083++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_7080[field_7079++] = var4;
            var5!.method_1748(field_7077);
            if (arg0.method_848(1) === 1) {
                method_5420(var5, arg0.method_848(3), MoveSpeed.field_1647);
                method_5420(var5, arg0.method_848(3), MoveSpeed.field_1647);
            } else {
                method_5420(var5, arg0.method_848(3), MoveSpeed.field_1645);
            }
            const var9 = arg0.method_848(1);
            if (var9 === 1) {
                field_7084[field_7083++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_7082[field_7081++] = var4;
            continue;
        }
    }
};

// 822 obf: bootstrap.rv.b
const method_5420 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_1784(var1);
    if (arg1 === Direction.field_2877) {
        var1.field_1460[2] += MapConstants.field_1133;
    } else if (arg1 === Direction.field_2878) {
        var1.field_1460[0] += MapConstants.field_1133;
        var1.field_1460[2] += MapConstants.field_1133;
    } else if (arg1 === Direction.field_2879) {
        var1.field_1460[0] += MapConstants.field_1133;
    } else if (arg1 === Direction.field_2880) {
        var1.field_1460[0] += MapConstants.field_1133;
        var1.field_1460[2] -= MapConstants.field_1133;
    } else if (arg1 === Direction.field_2881) {
        var1.field_1460[2] -= MapConstants.field_1133;
    } else if (arg1 === Direction.field_2882) {
        var1.field_1460[0] -= MapConstants.field_1133;
        var1.field_1460[2] -= MapConstants.field_1133;
    } else if (arg1 === Direction.field_2883) {
        var1.field_1460[0] -= MapConstants.field_1133;
    } else if (arg1 === Direction.field_2884) {
        var1.field_1460[0] -= MapConstants.field_1133;
        var1.field_1460[2] += MapConstants.field_1133;
    }

    arg0!.method_1756(var1, arg2);
};

// 822 obf: bootstrap.rv.y
method_5416 = (arg0, arg1: unknown, arg2: unknown): void => {
    let var1: number;
    let var2: number;

    while (true) {
        if (arg0.method_849(arg1) < NPCConstants.field_3532) {
            break;
        }
        const var3 = arg0.method_848(NPCConstants.field_3532);
        if (var3 === NPCConstants.field_3533 - 1) {
            break;
        }
        let var4 = false;
        let var5 = field_7078[var3];
        if (var5 === undefined) {
            const var6 = new GraphNode();
            var5 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1611: {
                        // 822 obf: bootstrap._cng
                        field_3362: typeof MiniMenu;

                        // 822 obf: bootstrap._cke
                        method_1809: () => { method_1608: () => { method_1782: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var6,
                parent: null,
                world: null,
                level: -1,
                field_1611: field_7073,
                slotID: var3
            });
            var6.method_1872(var5);
            field_7078[var3] = var5;
            var4 = true;
        }
        field_7080[field_7079++] = var3;
        var5.method_1748(field_7077);
        const var7 = arg0.method_848(1);

        if (arg2) {
            var1 = arg0.method_848(8);
            if (var1 > 127) {
                var1 -= 256;
            }
        } else {
            var1 = arg0.method_848(5);
            if (var1 > 15) {
                var1 -= 32;
            }
        }
        const var8 = arg0.method_848(2);
        const var9 = AngleConversion.method_1607(arg0.method_848(3));

        if (arg2) {
            var2 = arg0.method_848(8);
            if (var2 > 127) {
                var2 -= 256;
            }
        } else {
            var2 = arg0.method_848(5);
            if (var2 > 15) {
                var2 -= 32;
            }
        }
        const var10 = arg0.method_848(1);
        if (var10 === 1) {
            field_7084[field_7083++] = var3;
        }
        var5.method_3473(arg0.method_848(NPCConstants.field_3535));
        if (var4) {
            var5.method_1794(var9);
        }
        const var11 = field_7073.method_1809().method_1608();
        var11.method_1782(field_7074);
        let var12 = MapConstants.field_1133 / 2;
        if (!var4) {
            var12 *= var5.method_1749();
        }
        const var13 = CoordFine({
            level: var8,
            x: (field_7074.x + var1) * MapConstants.field_1133 + var12,
            field_1519: (field_7074.field_1519 + var2) * MapConstants.field_1133 + var12
        });
        var5.method_1793(var13, var7 === 1);
        if (var4) {
            var5.method_1750();
        }
    }
};

// 822 obf: bootstrap.rv.x
method_5417 = (arg0): void => {
    for (let var1 = 0; var1 < field_7083; var1++) {
        const var2 = field_7084[var1];
        const var3 = field_7078[var2];
        const var4 = arg0.method_116();
        var3!.method_1754(arg0, var4);
    }
};
