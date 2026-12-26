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

// 780 obf: bootstrap.lm.s
let method_4639: () => NPCEntity | undefined;
// 780 obf: bootstrap.lm.g
let method_4640: (arg0: Packet) => void;
// 780 obf: bootstrap.lm.x
let method_4641: (
    arg0: { method_324: (arg0: unknown) => number; method_323: (arg0: number) => number },
    arg1: unknown,
    arg2: unknown
) => void;
// 780 obf: bootstrap.lm.v
let method_4642: (arg0: Packet) => void;

// 780 obf: bootstrap.lm.u
let field_5860: {
    // 780 obf: bootstrap._ckq
    field_3047: typeof MiniMenu;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1481: () => { method_3025: (arg0: unknown) => unknown } };
};
// 780 obf: bootstrap.lm.c
const field_5861 = new CoordGrid();
// 780 obf: bootstrap.lm.k
const field_5862 = true;
// 780 obf: bootstrap.lm.i
const field_5863 = 1024;
// 780 obf: bootstrap.lm.z
let field_5864 = 0;
// 780 obf: bootstrap.lm.m
let field_5865: Record<number, NPCEntity | undefined> = {};
// 780 obf: bootstrap.lm.y
let field_5866 = 0;
// 780 obf: bootstrap.lm.e
const field_5867 = new Array<number>(field_5863);
// 780 obf: bootstrap.lm.o
let field_5868 = 0;
// 780 obf: bootstrap.lm.A
const field_5869 = new Array<number>(field_5863);
// 780 obf: bootstrap.lm.h
let field_5870 = 0;
// 780 obf: bootstrap.lm.q
const field_5871 = new Array<number>(field_5863);

// 780 obf: bootstrap.lm.r
// 780 obf: bootstrap.lm
export class NPCList {
    // 780 obf: bootstrap.lm.f
    static #field_5872 = 0;

    private constructor() {}

    // 780 obf: bootstrap.lm._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._ckq
        field_3047: typeof MiniMenu;

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1481: () => { method_3025: (arg0: unknown) => unknown } };
    }): void {
        field_5860 = arg0;
    }

    // 780 obf: bootstrap.lm._can
    static method_1549(arg0?: unknown, arg1?: unknown): void {
        field_5865 = {};
        field_5866 = 0;
        field_5868 = 0;
    }

    // 780 obf: bootstrap.lm._rn
    static method_567(): void {
        for (let var1 = 0; var1 < field_5866; var1++) {
            const var2 = field_5867[var1];
            const var3 = field_5865[var2];
            if (var3 === undefined) {
                throw new Error('682 ' + var2);
            }
            var3.method_3020();
            if (var3.method_1346()) {
                var3.method_3029();
            }
        }
    }

    // 780 obf: bootstrap.lm._ij
    static mainDraw(): void {
        for (let var1 = 0; var1 < field_5866; var1++) {
            const var2 = field_5867[var1];
            const var3 = field_5865[var2];
            if (var3 === undefined) {
                throw new Error('683 ' + var2);
            }
            var3.method_3020();
            var3.method_1470();
        }
    }

    // 780 obf: bootstrap.lm._cst
    static method_3085(arg0: (arg0: NPCEntity | undefined) => void): void {
        for (let var1 = 0; var1 < field_5866; var1++) {
            const var2 = field_5867[var1];
            const var3 = field_5865[var2];
            if (var3 === undefined) {
                throw new Error('684 ' + var2);
            }
            arg0(var3);
        }
    }

    // 780 obf: bootstrap.lm.t
    // 780 obf: bootstrap.lm._blo
    static method_382(): NPCEntity | undefined {
        NPCList.#field_5872 = 0;
        return method_4639();
    }

    // 780 obf: bootstrap.lm._blq
    static method_383(): NPCEntity | undefined {
        if (NPCList.#field_5872 >= field_5866) {
            return undefined;
        }
        const var1 = field_5867[NPCList.#field_5872];
        const var2 = field_5865[var1];
        if (var2 === undefined) {
            throw new Error('685 ' + var1);
        }
        NPCList.#field_5872++;
        return var2;
    }

    // 780 obf: bootstrap.lm._csu
    static method_1482(arg0: number): NPCEntity | undefined {
        return field_5865[arg0];
    }

    // 780 obf: bootstrap.lm._csw
    // 780 obf: bootstrap.lm.j
    static method_3177(arg0: Packet, arg1: unknown, arg2: unknown): void {
        field_5864++;
        field_5868 = 0;
        field_5870 = 0;
        arg0.method_322();
        method_4640(arg0);
        (method_4641 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) & typeof method_4641)(arg0, arg1, arg2);
        arg0.method_325();
        method_4642(arg0);
        for (let var1 = 0; var1 < field_5868; var1++) {
            const var2 = field_5869[var1];
            const var3: NPCEntity | undefined = field_5865[var2];
            if (var3 !== undefined && var3.method_2997() !== field_5864) {
                if (field_5860.field_3047.isOpen() && field_5860.field_3047.method_3079(var2)) {
                    field_5860.field_3047.method_3080();
                }
                (var3.method_1100() as { method_1488: () => void }).method_1488();
                var3.method_607();
                field_5865[var2] = undefined;
            }
        }
        if (arg0.getPos() !== arg1) {
            throw new Error('686 ' + arg0.getPos() + '686 ' + arg1);
        }
        for (let var4 = 0; var4 < field_5866; var4++) {
            if (field_5865[field_5867[var4]] === undefined) {
                throw new Error('687 ' + var4 + '687 ' + field_5866);
            }
        }
        for (const var5 in field_5865) {
            const var6: NPCEntity | undefined = field_5865[var5];
            if (var6 !== undefined && var6.method_2997() !== field_5864) {
                throw new Error('688 ' + var6.slotID);
            }
        }
    }
}

// 780 obf: bootstrap.lm.s
method_4639 = NPCList.method_383;

// 780 obf: bootstrap.lm.g
method_4640 = (arg0): void => {
    const var1 = arg0.method_323(8);
    if (var1 < field_5866) {
        for (let var2 = var1; var2 < field_5866; var2++) {
            field_5869[field_5868++] = field_5867[var2];
        }
    }
    if (var1 > field_5866) {
        throw new Error('689 ');
    }
    field_5866 = 0;
    for (let var3 = 0; var3 < var1; var3++) {
        const var4 = field_5867[var3];
        const var5 = field_5865[var4];
        const var6 = arg0.method_323(1);
        if (var6 === 0) {
            field_5867[field_5866++] = var4;
            var5!.method_2998(field_5864);
            continue;
        }
        const var7 = arg0.method_323(2);
        if (var7 === 0) {
            field_5867[field_5866++] = var4;
            var5!.method_2998(field_5864);
            field_5871[field_5870++] = var4;
            continue;
        }
        if (var7 === 1) {
            field_5867[field_5866++] = var4;
            var5!.method_2998(field_5864);
            method_4645(var5, arg0.method_323(3), MoveSpeed.field_1504);
            const var8 = arg0.method_323(1);
            if (var8 === 1) {
                field_5871[field_5870++] = var4;
            }
            continue;
        }
        if (var7 === 2) {
            field_5867[field_5866++] = var4;
            var5!.method_2998(field_5864);
            if (arg0.method_323(1) === 1) {
                method_4645(var5, arg0.method_323(3), MoveSpeed.field_1505);
                method_4645(var5, arg0.method_323(3), MoveSpeed.field_1505);
            } else {
                method_4645(var5, arg0.method_323(3), MoveSpeed.field_1503);
            }
            const var9 = arg0.method_323(1);
            if (var9 === 1) {
                field_5871[field_5870++] = var4;
            }
            continue;
        }
        if (var7 === 3) {
            field_5869[field_5868++] = var4;
            continue;
        }
    }
};

// 780 obf: bootstrap.lm.d
const method_4645 = (arg0: NPCEntity | undefined, arg1: number, arg2: number): void => {
    const var1 = CoordFine();
    arg0!.method_3026(var1);
    if (arg1 === Direction.field_3515) {
        var1.field_953[2] += MapConstants.field_937;
    } else if (arg1 === Direction.field_3516) {
        var1.field_953[0] += MapConstants.field_937;
        var1.field_953[2] += MapConstants.field_937;
    } else if (arg1 === Direction.field_3517) {
        var1.field_953[0] += MapConstants.field_937;
    } else if (arg1 === Direction.field_3518) {
        var1.field_953[0] += MapConstants.field_937;
        var1.field_953[2] -= MapConstants.field_937;
    } else if (arg1 === Direction.field_3519) {
        var1.field_953[2] -= MapConstants.field_937;
    } else if (arg1 === Direction.field_3520) {
        var1.field_953[0] -= MapConstants.field_937;
        var1.field_953[2] -= MapConstants.field_937;
    } else if (arg1 === Direction.field_3521) {
        var1.field_953[0] -= MapConstants.field_937;
    } else if (arg1 === Direction.field_3522) {
        var1.field_953[0] -= MapConstants.field_937;
        var1.field_953[2] += MapConstants.field_937;
    }

    arg0!.method_3003(var1, arg2);
};

// 780 obf: bootstrap.lm.x
method_4641 = (arg0, arg1: unknown, arg2: unknown): void => {
    let var1: number;
    let var2: number;

    while (true) {
        if (arg0.method_324(arg1) < NPCConstants.field_3279) {
            break;
        }
        const var3 = arg0.method_323(NPCConstants.field_3279);
        if (var3 === NPCConstants.field_3280 - 1) {
            break;
        }
        let var4 = false;
        let var5 = field_5865[var3];
        if (var5 === undefined) {
            const var6 = new GraphNode();
            var5 = new (
                NPCEntity as (new (arg0: {
                    node: GraphNode;
                    parent: null;
                    world: null;
                    level: number;
                    field_1457: {
                        // 780 obf: bootstrap._ckq
                        field_3047: typeof MiniMenu;

                        // 780 obf: bootstrap._cjq
                        method_1523: () => { method_1481: () => { method_3025: (arg0: unknown) => unknown } };
                    };
                    slotID: unknown;
                }) => NPCEntity) &
                    typeof NPCEntity
            )({
                node: var6,
                parent: null,
                world: null,
                level: -1,
                field_1457: field_5860,
                slotID: var3
            });
            var6.method_1537(var5);
            field_5865[var3] = var5;
            var4 = true;
        }
        field_5867[field_5866++] = var3;
        var5.method_2998(field_5864);

        if (arg2) {
            var1 = arg0.method_323(8);
            if (var1 > 127) {
                var1 -= 256;
            }
        } else {
            var1 = arg0.method_323(5);
            if (var1 > 15) {
                var1 -= 32;
            }
        }
        var5.method_3074(arg0.method_323(NPCConstants.field_3282));

        if (arg2) {
            var2 = arg0.method_323(8);
            if (var2 > 127) {
                var2 -= 256;
            }
        } else {
            var2 = arg0.method_323(5);
            if (var2 > 15) {
                var2 -= 32;
            }
        }
        const var7 = arg0.method_323(1);
        if (var7 === 1) {
            field_5871[field_5870++] = var3;
        }
        const var8 = AngleConversion.method_1825(arg0.method_323(3));
        const var9 = arg0.method_323(2);
        const var10 = arg0.method_323(1);
        if (var4) {
            var5.method_3036(var8);
        }
        const var11 = field_5860.method_1523().method_1481();
        var11.method_3025(field_5861);
        let var12 = MapConstants.field_937 / 2;
        if (!var4) {
            var12 *= var5.method_2179();
        }
        const var13 = CoordFine({
            level: var9,
            x: (field_5861.x + var2) * MapConstants.field_937 + var12,
            field_954: (field_5861.field_954 + var1) * MapConstants.field_937 + var12
        });
        var5.method_3035(var13, var10 === 1);
    }
};

// 780 obf: bootstrap.lm.v
method_4642 = (arg0): void => {
    for (let var1 = 0; var1 < field_5870; var1++) {
        const var2 = field_5871[var1];
        const var3 = field_5865[var2];
        const var4 = arg0.method_69();
        var3!.method_3001(arg0, var4);
    }
};
