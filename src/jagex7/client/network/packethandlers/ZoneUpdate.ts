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
import { class_110 } from '../../../unidentified/class_110';
import { class_7 } from '../../../unidentified/class_7';
import { class_69 } from '../../../unidentified/class_69';
import { class_49 } from '../../../unidentified/class_49';

// 783 obf: bootstrap.cj.e
let field_5975: {
    // 783 obf: bootstrap._cmu
    field_1691: {
        method_1702: () => { x: number; field_1784: number } | { field_1784: number; x: number };
        method_2241: () => { field_2652: unknown };
    };
    // 783 obf: bootstrap._cpo
    field_3554: {
        method_3307: (arg0: CoordFine, arg1: CoordFine) => void;
        method_3308: (arg0: CoordFine) => unknown;
        method_3309: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_3310: (arg0: CoordFine, arg1: number) => void;
        method_3311: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
    };
    // 783 obf: bootstrap._cjz
    sceneManager: {
        method_1745: () =>
            | { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } }
            | { method_1669: () => { method_1670: unknown } }
            | { method_1671: () => { method_3113: unknown } }
            | { method_1671: () => { method_1672: unknown } };
    };
    // 783 obf: bootstrap._cpq
    field_3233: { addRequest: (arg0: unknown) => void };
    // 783 obf: bootstrap._ckj
    field_1694: { method_3313: () => void };
    // 783 obf: bootstrap._bwm
    field_1693: typeof GameStateManager;
    // 783 obf: bootstrap._cmc
    field_3234: {
        add: (
            arg0:
                | {
                      field_3235: unknown;
                      field_963: unknown;
                      field_962: unknown;
                      field_3236: number;
                      field_3237: unknown;
                      field_3238: boolean;
                      field_3239: number;
                      field_3240: number;
                      field_3241: number;
                      field_3242: number;
                      field_3243: number;
                      field_3244: number;
                      field_3245: number;
                      field_3246: number;
                      field_1387: number;
                  }
                | {
                      field_3235: unknown;
                      field_963: unknown;
                      field_962: unknown;
                      field_3236: unknown;
                      field_3237: unknown;
                      field_3238: boolean;
                      field_3239: number;
                      field_3240: number;
                      field_3241: number;
                      field_3242: number;
                      field_3243: number;
                      field_3244: number;
                      field_3245: number;
                      field_3246: number;
                      field_1387: number;
                  }
        ) => void;
    };
    // 783 obf: bootstrap._cmh
    field_3000: {
        method_2892: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_3235: number;
            field_2260: unknown;
            field_3242: number;
            field_3243: number;
            field_3247: unknown;
            level: number;
            field_1387: number;
            field_3248: boolean;
            entity: null;
        }) => void;
    };

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2373: () => unknown };
};
// 783 obf: bootstrap.cj.f
const field_5976 = false;
// 783 obf: bootstrap.cj.i
const field_5977 = new CoordGrid();
// 783 obf: bootstrap.cj.d
let field_5978 = CoordFine();
// 783 obf: bootstrap.cj.h
const field_5979 = CoordFine();
// 783 obf: bootstrap.cj.b
const field_5980 = vec3.create();
// 783 obf: bootstrap.cj.g
const field_5981 = CoordFine();

// 783 obf: bootstrap.cj.c
// 783 obf: bootstrap.cj
export class ZoneUpdate {
    private constructor() {}

    // 783 obf: bootstrap.cj._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmu
        field_1691: {
            method_1702: () => { x: number; field_1784: number } | { field_1784: number; x: number };
            method_2241: () => { field_2652: unknown };
        };
        // 783 obf: bootstrap._cpo
        field_3554: {
            method_3307: (arg0: CoordFine, arg1: CoordFine) => void;
            method_3308: (arg0: CoordFine) => unknown;
            method_3309: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_3310: (arg0: CoordFine, arg1: number) => void;
            method_3311: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 783 obf: bootstrap._cjz
        sceneManager: {
            method_1745: () =>
                | { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } }
                | { method_1669: () => { method_1670: unknown } }
                | { method_1671: () => { method_3113: unknown } }
                | { method_1671: () => { method_1672: unknown } };
        };
        // 783 obf: bootstrap._cpq
        field_3233: { addRequest: (arg0: unknown) => void };
        // 783 obf: bootstrap._ckj
        field_1694: { method_3313: () => void };
        // 783 obf: bootstrap._bwm
        field_1693: typeof GameStateManager;
        // 783 obf: bootstrap._cmc
        field_3234: {
            add: (
                arg0:
                    | {
                          field_3235: unknown;
                          field_963: unknown;
                          field_962: unknown;
                          field_3236: number;
                          field_3237: unknown;
                          field_3238: boolean;
                          field_3239: number;
                          field_3240: number;
                          field_3241: number;
                          field_3242: number;
                          field_3243: number;
                          field_3244: number;
                          field_3245: number;
                          field_3246: number;
                          field_1387: number;
                      }
                    | {
                          field_3235: unknown;
                          field_963: unknown;
                          field_962: unknown;
                          field_3236: unknown;
                          field_3237: unknown;
                          field_3238: boolean;
                          field_3239: number;
                          field_3240: number;
                          field_3241: number;
                          field_3242: number;
                          field_3243: number;
                          field_3244: number;
                          field_3245: number;
                          field_3246: number;
                          field_1387: number;
                      }
            ) => void;
        };
        // 783 obf: bootstrap._cmh
        field_3000: {
            method_2892: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_3235: number;
                field_2260: unknown;
                field_3242: number;
                field_3243: number;
                field_3247: unknown;
                level: number;
                field_1387: number;
                field_3248: boolean;
                entity: null;
            }) => void;
        };

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2373: () => unknown };
    }): void {
        field_5975 = arg0;
    }

    // 783 obf: bootstrap.cj._hml
    static method_3314(): number {
        return field_5977.level;
    }
}

// 783 obf: bootstrap.gn._fiz._bdr
class_110.field_2165.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = field_5975.field_1691.method_1702();
    field_5977.level = arg0.method_499();
    field_5977.x = arg0.method_502() * MapConstants.field_1585 + var1.x;
    field_5977.field_1784 = arg0.method_189() * MapConstants.field_1585 + var1.field_1784;
};

// 783 obf: bootstrap.gn._fjb._bdr
class_110.field_2166.method_1925 = (arg0: Packet, arg1) => {
    const var1 = field_5975.field_1691.method_1702();
    field_5977.level = arg0.g1();
    field_5977.field_1784 = arg0.method_501() * MapConstants.field_1585 + var1.field_1784;
    field_5977.x = arg0.method_501() * MapConstants.field_1585 + var1.x;
    field_5978 = field_5977.method_1954(false)!;
    field_5979.level = field_5978.level;
    field_5979.field_1452[0] = field_5978.field_1452[0] + MapConstants.field_1585 * MapConstants.field_1586;
    field_5979.field_1452[2] = field_5978.field_1452[2] + MapConstants.field_1585 * MapConstants.field_1586;
    field_5975.field_3554.method_3307(field_5978, field_5979);
    const var2 = field_5975.sceneManager.method_1745();
    const var3 = Math.floor(field_5977.x / MapConstants.field_1597);
    const var4 = Math.floor(field_5977.field_1784 / MapConstants.field_1597);
    const var5 = (var2 as typeof var2 & { method_3312: (arg0: number, arg1: number) => unknown }).method_3312(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_5977.x % MapConstants.field_1597;
    const var7 = field_5977.field_1784 % MapConstants.field_1597;
    const var8 = (var5 as typeof var5 & { method_3192: (arg0: number, arg1: number) => LocationContainer }).method_3192(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_2212();
    field_5979.field_1452[0] %= var9;
    field_5979.field_1452[2] %= var9;
    field_5978.field_1452[0] %= var9;
    field_5978.field_1452[2] %= var9;
    var8.method_2231(field_5978, field_5979);
};

// 783 obf: bootstrap.gn._fjc._bdr
class_110.field_2167.method_1925 = (arg0: Packet, arg1: number): void => {
    const var1 = field_5975.field_1691.method_1702();
    field_5977.x = arg0.method_503() * MapConstants.field_1585 + var1.x;
    field_5977.level = arg0.method_499();
    field_5977.field_1784 = arg0.method_503() * MapConstants.field_1585 + var1.field_1784;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_49.field_820[var2];
        if (var3 === undefined) {
            throw new Error('1136 ' + var2);
        }
        if (var3.method_1925 === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_2067);
        } else {
            var3.method_1925(arg0, var3.field_2067);
        }
    }
};

// 783 obf: bootstrap.gn._fjd._bdr
class_110.field_2168.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_500();
    const var2 = var1 & 3;
    const var3 = var1 >> 2;
    const var4 = LocShape.method_2082(var3);
    const var5 = arg0.method_499();
    const var6 = field_5977.x + ((var5 >> 4) & 7);
    const var7 = field_5977.field_1784 + (var5 & 7);
    const var8 = arg0.method_525();
    const var9 = new class_69({
        field_2349: var8,
        field_2347: var6,
        field_2348: var7,
        level: field_5977.level,
        angle: var2,
        field_2308: var3,
        field_3231: var4
    });
    field_5975.field_3233.addRequest(var9);
    field_5975.field_1694.method_3313();
};
// 783 obf: bootstrap.bni._fjd._bdr
class_49.field_2168.method_1925 = class_110.field_2168.method_1925;

// 783 obf: bootstrap.gn._fjg._bdr
class_110.field_2170.method_1925 = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_498();
    const var5 = arg0.g1();
    const var6 = var5 & 3;
    let var7 = var5 >> 2;
    const var8 = LocShape.method_2082(var7);
    const var9 = arg0.g4();
    const var10 = arg0.method_499();
    const var11 = field_5977.x + ((var10 >> 4) & 7);
    const var12 = field_5977.field_1784 + (var10 & 7);
    if (var7 === LocShape.field_2557) {
        var7 = LocShape.field_2556;
    }
    let var13: unknown;
    if ((var4 & 1) === 0) {
        if ((var4 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var4 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<unknown>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.method_171();
            }
        }
        if ((var4 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_171();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_7({
                field_3096: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_69({
        field_2349: var9,
        field_2347: var11,
        field_2348: var12,
        level: field_5977.level,
        angle: var6,
        field_2308: var7,
        field_3231: var8,
        field_2566: var13
    });
    field_5975.field_3233.addRequest(var20);
};
// 783 obf: bootstrap.bni._fjg._bdr
class_49.field_2170.method_1925 = class_110.field_2170.method_1925;

// 783 obf: bootstrap.gn._fje._bdr
class_110.field_2169.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_499();
    const var2 = field_5977.x + ((var1 >> 4) & 7);
    const var3 = field_5977.field_1784 + (var1 & 7);
    const var4 = arg0.method_499();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.method_2082(var6);
    const var8 = new class_69({
        field_2349: -1,
        field_2347: var2,
        field_2348: var3,
        level: field_5977.level,
        angle: var5,
        field_2308: var6,
        field_3231: var7
    });
    field_5975.field_3233.addRequest(var8);
    field_5975.field_1694.method_3313();
};
// 783 obf: bootstrap.bni._fje._bdr
class_49.field_2169.method_1925 = class_110.field_2169.method_1925;

// 783 obf: bootstrap.gn._fjh._bdr
class_110.field_2171.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_499();
    const var2 = field_5977.x + ((var1 >> 4) & 7);
    const var3 = field_5977.field_1784 + (var1 & 7);
    const var4 = arg0.g1();
    const var5 = arg0.method_499();
    const var6 = var5 & 3;
    const var7 = var5 >> 2;
    const var8 = LocShape.method_2082(var7);
    const var9 = arg0.method_525();
    const var10 = new class_69({
        field_2347: var2,
        field_2348: var3,
        level: field_5977.level,
        angle: var6,
        field_2308: var7,
        field_3231: var8,
        seq: var9,
        field_3232: var4
    });
    field_5975.field_3233.addRequest(var10);
};
// 783 obf: bootstrap.bni._fjh._bdr
class_49.field_2171.method_1925 = class_110.field_2171.method_1925;

// 783 obf: bootstrap.gn._fjl._bdr
class_110.field_2174.method_1925 = (arg0, arg1): void => {
    const var1 = field_5975.field_1693.method_1746();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_5977.x + ((var2 >> 3) & 7);
    let var5 = field_5977.field_1784 + (var2 & 7);
    let var6 = var4 + arg0.method_189();
    let var7 = var5 + arg0.method_189();
    const var8 = arg0.method_188();
    const var9 = arg0.method_171();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_171();
    const var13 = arg0.method_171();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_171();
    arg0.method_171();
    var4 = (var4 + 0.5) * MapConstants.field_1586;
    var5 = (var5 + 0.5) * MapConstants.field_1586;
    var6 = (var6 + 0.5) * MapConstants.field_1586;
    var7 = (var7 + 0.5) * MapConstants.field_1586;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_5975.field_3234.add({
        field_3235: var9,
        field_963: var12 + var1,
        field_962: var13 + var1,
        field_3236: 0,
        field_3237: var8,
        field_3238: var3,
        field_3239: var10,
        field_3240: var11,
        field_3241: -1,
        field_3242: var4,
        field_3243: var5,
        field_3244: var6,
        field_3245: var7,
        field_3246: var15,
        field_1387: var14
    });
};
// 783 obf: bootstrap.bni._fjl._bdr
class_49.field_2174.method_1925 = class_110.field_2174.method_1925;

// 783 obf: bootstrap.gn._fjr._bdr
class_110.field_2179.method_1925 = (arg0, arg1): void => {
    const var1 = field_5975.field_1693.method_1746();
    const var2 = arg0.g1();
    let var3 = field_5977.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_5977.field_1784 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_189();
    let var10 = var4 + arg0.method_189();
    const var11 = arg0.method_188();
    const var12 = arg0.method_188();
    const var13 = arg0.method_171();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_171();
    const var17 = arg0.method_171();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_171();
    arg0.method_171();
    var3 = (var3 * MapConstants.field_1586) / 2;
    var4 = (var4 * MapConstants.field_1586) / 2;
    var9 = (var9 * MapConstants.field_1586) / 2;
    var10 = (var10 * MapConstants.field_1586) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_5975.field_3234.add({
        field_3235: var13,
        field_963: var16 + var1,
        field_962: var17 + var1,
        field_3236: var11,
        field_3237: var12,
        field_3238: var6,
        field_3239: var14,
        field_3240: var15,
        field_3241: var8,
        field_3242: var3,
        field_3243: var4,
        field_3244: var9,
        field_3245: var10,
        field_3246: var19,
        field_1387: var18
    });
};
// 783 obf: bootstrap.bni._fjr._bdr
class_49.field_2179.method_1925 = class_110.field_2179.method_1925;

// 783 obf: bootstrap.gn._fjm._bdr
class_110.field_2175.method_1925 = (arg0, arg1): void => {
    const var1 = field_5975.field_1693.method_1746();
    const var2 = arg0.g1();
    const var3 = field_5977.x + ((var2 >> 4) & 7);
    const var4 = field_5977.field_1784 + (var2 & 7);
    let var5 = arg0.method_171();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_171();
    const var7 = arg0.method_171();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_188();
    const var9 = (var3 + 0.5) * MapConstants.field_1586;
    const var10 = (var4 + 0.5) * MapConstants.field_1586;
    const var11 =
        (
            (
                field_5975.sceneManager.method_1745() as (
                    | { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } }
                    | { method_1669: () => { method_1670: unknown } }
                    | { method_1671: () => { method_3113: unknown } }
                    | { method_1671: () => { method_1672: unknown } }
                ) & { method_1669: () => { method_1670: (arg0: number, arg1: number) => unknown } }
            ).method_1669().method_1670 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_5977.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_5975.sceneManager.method_1745() as (
                | { method_3312: (arg0: number, arg1: number) => { method_3192: unknown } }
                | { method_1669: () => { method_1670: unknown } }
                | { method_1671: () => { method_3113: unknown } }
                | { method_1671: () => { method_1672: unknown } }
            ) & { method_1671: () => { method_3113: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1671() as ({ method_3113: unknown } | { method_1672: unknown }) & {
            method_3113: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_3113(field_5977.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_5975.field_3000.method_2892(var9, var10);
    } else {
        field_5975.field_3000.add({
            field_3235: var5,
            field_2260: var7,
            field_3242: var9,
            field_3243: var10,
            field_3247: var6,
            level: field_5977.level + var11,
            field_1387: var8,
            field_3248: false,
            entity: null
        });
    }
};
// 783 obf: bootstrap.bni._fjm._bdr
class_49.field_2175.method_1925 = class_110.field_2175.method_1925;

// 783 obf: bootstrap.gn._fji._bdr
class_110.field_2172.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_508();
    const var2 = arg0.method_508();
    const var3 = arg0.g1();
    const var4 = field_5977.x + ((var3 >> 4) & 7);
    const var5 = field_5977.field_1784 + (var3 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var4 * MapConstants.field_1586;
    field_5981.field_1452[2] = var5 * MapConstants.field_1586;
    const var6 = field_5975.field_3554.method_3308(field_5981);
    if (var6 || field_5975.field_1691.method_2241().field_2652) {
        field_5975.field_3554.method_3309(CoordFine(field_5981), var2, var1);
    }
};
// 783 obf: bootstrap.bni._fji._bdr
class_49.field_2172.method_1925 = class_110.field_2172.method_1925;

// 783 obf: bootstrap.gn._fjj._bdr
class_110.field_2173.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.g1();
    const var3 = field_5977.x + ((var2 >> 4) & 7);
    const var4 = field_5977.field_1784 + (var2 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var3 * MapConstants.field_1586;
    field_5981.field_1452[2] = var4 * MapConstants.field_1586;
    field_5975.field_3554.method_3310(CoordFine(field_5981), var1 & 32767);
};
// 783 obf: bootstrap.bni._fjj._bdr
class_49.field_2173.method_1925 = class_110.field_2173.method_1925;

// 783 obf: bootstrap.gn._fjn._bdr
class_110.field_2176.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_508();
    const var2 = arg0.method_507();
    const var3 = arg0.method_499();
    const var4 = field_5977.x + ((var3 >> 4) & 7);
    const var5 = field_5977.field_1784 + (var3 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var4 * MapConstants.field_1586;
    field_5981.field_1452[2] = var5 * MapConstants.field_1586;
    const var6 = arg0.method_508();
    const var7 = field_5975.method_1744().method_2373();
    if (var1 !== var7) {
        const var8 = field_5975.field_3554.method_3308(field_5981);
        if (var8 || field_5975.field_1691.method_2241().field_2652) {
            field_5975.field_3554.method_3309(CoordFine(field_5981), var2, var6);
        }
    }
};
// 783 obf: bootstrap.bni._fjn._bdr
class_49.field_2176.method_1925 = class_110.field_2176.method_1925;

// 783 obf: bootstrap.gn._fjo._bdr
class_110.field_2177.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5977.x + ((var1 >> 4) & 7);
    const var3 = field_5977.field_1784 + (var1 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var2 * MapConstants.field_1586;
    field_5981.field_1452[2] = var3 * MapConstants.field_1586;
    const var4 = arg0.method_171();
    const var5 = arg0.method_171();
    const var6 = arg0.method_171();
    const var7 = field_5975.method_1744().method_2373();
    field_5975.field_3554.method_3311(CoordFine(field_5981), var4 & 32767, var5, var6);
};
// 783 obf: bootstrap.bni._fjo._bdr
class_49.field_2177.method_1925 = class_110.field_2177.method_1925;

// 783 obf: bootstrap.gn._fjp._bdr
class_110.field_2178.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_171();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_171();
    const var9 = field_5977.x + ((var1 >> 4) & 7);
    const var10 = field_5977.field_1784 + (var1 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var9 * MapConstants.field_1586;
    field_5981.field_1452[2] = var10 * MapConstants.field_1586;
    const var11 = field_5975.field_3554.method_3308(field_5981);
    if (var11) {
        const var12 = field_5975.sceneManager.method_1745();
        field_5980[0] = field_5981.field_1452[0];
        field_5980[2] = field_5981.field_1452[2];
        field_5980[1] = (
            (
                var12 as typeof var12 & {
                    method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1671() as ({ method_3113: unknown } | { method_1672: unknown }) & {
                method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1672(field_5981.level, field_5980[0], field_5980[2], true);
        (
            SoundSystem.method_1625 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1489: number; maxDistance: number },
                arg7: typeof field_5980,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1625>) &
                typeof SoundSystem.method_1625
        )(
            SoundType.field_1475,
            var2,
            var5,
            var7,
            SubBussType.field_1454,
            SoundShape.field_1560,
            {
                field_1489: 1,
                maxDistance: var4
            },
            field_5980,
            0,
            var8,
            var6
        );
    }
};
// 783 obf: bootstrap.bni._fjp._bdr
class_49.field_2178.method_1925 = class_110.field_2178.method_1925;

// 783 obf: bootstrap.bni._lyt._bdr
class_49.field_3556.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_171();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_171();
    const var9 = arg0.g1() === 1;
    const var10 = field_5977.x + ((var1 >> 4) & 7);
    const var11 = field_5977.field_1784 + (var1 & 7);
    field_5981.level = field_5977.level;
    field_5981.field_1452[0] = var10 * MapConstants.field_1586;
    field_5981.field_1452[2] = var11 * MapConstants.field_1586;
    const var12 = field_5975.field_3554.method_3308(field_5981);
    if (var12) {
        const var13 = field_5975.sceneManager.method_1745();
        field_5980[0] = field_5981.field_1452[0];
        field_5980[2] = field_5981.field_1452[2];
        field_5980[1] = (
            (
                var13 as typeof var13 & {
                    method_1671: () => { method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1671() as ({ method_3113: unknown } | { method_1672: unknown }) & {
                method_1672: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1672(field_5981.level, field_5980[0], field_5980[2], true);
        const var14 = var9 ? SubBussType.field_1456 : SubBussType.field_1454;
        (
            SoundSystem.method_1625 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1489: number; maxDistance: number },
                arg7: typeof field_5980,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1625>) &
                typeof SoundSystem.method_1625
        )(
            SoundType.field_1475,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1560,
            {
                field_1489: 1,
                maxDistance: var4
            },
            field_5980,
            0,
            var8,
            var6
        );
    }
};
