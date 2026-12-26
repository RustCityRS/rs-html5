import type { GameStateManager } from '../../GameStateManager';
import type { LocationContainer } from '../../../game/runetek5/scene/entities/LocationContainer';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundShape } from '../../../game/runetek5/audio/SoundShape';
import { SoundSystem } from '../../../game/runetek5/audio/SoundSystem';
import { SoundType } from '../../../game/runetek5/audio/SoundType';
import { SubBussType } from '../../../game/runetek5/audio/SubBussType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { vec3 } from '../../../glMatrix/vec3';
import { class_37 } from '../../../unidentified/class_37';
import { class_51 } from '../../../unidentified/class_51';
import { class_29 } from '../../../unidentified/class_29';

// 854 obf: bootstrap.gp.d
let field_5826: {
    // 854 obf: bootstrap._coq
    field_2582: {
        method_2302: () => { x: number; field_948: number } | { field_948: number; x: number };
        method_1839: () => { field_1814: unknown };
    };
    // 854 obf: bootstrap._cri
    field_2811: {
        method_2303: (arg0: CoordFine, arg1: CoordFine) => void;
        method_2304: (arg0: CoordFine) => unknown;
        method_2305: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_2306: (arg0: CoordFine, arg1: unknown) => void;
        method_2307: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    // 854 obf: bootstrap._clo
    sceneManager: {
        method_2308: () =>
            | { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } }
            | { method_1489: () => { method_1490: unknown } }
            | { method_1491: () => { method_1954: unknown } }
            | { method_1491: () => { method_1492: unknown } };
    };
    // 854 obf: bootstrap._crk
    field_2812: { addRequest: (arg0: unknown) => void };
    // 854 obf: bootstrap._cpi
    interfaceManager: { method_2309: () => void };
    // 854 obf: bootstrap._bwz
    field_2329: typeof GameStateManager;
    // 854 obf: bootstrap._coa
    field_2813: {
        add: (
            arg0:
                | {
                      field_2814: unknown;
                      field_574: unknown;
                      field_555: unknown;
                      field_2815: number;
                      field_2816: unknown;
                      field_2817: boolean;
                      field_2818: number;
                      field_2819: number;
                      field_2820: number;
                      field_2821: number;
                      field_2822: number;
                      field_2823: number;
                      field_2824: number;
                      field_2825: number;
                      field_51: number;
                  }
                | {
                      field_2814: unknown;
                      field_574: unknown;
                      field_555: unknown;
                      field_2815: unknown;
                      field_2816: unknown;
                      field_2817: boolean;
                      field_2818: number;
                      field_2819: number;
                      field_2820: number;
                      field_2821: number;
                      field_2822: number;
                      field_2823: number;
                      field_2824: number;
                      field_2825: number;
                      field_51: number;
                  }
        ) => void;
    };
    // 854 obf: bootstrap._cod
    field_2826: {
        method_2310: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_2814: number;
            field_1655: unknown;
            field_2821: number;
            field_2822: number;
            field_2827: unknown;
            level: number;
            field_51: number;
            field_2828: boolean;
            entity: null;
        }) => void;
    };

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2312: () => unknown };
};
// 854 obf: bootstrap.gp.g
const field_5827 = false;
// 854 obf: bootstrap.gp.j
const field_5828 = new CoordGrid();
// 854 obf: bootstrap.gp.e
let field_5829 = CoordFine();
// 854 obf: bootstrap.gp.i
const field_5830 = CoordFine();
// 854 obf: bootstrap.gp.b
const field_5831 = vec3.create();
// 854 obf: bootstrap.gp.h
const field_5832 = CoordFine();

// 854 obf: bootstrap.gp.c
// 854 obf: bootstrap.gp
export class ZoneUpdate {
    private constructor() {}

    // 854 obf: bootstrap.gp._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._coq
        field_2582: {
            method_2302: () => { x: number; field_948: number } | { field_948: number; x: number };
            method_1839: () => { field_1814: unknown };
        };
        // 854 obf: bootstrap._cri
        field_2811: {
            method_2303: (arg0: CoordFine, arg1: CoordFine) => void;
            method_2304: (arg0: CoordFine) => unknown;
            method_2305: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_2306: (arg0: CoordFine, arg1: unknown) => void;
            method_2307: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        };
        // 854 obf: bootstrap._clo
        sceneManager: {
            method_2308: () =>
                | { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } }
                | { method_1489: () => { method_1490: unknown } }
                | { method_1491: () => { method_1954: unknown } }
                | { method_1491: () => { method_1492: unknown } };
        };
        // 854 obf: bootstrap._crk
        field_2812: { addRequest: (arg0: unknown) => void };
        // 854 obf: bootstrap._cpi
        interfaceManager: { method_2309: () => void };
        // 854 obf: bootstrap._bwz
        field_2329: typeof GameStateManager;
        // 854 obf: bootstrap._coa
        field_2813: {
            add: (
                arg0:
                    | {
                          field_2814: unknown;
                          field_574: unknown;
                          field_555: unknown;
                          field_2815: number;
                          field_2816: unknown;
                          field_2817: boolean;
                          field_2818: number;
                          field_2819: number;
                          field_2820: number;
                          field_2821: number;
                          field_2822: number;
                          field_2823: number;
                          field_2824: number;
                          field_2825: number;
                          field_51: number;
                      }
                    | {
                          field_2814: unknown;
                          field_574: unknown;
                          field_555: unknown;
                          field_2815: unknown;
                          field_2816: unknown;
                          field_2817: boolean;
                          field_2818: number;
                          field_2819: number;
                          field_2820: number;
                          field_2821: number;
                          field_2822: number;
                          field_2823: number;
                          field_2824: number;
                          field_2825: number;
                          field_51: number;
                      }
            ) => void;
        };
        // 854 obf: bootstrap._cod
        field_2826: {
            method_2310: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_2814: number;
                field_1655: unknown;
                field_2821: number;
                field_2822: number;
                field_2827: unknown;
                level: number;
                field_51: number;
                field_2828: boolean;
                entity: null;
            }) => void;
        };

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2312: () => unknown };
    }): void {
        field_5826 = arg0;
    }

    // 854 obf: bootstrap.gp._hxj
    static method_2313(): number {
        return field_5828.level;
    }
}

// 854 obf: bootstrap.vu._fln._bds
ServerProt.field_2488.handler = (arg0: Packet, arg1): void => {
    const var1 = field_5826.field_2582.method_2302();
    field_5828.x = arg0.method_194() * MapConstants.field_981 + var1.x;
    field_5828.level = arg0.method_192();
    field_5828.field_948 = arg0.method_194() * MapConstants.field_981 + var1.field_948;
};

// 854 obf: bootstrap.vu._flo._bds
ServerProt.field_2489.handler = (arg0: Packet, arg1) => {
    const var1 = field_5826.field_2582.method_2302();
    field_5828.level = arg0.g1();
    field_5828.field_948 = arg0.method_113() * MapConstants.field_981 + var1.field_948;
    field_5828.x = arg0.method_194() * MapConstants.field_981 + var1.x;
    field_5829 = field_5828.method_1543(false)!;
    field_5830.level = field_5829.level;
    field_5830.field_1468[0] = field_5829.field_1468[0] + MapConstants.field_981 * MapConstants.field_982;
    field_5830.field_1468[2] = field_5829.field_1468[2] + MapConstants.field_981 * MapConstants.field_982;
    field_5826.field_2811.method_2303(field_5829, field_5830);
    const var2 = field_5826.sceneManager.method_2308();
    const var3 = Math.floor(field_5828.x / MapConstants.field_993);
    const var4 = Math.floor(field_5828.field_948 / MapConstants.field_993);
    const var5 = (var2 as typeof var2 & { method_2197: (arg0: number, arg1: number) => unknown }).method_2197(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_5828.x % MapConstants.field_993;
    const var7 = field_5828.field_948 % MapConstants.field_993;
    const var8 = (var5 as typeof var5 & { method_1979: (arg0: number, arg1: number) => LocationContainer }).method_1979(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_1810();
    field_5830.field_1468[0] %= var9;
    field_5830.field_1468[2] %= var9;
    field_5829.field_1468[0] %= var9;
    field_5829.field_1468[2] %= var9;
    var8.method_1829(field_5829, field_5830);
};

// 854 obf: bootstrap.vu._flp._bds
ServerProt.field_2490.handler = (arg0: Packet, arg1: number): void => {
    const var1 = field_5826.field_2582.method_2302();
    field_5828.x = arg0.method_193() * MapConstants.field_981 + var1.x;
    field_5828.field_948 = arg0.method_195() * MapConstants.field_981 + var1.field_948;
    field_5828.level = arg0.method_191();
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_37.field_2580[var2];
        if (var3 === undefined) {
            throw new Error('1245 ' + var2);
        }
        if (var3.handler === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_2391);
        } else {
            var3.handler(arg0, var3.field_2391);
        }
    }
};

// 854 obf: bootstrap.vu._flq._bds
ServerProt.field_2491.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_190();
    const var2 = field_5828.x + ((var1 >> 4) & 7);
    const var3 = field_5828.field_948 + (var1 & 7);
    const var4 = arg0.method_218();
    const var5 = arg0.method_192();
    const var6 = var5 & 3;
    const var7 = var5 >> 2;
    const var8 = LocShape.getLayer(var7);
    const var9 = new class_51({
        field_1695: var4,
        field_1748: var2,
        field_1749: var3,
        level: field_5828.level,
        angle: var6,
        field_1580: var7,
        field_2809: var8
    });
    field_5826.field_2812.addRequest(var9);
    field_5826.interfaceManager.method_2309();
};
// 854 obf: bootstrap.bmq._flq._bds
class_37.field_2491.handler = ServerProt.field_2491.handler;

// 854 obf: bootstrap.vu._flt._bds
ServerProt.field_2493.handler = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_192();
    const var5 = var4 & 3;
    let var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = arg0.method_192();
    const var9 = field_5828.x + ((var8 >> 4) & 7);
    const var10 = field_5828.field_948 + (var8 & 7);
    const var11 = arg0.g1();
    const var12 = arg0.method_218();
    if (var6 === LocShape.field_1608) {
        var6 = LocShape.field_1607;
    }
    let var13: unknown;
    if ((var11 & 1) === 0) {
        if ((var11 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var11 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<unknown>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.method_112();
            }
        }
        if ((var11 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_112();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_29({
                model$0: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_51({
        field_1695: var12,
        field_1748: var9,
        field_1749: var10,
        level: field_5828.level,
        angle: var5,
        field_1580: var6,
        field_2809: var7,
        field_1700: var13
    });
    field_5826.field_2812.addRequest(var20);
};
// 854 obf: bootstrap.bmq._flt._bds
class_37.field_2493.handler = ServerProt.field_2493.handler;

// 854 obf: bootstrap.vu._flr._bds
ServerProt.field_2492.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_190();
    const var2 = arg0.method_191();
    const var3 = field_5828.x + ((var2 >> 4) & 7);
    const var4 = field_5828.field_948 + (var2 & 7);
    const var5 = var1 & 3;
    const var6 = var1 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new class_51({
        field_1695: -1,
        field_1748: var3,
        field_1749: var4,
        level: field_5828.level,
        angle: var5,
        field_1580: var6,
        field_2809: var7
    });
    field_5826.field_2812.addRequest(var8);
    field_5826.interfaceManager.method_2309();
};
// 854 obf: bootstrap.bmq._flr._bds
class_37.field_2492.handler = ServerProt.field_2492.handler;

// 854 obf: bootstrap.vu._flu._bds
ServerProt.field_2494.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = var1 & 3;
    const var3 = var1 >> 2;
    const var4 = LocShape.getLayer(var3);
    const var5 = arg0.method_217();
    const var6 = arg0.method_191();
    const var7 = field_5828.x + ((var6 >> 4) & 7);
    const var8 = field_5828.field_948 + (var6 & 7);
    const var9 = arg0.method_190();
    const var10 = new class_51({
        field_1748: var7,
        field_1749: var8,
        level: field_5828.level,
        angle: var2,
        field_1580: var3,
        field_2809: var4,
        seq: var5,
        field_2810: var9
    });
    field_5826.field_2812.addRequest(var10);
};
// 854 obf: bootstrap.bmq._flu._bds
class_37.field_2494.handler = ServerProt.field_2494.handler;

// 854 obf: bootstrap.vu._fly._bds
ServerProt.field_2497.handler = (arg0, arg1): void => {
    const var1 = field_5826.field_2329.method_2107();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_5828.x + ((var2 >> 3) & 7);
    let var5 = field_5828.field_948 + (var2 & 7);
    let var6 = var4 + arg0.method_113();
    let var7 = var5 + arg0.method_113();
    const var8 = arg0.method_163();
    const var9 = arg0.method_112();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_112();
    const var13 = arg0.method_112();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_112();
    arg0.method_112();
    var4 = (var4 + 0.5) * MapConstants.field_982;
    var5 = (var5 + 0.5) * MapConstants.field_982;
    var6 = (var6 + 0.5) * MapConstants.field_982;
    var7 = (var7 + 0.5) * MapConstants.field_982;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_5826.field_2813.add({
        field_2814: var9,
        field_574: var12 + var1,
        field_555: var13 + var1,
        field_2815: 0,
        field_2816: var8,
        field_2817: var3,
        field_2818: var10,
        field_2819: var11,
        field_2820: -1,
        field_2821: var4,
        field_2822: var5,
        field_2823: var6,
        field_2824: var7,
        field_2825: var15,
        field_51: var14
    });
};
// 854 obf: bootstrap.bmq._fly._bds
class_37.field_2497.handler = ServerProt.field_2497.handler;

// 854 obf: bootstrap.vu._fmh._bds
ServerProt.field_2502.handler = (arg0, arg1): void => {
    const var1 = field_5826.field_2329.method_2107();
    const var2 = arg0.g1();
    let var3 = field_5828.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_5828.field_948 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_113();
    let var10 = var4 + arg0.method_113();
    const var11 = arg0.method_163();
    const var12 = arg0.method_163();
    const var13 = arg0.method_112();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_112();
    const var17 = arg0.method_112();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_112();
    arg0.method_112();
    var3 = (var3 * MapConstants.field_982) / 2;
    var4 = (var4 * MapConstants.field_982) / 2;
    var9 = (var9 * MapConstants.field_982) / 2;
    var10 = (var10 * MapConstants.field_982) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_5826.field_2813.add({
        field_2814: var13,
        field_574: var16 + var1,
        field_555: var17 + var1,
        field_2815: var11,
        field_2816: var12,
        field_2817: var6,
        field_2818: var14,
        field_2819: var15,
        field_2820: var8,
        field_2821: var3,
        field_2822: var4,
        field_2823: var9,
        field_2824: var10,
        field_2825: var19,
        field_51: var18
    });
};
// 854 obf: bootstrap.bmq._fmh._bds
class_37.field_2502.handler = ServerProt.field_2502.handler;

// 854 obf: bootstrap.vu._flz._bds
ServerProt.field_2498.handler = (arg0, arg1): void => {
    const var1 = field_5826.field_2329.method_2107();
    const var2 = arg0.g1();
    const var3 = field_5828.x + ((var2 >> 4) & 7);
    const var4 = field_5828.field_948 + (var2 & 7);
    let var5 = arg0.method_112();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_112();
    const var7 = arg0.method_112();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_163();
    const var9 = (var3 + 0.5) * MapConstants.field_982;
    const var10 = (var4 + 0.5) * MapConstants.field_982;
    const var11 =
        (
            (
                field_5826.sceneManager.method_2308() as (
                    | { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } }
                    | { method_1489: () => { method_1490: unknown } }
                    | { method_1491: () => { method_1954: unknown } }
                    | { method_1491: () => { method_1492: unknown } }
                ) & { method_1489: () => { method_1490: (arg0: number, arg1: number) => unknown } }
            ).method_1489().method_1490 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_5828.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_5826.sceneManager.method_2308() as (
                | { method_2197: (arg0: number, arg1: number) => { method_1979: unknown } }
                | { method_1489: () => { method_1490: unknown } }
                | { method_1491: () => { method_1954: unknown } }
                | { method_1491: () => { method_1492: unknown } }
            ) & { method_1491: () => { method_1954: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1491() as ({ method_1954: unknown } | { method_1492: unknown }) & {
            method_1954: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_1954(field_5828.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_5826.field_2826.method_2310(var9, var10);
    } else {
        field_5826.field_2826.add({
            field_2814: var5,
            field_1655: var7,
            field_2821: var9,
            field_2822: var10,
            field_2827: var6,
            level: field_5828.level + var11,
            field_51: var8,
            field_2828: false,
            entity: null
        });
    }
};
// 854 obf: bootstrap.bmq._flz._bds
class_37.field_2498.handler = ServerProt.field_2498.handler;

// 854 obf: bootstrap.vu._flw._bds
ServerProt.field_2495.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_192();
    const var2 = field_5828.x + ((var1 >> 4) & 7);
    const var3 = field_5828.field_948 + (var1 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var2 * MapConstants.field_982;
    field_5832.field_1468[2] = var3 * MapConstants.field_982;
    const var4 = arg0.method_112();
    const var5 = arg0.method_201();
    const var6 = field_5826.field_2811.method_2304(field_5832);
    if (var6 || field_5826.field_2582.method_1839().field_1814) {
        field_5826.field_2811.method_2305(CoordFine(field_5832), var5, var4);
    }
};
// 854 obf: bootstrap.bmq._flw._bds
class_37.field_2495.handler = ServerProt.field_2495.handler;

// 854 obf: bootstrap.vu._flx._bds
ServerProt.field_2496.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5828.x + ((var1 >> 4) & 7);
    const var3 = field_5828.field_948 + (var1 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var2 * MapConstants.field_982;
    field_5832.field_1468[2] = var3 * MapConstants.field_982;
    const var4 = arg0.method_112();
    field_5826.field_2811.method_2306(CoordFine(field_5832), var4);
};
// 854 obf: bootstrap.bmq._flx._bds
class_37.field_2496.handler = ServerProt.field_2496.handler;

// 854 obf: bootstrap.vu._fmb._bds
ServerProt.field_2499.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_201();
    const var3 = arg0.method_192();
    const var4 = field_5828.x + ((var3 >> 4) & 7);
    const var5 = field_5828.field_948 + (var3 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var4 * MapConstants.field_982;
    field_5832.field_1468[2] = var5 * MapConstants.field_982;
    const var6 = arg0.method_201();
    const var7 = field_5826.method_2311().method_2312();
    if (var2 !== var7) {
        const var8 = field_5826.field_2811.method_2304(field_5832);
        if (var8 || field_5826.field_2582.method_1839().field_1814) {
            field_5826.field_2811.method_2305(CoordFine(field_5832), var1, var6);
        }
    }
};
// 854 obf: bootstrap.bmq._fmb._bds
class_37.field_2499.handler = ServerProt.field_2499.handler;

// 854 obf: bootstrap.vu._fmd._bds
ServerProt.field_2500.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5828.x + ((var1 >> 4) & 7);
    const var3 = field_5828.field_948 + (var1 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var2 * MapConstants.field_982;
    field_5832.field_1468[2] = var3 * MapConstants.field_982;
    const var4 = arg0.method_112();
    const var5 = arg0.method_112();
    const var6 = arg0.method_112();
    const var7 = field_5826.method_2311().method_2312();
    field_5826.field_2811.method_2307(CoordFine(field_5832), var4, var5, var6);
};
// 854 obf: bootstrap.bmq._fmd._bds
class_37.field_2500.handler = ServerProt.field_2500.handler;

// 854 obf: bootstrap.vu._fmf._bds
ServerProt.field_2501.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_112();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_112();
    const var9 = field_5828.x + ((var1 >> 4) & 7);
    const var10 = field_5828.field_948 + (var1 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var9 * MapConstants.field_982;
    field_5832.field_1468[2] = var10 * MapConstants.field_982;
    const var11 = field_5826.field_2811.method_2304(field_5832);
    if (var11) {
        const var12 = field_5826.sceneManager.method_2308();
        field_5831[0] = field_5832.field_1468[0];
        field_5831[2] = field_5832.field_1468[2];
        field_5831[1] = (
            (
                var12 as typeof var12 & {
                    method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1491() as ({ method_1954: unknown } | { method_1492: unknown }) & {
                method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1492(field_5832.level, field_5831[0], field_5831[2], true);
        (
            SoundSystem.method_1439 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1377: number; maxDistance: number },
                arg7: typeof field_5831,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1439>) &
                typeof SoundSystem.method_1439
        )(
            SoundType.field_1450,
            var2,
            var5,
            var7,
            SubBussType.field_1133,
            SoundShape.field_1440,
            {
                field_1377: 1,
                maxDistance: var4
            },
            field_5831,
            0,
            var8,
            var6
        );
    }
};
// 854 obf: bootstrap.bmq._fmf._bds
class_37.field_2501.handler = ServerProt.field_2501.handler;

// 854 obf: bootstrap.bmq._mnl._bds
class_37.field_2808.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_112();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_112();
    const var9 = arg0.g1() === 1;
    const var10 = field_5828.x + ((var1 >> 4) & 7);
    const var11 = field_5828.field_948 + (var1 & 7);
    field_5832.level = field_5828.level;
    field_5832.field_1468[0] = var10 * MapConstants.field_982;
    field_5832.field_1468[2] = var11 * MapConstants.field_982;
    const var12 = field_5826.field_2811.method_2304(field_5832);
    if (var12) {
        const var13 = field_5826.sceneManager.method_2308();
        field_5831[0] = field_5832.field_1468[0];
        field_5831[2] = field_5832.field_1468[2];
        field_5831[1] = (
            (
                var13 as typeof var13 & {
                    method_1491: () => { method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1491() as ({ method_1954: unknown } | { method_1492: unknown }) & {
                method_1492: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1492(field_5832.level, field_5831[0], field_5831[2], true);
        const var14 = var9 ? SubBussType.field_1135 : SubBussType.field_1133;
        (
            SoundSystem.method_1439 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1377: number; maxDistance: number },
                arg7: typeof field_5831,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1439>) &
                typeof SoundSystem.method_1439
        )(
            SoundType.field_1450,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1440,
            {
                field_1377: 1,
                maxDistance: var4
            },
            field_5831,
            0,
            var8,
            var6
        );
    }
};
