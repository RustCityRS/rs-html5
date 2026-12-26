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

// 789 obf: bootstrap.bih.y
let method_5228: () => NPCEntity | undefined;
// 789 obf: bootstrap.bih.h
let method_5229: (arg0: Packet) => void;
// 789 obf: bootstrap.bih.v
let method_5230: (
    arg0: { method_314: (arg0: unknown) => number; method_313: (arg0: number) => number },
    arg1: unknown,
    arg2: unknown
) => void;
// 789 obf: bootstrap.bih.u
let method_5231: (arg0: Packet) => void;

// 789 obf: bootstrap.bih.q
let field_6762: {
    // 789 obf: bootstrap._cmv
    field_3076: typeof MiniMenu;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1629: () => { method_1757: (arg0: unknown) => unknown } };
};
// 789 obf: bootstrap.bih.c
const field_6763 = new CoordGrid();
// 789 obf: bootstrap.bih.k
const field_6764 = true;
// 789 obf: bootstrap.bih.j
const field_6765 = 1024;
// 789 obf: bootstrap.bih.A
let field_6766 = 0;
// 789 obf: bootstrap.bih.m
let field_6767: Record<number, NPCEntity | undefined> = {};
// 789 obf: bootstrap.bih.x
let field_6768 = 0;
// 789 obf: bootstrap.bih.e
const field_6769 = new Array<number>(field_6765);
// 789 obf: bootstrap.bih.n
let field_6770 = 0;
// 789 obf: bootstrap.bih.B
const field_6771 = new Array<number>(field_6765);
// 789 obf: bootstrap.bih.i
let field_6772 = 0;
// 789 obf: bootstrap.bih.r
const field_6773 = new Array<number>(field_6765);

// 789 obf: bootstrap.bih.s
// 789 obf: bootstrap.bih
export class NPCList {
    // 789 obf: bootstrap.bih.g
    static #field_6774 = 0;

    private constructor() {}

    // 789 obf: bootstrap.bih._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmv
        field_3076: typeof MiniMenu;

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1629: () => { method_1757: (arg0: unknown) => unknown } };
    }): void {
        field_6762 = arg0;
    }

    // 789 obf: bootstrap.bih._cav
    static method_1923(arg0?: unknown, arg1?: unknown): void {
        field_6767 = {};
        field_6768 = 0;
        field_6770 = 0;
    }

    // 789 obf: bootstrap.bih._rm
    static method_142(): void {
        for (let var1 = 0; var1 < field_6768; var1++) {
            const var2 = field_6769[var1];
            const var3 = field_6767[var2];
            if (var3 === undefined) {
                throw new Error('496 ' + var2);
            }
            var3.method_1751();
            if (var3.method_1610()) {
                var3.method_1762();
            }
        }
    }

    // 789 obf: bootstrap.bih._it
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_6768; var1++) {
            const var2 = field_6769[var1];
            const var3 = field_6767[var2];
            if (var3 === undefined) {
                throw new Error('497 ' + var2);
            }
            var3.method_1751();
            var3.method_1537();
        }
    }

    // 789 obf: bootstrap.bih._cth
    static method_3590(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_6768; var1++) {
            const var2 = field_6769[var1];
            const var3 = field_6767[var2];
            if (var3 === undefined) {
                throw new Error('498 ' + var2);
            }
            arg0(var3);
        }
    }

    // 789 obf: bootstrap.bih.z
    // 789 obf: bootstrap.bih._blg
    static method_150(): NPCEntity | undefined {
        NPCList.#field_6774 = 0;
        return method_5228();
    }

    // 789 obf: bootstrap.bih._blh
    static method_151(): NPCEntity | undefined {
        if (NPCList.#field_6774 >= field_6768) {
            return undefined;
        }
        const var1 = field_6769[NPCList.#field_6774];
        const var2 = field_6767[var1];
        if (var2 === undefined) {
            throw new Error('499 ' + var1);
        }
        NPCList.#field_6774++;
        return var2;
    }

    // 789 obf: bootstrap.bih._cti
    static method_1638(arg0: number): NPCEntity | undefined {
        return field_6767[arg0];
    }

    // 789 obf: bootstrap.bih._ctk
    // 789 obf: bootstrap.bih.b
    static method_3961(arg0: Packet, arg1: unknown, arg2: unknown): void {
        field_6766++;
        field_6770 = 0;
        field_6772 = 0;
        arg0.method_312();
        method_5229(arg0);
        (method_5230 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof method_5230)(arg0, arg1, arg2);
        arg0.method_315();
        method_5231(arg0);
        for (let var1 = 0; var1 < field_6770; var1++) {
            const var2 = field_6771[var1];
            const var3: NPCEntity | undefined = field_6767[var2];
            if (var3 !== undefined && var3.method_1722() !== field_6766) {
                if (field_6762.field_3076.isOpen() && field_6762.field_3076.method_3960(var2)) {
                    field_6762.field_3076.method_3548();
                }
                (var3.method_1266() as { method_1791: () => void }).method_1791();
                var3.method_135();
                field_6767[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('500 ' + arg0.getPos() + '500 ' + arg1);
        }
        for (let var4 = 0; var4 < field_6768; var4++) {
            if (field_6767[field_6769[var4]] === undefined) {
                throw new Error('501 ' + var4 + '501 ' + field_6768);
            }
        }
        for (const var5 in field_6767) {
            const var6: NPCEntity | undefined = field_6767[var5];
            if (var6 !== undefined && var6.method_1722() !== field_6766) {
                throw new Error('502 ' + var6.slotID);
            }
        }
    }
}

// 789 obf: bootstrap.bih.y
method_5228 = NPCList.method_151;

// 789 obf: bootstrap.bih.h
method_5229 = (arg0): void => {
    const var1 = arg0.method_313(8);
    if (var1 < field_6768) {
        for (let var2 = var1; var2 < field_6768; var2++) {
            field_6771[field_6770++] = field_6769[var2];
        }
    }
    if (var1 > field_6768) {
        throw new Error('503 ');
    }
    field_6768 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_6769[var3];
        const var5 = field_6767[var4];
        const var6 = arg0.method_313(1);
        if (var6 === 0) {
            field_6769[field_6768++] = var4;
            var5!.method_1723(field_6766);
            continue;
        }
        const var7 = arg0.method_313(2);
        if (var7 === 0) {
            field_6769[field_6768++] = var4;
            var5!.method_1723(field_6766);
            field_6773[field_6772++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_6769[field_6768++] = var4;
            var5!.method_1723(field_6766);
            method_5234(var5, arg0.method_313(3), MoveSpeed.field_1424);
            const var8 = arg0.method_313(1);
            if (var8 === 1) {
                field_6773[field_6772++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_6769[field_6768++] = var4;
            var5!.method_1723(field_6766);
            if (arg0.method_313(1) === 1) {
                method_5234(var5, arg0.method_313(3), MoveSpeed.field_1425);
                method_5234(var5, arg0.method_313(3), MoveSpeed.field_1425);
            } else {
                method_5234(var5, arg0.method_313(3), MoveSpeed.field_1423);
            }
            const var9 = arg0.method_313(1);
            if (var9 === 1) {
                field_6773[field_6772++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_6771[field_6770++] = var4;
            continue;
        }
    }
};

// 789 obf: bootstrap.bih.d
const method_5234 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_1759(var1);
    if (arg1 === Direction.field_4125) {
        var1.field_117[2] += MapConstants.field_101;
    } else if (arg1 === Direction.field_4126) {
        var1.field_117[0] += MapConstants.field_101;
        var1.field_117[2] += MapConstants.field_101;
    } else if (arg1 === Direction.field_4127) {
        var1.field_117[0] += MapConstants.field_101;
    } else if (arg1 === Direction.field_4128) {
        var1.field_117[0] += MapConstants.field_101;
        var1.field_117[2] -= MapConstants.field_101;
    } else if (arg1 === Direction.field_4129) {
        var1.field_117[2] -= MapConstants.field_101;
    } else if (arg1 === Direction.field_4130) {
        var1.field_117[0] -= MapConstants.field_101;
        var1.field_117[2] -= MapConstants.field_101;
    } else if (arg1 === Direction.field_4131) {
        var1.field_117[0] -= MapConstants.field_101;
    } else if (arg1 === Direction.field_4132) {
        var1.field_117[0] -= MapConstants.field_101;
        var1.field_117[2] += MapConstants.field_101;
    }

    arg0!.method_1731(var1, arg2);
};

// 789 obf: bootstrap.bih.v
method_5230 = (arg0, arg1: unknown, arg2: unknown): void => {
    let var1: number;
    let var2: number;

    while (true) {
        if (arg0.method_314(arg1) < NPCConstants.field_3484) {
            break;
        }
        const var3 = arg0.method_313(NPCConstants.field_3484);
        if (var3 === NPCConstants.field_3485 - 1) {
            break;
        }
        let var4 = false;
        let var5 = field_6767[var3];
        if (var5 === undefined) {
            const var6 = new GraphNode();
            var5 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1481: {
                        // 789 obf: bootstrap._cmv
                        field_3076: typeof MiniMenu;

                        // 789 obf: bootstrap._ckb
                        method_1784: () => { method_1629: () => { method_1757: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var6,
                parent: null,
                world: null,
                level: -1,
                field_1481: field_6762,
                slotID: var3
            });
            var6.method_1951(var5);
            field_6767[var3] = var5;
            var4 = true;
        }
        field_6769[field_6768++] = var3;
        var5.method_1723(field_6766);
        var5.method_3956(arg0.method_313(NPCConstants.field_3487));
        const var7 = arg0.method_313(1);

        if (arg2) {
            var1 = arg0.method_313(8);
            if (var1 > 127) {
                var1 -= 256;
            }
        } else {
            var1 = arg0.method_313(5);
            if (var1 > 15) {
                var1 -= 32;
            }
        }
        const var8 = arg0.method_313(2);
        const var9 = arg0.method_313(1);
        if (var9 === 1) {
            field_6773[field_6772++] = var3;
        }
        const var10 = AngleConversion.method_1581(arg0.method_313(3));

        if (arg2) {
            var2 = arg0.method_313(8);
            if (var2 > 127) {
                var2 -= 256;
            }
        } else {
            var2 = arg0.method_313(5);
            if (var2 > 15) {
                var2 -= 32;
            }
        }
        if (var4) {
            var5.method_1769(var10);
        }
        const var11 = field_6762.method_1784().method_1629();
        var11.method_1757(field_6763);
        let var12 = MapConstants.field_101 / 2;
        if (!var4) {
            var12 *= var5.method_1724();
        }
        const var13 = CoordFine({
            level: var8,
            x: (field_6763.x + var2) * MapConstants.field_101 + var12,
            field_118: (field_6763.field_118 + var1) * MapConstants.field_101 + var12
        });
        var5.method_1768(var13, var7 === 1);
        if (var4) {
            var5.method_1725();
        }
    }
};

// 789 obf: bootstrap.bih.u
method_5231 = (arg0): void => {
    for (let var1 = 0; var1 < field_6772; var1++) {
        const var2 = field_6773[var1];
        const var3 = field_6767[var2];
        const var4 = arg0.method_46();
        var3!.method_1729(arg0, var4);
    }
};
