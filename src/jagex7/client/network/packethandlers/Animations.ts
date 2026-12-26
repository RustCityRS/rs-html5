import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_154 } from '../../../unidentified/class_154';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.oa.b
let method_4850: (arg0: {
    // 789 obf: bootstrap._ltu
    method_1665: () => void;
}) => void;
// 789 obf: bootstrap.oa.a
let method_4851: (arg0: {
    // 789 obf: bootstrap._ltu
    method_1665: () => void;
}) => void;

// 789 obf: bootstrap.oa.d
let field_6255: {
    // 789 obf: bootstrap._cqm
    field_2692: { addRequest: (arg0: unknown) => void };
    // 789 obf: bootstrap._cnp
    field_1706: typeof MainLogicManager;
    // 789 obf: bootstrap._cmz
    field_2693: {
        add: (arg0: {
            field_2694: unknown;
            field_710: unknown;
            field_712: unknown;
            field_2695: unknown;
            field_2696: unknown;
            field_2697: boolean;
            field_2698: number;
            field_2699: number;
            field_2700: number;
            field_2701: number;
            field_2702: number;
            field_2703: number;
            field_2704: number;
            field_2705: number;
            field_717: number;
        }) => void;
    };
    // 789 obf: bootstrap._ckr
    sceneManager: { method_1785: () => { method_1438: () => { method_1439: unknown } } };
    // 789 obf: bootstrap._cnc
    field_1819: {
        method_2307: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_2694: number;
            field_1528: unknown;
            field_2701: number;
            field_2702: number;
            field_2706: unknown;
            level: number;
            field_717: number;
            field_2707: boolean;
            entity: null;
        }) => void;
        method_3589: (arg0: {
            field_2694: number;
            field_1528: unknown;
            field_2701: number;
            field_2702: number;
            field_2706: unknown;
            level: unknown;
            field_717: number;
            field_2707: boolean;
            entity: { method_1393: unknown };
            slotID: unknown;
        }) => void;
    };
    // 789 obf: bootstrap._oc
    field_1662: {
        method_1638: (arg0: number) => NPCEntity | undefined;
        method_3590: (arg0: (arg0: { method_1665: () => unknown }) => void) => void;
    };
    // 789 obf: bootstrap._cms
    field_1663: {
        method_1629: (arg0: number) => PlayerEntity | undefined;
        method_3591: (arg0: (arg0: { method_1665: () => unknown }) => void) => void;
    };
};

// 789 obf: bootstrap.oa.e
// 789 obf: bootstrap.oa
export class Animations {
    private constructor() {}

    // 789 obf: bootstrap.oa._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cqm
        field_2692: { addRequest: (arg0: unknown) => void };
        // 789 obf: bootstrap._cnp
        field_1706: typeof MainLogicManager;
        // 789 obf: bootstrap._cmz
        field_2693: {
            add: (arg0: {
                field_2694: unknown;
                field_710: unknown;
                field_712: unknown;
                field_2695: unknown;
                field_2696: unknown;
                field_2697: boolean;
                field_2698: number;
                field_2699: number;
                field_2700: number;
                field_2701: number;
                field_2702: number;
                field_2703: number;
                field_2704: number;
                field_2705: number;
                field_717: number;
            }) => void;
        };
        // 789 obf: bootstrap._ckr
        sceneManager: { method_1785: () => { method_1438: () => { method_1439: unknown } } };
        // 789 obf: bootstrap._cnc
        field_1819: {
            method_2307: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_2694: number;
                field_1528: unknown;
                field_2701: number;
                field_2702: number;
                field_2706: unknown;
                level: number;
                field_717: number;
                field_2707: boolean;
                entity: null;
            }) => void;
            method_3589: (arg0: {
                field_2694: number;
                field_1528: unknown;
                field_2701: number;
                field_2702: number;
                field_2706: unknown;
                level: unknown;
                field_717: number;
                field_2707: boolean;
                entity: { method_1393: unknown };
                slotID: unknown;
            }) => void;
        };
        // 789 obf: bootstrap._oc
        field_1662: {
            method_1638: (arg0: number) => NPCEntity | undefined;
            method_3590: (arg0: (arg0: { method_1665: () => unknown }) => void) => void;
        };
        // 789 obf: bootstrap._cms
        field_1663: {
            method_1629: (arg0: number) => PlayerEntity | undefined;
            method_3591: (arg0: (arg0: { method_1665: () => unknown }) => void) => void;
        };
    }): void {
        field_6255 = arg0;
    }

    // 789 obf: bootstrap.oa.c
    static readonly #field_6257 = CoordFine();
}

// 789 obf: bootstrap.ia._fjc._bdk
class_139.field_2598.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_323();
    const var3 = arg0.method_350();
    const var4 = arg0.method_349();
    const var5 = (var4 >> 28) & 3;
    const var6 = (var4 >> 14) & 16383;
    const var7 = var4 & 16383;
    const var8 = var2 & 3;
    const var9 = var2 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new class_154({
        field_2517: var6,
        field_2518: var7,
        level: var5,
        angle: var8,
        field_2011: var9,
        field_2519: var10,
        seq: var3,
        field_2520: var1
    });
    field_6255.field_2692.addRequest(var11);
};

// 789 obf: bootstrap.ia._fje._bdk
class_139.field_2600.method_2309 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_323();
    if (var1 === 255) {
        var1 = -1;
    }
    const var2 = arg0.method_331();
    let var3 = arg0.method_331();
    const var4 = arg0.method_331();
    const var5 = arg0.method_322();
    let var6 = arg0.method_325();
    let var7 = arg0.method_323();
    const var8 = arg0.method_332();
    const var9 = arg0.method_332();
    const var10 = arg0.method_331();
    const var11 = arg0.method_292();
    const var12 = arg0.method_334();
    let var13 = arg0.method_48();
    let var14 = arg0.method_322() * 4;
    const var15 = (var5 & 1) !== 0;
    const var16 = (var5 & 2) !== 0;
    const var17 = var16 ? var5 >> 2 : -1;
    if (!var16) {
        var7 *= 4;
    }
    const var18 = field_6255.field_1706.method_2298();
    let var19 = var2 - var18.x * 2;
    let var20 = var8 - var18.field_118 * 2;
    var13 += var2;
    var6 += var8;
    var19 = (var19 * MapConstants.field_101) / 2;
    var20 = (var20 * MapConstants.field_101) / 2;
    var13 = (var13 * MapConstants.field_101) / 2;
    var6 = (var6 * MapConstants.field_101) / 2;
    var7 *= 4;
    var14 *= 4;
    var3 *= 4;

    field_6255.field_2693.add({
        field_2694: var4,
        field_710: var10,
        field_712: var9,
        field_2695: var11,
        field_2696: var12,
        field_2697: var15,
        field_2698: var7,
        field_2699: var14,
        field_2700: var17,
        field_2701: var19,
        field_2702: var20,
        field_2703: var13,
        field_2704: var6,
        field_2705: var3,
        field_717: var1
    });
};

// 789 obf: bootstrap.ia._fjd._bdk
class_139.field_2599.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    const var2 = arg0.method_331();
    let var3 = arg0.method_330();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_323();
    const var5 = arg0.method_323();
    let var6 = arg0.method_331();
    const var7 = ((var5 & 7) * Math.PI) / 4;
    const var8 = ((var5 >> 7) & 1) === 1;
    if (var1 >> 30 !== 0) {
        const var9 = (var1 >> 28) & 3;
        const var10 = ((var1 >> 14) & 16383) * MapConstants.field_101 + MapConstants.field_116;
        const var11 = (var1 & 16383) * MapConstants.field_101 + MapConstants.field_116;
        var6 += (
            field_6255.sceneManager.method_1785().method_1438().method_1439 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var3 === -1) {
            field_6255.field_1819.method_2307(var10, var11);
        } else {
            field_6255.field_1819.add({
                field_2694: var3,
                field_1528: var2,
                field_2701: var10,
                field_2702: var11,
                field_2706: var6,
                level: var9,
                field_717: var7,
                field_2707: var8,
                entity: null
            });
        }
    } else {
        const var12 = var1 >> 29 !== 0;
        let var13: {
            // 789 obf: bootstrap._fsv
            method_1393: () => unknown;
        };
        if (var12) {
            var13 = field_6255.field_1662.method_1638(var1 & 65535) as {
                // 789 obf: bootstrap._fsv
                method_1393: () => unknown;
            };
        } else {
            var13 = field_6255.field_1663.method_1629(var1 & 65535) as {
                // 789 obf: bootstrap._fsv
                method_1393: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_6255.field_1819.method_3589({
                field_2694: var3,
                field_1528: var2,
                field_2701: 0,
                field_2702: 0,
                field_2706: var6,
                level: var13.method_1393(),
                field_717: var7,
                field_2707: var8,
                entity: var13,
                slotID: var4
            });
        }
    }
};

// 789 obf: bootstrap.ia._fjb._bdk
class_139.field_2597.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323();
    const var2 = arg0.method_330();
    const var3 = new Array<number>(MoveSpeed.field_1427);
    for (let var4 = 0; var4 < MoveSpeed.field_1427; var4++) {
        var3[var4] = arg0.g4();
    }
    const var5 = field_6255.field_1662.method_1638(var2);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_1773: (arg0: number[], arg1: unknown) => void }).method_1773(var3, var1);
    }
};

// 789 obf: bootstrap.ia._fgo._bdk
class_139.field_2558.method_2309 = (arg0, arg1): void => {
    field_6255.field_1663.method_3591(method_4850);
    field_6255.field_1662.method_3590(method_4851);
};

// 789 obf: bootstrap.oa.b
method_4850 = (arg0): void => {
    arg0.method_1665();
};

// 789 obf: bootstrap.oa.a
method_4851 = (arg0): void => {
    arg0.method_1665();
};
