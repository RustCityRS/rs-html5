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
import { class_137 } from '../../../unidentified/class_137';
import { class_23 } from '../../../unidentified/class_23';
import { class_17 } from '../../../unidentified/class_17';
import { class_107 } from '../../../unidentified/class_107';

// 822 obf: bootstrap.od.e
let field_5867: {
    // 822 obf: bootstrap._coc
    field_1653: {
        method_2352: () => { x: number; field_1519: number } | { field_1519: number; x: number };
        method_2155: () => { field_2175: unknown };
    };
    // 822 obf: bootstrap._cqz
    field_2997: {
        method_2351: (arg0: CoordFine, arg1: CoordFine) => void;
        method_2346: (arg0: CoordFine) => unknown;
        method_2495: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_2496: (arg0: CoordFine, arg1: number) => void;
        method_2497: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
    };
    // 822 obf: bootstrap._cla
    sceneManager: {
        method_1810: () =>
            | { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } }
            | { method_1672: () => { method_1673: unknown } }
            | { method_1674: () => { method_2498: unknown } }
            | { method_1674: () => { method_1675: unknown } };
    };
    // 822 obf: bootstrap._crb
    field_2998: { addRequest: (arg0: unknown) => void };
    // 822 obf: bootstrap._coy
    interfaceManager: { method_2499: () => void };
    // 822 obf: bootstrap._bwx
    field_1612: typeof GameStateManager;
    // 822 obf: bootstrap._cnk
    field_2999: {
        add: (
            arg0:
                | {
                      field_2992: unknown;
                      field_509: unknown;
                      field_510: unknown;
                      field_3000: number;
                      field_3001: unknown;
                      field_3002: boolean;
                      field_3003: number;
                      field_3004: number;
                      field_3005: number;
                      field_2993: number;
                      field_2995: number;
                      field_3006: number;
                      field_3007: number;
                      field_3008: number;
                      field_711: number;
                  }
                | {
                      field_2992: unknown;
                      field_509: unknown;
                      field_510: unknown;
                      field_3000: unknown;
                      field_3001: unknown;
                      field_3002: boolean;
                      field_3003: number;
                      field_3004: number;
                      field_3005: number;
                      field_2993: number;
                      field_2995: number;
                      field_3006: number;
                      field_3007: number;
                      field_3008: number;
                      field_711: number;
                  }
        ) => void;
    };
    // 822 obf: bootstrap._cno
    field_1823: {
        method_2500: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_2992: number;
            field_1062: unknown;
            field_2993: number;
            field_2995: number;
            field_2994: unknown;
            level: number;
            field_711: number;
            field_2996: boolean;
            entity: null;
        }) => void;
    };

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1737: () => unknown };
};
// 822 obf: bootstrap.od.g
const field_5868 = false;
// 822 obf: bootstrap.od.j
const field_5869 = new CoordGrid();
// 822 obf: bootstrap.od.d
let field_5870 = CoordFine();
// 822 obf: bootstrap.od.i
const field_5871 = CoordFine();
// 822 obf: bootstrap.od.b
const field_5872 = vec3.create();
// 822 obf: bootstrap.od.h
const field_5873 = CoordFine();

// 822 obf: bootstrap.od.c
// 822 obf: bootstrap.od
export class ZoneUpdate {
    private constructor() {}

    // 822 obf: bootstrap.od._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._coc
        field_1653: {
            method_2352: () => { x: number; field_1519: number } | { field_1519: number; x: number };
            method_2155: () => { field_2175: unknown };
        };
        // 822 obf: bootstrap._cqz
        field_2997: {
            method_2351: (arg0: CoordFine, arg1: CoordFine) => void;
            method_2346: (arg0: CoordFine) => unknown;
            method_2495: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_2496: (arg0: CoordFine, arg1: number) => void;
            method_2497: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 822 obf: bootstrap._cla
        sceneManager: {
            method_1810: () =>
                | { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } }
                | { method_1672: () => { method_1673: unknown } }
                | { method_1674: () => { method_2498: unknown } }
                | { method_1674: () => { method_1675: unknown } };
        };
        // 822 obf: bootstrap._crb
        field_2998: { addRequest: (arg0: unknown) => void };
        // 822 obf: bootstrap._coy
        interfaceManager: { method_2499: () => void };
        // 822 obf: bootstrap._bwx
        field_1612: typeof GameStateManager;
        // 822 obf: bootstrap._cnk
        field_2999: {
            add: (
                arg0:
                    | {
                          field_2992: unknown;
                          field_509: unknown;
                          field_510: unknown;
                          field_3000: number;
                          field_3001: unknown;
                          field_3002: boolean;
                          field_3003: number;
                          field_3004: number;
                          field_3005: number;
                          field_2993: number;
                          field_2995: number;
                          field_3006: number;
                          field_3007: number;
                          field_3008: number;
                          field_711: number;
                      }
                    | {
                          field_2992: unknown;
                          field_509: unknown;
                          field_510: unknown;
                          field_3000: unknown;
                          field_3001: unknown;
                          field_3002: boolean;
                          field_3003: number;
                          field_3004: number;
                          field_3005: number;
                          field_2993: number;
                          field_2995: number;
                          field_3006: number;
                          field_3007: number;
                          field_3008: number;
                          field_711: number;
                      }
            ) => void;
        };
        // 822 obf: bootstrap._cno
        field_1823: {
            method_2500: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_2992: number;
                field_1062: unknown;
                field_2993: number;
                field_2995: number;
                field_2994: unknown;
                level: number;
                field_711: number;
                field_2996: boolean;
                entity: null;
            }) => void;
        };

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1737: () => unknown };
    }): void {
        field_5867 = arg0;
    }

    // 822 obf: bootstrap.od._hte
    static method_2501(): number {
        return field_5869.level;
    }
}

// 822 obf: bootstrap.tk._fon._bdy
class_137.field_2277.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = field_5867.field_1653.method_2352();
    field_5869.x = arg0.method_131() * MapConstants.field_1132 + var1.x;
    field_5869.level = arg0.method_858();
    field_5869.field_1519 = arg0.method_861() * MapConstants.field_1132 + var1.field_1519;
};

// 822 obf: bootstrap.tk._fop._bdy
class_137.field_2278.method_2159 = (arg0: Packet, arg1) => {
    const var1 = field_5867.field_1653.method_2352();
    field_5869.level = arg0.method_856();
    field_5869.x = arg0.method_860() * MapConstants.field_1132 + var1.x;
    field_5869.field_1519 = arg0.method_861() * MapConstants.field_1132 + var1.field_1519;
    field_5870 = field_5869.method_1709(false)!;
    field_5871.level = field_5870.level;
    field_5871.field_1460[0] = field_5870.field_1460[0] + MapConstants.field_1132 * MapConstants.field_1133;
    field_5871.field_1460[2] = field_5870.field_1460[2] + MapConstants.field_1132 * MapConstants.field_1133;
    field_5867.field_2997.method_2351(field_5870, field_5871);
    const var2 = field_5867.sceneManager.method_1810();
    const var3 = Math.floor(field_5869.x / MapConstants.field_1144);
    const var4 = Math.floor(field_5869.field_1519 / MapConstants.field_1144);
    const var5 = (var2 as typeof var2 & { method_2369: (arg0: number, arg1: number) => unknown }).method_2369(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_5869.x % MapConstants.field_1144;
    const var7 = field_5869.field_1519 % MapConstants.field_1144;
    const var8 = (var5 as typeof var5 & { method_2376: (arg0: number, arg1: number) => LocationContainer }).method_2376(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_2126();
    field_5871.field_1460[0] %= var9;
    field_5871.field_1460[2] %= var9;
    field_5870.field_1460[0] %= var9;
    field_5870.field_1460[2] %= var9;
    var8.method_2145(field_5870, field_5871);
};

// 822 obf: bootstrap.tk._foq._bdy
class_137.field_2279.method_2159 = (arg0: Packet, arg1: number): void => {
    const var1 = field_5867.field_1653.method_2352();
    field_5869.field_1519 = arg0.method_861() * MapConstants.field_1132 + var1.field_1519;
    field_5869.x = arg0.method_860() * MapConstants.field_1132 + var1.x;
    field_5869.level = arg0.method_856();
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_17.field_2023[var2];
        if (var3 === undefined) {
            throw new Error('982 ' + var2);
        }
        if (var3.method_2159 === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_1903);
        } else {
            var3.method_2159(arg0, var3.field_1903);
        }
    }
};

// 822 obf: bootstrap.tk._fos._bdy
class_137.field_2280.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_858();
    const var2 = var1 & 3;
    const var3 = var1 >> 2;
    const var4 = LocShape.getLayer(var3);
    const var5 = arg0.g4();
    const var6 = arg0.g1();
    const var7 = field_5869.x + ((var6 >> 4) & 7);
    const var8 = field_5869.field_1519 + (var6 & 7);
    const var9 = new class_107({
        field_1857: var5,
        field_2108: var7,
        field_2109: var8,
        level: field_5869.level,
        angle: var2,
        field_1871: var3,
        field_2990: var4
    });
    field_5867.field_2998.addRequest(var9);
    field_5867.interfaceManager.method_2499();
};
// 822 obf: bootstrap.bfa._fos._bdy
class_17.field_2280.method_2159 = class_137.field_2280.method_2159;

// 822 obf: bootstrap.tk._fow._bdy
class_137.field_2282.method_2159 = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_856();
    const var5 = arg0.method_858();
    const var6 = var5 & 3;
    let var7 = var5 >> 2;
    const var8 = LocShape.getLayer(var7);
    const var9 = arg0.g1();
    const var10 = field_5869.x + ((var9 >> 4) & 7);
    const var11 = field_5869.field_1519 + (var9 & 7);
    const var12 = arg0.method_883();
    if (var7 === LocShape.field_1899) {
        var7 = LocShape.field_1898;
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
                var1[var17] = arg0.method_116();
            }
        }
        if ((var4 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_116();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_23({
                field_2987: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_107({
        field_1857: var12,
        field_2108: var10,
        field_2109: var11,
        level: field_5869.level,
        angle: var6,
        field_1871: var7,
        field_2990: var8,
        field_2051: var13
    });
    field_5867.field_2998.addRequest(var20);
};
// 822 obf: bootstrap.bfa._fow._bdy
class_17.field_2282.method_2159 = class_137.field_2282.method_2159;

// 822 obf: bootstrap.tk._fou._bdy
class_137.field_2281.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g1();
    const var3 = field_5869.x + ((var2 >> 4) & 7);
    const var4 = field_5869.field_1519 + (var2 & 7);
    const var5 = var1 & 3;
    const var6 = var1 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new class_107({
        field_1857: -1,
        field_2108: var3,
        field_2109: var4,
        level: field_5869.level,
        angle: var5,
        field_1871: var6,
        field_2990: var7
    });
    field_5867.field_2998.addRequest(var8);
    field_5867.interfaceManager.method_2499();
};
// 822 obf: bootstrap.bfa._fou._bdy
class_17.field_2281.method_2159 = class_137.field_2281.method_2159;

// 822 obf: bootstrap.tk._fox._bdy
class_137.field_2283.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_858();
    const var2 = field_5869.x + ((var1 >> 4) & 7);
    const var3 = field_5869.field_1519 + (var1 & 7);
    const var4 = arg0.method_858();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = arg0.method_857();
    const var9 = arg0.method_885();
    const var10 = new class_107({
        field_2108: var2,
        field_2109: var3,
        level: field_5869.level,
        angle: var5,
        field_1871: var6,
        field_2990: var7,
        seq: var9,
        field_2991: var8
    });
    field_5867.field_2998.addRequest(var10);
};
// 822 obf: bootstrap.bfa._fox._bdy
class_17.field_2283.method_2159 = class_137.field_2283.method_2159;

// 822 obf: bootstrap.tk._fpb._bdy
class_137.field_2286.method_2159 = (arg0, arg1): void => {
    const var1 = field_5867.field_1612.method_1681();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_5869.x + ((var2 >> 3) & 7);
    let var5 = field_5869.field_1519 + (var2 & 7);
    let var6 = var4 + arg0.method_131();
    let var7 = var5 + arg0.method_131();
    const var8 = arg0.method_572();
    const var9 = arg0.method_116();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_116();
    const var13 = arg0.method_116();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_116();
    arg0.method_116();
    var4 = (var4 + 0.5) * MapConstants.field_1133;
    var5 = (var5 + 0.5) * MapConstants.field_1133;
    var6 = (var6 + 0.5) * MapConstants.field_1133;
    var7 = (var7 + 0.5) * MapConstants.field_1133;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_5867.field_2999.add({
        field_2992: var9,
        field_509: var12 + var1,
        field_510: var13 + var1,
        field_3000: 0,
        field_3001: var8,
        field_3002: var3,
        field_3003: var10,
        field_3004: var11,
        field_3005: -1,
        field_2993: var4,
        field_2995: var5,
        field_3006: var6,
        field_3007: var7,
        field_3008: var15,
        field_711: var14
    });
};
// 822 obf: bootstrap.bfa._fpb._bdy
class_17.field_2286.method_2159 = class_137.field_2286.method_2159;

// 822 obf: bootstrap.tk._fph._bdy
class_137.field_2291.method_2159 = (arg0, arg1): void => {
    const var1 = field_5867.field_1612.method_1681();
    const var2 = arg0.g1();
    let var3 = field_5869.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_5869.field_1519 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_131();
    let var10 = var4 + arg0.method_131();
    const var11 = arg0.method_572();
    const var12 = arg0.method_572();
    const var13 = arg0.method_116();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_116();
    const var17 = arg0.method_116();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_116();
    arg0.method_116();
    var3 = (var3 * MapConstants.field_1133) / 2;
    var4 = (var4 * MapConstants.field_1133) / 2;
    var9 = (var9 * MapConstants.field_1133) / 2;
    var10 = (var10 * MapConstants.field_1133) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_5867.field_2999.add({
        field_2992: var13,
        field_509: var16 + var1,
        field_510: var17 + var1,
        field_3000: var11,
        field_3001: var12,
        field_3002: var6,
        field_3003: var14,
        field_3004: var15,
        field_3005: var8,
        field_2993: var3,
        field_2995: var4,
        field_3006: var9,
        field_3007: var10,
        field_3008: var19,
        field_711: var18
    });
};
// 822 obf: bootstrap.bfa._fph._bdy
class_17.field_2291.method_2159 = class_137.field_2291.method_2159;

// 822 obf: bootstrap.tk._fpc._bdy
class_137.field_2287.method_2159 = (arg0, arg1): void => {
    const var1 = field_5867.field_1612.method_1681();
    const var2 = arg0.g1();
    const var3 = field_5869.x + ((var2 >> 4) & 7);
    const var4 = field_5869.field_1519 + (var2 & 7);
    let var5 = arg0.method_116();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_116();
    const var7 = arg0.method_116();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_572();
    const var9 = (var3 + 0.5) * MapConstants.field_1133;
    const var10 = (var4 + 0.5) * MapConstants.field_1133;
    const var11 =
        (
            (
                field_5867.sceneManager.method_1810() as (
                    | { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } }
                    | { method_1672: () => { method_1673: unknown } }
                    | { method_1674: () => { method_2498: unknown } }
                    | { method_1674: () => { method_1675: unknown } }
                ) & { method_1672: () => { method_1673: (arg0: number, arg1: number) => unknown } }
            ).method_1672().method_1673 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_5869.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_5867.sceneManager.method_1810() as (
                | { method_2369: (arg0: number, arg1: number) => { method_2376: unknown } }
                | { method_1672: () => { method_1673: unknown } }
                | { method_1674: () => { method_2498: unknown } }
                | { method_1674: () => { method_1675: unknown } }
            ) & { method_1674: () => { method_2498: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1674() as ({ method_2498: unknown } | { method_1675: unknown }) & {
            method_2498: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_2498(field_5869.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_5867.field_1823.method_2500(var9, var10);
    } else {
        field_5867.field_1823.add({
            field_2992: var5,
            field_1062: var7,
            field_2993: var9,
            field_2995: var10,
            field_2994: var6,
            level: field_5869.level + var11,
            field_711: var8,
            field_2996: false,
            entity: null
        });
    }
};
// 822 obf: bootstrap.bfa._fpc._bdy
class_17.field_2287.method_2159 = class_137.field_2287.method_2159;

// 822 obf: bootstrap.tk._foz._bdy
class_137.field_2284.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_866();
    const var3 = arg0.method_858();
    const var4 = field_5869.x + ((var3 >> 4) & 7);
    const var5 = field_5869.field_1519 + (var3 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var4 * MapConstants.field_1133;
    field_5873.field_1460[2] = var5 * MapConstants.field_1133;
    const var6 = field_5867.field_2997.method_2346(field_5873);
    if (var6 || field_5867.field_1653.method_2155().field_2175) {
        field_5867.field_2997.method_2495(CoordFine(field_5873), var1, var2);
    }
};
// 822 obf: bootstrap.bfa._foz._bdy
class_17.field_2284.method_2159 = class_137.field_2284.method_2159;

// 822 obf: bootstrap.tk._fpa._bdy
class_137.field_2285.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_856();
    const var3 = field_5869.x + ((var2 >> 4) & 7);
    const var4 = field_5869.field_1519 + (var2 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var3 * MapConstants.field_1133;
    field_5873.field_1460[2] = var4 * MapConstants.field_1133;
    field_5867.field_2997.method_2496(CoordFine(field_5873), var1 & 32767);
};
// 822 obf: bootstrap.bfa._fpa._bdy
class_17.field_2285.method_2159 = class_137.field_2285.method_2159;

// 822 obf: bootstrap.tk._fpd._bdy
class_137.field_2288.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_865();
    const var2 = arg0.method_866();
    const var3 = arg0.method_857();
    const var4 = field_5869.x + ((var3 >> 4) & 7);
    const var5 = field_5869.field_1519 + (var3 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var4 * MapConstants.field_1133;
    field_5873.field_1460[2] = var5 * MapConstants.field_1133;
    const var6 = arg0.method_866();
    const var7 = field_5867.method_1809().method_1737();
    if (var2 !== var7) {
        const var8 = field_5867.field_2997.method_2346(field_5873);
        if (var8 || field_5867.field_1653.method_2155().field_2175) {
            field_5867.field_2997.method_2495(CoordFine(field_5873), var6, var1);
        }
    }
};
// 822 obf: bootstrap.bfa._fpd._bdy
class_17.field_2288.method_2159 = class_137.field_2288.method_2159;

// 822 obf: bootstrap.tk._fpf._bdy
class_137.field_2289.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5869.x + ((var1 >> 4) & 7);
    const var3 = field_5869.field_1519 + (var1 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var2 * MapConstants.field_1133;
    field_5873.field_1460[2] = var3 * MapConstants.field_1133;
    const var4 = arg0.method_116();
    const var5 = arg0.method_116();
    const var6 = arg0.method_116();
    const var7 = field_5867.method_1809().method_1737();
    field_5867.field_2997.method_2497(CoordFine(field_5873), var4 & 32767, var5, var6);
};
// 822 obf: bootstrap.bfa._fpf._bdy
class_17.field_2289.method_2159 = class_137.field_2289.method_2159;

// 822 obf: bootstrap.tk._fpg._bdy
class_137.field_2290.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_116();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_116();
    const var9 = field_5869.x + ((var1 >> 4) & 7);
    const var10 = field_5869.field_1519 + (var1 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var9 * MapConstants.field_1133;
    field_5873.field_1460[2] = var10 * MapConstants.field_1133;
    const var11 = field_5867.field_2997.method_2346(field_5873);
    if (var11) {
        const var12 = field_5867.sceneManager.method_1810();
        field_5872[0] = field_5873.field_1460[0];
        field_5872[2] = field_5873.field_1460[2];
        field_5872[1] = (
            (
                var12 as typeof var12 & {
                    method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1674() as ({ method_2498: unknown } | { method_1675: unknown }) & {
                method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1675(field_5873.level, field_5872[0], field_5872[2], true);
        (
            SoundSystem.method_1499 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1413: number; maxDistance: number },
                arg7: typeof field_5872,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1499>) &
                typeof SoundSystem.method_1499
        )(
            SoundType.field_1448,
            var2,
            var5,
            var7,
            SubBussType.field_1438,
            SoundShape.field_1427,
            {
                field_1413: 1,
                maxDistance: var4
            },
            field_5872,
            0,
            var8,
            var6
        );
    }
};
// 822 obf: bootstrap.bfa._fpg._bdy
class_17.field_2290.method_2159 = class_137.field_2290.method_2159;

// 822 obf: bootstrap.bfa._miy._bdy
class_17.field_2989.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_116();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_116();
    const var9 = arg0.g1() === 1;
    const var10 = field_5869.x + ((var1 >> 4) & 7);
    const var11 = field_5869.field_1519 + (var1 & 7);
    field_5873.level = field_5869.level;
    field_5873.field_1460[0] = var10 * MapConstants.field_1133;
    field_5873.field_1460[2] = var11 * MapConstants.field_1133;
    const var12 = field_5867.field_2997.method_2346(field_5873);
    if (var12) {
        const var13 = field_5867.sceneManager.method_1810();
        field_5872[0] = field_5873.field_1460[0];
        field_5872[2] = field_5873.field_1460[2];
        field_5872[1] = (
            (
                var13 as typeof var13 & {
                    method_1674: () => { method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1674() as ({ method_2498: unknown } | { method_1675: unknown }) & {
                method_1675: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1675(field_5873.level, field_5872[0], field_5872[2], true);
        const var14 = var9 ? SubBussType.field_1440 : SubBussType.field_1438;
        (
            SoundSystem.method_1499 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1413: number; maxDistance: number },
                arg7: typeof field_5872,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1499>) &
                typeof SoundSystem.method_1499
        )(
            SoundType.field_1448,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1427,
            {
                field_1413: 1,
                maxDistance: var4
            },
            field_5872,
            0,
            var8,
            var6
        );
    }
};
