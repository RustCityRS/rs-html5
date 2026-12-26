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

// 783 obf: bootstrap.dj.v
let method_5133: () => NPCEntity | undefined;
// 783 obf: bootstrap.dj.e
let method_5134: (arg0: Packet) => void;
// 783 obf: bootstrap.dj.t
let method_5135: (
    arg0: { method_491: (arg0: unknown) => number; method_490: (arg0: number) => number },
    arg1: unknown,
    arg2: unknown
) => void;
// 783 obf: bootstrap.dj.s
let method_5136: (arg0: Packet) => void;

// 783 obf: bootstrap.dj.m
let field_6653: {
    // 783 obf: bootstrap._ckf
    field_2703: typeof MiniMenu;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_1748: () => { method_2411: (arg0: unknown) => unknown } };
};
// 783 obf: bootstrap.dj.a
const field_6654 = new CoordGrid();
// 783 obf: bootstrap.dj.h
const field_6655 = true;
// 783 obf: bootstrap.dj.g
const field_6656 = 1024;
// 783 obf: bootstrap.dj.y
let field_6657 = 0;
// 783 obf: bootstrap.dj.i
let field_6658: Record<number, NPCEntity | undefined> = {};
// 783 obf: bootstrap.dj.u
let field_6659 = 0;
// 783 obf: bootstrap.dj.c
const field_6660 = new Array<number>(field_6656);
// 783 obf: bootstrap.dj.j
let field_6661 = 0;
// 783 obf: bootstrap.dj.z
const field_6662 = new Array<number>(field_6656);
// 783 obf: bootstrap.dj.f
let field_6663 = 0;
// 783 obf: bootstrap.dj.n
const field_6664 = new Array<number>(field_6656);

// 783 obf: bootstrap.dj.o
// 783 obf: bootstrap.dj
export class NPCList {
    // 783 obf: bootstrap.dj.d
    static #field_6665 = 0;

    private constructor() {}

    // 783 obf: bootstrap.dj._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._ckf
        field_2703: typeof MiniMenu;

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_1748: () => { method_2411: (arg0: unknown) => unknown } };
    }): void {
        field_6653 = arg0;
    }

    // 783 obf: bootstrap.dj._cag
    static method_2501(arg0?: unknown, arg1?: unknown): void {
        field_6658 = {};
        field_6659 = 0;
        field_6661 = 0;
    }

    // 783 obf: bootstrap.dj._rq
    static method_698(): void {
        for (let var1 = 0; var1 < field_6659; var1++) {
            const var2 = field_6660[var1];
            const var3 = field_6658[var2];
            if (var3 === undefined) {
                throw new Error('958 ' + var2);
            }
            var3.method_2406();
            if (var3.method_1988()) {
                var3.method_2416();
            }
        }
    }

    // 783 obf: bootstrap.dj._io
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6659; var1++) {
            const var2 = field_6660[var1];
            const var3 = field_6658[var2];
            if (var3 === undefined) {
                throw new Error('959 ' + var2);
            }
            var3.method_2406();
            var3.method_2043();
        }
    }

    // 783 obf: bootstrap.dj._csn
    static method_2280(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6659; var1++) {
            const var2 = field_6660[var1];
            const var3 = field_6658[var2];
            if (var3 === undefined) {
                throw new Error('960 ' + var2);
            }
            arg0(var3);
        }
    }

    // 783 obf: bootstrap.dj.A
    // 783 obf: bootstrap.dj._blf
    static method_386(): NPCEntity | undefined {
        NPCList.#field_6665 = 0;
        return method_5133();
    }

    // 783 obf: bootstrap.dj._blh
    static method_387(): NPCEntity | undefined {
        if (NPCList.#field_6665 >= field_6659) {
            return undefined;
        }
        const var1 = field_6660[NPCList.#field_6665];
        const var2 = field_6658[var1];
        if (var2 === undefined) {
            throw new Error('961 ' + var1);
        }
        NPCList.#field_6665++;
        return var2;
    }

    // 783 obf: bootstrap.dj._csp
    static method_2343(arg0: number): NPCEntity | undefined {
        return field_6658[arg0];
    }

    // 783 obf: bootstrap.dj._csq
    // 783 obf: bootstrap.dj.k
    static method_3795(arg0: Packet, arg1: unknown, arg2: unknown): void {
        field_6657++;
        field_6661 = 0;
        field_6663 = 0;
        arg0.method_489();
        method_5134(arg0);
        (method_5135 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof method_5135)(arg0, arg1, arg2);
        arg0.method_492();
        method_5136(arg0);
        for (let var1 = 0; var1 < field_6661; var1++) {
            const var2 = field_6662[var1];
            const var3: NPCEntity | undefined = field_6658[var2];
            if (var3 !== undefined && var3.method_2383() !== field_6657) {
                if (field_6653.field_2703.isOpen() && field_6653.field_2703.method_3774(var2)) {
                    field_6653.field_2703.method_3610();
                }
                (var3.method_1337() as { method_1446: () => void }).method_1446();
                var3.method_68();
                field_6658[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('962 ' + arg0.getPos() + '962 ' + arg1);
        }
        for (let var4 = 0; var4 < field_6659; var4++) {
            if (field_6658[field_6660[var4]] === undefined) {
                throw new Error('963 ' + var4 + '963 ' + field_6659);
            }
        }
        for (const var5 in field_6658) {
            const var6: NPCEntity | undefined = field_6658[var5];
            if (var6 !== undefined && var6.method_2383() !== field_6657) {
                throw new Error('964 ' + var6.slotID);
            }
        }
    }
}

// 783 obf: bootstrap.dj.v
method_5133 = NPCList.method_387;

// 783 obf: bootstrap.dj.e
method_5134 = (arg0): void => {
    const var1 = arg0.method_490(8);
    if (var1 < field_6659) {
        for (let var2 = var1; var2 < field_6659; var2++) {
            field_6662[field_6661++] = field_6660[var2];
        }
    }
    if (var1 > field_6659) {
        throw new Error('965 ');
    }
    field_6659 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_6660[var3];
        const var5 = field_6658[var4];
        const var6 = arg0.method_490(1);
        if (var6 === 0) {
            field_6660[field_6659++] = var4;
            var5!.method_2384(field_6657);
            continue;
        }
        const var7 = arg0.method_490(2);
        if (var7 === 0) {
            field_6660[field_6659++] = var4;
            var5!.method_2384(field_6657);
            field_6664[field_6663++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_6660[field_6659++] = var4;
            var5!.method_2384(field_6657);
            method_5139(var5, arg0.method_490(3), MoveSpeed.field_1740);
            const var8 = arg0.method_490(1);
            if (var8 === 1) {
                field_6664[field_6663++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_6660[field_6659++] = var4;
            var5!.method_2384(field_6657);
            if (arg0.method_490(1) === 1) {
                method_5139(var5, arg0.method_490(3), MoveSpeed.field_1741);
                method_5139(var5, arg0.method_490(3), MoveSpeed.field_1741);
            } else {
                method_5139(var5, arg0.method_490(3), MoveSpeed.field_1739);
            }
            const var9 = arg0.method_490(1);
            if (var9 === 1) {
                field_6664[field_6663++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_6662[field_6661++] = var4;
            continue;
        }
    }
};

// 783 obf: bootstrap.dj.b
const method_5139 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_2413(var1);
    if (arg1 === Direction.field_4089) {
        var1.field_1452[2] += MapConstants.field_1586;
    } else if (arg1 === Direction.field_4090) {
        var1.field_1452[0] += MapConstants.field_1586;
        var1.field_1452[2] += MapConstants.field_1586;
    } else if (arg1 === Direction.field_4091) {
        var1.field_1452[0] += MapConstants.field_1586;
    } else if (arg1 === Direction.field_4092) {
        var1.field_1452[0] += MapConstants.field_1586;
        var1.field_1452[2] -= MapConstants.field_1586;
    } else if (arg1 === Direction.field_4093) {
        var1.field_1452[2] -= MapConstants.field_1586;
    } else if (arg1 === Direction.field_4094) {
        var1.field_1452[0] -= MapConstants.field_1586;
        var1.field_1452[2] -= MapConstants.field_1586;
    } else if (arg1 === Direction.field_4095) {
        var1.field_1452[0] -= MapConstants.field_1586;
    } else if (arg1 === Direction.field_4096) {
        var1.field_1452[0] -= MapConstants.field_1586;
        var1.field_1452[2] += MapConstants.field_1586;
    }

    arg0!.method_2390(var1, arg2);
};

// 783 obf: bootstrap.dj.t
method_5135 = (arg0, arg1: unknown, arg2: unknown): void => {
    let var1: number;
    let var2: number;

    while (true) {
        if (arg0.method_491(arg1) < NPCConstants.field_3991) {
            break;
        }
        const var3 = arg0.method_490(NPCConstants.field_3991);
        if (var3 === NPCConstants.field_3992 - 1) {
            break;
        }
        let var4 = false;
        let var5 = field_6658[var3];
        if (var5 === undefined) {
            const var6 = new GraphNode();
            var5 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2814: {
                        // 783 obf: bootstrap._ckf
                        field_2703: typeof MiniMenu;

                        // 783 obf: bootstrap._cjd
                        method_1744: () => { method_1748: () => { method_2411: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var6,
                parent: null,
                world: null,
                level: -1,
                field_2814: field_6653,
                slotID: var3
            });
            var6.method_1440(var5);
            field_6658[var3] = var5;
            var4 = true;
        }
        field_6660[field_6659++] = var3;
        var5.method_2384(field_6657);
        const var7 = AngleConversion.method_1330(arg0.method_490(3));

        if (arg2) {
            var1 = arg0.method_490(8);
            if (var1 > 127) {
                var1 -= 256;
            }
        } else {
            var1 = arg0.method_490(5);
            if (var1 > 15) {
                var1 -= 32;
            }
        }
        var5.method_3825(arg0.method_490(NPCConstants.field_3994));
        const var8 = arg0.method_490(2);
        const var9 = arg0.method_490(1);
        if (var9 === 1) {
            field_6664[field_6663++] = var3;
        }
        const var10 = arg0.method_490(1);

        if (arg2) {
            var2 = arg0.method_490(8);
            if (var2 > 127) {
                var2 -= 256;
            }
        } else {
            var2 = arg0.method_490(5);
            if (var2 > 15) {
                var2 -= 32;
            }
        }
        if (var4) {
            var5.method_2423(var7);
        }
        const var11 = field_6653.method_1744().method_1748();
        var11.method_2411(field_6654);
        let var12 = MapConstants.field_1586 / 2;
        if (!var4) {
            var12 *= var5.method_1862();
        }
        const var13 = CoordFine({
            level: var8,
            x: (field_6654.x + var2) * MapConstants.field_1586 + var12,
            field_1784: (field_6654.field_1784 + var1) * MapConstants.field_1586 + var12
        });
        var5.method_2422(var13, var10 === 1);
        if (var4) {
            var5.method_2385();
        }
    }
};

// 783 obf: bootstrap.dj.s
method_5136 = (arg0): void => {
    for (let var1 = 0; var1 < field_6663; var1++) {
        const var2 = field_6664[var1];
        const var3 = field_6658[var2];
        const var4 = arg0.method_171();
        var3!.method_2388(arg0, var4);
    }
};
