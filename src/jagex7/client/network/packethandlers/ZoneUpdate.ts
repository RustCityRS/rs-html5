import type { GameStateManager } from '../../GameStateManager';
import type { LocationContainer } from '../../../game/runetek5/scene/entities/LocationContainer';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { vec3 } from '../../../glMatrix/vec3';
import { class_66 } from '../../../unidentified/class_66';
import { class_154 } from '../../../unidentified/class_154';
import { class_76 } from '../../../unidentified/class_76';
import { class_139 } from '../../../unidentified/class_139';

// 789 obf: bootstrap.bvf.d
let field_5561: {
    // 789 obf: bootstrap._cnp
    field_1706: {
        method_2298: () => { x: number; field_118: number } | { field_118: number; x: number };
        method_2299: () => { field_2690: unknown };
    };
    // 789 obf: bootstrap._cqk
    field_2691: {
        method_2300: (arg0: CoordFine, arg1: CoordFine) => void;
        method_2301: (arg0: CoordFine) => unknown;
        method_2302: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_2303: (arg0: CoordFine, arg1: number) => void;
        method_2304: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
    };
    // 789 obf: bootstrap._ckr
    sceneManager: {
        method_1785: () =>
            | { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } }
            | { method_1436: () => { method_1437: unknown } }
            | { method_1438: () => { method_2305: unknown } }
            | { method_1438: () => { method_1439: unknown } };
    };
    // 789 obf: bootstrap._cqm
    field_2692: { addRequest: (arg0: unknown) => void };
    // 789 obf: bootstrap._coj
    interfaceManager: { method_2306: () => void };
    // 789 obf: bootstrap._bxb
    field_1482: typeof GameStateManager;
    // 789 obf: bootstrap._cmz
    field_2693: {
        add: (
            arg0:
                | {
                      field_2694: unknown;
                      field_710: unknown;
                      field_712: unknown;
                      field_2695: number;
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
                  }
                | {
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
                  }
        ) => void;
    };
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
    };

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1712: () => unknown };
};
// 789 obf: bootstrap.bvf.e
const field_5562 = false;
// 789 obf: bootstrap.bvf.h
const field_5563 = new CoordGrid();
// 789 obf: bootstrap.bvf.c
let field_5564 = CoordFine();
// 789 obf: bootstrap.bvf.g
const field_5565 = CoordFine();
// 789 obf: bootstrap.bvf.a
const field_5566 = vec3.create();
// 789 obf: bootstrap.bvf.f
const field_5567 = CoordFine();

// 789 obf: bootstrap.bvf.b
// 789 obf: bootstrap.bvf
export class ZoneUpdate {
    private constructor() {}

    // 789 obf: bootstrap.bvf._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cnp
        field_1706: {
            method_2298: () => { x: number; field_118: number } | { field_118: number; x: number };
            method_2299: () => { field_2690: unknown };
        };
        // 789 obf: bootstrap._cqk
        field_2691: {
            method_2300: (arg0: CoordFine, arg1: CoordFine) => void;
            method_2301: (arg0: CoordFine) => unknown;
            method_2302: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_2303: (arg0: CoordFine, arg1: number) => void;
            method_2304: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 789 obf: bootstrap._ckr
        sceneManager: {
            method_1785: () =>
                | { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } }
                | { method_1436: () => { method_1437: unknown } }
                | { method_1438: () => { method_2305: unknown } }
                | { method_1438: () => { method_1439: unknown } };
        };
        // 789 obf: bootstrap._cqm
        field_2692: { addRequest: (arg0: unknown) => void };
        // 789 obf: bootstrap._coj
        interfaceManager: { method_2306: () => void };
        // 789 obf: bootstrap._bxb
        field_1482: typeof GameStateManager;
        // 789 obf: bootstrap._cmz
        field_2693: {
            add: (
                arg0:
                    | {
                          field_2694: unknown;
                          field_710: unknown;
                          field_712: unknown;
                          field_2695: number;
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
                      }
                    | {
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
                      }
            ) => void;
        };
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
        };

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1712: () => unknown };
    }): void {
        field_5561 = arg0;
    }

    // 789 obf: bootstrap.bvf._hpf
    static method_2308(): number {
        return field_5563.level;
    }
}

// 789 obf: bootstrap.ia._fla._bdk
class_139.field_2633.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = field_5561.field_1706.method_2298();
    field_5563.x = arg0.method_48() * MapConstants.field_100 + var1.x;
    field_5563.field_118 = arg0.method_326() * MapConstants.field_100 + var1.field_118;
    field_5563.level = arg0.method_323();
};

// 789 obf: bootstrap.ia._flc._bdk
class_139.field_2634.method_2309 = (arg0: Packet, arg1) => {
    const var1 = field_5561.field_1706.method_2298();
    field_5563.x = arg0.method_326() * MapConstants.field_100 + var1.x;
    field_5563.level = arg0.g1();
    field_5563.field_118 = arg0.method_326() * MapConstants.field_100 + var1.field_118;
    field_5564 = field_5563.method_44(false)!;
    field_5565.level = field_5564.level;
    field_5565.field_117[0] = field_5564.field_117[0] + MapConstants.field_100 * MapConstants.field_101;
    field_5565.field_117[2] = field_5564.field_117[2] + MapConstants.field_100 * MapConstants.field_101;
    field_5561.field_2691.method_2300(field_5564, field_5565);
    const var2 = field_5561.sceneManager.method_1785();
    const var3 = Math.floor(field_5563.x / MapConstants.field_112);
    const var4 = Math.floor(field_5563.field_118 / MapConstants.field_112);
    const var5 = (var2 as typeof var2 & { method_1899: (arg0: number, arg1: number) => unknown }).method_1899(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_5563.x % MapConstants.field_112;
    const var7 = field_5563.field_118 % MapConstants.field_112;
    const var8 = (var5 as typeof var5 & { method_2052: (arg0: number, arg1: number) => LocationContainer }).method_2052(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_2310();
    field_5565.field_117[0] %= var9;
    field_5565.field_117[2] %= var9;
    field_5564.field_117[0] %= var9;
    field_5564.field_117[2] %= var9;
    var8.method_2311(field_5564, field_5565);
};

// 789 obf: bootstrap.ia._fle._bdk
class_139.field_2635.method_2309 = (arg0: Packet, arg1: number): void => {
    const var1 = field_5561.field_1706.method_2298();
    field_5563.field_118 = arg0.method_324() * MapConstants.field_100 + var1.field_118;
    field_5563.level = arg0.method_321();
    field_5563.x = arg0.method_325() * MapConstants.field_100 + var1.x;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_76.field_2151[var2];
        if (var3 === undefined) {
            throw new Error('674 ' + var2);
        }
        if (var3.method_2309 === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_2252);
        } else {
            var3.method_2309(arg0, var3.field_2252);
        }
    }
};

// 789 obf: bootstrap.ia._flf._bdk
class_139.field_2521.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323();
    const var2 = var1 & 3;
    const var3 = var1 >> 2;
    const var4 = LocShape.getLayer(var3);
    const var5 = arg0.g4();
    const var6 = arg0.method_322();
    const var7 = field_5563.x + ((var6 >> 4) & 7);
    const var8 = field_5563.field_118 + (var6 & 7);
    const var9 = new class_154({
        field_2516: var5,
        field_2517: var7,
        field_2518: var8,
        level: field_5563.level,
        angle: var2,
        field_2011: var3,
        field_2519: var4
    });
    field_5561.field_2692.addRequest(var9);
    field_5561.interfaceManager.method_2306();
};
// 789 obf: bootstrap.bps._flf._bdk
class_76.field_2521.method_2309 = class_139.field_2521.method_2309;

// 789 obf: bootstrap.ia._flj._bdk
class_139.field_2524.method_2309 = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_323();
    const var5 = field_5563.x + ((var4 >> 4) & 7);
    const var6 = field_5563.field_118 + (var4 & 7);
    const var7 = arg0.method_321();
    const var8 = arg0.method_349();
    const var9 = arg0.method_323();
    const var10 = var9 & 3;
    let var11 = var9 >> 2;
    const var12 = LocShape.getLayer(var11);
    if (var11 === LocShape.field_1962) {
        var11 = LocShape.field_1961;
    }
    let var13: unknown;
    if ((var7 & 1) === 0) {
        if ((var7 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var7 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<unknown>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.method_46();
            }
        }
        if ((var7 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_46();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_66({
                model$0: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_154({
        field_2516: var8,
        field_2517: var5,
        field_2518: var6,
        level: field_5563.level,
        angle: var10,
        field_2011: var11,
        field_2519: var12,
        customisation: var13
    });
    field_5561.field_2692.addRequest(var20);
};
// 789 obf: bootstrap.bps._flj._bdk
class_76.field_2524.method_2309 = class_139.field_2524.method_2309;

// 789 obf: bootstrap.ia._flh._bdk
class_139.field_2523.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323();
    const var2 = arg0.method_323();
    const var3 = field_5563.x + ((var2 >> 4) & 7);
    const var4 = field_5563.field_118 + (var2 & 7);
    const var5 = var1 & 3;
    const var6 = var1 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new class_154({
        field_2516: -1,
        field_2517: var3,
        field_2518: var4,
        level: field_5563.level,
        angle: var5,
        field_2011: var6,
        field_2519: var7
    });
    field_5561.field_2692.addRequest(var8);
    field_5561.interfaceManager.method_2306();
};
// 789 obf: bootstrap.bps._flh._bdk
class_76.field_2523.method_2309 = class_139.field_2523.method_2309;

// 789 obf: bootstrap.ia._flk._bdk
class_139.field_2525.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323();
    const var2 = field_5563.x + ((var1 >> 4) & 7);
    const var3 = field_5563.field_118 + (var1 & 7);
    const var4 = arg0.method_321();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = arg0.method_350();
    const var9 = arg0.g1();
    const var10 = new class_154({
        field_2517: var2,
        field_2518: var3,
        level: field_5563.level,
        angle: var5,
        field_2011: var6,
        field_2519: var7,
        seq: var8,
        field_2520: var9
    });
    field_5561.field_2692.addRequest(var10);
};
// 789 obf: bootstrap.bps._flk._bdk
class_76.field_2525.method_2309 = class_139.field_2525.method_2309;

// 789 obf: bootstrap.ia._flq._bdk
class_139.field_2528.method_2309 = (arg0, arg1): void => {
    const var1 = field_5561.field_1482.method_1492();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_5563.x + ((var2 >> 3) & 7);
    let var5 = field_5563.field_118 + (var2 & 7);
    let var6 = var4 + arg0.method_48();
    let var7 = var5 + arg0.method_48();
    const var8 = arg0.method_292();
    const var9 = arg0.method_46();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_46();
    const var13 = arg0.method_46();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_46();
    arg0.method_46();
    var4 = (var4 + 0.5) * MapConstants.field_101;
    var5 = (var5 + 0.5) * MapConstants.field_101;
    var6 = (var6 + 0.5) * MapConstants.field_101;
    var7 = (var7 + 0.5) * MapConstants.field_101;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_5561.field_2693.add({
        field_2694: var9,
        field_710: var12 + var1,
        field_712: var13 + var1,
        field_2695: 0,
        field_2696: var8,
        field_2697: var3,
        field_2698: var10,
        field_2699: var11,
        field_2700: -1,
        field_2701: var4,
        field_2702: var5,
        field_2703: var6,
        field_2704: var7,
        field_2705: var15,
        field_717: var14
    });
};
// 789 obf: bootstrap.bps._flq._bdk
class_76.field_2528.method_2309 = class_139.field_2528.method_2309;

// 789 obf: bootstrap.ia._flw._bdk
class_139.field_2534.method_2309 = (arg0, arg1): void => {
    const var1 = field_5561.field_1482.method_1492();
    const var2 = arg0.g1();
    let var3 = field_5563.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_5563.field_118 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_48();
    let var10 = var4 + arg0.method_48();
    const var11 = arg0.method_292();
    const var12 = arg0.method_292();
    const var13 = arg0.method_46();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_46();
    const var17 = arg0.method_46();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_46();
    arg0.method_46();
    var3 = (var3 * MapConstants.field_101) / 2;
    var4 = (var4 * MapConstants.field_101) / 2;
    var9 = (var9 * MapConstants.field_101) / 2;
    var10 = (var10 * MapConstants.field_101) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_5561.field_2693.add({
        field_2694: var13,
        field_710: var16 + var1,
        field_712: var17 + var1,
        field_2695: var11,
        field_2696: var12,
        field_2697: var6,
        field_2698: var14,
        field_2699: var15,
        field_2700: var8,
        field_2701: var3,
        field_2702: var4,
        field_2703: var9,
        field_2704: var10,
        field_2705: var19,
        field_717: var18
    });
};
// 789 obf: bootstrap.bps._flw._bdk
class_76.field_2534.method_2309 = class_139.field_2534.method_2309;

// 789 obf: bootstrap.ia._flr._bdk
class_139.field_2529.method_2309 = (arg0, arg1): void => {
    const var1 = field_5561.field_1482.method_1492();
    const var2 = arg0.g1();
    const var3 = field_5563.x + ((var2 >> 4) & 7);
    const var4 = field_5563.field_118 + (var2 & 7);
    let var5 = arg0.method_46();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_46();
    const var7 = arg0.method_46();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_292();
    const var9 = (var3 + 0.5) * MapConstants.field_101;
    const var10 = (var4 + 0.5) * MapConstants.field_101;
    const var11 =
        (
            (
                field_5561.sceneManager.method_1785() as (
                    | { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } }
                    | { method_1436: () => { method_1437: unknown } }
                    | { method_1438: () => { method_2305: unknown } }
                    | { method_1438: () => { method_1439: unknown } }
                ) & { method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown } }
            ).method_1436().method_1437 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_5563.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_5561.sceneManager.method_1785() as (
                | { method_1899: (arg0: number, arg1: number) => { method_2052: unknown } }
                | { method_1436: () => { method_1437: unknown } }
                | { method_1438: () => { method_2305: unknown } }
                | { method_1438: () => { method_1439: unknown } }
            ) & { method_1438: () => { method_2305: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1438() as ({ method_2305: unknown } | { method_1439: unknown }) & {
            method_2305: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_2305(field_5563.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_5561.field_1819.method_2307(var9, var10);
    } else {
        field_5561.field_1819.add({
            field_2694: var5,
            field_1528: var7,
            field_2701: var9,
            field_2702: var10,
            field_2706: var6,
            level: field_5563.level + var11,
            field_717: var8,
            field_2707: false,
            entity: null
        });
    }
};
// 789 obf: bootstrap.bps._flr._bdk
class_76.field_2529.method_2309 = class_139.field_2529.method_2309;

// 789 obf: bootstrap.ia._flm._bdk
class_139.field_2526.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_330();
    const var3 = arg0.g1();
    const var4 = field_5563.x + ((var3 >> 4) & 7);
    const var5 = field_5563.field_118 + (var3 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var4 * MapConstants.field_101;
    field_5567.field_117[2] = var5 * MapConstants.field_101;
    const var6 = field_5561.field_2691.method_2301(field_5567);
    if (var6 || field_5561.field_1706.method_2299().field_2690) {
        field_5561.field_2691.method_2302(CoordFine(field_5567), var2, var1);
    }
};
// 789 obf: bootstrap.bps._flm._bdk
class_76.field_2526.method_2309 = class_139.field_2526.method_2309;

// 789 obf: bootstrap.ia._flo._bdk
class_139.field_2527.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_330();
    const var2 = arg0.g1();
    const var3 = field_5563.x + ((var2 >> 4) & 7);
    const var4 = field_5563.field_118 + (var2 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var3 * MapConstants.field_101;
    field_5567.field_117[2] = var4 * MapConstants.field_101;
    field_5561.field_2691.method_2303(CoordFine(field_5567), var1 & 32767);
};
// 789 obf: bootstrap.bps._flo._bdk
class_76.field_2527.method_2309 = class_139.field_2527.method_2309;

// 789 obf: bootstrap.ia._flt._bdk
class_139.field_2530.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_331();
    const var2 = arg0.method_331();
    const var3 = arg0.g1();
    const var4 = field_5563.x + ((var3 >> 4) & 7);
    const var5 = field_5563.field_118 + (var3 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var4 * MapConstants.field_101;
    field_5567.field_117[2] = var5 * MapConstants.field_101;
    const var6 = arg0.method_331();
    const var7 = field_5561.method_1784().method_1712();
    if (var1 !== var7) {
        const var8 = field_5561.field_2691.method_2301(field_5567);
        if (var8 || field_5561.field_1706.method_2299().field_2690) {
            field_5561.field_2691.method_2302(CoordFine(field_5567), var6, var2);
        }
    }
};
// 789 obf: bootstrap.bps._flt._bdk
class_76.field_2530.method_2309 = class_139.field_2530.method_2309;

// 789 obf: bootstrap.ia._flu._bdk
class_139.field_2531.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5563.x + ((var1 >> 4) & 7);
    const var3 = field_5563.field_118 + (var1 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var2 * MapConstants.field_101;
    field_5567.field_117[2] = var3 * MapConstants.field_101;
    const var4 = arg0.method_46();
    const var5 = arg0.method_46();
    const var6 = arg0.method_46();
    const var7 = field_5561.method_1784().method_1712();
    field_5561.field_2691.method_2304(CoordFine(field_5567), var4 & 32767, var5, var6);
};
// 789 obf: bootstrap.bps._flu._bdk
class_76.field_2531.method_2309 = class_139.field_2531.method_2309;

// 789 obf: bootstrap.ia._flv._bdk
class_139.field_2532.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_46();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_46();
    const var9 = field_5563.x + ((var1 >> 4) & 7);
    const var10 = field_5563.field_118 + (var1 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var9 * MapConstants.field_101;
    field_5567.field_117[2] = var10 * MapConstants.field_101;
    const var11 = field_5561.field_2691.method_2301(field_5567);
    if (var11) {
        const var12 = field_5561.sceneManager.method_1785();
        field_5566[0] = field_5567.field_117[0];
        field_5566[2] = field_5567.field_117[2];
        field_5566[1] = (
            (
                var12 as typeof var12 & {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1438() as ({ method_2305: unknown } | { method_1439: unknown }) & {
                method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1439(field_5567.level, field_5566[0], field_5566[2], true);
        (
            SoundSystem.method_1385 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1342: number; maxDistance: number },
                arg7: typeof field_5566,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1385>) &
                typeof SoundSystem.method_1385
        )(
            SoundType.field_1363,
            var2,
            var5,
            var7,
            SubBussType.field_1329,
            SoundShape.field_1162,
            {
                field_1342: 1,
                maxDistance: var4
            },
            field_5566,
            0,
            var8,
            var6
        );
    }
};
// 789 obf: bootstrap.bps._flv._bdk
class_76.field_2532.method_2309 = class_139.field_2532.method_2309;

// 789 obf: bootstrap.bps._mdv._bdk
class_76.field_2533.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_46();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_46();
    const var9 = arg0.g1() === 1;
    const var10 = field_5563.x + ((var1 >> 4) & 7);
    const var11 = field_5563.field_118 + (var1 & 7);
    field_5567.level = field_5563.level;
    field_5567.field_117[0] = var10 * MapConstants.field_101;
    field_5567.field_117[2] = var11 * MapConstants.field_101;
    const var12 = field_5561.field_2691.method_2301(field_5567);
    if (var12) {
        const var13 = field_5561.sceneManager.method_1785();
        field_5566[0] = field_5567.field_117[0];
        field_5566[2] = field_5567.field_117[2];
        field_5566[1] = (
            (
                var13 as typeof var13 & {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1438() as ({ method_2305: unknown } | { method_1439: unknown }) & {
                method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1439(field_5567.level, field_5566[0], field_5566[2], true);
        const var14 = var9 ? SubBussType.field_1331 : SubBussType.field_1329;
        (
            SoundSystem.method_1385 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1342: number; maxDistance: number },
                arg7: typeof field_5566,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1385>) &
                typeof SoundSystem.method_1385
        )(
            SoundType.field_1363,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1162,
            {
                field_1342: 1,
                maxDistance: var4
            },
            field_5566,
            0,
            var8,
            var6
        );
    }
};
