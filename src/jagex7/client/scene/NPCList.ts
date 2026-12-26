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

// 858 obf: bootstrap.ek.b
let method_4158: () => NPCEntity | undefined;
// 858 obf: bootstrap.ek.i
let method_4159: (arg0: Packet) => void;
// 858 obf: bootstrap.ek.y
let method_4160: (arg0: { getRemainingBits: (arg0: unknown) => number; gBit: (arg0: number) => number }, arg1: unknown) => void;
// 858 obf: bootstrap.ek.x
let method_4161: (arg0: Packet) => void;

// 858 obf: bootstrap.ek.u
let field_5181: {
    // 858 obf: bootstrap._cof
    miniMenu: typeof MiniMenu;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getPlayer: () => { method_1901: (arg0: unknown) => unknown } };
};
// 858 obf: bootstrap.ek.a
const field_5182 = new CoordGrid();
// 858 obf: bootstrap.ek.m
const field_5183 = true;
// 858 obf: bootstrap.ek.k
const field_5184 = 1024;
// 858 obf: bootstrap.ek.B
let field_5185 = 0;
// 858 obf: bootstrap.ek.o
let field_5186: number;
// 858 obf: bootstrap.ek.n
let field_5187: Record<number, NPCEntity | undefined> = {};
// 858 obf: bootstrap.ek.A
let field_5188 = 0;
// 858 obf: bootstrap.ek.g
const field_5189 = new Array<number>(field_5184);
// 858 obf: bootstrap.ek.q
let field_5190 = 0;
// 858 obf: bootstrap.ek.C
const field_5191 = new Array<number>(field_5184);
// 858 obf: bootstrap.ek.j
let field_5192 = 0;
// 858 obf: bootstrap.ek.r
const field_5193 = new Array<number>(field_5184);

// 858 obf: bootstrap.ek.s
// 858 obf: bootstrap.ek
export class NPCList {
    // 858 obf: bootstrap.ek.h
    static #field_5194 = 0;

    private constructor() {}

    // 858 obf: bootstrap.ek._bf
    static method_7(arg0: {
        // 858 obf: bootstrap._cof
        miniMenu: typeof MiniMenu;

        // 858 obf: bootstrap._cll
        getUserDetails: () => { getPlayer: () => { method_1901: (arg0: unknown) => unknown } };
    }): void {
        field_5181 = arg0;
    }

    // 858 obf: bootstrap.ek._cbq
    static changeMainState(arg0?: unknown, arg1?: unknown): void {
        field_5187 = {};
        field_5188 = 0;
        field_5190 = 0;
    }

    // 858 obf: bootstrap.ek._rv
    static mainLogic(): void {
        for (let var1 = 0; var1 < field_5188; var1++) {
            const var2 = field_5189[var1];
            const var3 = field_5187[var2];
            if (var3 === undefined) {
                throw new Error('915 ' + var2);
            }
            var3.method_1895();
            if (var3.method_804()) {
                var3.method_1906();
            }
        }
    }

    // 858 obf: bootstrap.ek._il
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_5188; var1++) {
            const var2 = field_5189[var1];
            const var3 = field_5187[var2];
            if (var3 === undefined) {
                throw new Error('916 ' + var2);
            }
            var3.method_1895();
            var3.build();
        }
    }

    // 858 obf: bootstrap.ek._cut
    static iterateNPCs(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_5188; var1++) {
            const var2 = field_5189[var1];
            const var3 = field_5187[var2];
            if (var3 === undefined) {
                throw new Error('917 ' + var2);
            }
            arg0(var3);
        }
    }

    // 858 obf: bootstrap.ek.d
    // 858 obf: bootstrap.ek._bmi
    static getFirst(): NPCEntity | undefined {
        NPCList.#field_5194 = 0;
        return method_4158();
    }

    // 858 obf: bootstrap.ek._bmk
    static getNext(): NPCEntity | undefined {
        if (NPCList.#field_5194 >= field_5188) {
            return undefined;
        }
        const var1 = field_5189[NPCList.#field_5194];
        const var2 = field_5187[var1];
        if (var2 === undefined) {
            throw new Error('918 ' + var1);
        }
        NPCList.#field_5194++;
        return var2;
    }

    // 858 obf: bootstrap.ek._cuu
    static getNPC(arg0: number): NPCEntity | undefined {
        return field_5187[arg0];
    }

    // 858 obf: bootstrap.ek._cuv
    // 858 obf: bootstrap.ek.c
    static method_2706(arg0: Packet, arg1: unknown): void {
        field_5185++;
        field_5190 = 0;
        field_5192 = 0;
        arg0.enterBitMode();
        method_4159(arg0);
        (method_4160 as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => void) & typeof method_4160)(arg0, arg1);
        arg0.leaveBitMode();
        method_4161(arg0);
        for (let var1 = 0; var1 < field_5190; var1++) {
            const var2 = field_5191[var1];
            const var3: NPCEntity | undefined = field_5187[var2];
            if (var3 !== undefined && var3.method_1866() !== field_5185) {
                if (field_5181.miniMenu.isOpen() && field_5181.miniMenu.method_2666(var2)) {
                    field_5181.miniMenu.method_2548();
                }
                (var3.getNode() as { removeFromParent: () => void }).removeFromParent();
                var3.destroy();
                field_5187[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('919 ' + arg0.getPos() + '919 ' + arg1);
        }
        for (let var4 = 0; var4 < field_5188; var4++) {
            if (field_5187[field_5189[var4]] === undefined) {
                throw new Error('920 ' + var4 + '920 ' + field_5188);
            }
        }
        for (const var5 in field_5187) {
            const var6: NPCEntity | undefined = field_5187[var5];
            if (var6 !== undefined && var6.method_1866() !== field_5185) {
                throw new Error('921 ' + var6.slotID);
            }
        }
    }

    // 858 obf: bootstrap.ek._cuw
    static method_2783(arg0: number): void {
        field_5186 = arg0;
    }
}

// 858 obf: bootstrap.ek.b
method_4158 = NPCList.getNext;

// 858 obf: bootstrap.ek.i
method_4159 = (arg0): void => {
    const var1 = arg0.gBit(8);
    if (var1 < field_5188) {
        for (let var2 = var1; var2 < field_5188; var2++) {
            field_5191[field_5190++] = field_5189[var2];
        }
    }
    if (var1 > field_5188) {
        throw new Error('922 ');
    }
    field_5188 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_5189[var3];
        const var5 = field_5187[var4];
        const var6 = arg0.gBit(1);
        if (var6 === 0) {
            field_5189[field_5188++] = var4;
            var5!.method_1867(field_5185);
            continue;
        }
        const var7 = arg0.gBit(2);
        if (var7 === 0) {
            field_5189[field_5188++] = var4;
            var5!.method_1867(field_5185);
            field_5193[field_5192++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_5189[field_5188++] = var4;
            var5!.method_1867(field_5185);
            method_4164(var5, arg0.gBit(3), MoveSpeed.WALK);
            const var8 = arg0.gBit(1);
            if (var8 === 1) {
                field_5193[field_5192++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_5189[field_5188++] = var4;
            var5!.method_1867(field_5185);
            if (arg0.gBit(1) === 1) {
                method_4164(var5, arg0.gBit(3), MoveSpeed.field_1493);
                method_4164(var5, arg0.gBit(3), MoveSpeed.field_1493);
            } else {
                method_4164(var5, arg0.gBit(3), MoveSpeed.field_1492);
            }
            const var9 = arg0.gBit(1);
            if (var9 === 1) {
                field_5193[field_5192++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_5191[field_5190++] = var4;
            continue;
        }
    }
};

// 858 obf: bootstrap.ek.e
const method_4164 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_1903(var1);
    if (arg1 === Direction.field_2452) {
        var1.field_851[2] += MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2453) {
        var1.field_851[0] += MapConstants.FINE_PER_TILE;
        var1.field_851[2] += MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2454) {
        var1.field_851[0] += MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2455) {
        var1.field_851[0] += MapConstants.FINE_PER_TILE;
        var1.field_851[2] -= MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2456) {
        var1.field_851[2] -= MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2457) {
        var1.field_851[0] -= MapConstants.FINE_PER_TILE;
        var1.field_851[2] -= MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2458) {
        var1.field_851[0] -= MapConstants.FINE_PER_TILE;
    } else if (arg1 === Direction.field_2459) {
        var1.field_851[0] -= MapConstants.FINE_PER_TILE;
        var1.field_851[2] += MapConstants.FINE_PER_TILE;
    }

    arg0!.method_1875(var1, arg2);
};

// 858 obf: bootstrap.ek.y
method_4160 = (arg0, arg1: unknown): void => {
    while (true) {
        if (arg0.getRemainingBits(arg1) < NPCConstants.field_2276) {
            break;
        }
        const var1 = arg0.gBit(NPCConstants.field_2276);
        if (var1 === NPCConstants.field_2277 - 1) {
            break;
        }
        let var2 = false;
        let var3 = field_5187[var1];
        if (var3 === undefined) {
            const var4 = new GraphNode();
            var3 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1686: {
                        // 858 obf: bootstrap._cof
                        miniMenu: typeof MiniMenu;

                        // 858 obf: bootstrap._cll
                        getUserDetails: () => { getPlayer: () => { method_1901: (arg0: unknown) => unknown } };
                    };
                    slotID: number;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var4,
                parent: null,
                world: null,
                level: -1,
                field_1686: field_5181,
                slotID: var1
            });
            var4.setEntity(var3);
            field_5187[var1] = var3;
            var2 = true;
        }
        field_5189[field_5188++] = var1;
        var3.method_1867(field_5185);
        const var5 = arg0.gBit(1);
        if (var5 === 1) {
            field_5193[field_5192++] = var1;
        }
        let var6 = arg0.gBit(field_5186);
        if (var6 > (1 << (field_5186 - 1)) - 1) {
            var6 -= 1 << field_5186;
        }
        var3.method_2762(arg0.gBit(NPCConstants.field_2279));
        const var7 = AngleConversion.method_1388(arg0.gBit(3));
        const var8 = arg0.gBit(2);
        let var9 = arg0.gBit(field_5186);
        if (var9 > (1 << (field_5186 - 1)) - 1) {
            var9 -= 1 << field_5186;
        }
        const var10 = arg0.gBit(1);
        if (var2) {
            var3.method_1914(var7);
        }
        const var11 = field_5181.getUserDetails().getPlayer();
        var11.method_1901(field_5182);
        let var12 = MapConstants.FINE_PER_TILE / 2;
        if (!var2) {
            var12 *= var3.method_1868();
        }
        const var13 = CoordFine({
            level: var8,
            x: (field_5182.x + var9) * MapConstants.FINE_PER_TILE + var12,
            z: (field_5182.z + var6) * MapConstants.FINE_PER_TILE + var12
        });
        var3.method_1913(var13, var10 === 1);
        if (var2) {
            var3.method_1869();
        }
    }
};

// 858 obf: bootstrap.ek.x
method_4161 = (arg0): void => {
    for (let var1 = 0; var1 < field_5192; var1++) {
        const var2 = field_5193[var1];
        const var3 = field_5187[var2];
        const var4 = arg0.g2();
        var3!.method_1873(arg0, var4);
    }
};
