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

// 831 obf: bootstrap.bk.a
let method_5403: () => NPCEntity | undefined;
// 831 obf: bootstrap.bk.i
let method_5404: (arg0: Packet) => void;
// 831 obf: bootstrap.bk.z
let method_5405: (
    arg0: { method_250: (arg0: unknown) => number; method_249: (arg0: number) => number },
    arg1: unknown,
    arg2: unknown
) => void;
// 831 obf: bootstrap.bk.y
let method_5406: (arg0: Packet) => void;

// 831 obf: bootstrap.bk.q
let field_7141: {
    // 831 obf: bootstrap._cnx
    field_3685: typeof MiniMenu;

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1690: () => { method_1783: (arg0: unknown) => unknown } };
};
// 831 obf: bootstrap.bk.c
const field_7142 = new CoordGrid();
// 831 obf: bootstrap.bk.n
const field_7143 = true;
// 831 obf: bootstrap.bk.k
const field_7144 = 1024;
// 831 obf: bootstrap.bk.B
let field_7145 = 0;
// 831 obf: bootstrap.bk.o
let field_7146: Record<number, NPCEntity | undefined> = {};
// 831 obf: bootstrap.bk.A
let field_7147 = 0;
// 831 obf: bootstrap.bk.g
const field_7148 = new Array<number>(field_7144);
// 831 obf: bootstrap.bk.r
let field_7149 = 0;
// 831 obf: bootstrap.bk.C
const field_7150 = new Array<number>(field_7144);
// 831 obf: bootstrap.bk.j
let field_7151 = 0;
// 831 obf: bootstrap.bk.s
const field_7152 = new Array<number>(field_7144);

// 831 obf: bootstrap.bk.t
// 831 obf: bootstrap.bk
export class NPCList {
    // 831 obf: bootstrap.bk.h
    static #field_7153 = 0;

    private constructor() {}

    // 831 obf: bootstrap.bk._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnx
        field_3685: typeof MiniMenu;

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1690: () => { method_1783: (arg0: unknown) => unknown } };
    }): void {
        field_7141 = arg0;
    }

    // 831 obf: bootstrap.bk._cbr
    static method_1898(arg0?: unknown, arg1?: unknown): void {
        field_7146 = {};
        field_7147 = 0;
        field_7149 = 0;
    }

    // 831 obf: bootstrap.bk._sg
    static method_434(): void {
        for (let var1 = 0; var1 < field_7147; var1++) {
            const var2 = field_7148[var1];
            const var3 = field_7146[var2];
            if (var3 === undefined) {
                throw new Error('56 ' + var2);
            }
            var3.method_1777();
            if (var3.method_1361()) {
                var3.method_1788();
            }
        }
    }

    // 831 obf: bootstrap.bk._iv
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_7147; var1++) {
            const var2 = field_7148[var1];
            const var3 = field_7146[var2];
            if (var3 === undefined) {
                throw new Error('57 ' + var2);
            }
            var3.method_1777();
            var3.method_1507();
        }
    }

    // 831 obf: bootstrap.bk._cuo
    static method_1961(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_7147; var1++) {
            const var2 = field_7148[var1];
            const var3 = field_7146[var2];
            if (var3 === undefined) {
                throw new Error('58 ' + var2);
            }
            arg0(var3);
        }
    }

    // 831 obf: bootstrap.bk.b
    // 831 obf: bootstrap.bk._bmn
    static getFirst(): NPCEntity | undefined {
        NPCList.#field_7153 = 0;
        return method_5403();
    }

    // 831 obf: bootstrap.bk._bmo
    static getNext(): NPCEntity | undefined {
        if (NPCList.#field_7153 >= field_7147) {
            return undefined;
        }
        const var1 = field_7148[NPCList.#field_7153];
        const var2 = field_7146[var1];
        if (var2 === undefined) {
            throw new Error('59 ' + var1);
        }
        NPCList.#field_7153++;
        return var2;
    }

    // 831 obf: bootstrap.bk._cuq
    static method_1699(arg0: number): NPCEntity | undefined {
        return field_7146[arg0];
    }

    // 831 obf: bootstrap.bk._cus
    // 831 obf: bootstrap.bk.d
    static method_3886(arg0: Packet, arg1: unknown, arg2: unknown): void {
        field_7145++;
        field_7149 = 0;
        field_7151 = 0;
        arg0.method_248();
        method_5404(arg0);
        (method_5405 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof method_5405)(arg0, arg1, arg2);
        arg0.method_251();
        method_5406(arg0);
        for (let var1 = 0; var1 < field_7149; var1++) {
            const var2 = field_7150[var1];
            const var3: NPCEntity | undefined = field_7146[var2];
            if (var3 !== undefined && var3.method_1748() !== field_7145) {
                if (field_7141.field_3685.isOpen() && field_7141.field_3685.method_3761(var2)) {
                    field_7141.field_3685.method_3753();
                }
                (var3.method_1290() as { method_1817: () => void }).method_1817();
                var3.method_420();
                field_7146[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('60 ' + arg0.getPos() + '60 ' + arg1);
        }
        for (let var4 = 0; var4 < field_7147; var4++) {
            if (field_7146[field_7148[var4]] === undefined) {
                throw new Error('61 ' + var4 + '61 ' + field_7147);
            }
        }
        for (const var5 in field_7146) {
            const var6: NPCEntity | undefined = field_7146[var5];
            if (var6 !== undefined && var6.method_1748() !== field_7145) {
                throw new Error('62 ' + var6.slotID);
            }
        }
    }
}

// 831 obf: bootstrap.bk.a
method_5403 = NPCList.getNext;

// 831 obf: bootstrap.bk.i
method_5404 = (arg0): void => {
    const var1 = arg0.method_249(8);
    if (var1 < field_7147) {
        for (let var2 = var1; var2 < field_7147; var2++) {
            field_7150[field_7149++] = field_7148[var2];
        }
    }
    if (var1 > field_7147) {
        throw new Error('63 ');
    }
    field_7147 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_7148[var3];
        const var5 = field_7146[var4];
        const var6 = arg0.method_249(1);
        if (var6 === 0) {
            field_7148[field_7147++] = var4;
            var5!.method_1749(field_7145);
            continue;
        }
        const var7 = arg0.method_249(2);
        if (var7 === 0) {
            field_7148[field_7147++] = var4;
            var5!.method_1749(field_7145);
            field_7152[field_7151++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_7148[field_7147++] = var4;
            var5!.method_1749(field_7145);
            method_5409(var5, arg0.method_249(3), MoveSpeed.field_100);
            const var8 = arg0.method_249(1);
            if (var8 === 1) {
                field_7152[field_7151++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_7148[field_7147++] = var4;
            var5!.method_1749(field_7145);
            if (arg0.method_249(1) === 1) {
                method_5409(var5, arg0.method_249(3), MoveSpeed.field_101);
                method_5409(var5, arg0.method_249(3), MoveSpeed.field_101);
            } else {
                method_5409(var5, arg0.method_249(3), MoveSpeed.field_99);
            }
            const var9 = arg0.method_249(1);
            if (var9 === 1) {
                field_7152[field_7151++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_7150[field_7149++] = var4;
            continue;
        }
    }
};

// 831 obf: bootstrap.bk.e
const method_5409 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_1785(var1);
    if (arg1 === Direction.field_4315) {
        var1.field_1920[2] += MapConstants.field_912;
    } else if (arg1 === Direction.field_4316) {
        var1.field_1920[0] += MapConstants.field_912;
        var1.field_1920[2] += MapConstants.field_912;
    } else if (arg1 === Direction.field_4317) {
        var1.field_1920[0] += MapConstants.field_912;
    } else if (arg1 === Direction.field_4318) {
        var1.field_1920[0] += MapConstants.field_912;
        var1.field_1920[2] -= MapConstants.field_912;
    } else if (arg1 === Direction.field_4319) {
        var1.field_1920[2] -= MapConstants.field_912;
    } else if (arg1 === Direction.field_4320) {
        var1.field_1920[0] -= MapConstants.field_912;
        var1.field_1920[2] -= MapConstants.field_912;
    } else if (arg1 === Direction.field_4321) {
        var1.field_1920[0] -= MapConstants.field_912;
    } else if (arg1 === Direction.field_4322) {
        var1.field_1920[0] -= MapConstants.field_912;
        var1.field_1920[2] += MapConstants.field_912;
    }

    arg0!.method_1757(var1, arg2);
};

// 831 obf: bootstrap.bk.z
method_5405 = (arg0, arg1: unknown, arg2: unknown): void => {
    let var1: number;
    let var2: number;

    while (true) {
        if (arg0.method_250(arg1) < NPCConstants.field_4309) {
            break;
        }
        const var3 = arg0.method_249(NPCConstants.field_4309);
        if (var3 === NPCConstants.field_4310 - 1) {
            break;
        }
        let var4 = false;
        let var5 = field_7146[var3];
        if (var5 === undefined) {
            const var6 = new GraphNode();
            var5 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2118: {
                        // 831 obf: bootstrap._cnx
                        field_3685: typeof MiniMenu;

                        // 831 obf: bootstrap._clb
                        method_1810: () => { method_1690: () => { method_1783: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var6,
                parent: null,
                world: null,
                level: -1,
                field_2118: field_7141,
                slotID: var3
            });
            var6.method_1886(var5);
            field_7146[var3] = var5;
            var4 = true;
        }
        field_7148[field_7147++] = var3;
        var5.method_1749(field_7145);

        if (arg2) {
            var1 = arg0.method_249(8);
            if (var1 > 127) {
                var1 -= 256;
            }
        } else {
            var1 = arg0.method_249(5);
            if (var1 > 15) {
                var1 -= 32;
            }
        }

        if (arg2) {
            var2 = arg0.method_249(8);
            if (var2 > 127) {
                var2 -= 256;
            }
        } else {
            var2 = arg0.method_249(5);
            if (var2 > 15) {
                var2 -= 32;
            }
        }
        const var7 = arg0.method_249(2);
        const var8 = AngleConversion.method_1634(arg0.method_249(3));
        const var9 = arg0.method_249(1);
        const var10 = arg0.method_249(1);
        if (var10 === 1) {
            field_7152[field_7151++] = var3;
        }
        var5.method_4015(arg0.method_249(NPCConstants.field_4312));
        if (var4) {
            var5.method_1795(var8);
        }
        const var11 = field_7141.method_1810().method_1690();
        var11.method_1783(field_7142);
        let var12 = MapConstants.field_912 / 2;
        if (!var4) {
            var12 *= var5.method_1750();
        }
        const var13 = CoordFine({
            level: var7,
            x: (field_7142.x + var1) * MapConstants.field_912 + var12,
            field_1989: (field_7142.field_1989 + var2) * MapConstants.field_912 + var12
        });
        var5.method_1794(var13, var9 === 1);
        if (var4) {
            var5.method_1751();
        }
    }
};

// 831 obf: bootstrap.bk.y
method_5406 = (arg0): void => {
    for (let var1 = 0; var1 < field_7151; var1++) {
        const var2 = field_7152[var1];
        const var3 = field_7146[var2];
        const var4 = arg0.method_226();
        var3!.method_1755(arg0, var4);
    }
};
