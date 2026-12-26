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

// 855 obf: bootstrap.bax.u
let method_4896: () => NPCEntity | undefined;
// 855 obf: bootstrap.bax.e
let method_4897: (arg0: Packet) => void;
// 855 obf: bootstrap.bax.A
let method_4898: (arg0: { method_670: (arg0: unknown) => number; method_669: (arg0: number) => number }, arg1: unknown) => void;
// 855 obf: bootstrap.bax.z
let method_4899: (arg0: Packet) => void;

// 855 obf: bootstrap.bax.k
let field_6142: {
    // 855 obf: bootstrap._cmy
    field_1582: typeof MiniMenu;

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1150: () => { method_3022: (arg0: unknown) => unknown } };
};
// 855 obf: bootstrap.bax.a
const field_6143 = new CoordGrid();
// 855 obf: bootstrap.bax.i
const field_6144 = true;
// 855 obf: bootstrap.bax.h
const field_6145 = 1024;
// 855 obf: bootstrap.bax.C
let field_6146 = 0;
// 855 obf: bootstrap.bax.m
let field_6147: number;
// 855 obf: bootstrap.bax.j
let field_6148: Record<number, NPCEntity | undefined> = {};
// 855 obf: bootstrap.bax.B
let field_6149 = 0;
// 855 obf: bootstrap.bax.c
const field_6150 = new Array<number>(field_6145);
// 855 obf: bootstrap.bax.n
let field_6151 = 0;
// 855 obf: bootstrap.bax.D
const field_6152 = new Array<number>(field_6145);
// 855 obf: bootstrap.bax.g
let field_6153 = 0;
// 855 obf: bootstrap.bax.q
const field_6154 = new Array<number>(field_6145);

// 855 obf: bootstrap.bax.r
// 855 obf: bootstrap.bax
export class NPCList {
    // 855 obf: bootstrap.bax.d
    static #field_6155 = 0;

    private constructor() {}

    // 855 obf: bootstrap.bax._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmy
        field_1582: typeof MiniMenu;

        // 855 obf: bootstrap._cka
        method_1149: () => { method_1150: () => { method_3022: (arg0: unknown) => unknown } };
    }): void {
        field_6142 = arg0;
    }

    // 855 obf: bootstrap.bax._cag
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_6148 = {};
        field_6149 = 0;
        field_6151 = 0;
    }

    // 855 obf: bootstrap.bax._rw
    static method_124(): void {
        for (let var1 = 0; var1 < field_6149; var1++) {
            const var2 = field_6150[var1];
            const var3 = field_6148[var2];
            if (var3 === undefined) {
                throw new Error('842 ' + var2);
            }
            var3.method_3017();
            if (var3.method_1734()) {
                var3.method_3026();
            }
        }
    }

    // 855 obf: bootstrap.bax._iu
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6149; var1++) {
            const var2 = field_6150[var1];
            const var3 = field_6148[var2];
            if (var3 === undefined) {
                throw new Error('843 ' + var2);
            }
            var3.method_3017();
            var3.method_1712();
        }
    }

    // 855 obf: bootstrap.bax._ctw
    static method_3164(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6149; var1++) {
            const var2 = field_6150[var1];
            const var3 = field_6148[var2];
            if (var3 === undefined) {
                throw new Error('844 ' + var2);
            }
            arg0(var3);
        }
    }

    // 855 obf: bootstrap.bax.y
    // 855 obf: bootstrap.bax._blk
    static getFirst(): NPCEntity | undefined {
        NPCList.#field_6155 = 0;
        return method_4896();
    }

    // 855 obf: bootstrap.bax._blm
    static getNext(): NPCEntity | undefined {
        if (NPCList.#field_6155 >= field_6149) {
            return undefined;
        }
        const var1 = field_6150[NPCList.#field_6155];
        const var2 = field_6148[var1];
        if (var2 === undefined) {
            throw new Error('845 ' + var1);
        }
        NPCList.#field_6155++;
        return var2;
    }

    // 855 obf: bootstrap.bax._cty
    static method_2010(arg0: number): NPCEntity | undefined {
        return field_6148[arg0];
    }

    // 855 obf: bootstrap.bax._cua
    // 855 obf: bootstrap.bax.o
    static method_3420(arg0: Packet, arg1: unknown): void {
        field_6146++;
        field_6151 = 0;
        field_6153 = 0;
        arg0.method_668();
        method_4897(arg0);
        (method_4898 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_4898)(arg0, arg1);
        arg0.method_671();
        method_4899(arg0);
        for (let var1 = 0; var1 < field_6151; var1++) {
            const var2 = field_6152[var1];
            const var3: NPCEntity | undefined = field_6148[var2];
            if (var3 !== undefined && var3.method_2992() !== field_6146) {
                if (field_6142.field_1582.isOpen() && field_6142.field_1582.method_1383(var2)) {
                    field_6142.field_1582.method_1371();
                }
                (var3.method_1336() as { method_2192: () => void }).method_2192();
                var3.method_93();
                field_6148[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('846 ' + arg0.getPos() + '846 ' + arg1);
        }
        for (let var4 = 0; var4 < field_6149; var4++) {
            if (field_6148[field_6150[var4]] === undefined) {
                throw new Error('847 ' + var4 + '847 ' + field_6149);
            }
        }
        for (const var5 in field_6148) {
            const var6: NPCEntity | undefined = field_6148[var5];
            if (var6 !== undefined && var6.method_2992() !== field_6146) {
                throw new Error('848 ' + var6.slotID);
            }
        }
    }

    // 855 obf: bootstrap.bax._cub
    static method_3421(arg0: number): void {
        field_6147 = arg0;
    }
}

// 855 obf: bootstrap.bax.u
method_4896 = NPCList.getNext;

// 855 obf: bootstrap.bax.e
method_4897 = (arg0): void => {
    const var1 = arg0.method_669(8);
    if (var1 < field_6149) {
        for (let var2 = var1; var2 < field_6149; var2++) {
            field_6152[field_6151++] = field_6150[var2];
        }
    }
    if (var1 > field_6149) {
        throw new Error('849 ');
    }
    field_6149 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_6150[var3];
        const var5 = field_6148[var4];
        const var6 = arg0.method_669(1);
        if (var6 === 0) {
            field_6150[field_6149++] = var4;
            var5!.method_2993(field_6146);
            continue;
        }
        const var7 = arg0.method_669(2);
        if (var7 === 0) {
            field_6150[field_6149++] = var4;
            var5!.method_2993(field_6146);
            field_6154[field_6153++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_6150[field_6149++] = var4;
            var5!.method_2993(field_6146);
            method_4902(var5, arg0.method_669(3), MoveSpeed.field_1360);
            const var8 = arg0.method_669(1);
            if (var8 === 1) {
                field_6154[field_6153++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_6150[field_6149++] = var4;
            var5!.method_2993(field_6146);
            if (arg0.method_669(1) === 1) {
                method_4902(var5, arg0.method_669(3), MoveSpeed.field_2498);
                method_4902(var5, arg0.method_669(3), MoveSpeed.field_2498);
            } else {
                method_4902(var5, arg0.method_669(3), MoveSpeed.field_2497);
            }
            const var9 = arg0.method_669(1);
            if (var9 === 1) {
                field_6154[field_6153++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_6152[field_6151++] = var4;
            continue;
        }
    }
};

// 855 obf: bootstrap.bax.b
const method_4902 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_3023(var1);
    if (arg1 === Direction.field_3528) {
        var1.field_1638[2] += MapConstants.field_1418;
    } else if (arg1 === Direction.field_3529) {
        var1.field_1638[0] += MapConstants.field_1418;
        var1.field_1638[2] += MapConstants.field_1418;
    } else if (arg1 === Direction.field_3530) {
        var1.field_1638[0] += MapConstants.field_1418;
    } else if (arg1 === Direction.field_3531) {
        var1.field_1638[0] += MapConstants.field_1418;
        var1.field_1638[2] -= MapConstants.field_1418;
    } else if (arg1 === Direction.field_3532) {
        var1.field_1638[2] -= MapConstants.field_1418;
    } else if (arg1 === Direction.field_3533) {
        var1.field_1638[0] -= MapConstants.field_1418;
        var1.field_1638[2] -= MapConstants.field_1418;
    } else if (arg1 === Direction.field_3534) {
        var1.field_1638[0] -= MapConstants.field_1418;
    } else if (arg1 === Direction.field_3535) {
        var1.field_1638[0] -= MapConstants.field_1418;
        var1.field_1638[2] += MapConstants.field_1418;
    }

    arg0!.method_3000(var1, arg2);
};

// 855 obf: bootstrap.bax.A
method_4898 = (arg0, arg1: unknown): void => {
    while (true) {
        if (arg0.method_670(arg1) < NPCConstants.field_3478) {
            break;
        }
        const var1 = arg0.method_669(NPCConstants.field_3478);
        if (var1 === NPCConstants.field_3479 - 1) {
            break;
        }
        let var2 = false;
        let var3 = field_6148[var1];
        if (var3 === undefined) {
            const var4 = new GraphNode();
            var3 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_3189: {
                        // 855 obf: bootstrap._cmy
                        field_1582: typeof MiniMenu;

                        // 855 obf: bootstrap._cka
                        method_1149: () => { method_1150: () => { method_3022: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var4,
                parent: null,
                world: null,
                level: -1,
                field_3189: field_6142,
                slotID: var1
            });
            var4.method_2190(var3);
            field_6148[var1] = var3;
            var2 = true;
        }
        field_6150[field_6149++] = var1;
        var3.method_2993(field_6146);
        var3.method_3414(arg0.method_669(NPCConstants.field_3481));
        const var5 = arg0.method_669(1);
        if (var5 === 1) {
            field_6154[field_6153++] = var1;
        }
        let var6 = arg0.method_669(field_6147);
        if (var6 > (1 << (field_6147 - 1)) - 1) {
            var6 -= 1 << field_6147;
        }
        const var7 = AngleConversion.method_315(arg0.method_669(3));
        const var8 = arg0.method_669(2);
        const var9 = arg0.method_669(1);
        let var10 = arg0.method_669(field_6147);
        if (var10 > (1 << (field_6147 - 1)) - 1) {
            var10 -= 1 << field_6147;
        }
        if (var2) {
            var3.method_3034(var7);
        }
        const var11 = field_6142.method_1149().method_1150();
        var11.method_3022(field_6143);
        let var12 = MapConstants.field_1418 / 2;
        if (!var2) {
            var12 *= var3.method_1318();
        }
        const var13 = CoordFine({
            level: var8,
            x: (field_6143.x + var10) * MapConstants.field_1418 + var12,
            field_1636: (field_6143.field_1636 + var6) * MapConstants.field_1418 + var12
        });
        var3.method_3033(var13, var9 === 1);
        if (var2) {
            var3.method_2994();
        }
    }
};

// 855 obf: bootstrap.bax.z
method_4899 = (arg0): void => {
    for (let var1 = 0; var1 < field_6153; var1++) {
        const var2 = field_6154[var1];
        const var3 = field_6148[var2];
        const var4 = arg0.method_142();
        var3!.method_2998(arg0, var4);
    }
};
