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

// 854 obf: bootstrap.jl.s
let method_5206: () => NPCEntity | undefined;
// 854 obf: bootstrap.jl.i
let method_5207: (arg0: Packet) => void;
// 854 obf: bootstrap.jl.A
let method_5208: (arg0: { method_183: (arg0: unknown) => number; method_182: (arg0: number) => number }, arg1: unknown) => void;
// 854 obf: bootstrap.jl.z
let method_5209: (arg0: Packet) => void;

// 854 obf: bootstrap.jl.m
let field_6616: {
    // 854 obf: bootstrap._cnw
    field_2344: typeof MiniMenu;

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2315: () => { method_3846: (arg0: unknown) => unknown } };
};
// 854 obf: bootstrap.jl.a
const field_6617 = new CoordGrid();
// 854 obf: bootstrap.jl.n
const field_6618 = true;
// 854 obf: bootstrap.jl.k
const field_6619 = 1024;
// 854 obf: bootstrap.jl.C
let field_6620 = 0;
// 854 obf: bootstrap.jl.q
let field_6621: number;
// 854 obf: bootstrap.jl.o
let field_6622: Record<number, NPCEntity | undefined> = {};
// 854 obf: bootstrap.jl.B
let field_6623 = 0;
// 854 obf: bootstrap.jl.c
const field_6624 = new Array<number>(field_6619);
// 854 obf: bootstrap.jl.r
let field_6625 = 0;
// 854 obf: bootstrap.jl.D
const field_6626 = new Array<number>(field_6619);
// 854 obf: bootstrap.jl.j
let field_6627 = 0;
// 854 obf: bootstrap.jl.t
const field_6628 = new Array<number>(field_6619);

// 854 obf: bootstrap.jl.u
// 854 obf: bootstrap.jl
export class NPCList {
    // 854 obf: bootstrap.jl.d
    static #field_6629 = 0;

    private constructor() {}

    // 854 obf: bootstrap.jl._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnw
        field_2344: typeof MiniMenu;

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2315: () => { method_3846: (arg0: unknown) => unknown } };
    }): void {
        field_6616 = arg0;
    }

    // 854 obf: bootstrap.jl._cau
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_6622 = {};
        field_6623 = 0;
        field_6625 = 0;
    }

    // 854 obf: bootstrap.jl._rz
    static method_291(): void {
        for (let var1 = 0; var1 < field_6623; var1++) {
            const var2 = field_6624[var1];
            const var3 = field_6622[var2];
            if (var3 === undefined) {
                throw new Error('1051 ' + var2);
            }
            var3.method_3841();
            if (var3.method_1580()) {
                var3.method_3850();
            }
        }
    }

    // 854 obf: bootstrap.jl._jg
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6623; var1++) {
            const var2 = field_6624[var1];
            const var3 = field_6622[var2];
            if (var3 === undefined) {
                throw new Error('1052 ' + var2);
            }
            var3.method_3841();
            var3.method_1616();
        }
    }

    // 854 obf: bootstrap.jl._cug
    static method_2110(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6623; var1++) {
            const var2 = field_6624[var1];
            const var3 = field_6622[var2];
            if (var3 === undefined) {
                throw new Error('1053 ' + var2);
            }
            arg0(var3);
        }
    }

    // 854 obf: bootstrap.jl.x
    // 854 obf: bootstrap.jl._blp
    static method_517(): NPCEntity | undefined {
        NPCList.#field_6629 = 0;
        return method_5206();
    }

    // 854 obf: bootstrap.jl._blr
    static method_518(): NPCEntity | undefined {
        if (NPCList.#field_6629 >= field_6623) {
            return undefined;
        }
        const var1 = field_6624[NPCList.#field_6629];
        const var2 = field_6622[var1];
        if (var2 === undefined) {
            throw new Error('1054 ' + var1);
        }
        NPCList.#field_6629++;
        return var2;
    }

    // 854 obf: bootstrap.jl._cui
    static method_2314(arg0: number): NPCEntity | undefined {
        return field_6622[arg0];
    }

    // 854 obf: bootstrap.jl._cuk
    // 854 obf: bootstrap.jl.h
    static method_3794(arg0: Packet, arg1: unknown): void {
        field_6620++;
        field_6625 = 0;
        field_6627 = 0;
        arg0.method_181();
        method_5207(arg0);
        (method_5208 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_5208)(arg0, arg1);
        arg0.method_184();
        method_5209(arg0);
        for (let var1 = 0; var1 < field_6625; var1++) {
            const var2 = field_6626[var1];
            const var3: NPCEntity | undefined = field_6622[var2];
            if (var3 !== undefined && var3.method_3821() !== field_6620) {
                if (field_6616.field_2344.isOpen() && field_6616.field_2344.method_3889(var2)) {
                    field_6616.field_2344.method_3652();
                }
                (var3.method_1079() as { method_1764: () => void }).method_1764();
                var3.method_302();
                field_6622[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('1055 ' + arg0.getPos() + '1055 ' + arg1);
        }
        for (let var4 = 0; var4 < field_6623; var4++) {
            if (field_6622[field_6624[var4]] === undefined) {
                throw new Error('1056 ' + var4 + '1056 ' + field_6623);
            }
        }
        for (const var5 in field_6622) {
            const var6: NPCEntity | undefined = field_6622[var5];
            if (var6 !== undefined && var6.method_3821() !== field_6620) {
                throw new Error('1057 ' + var6.slotID);
            }
        }
    }

    // 854 obf: bootstrap.jl._cul
    static method_3455(arg0: number): void {
        field_6621 = arg0;
    }
}

// 854 obf: bootstrap.jl.s
method_5206 = NPCList.method_518;

// 854 obf: bootstrap.jl.i
method_5207 = (arg0): void => {
    const var1 = arg0.method_182(8);
    if (var1 < field_6623) {
        for (let var2 = var1; var2 < field_6623; var2++) {
            field_6626[field_6625++] = field_6624[var2];
        }
    }
    if (var1 > field_6623) {
        throw new Error('1058 ');
    }
    field_6623 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_6624[var3];
        const var5 = field_6622[var4];
        const var6 = arg0.method_182(1);
        if (var6 === 0) {
            field_6624[field_6623++] = var4;
            var5!.method_3822(field_6620);
            continue;
        }
        const var7 = arg0.method_182(2);
        if (var7 === 0) {
            field_6624[field_6623++] = var4;
            var5!.method_3822(field_6620);
            field_6628[field_6627++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_6624[field_6623++] = var4;
            var5!.method_3822(field_6620);
            method_5212(var5, arg0.method_182(3), MoveSpeed.field_2204);
            const var8 = arg0.method_182(1);
            if (var8 === 1) {
                field_6628[field_6627++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_6624[field_6623++] = var4;
            var5!.method_3822(field_6620);
            if (arg0.method_182(1) === 1) {
                method_5212(var5, arg0.method_182(3), MoveSpeed.field_2205);
                method_5212(var5, arg0.method_182(3), MoveSpeed.field_2205);
            } else {
                method_5212(var5, arg0.method_182(3), MoveSpeed.field_2203);
            }
            const var9 = arg0.method_182(1);
            if (var9 === 1) {
                field_6628[field_6627++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_6626[field_6625++] = var4;
            continue;
        }
    }
};

// 854 obf: bootstrap.jl.b
const method_5212 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_3847(var1);
    if (arg1 === Direction.field_3531) {
        var1.field_1468[2] += MapConstants.field_982;
    } else if (arg1 === Direction.field_3532) {
        var1.field_1468[0] += MapConstants.field_982;
        var1.field_1468[2] += MapConstants.field_982;
    } else if (arg1 === Direction.field_3533) {
        var1.field_1468[0] += MapConstants.field_982;
    } else if (arg1 === Direction.field_3534) {
        var1.field_1468[0] += MapConstants.field_982;
        var1.field_1468[2] -= MapConstants.field_982;
    } else if (arg1 === Direction.field_3535) {
        var1.field_1468[2] -= MapConstants.field_982;
    } else if (arg1 === Direction.field_3536) {
        var1.field_1468[0] -= MapConstants.field_982;
        var1.field_1468[2] -= MapConstants.field_982;
    } else if (arg1 === Direction.field_3537) {
        var1.field_1468[0] -= MapConstants.field_982;
    } else if (arg1 === Direction.field_3538) {
        var1.field_1468[0] -= MapConstants.field_982;
        var1.field_1468[2] += MapConstants.field_982;
    }

    arg0!.method_3828(var1, arg2);
};

// 854 obf: bootstrap.jl.A
method_5208 = (arg0, arg1: unknown): void => {
    while (true) {
        if (arg0.method_183(arg1) < NPCConstants.field_3938) {
            break;
        }
        const var1 = arg0.method_182(NPCConstants.field_3938);
        if (var1 === NPCConstants.field_3939 - 1) {
            break;
        }
        let var2 = false;
        let var3 = field_6622[var1];
        if (var3 === undefined) {
            const var4 = new GraphNode();
            var3 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_2833: {
                        // 854 obf: bootstrap._cnw
                        field_2344: typeof MiniMenu;

                        // 854 obf: bootstrap._ckq
                        method_2311: () => { method_2315: () => { method_3846: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var4,
                parent: null,
                world: null,
                level: -1,
                field_2833: field_6616,
                slotID: var1
            });
            var4.method_1761(var3);
            field_6622[var1] = var3;
            var2 = true;
        }
        field_6624[field_6623++] = var1;
        var3.method_3822(field_6620);
        const var5 = arg0.method_182(1);
        if (var5 === 1) {
            field_6628[field_6627++] = var1;
        }
        const var6 = arg0.method_182(1);
        var3.method_3884(arg0.method_182(NPCConstants.field_3941));
        const var7 = arg0.method_182(2);
        let var8 = arg0.method_182(field_6621);
        if (var8 > (1 << (field_6621 - 1)) - 1) {
            var8 -= 1 << field_6621;
        }
        let var9 = arg0.method_182(field_6621);
        if (var9 > (1 << (field_6621 - 1)) - 1) {
            var9 -= 1 << field_6621;
        }
        const var10 = AngleConversion.method_1852(arg0.method_182(3));
        if (var2) {
            var3.method_3858(var10);
        }
        const var11 = field_6616.method_2311().method_2315();
        var11.method_3846(field_6617);
        let var12 = MapConstants.field_982 / 2;
        if (!var2) {
            var12 *= var3.method_2043();
        }
        const var13 = CoordFine({
            level: var7,
            x: (field_6617.x + var9) * MapConstants.field_982 + var12,
            field_948: (field_6617.field_948 + var8) * MapConstants.field_982 + var12
        });
        var3.method_3857(var13, var6 === 1);
        if (var2) {
            var3.method_3823();
        }
    }
};

// 854 obf: bootstrap.jl.z
method_5209 = (arg0): void => {
    for (let var1 = 0; var1 < field_6627; var1++) {
        const var2 = field_6628[var1];
        const var3 = field_6622[var2];
        const var4 = arg0.method_112();
        var3!.method_3826(arg0, var4);
    }
};
