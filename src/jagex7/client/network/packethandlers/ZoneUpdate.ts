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
import { class_100 } from '../../../unidentified/class_100';
import { class_15 } from '../../../unidentified/class_15';
import { class_98 } from '../../../unidentified/class_98';

// 855 obf: bootstrap.bgk.e
let field_6314: {
    // 855 obf: bootstrap._cnr
    field_2774: {
        method_2400: () => { x: number; field_1636: number } | { field_1636: number; x: number };
        method_2399: () => { field_2466: unknown };
    };
    // 855 obf: bootstrap._cqq
    field_2485: {
        method_3632: (arg0: CoordFine, arg1: CoordFine) => void;
        method_3633: (arg0: CoordFine) => unknown;
        method_3634: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_3635: (arg0: CoordFine, arg1: unknown) => void;
        method_3636: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    // 855 obf: bootstrap._ckv
    sceneManager: {
        method_1323: () =>
            | { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } }
            | { method_1328: () => { method_1329: unknown } }
            | { method_1330: () => { method_1974: unknown } }
            | { method_1330: () => { method_1331: unknown } };
    };
    // 855 obf: bootstrap._cqr
    field_2486: { addRequest: (arg0: unknown) => void };
    // 855 obf: bootstrap._coj
    interfaceManager: { method_3313: () => void };
    // 855 obf: bootstrap._bwq
    field_1322: typeof GameStateManager;
    // 855 obf: bootstrap._cnb
    field_2487: {
        add: (
            arg0:
                | {
                      field_3338: unknown;
                      field_807: unknown;
                      field_809: unknown;
                      field_3339: number;
                      field_3340: unknown;
                      field_3341: boolean;
                      field_3342: number;
                      field_3343: number;
                      field_3344: number;
                      field_3345: number;
                      field_3346: number;
                      field_3347: number;
                      field_3348: number;
                      field_3349: number;
                      field_1002: number;
                  }
                | {
                      field_3338: unknown;
                      field_807: unknown;
                      field_809: unknown;
                      field_3339: unknown;
                      field_3340: unknown;
                      field_3341: boolean;
                      field_3342: number;
                      field_3343: number;
                      field_3344: number;
                      field_3345: number;
                      field_3346: number;
                      field_3347: number;
                      field_3348: number;
                      field_3349: number;
                      field_1002: number;
                  }
        ) => void;
    };
    // 855 obf: bootstrap._cne
    field_2490: {
        method_3162: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_3338: number;
            field_1811: unknown;
            field_3345: number;
            field_3346: number;
            field_3350: unknown;
            level: number;
            field_1002: number;
            field_3351: boolean;
            entity: null;
        }) => void;
    };

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1153: () => unknown };
};
// 855 obf: bootstrap.bgk.g
const field_6315 = false;
// 855 obf: bootstrap.bgk.j
const field_6316 = new CoordGrid();
// 855 obf: bootstrap.bgk.d
let field_6317 = CoordFine();
// 855 obf: bootstrap.bgk.i
const field_6318 = CoordFine();
// 855 obf: bootstrap.bgk.b
const field_6319 = vec3.create();
// 855 obf: bootstrap.bgk.h
const field_6320 = CoordFine();

// 855 obf: bootstrap.bgk.c
// 855 obf: bootstrap.bgk
export class ZoneUpdate {
    private constructor() {}

    // 855 obf: bootstrap.bgk._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cnr
        field_2774: {
            method_2400: () => { x: number; field_1636: number } | { field_1636: number; x: number };
            method_2399: () => { field_2466: unknown };
        };
        // 855 obf: bootstrap._cqq
        field_2485: {
            method_3632: (arg0: CoordFine, arg1: CoordFine) => void;
            method_3633: (arg0: CoordFine) => unknown;
            method_3634: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_3635: (arg0: CoordFine, arg1: unknown) => void;
            method_3636: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        };
        // 855 obf: bootstrap._ckv
        sceneManager: {
            method_1323: () =>
                | { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } }
                | { method_1328: () => { method_1329: unknown } }
                | { method_1330: () => { method_1974: unknown } }
                | { method_1330: () => { method_1331: unknown } };
        };
        // 855 obf: bootstrap._cqr
        field_2486: { addRequest: (arg0: unknown) => void };
        // 855 obf: bootstrap._coj
        interfaceManager: { method_3313: () => void };
        // 855 obf: bootstrap._bwq
        field_1322: typeof GameStateManager;
        // 855 obf: bootstrap._cnb
        field_2487: {
            add: (
                arg0:
                    | {
                          field_3338: unknown;
                          field_807: unknown;
                          field_809: unknown;
                          field_3339: number;
                          field_3340: unknown;
                          field_3341: boolean;
                          field_3342: number;
                          field_3343: number;
                          field_3344: number;
                          field_3345: number;
                          field_3346: number;
                          field_3347: number;
                          field_3348: number;
                          field_3349: number;
                          field_1002: number;
                      }
                    | {
                          field_3338: unknown;
                          field_807: unknown;
                          field_809: unknown;
                          field_3339: unknown;
                          field_3340: unknown;
                          field_3341: boolean;
                          field_3342: number;
                          field_3343: number;
                          field_3344: number;
                          field_3345: number;
                          field_3346: number;
                          field_3347: number;
                          field_3348: number;
                          field_3349: number;
                          field_1002: number;
                      }
            ) => void;
        };
        // 855 obf: bootstrap._cne
        field_2490: {
            method_3162: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_3338: number;
                field_1811: unknown;
                field_3345: number;
                field_3346: number;
                field_3350: unknown;
                level: number;
                field_1002: number;
                field_3351: boolean;
                entity: null;
            }) => void;
        };

        // 855 obf: bootstrap._cka
        method_1149: () => { method_1153: () => unknown };
    }): void {
        field_6314 = arg0;
    }

    // 855 obf: bootstrap.bgk._hxn
    static method_3637(): number {
        return field_6316.level;
    }
}

// 855 obf: bootstrap.zs._fli._bdo
ServerProt.field_2596.handler = (arg0: Packet, arg1): void => {
    const var1 = field_6314.field_2774.method_2400();
    field_6316.x = arg0.method_682() * MapConstants.field_1417 + var1.x;
    field_6316.level = arg0.g1();
    field_6316.field_1636 = arg0.method_681() * MapConstants.field_1417 + var1.field_1636;
};

// 855 obf: bootstrap.zs._flj._bdo
ServerProt.field_2597.handler = (arg0: Packet, arg1) => {
    const var1 = field_6314.field_2774.method_2400();
    field_6316.field_1636 = arg0.method_680() * MapConstants.field_1417 + var1.field_1636;
    field_6316.level = arg0.method_678();
    field_6316.x = arg0.method_682() * MapConstants.field_1417 + var1.x;
    field_6317 = field_6316.method_1801(false)!;
    field_6318.level = field_6317.level;
    field_6318.field_1638[0] = field_6317.field_1638[0] + MapConstants.field_1417 * MapConstants.field_1418;
    field_6318.field_1638[2] = field_6317.field_1638[2] + MapConstants.field_1417 * MapConstants.field_1418;
    field_6314.field_2485.method_3632(field_6317, field_6318);
    const var2 = field_6314.sceneManager.method_1323();
    const var3 = Math.floor(field_6316.x / MapConstants.field_1429);
    const var4 = Math.floor(field_6316.field_1636 / MapConstants.field_1429);
    const var5 = (var2 as typeof var2 & { method_2908: (arg0: number, arg1: number) => unknown }).method_2908(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_6316.x % MapConstants.field_1429;
    const var7 = field_6316.field_1636 % MapConstants.field_1429;
    const var8 = (var5 as typeof var5 & { method_2749: (arg0: number, arg1: number) => LocationContainer }).method_2749(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_2613();
    field_6318.field_1638[0] %= var9;
    field_6318.field_1638[2] %= var9;
    field_6317.field_1638[0] %= var9;
    field_6317.field_1638[2] %= var9;
    var8.method_2632(field_6317, field_6318);
};

// 855 obf: bootstrap.zs._fll._bdo
ServerProt.field_2598.handler = (arg0: Packet, arg1: number): void => {
    const var1 = field_6314.field_2774.method_2400();
    field_6316.x = arg0.method_680() * MapConstants.field_1417 + var1.x;
    field_6316.field_1636 = arg0.method_145() * MapConstants.field_1417 + var1.field_1636;
    field_6316.level = arg0.method_677();
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_98.field_1556[var2];
        if (var3 === undefined) {
            throw new Error('1036 ' + var2);
        }
        if (var3.handler === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_1436);
        } else {
            var3.handler(arg0, var3.field_1436);
        }
    }
};

// 855 obf: bootstrap.zs._flm._bdo
ServerProt.field_2599.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_704();
    const var2 = arg0.method_677();
    const var3 = field_6316.x + ((var2 >> 4) & 7);
    const var4 = field_6316.field_1636 + (var2 & 7);
    const var5 = arg0.method_678();
    const var6 = var5 & 3;
    const var7 = var5 >> 2;
    const var8 = LocShape.getLayer(var7);
    const var9 = new class_100({
        field_2112: var1,
        field_2895: var3,
        field_2896: var4,
        level: field_6316.level,
        angle: var6,
        field_2116: var7,
        field_3336: var8
    });
    field_6314.field_2486.addRequest(var9);
    field_6314.interfaceManager.method_3313();
};
// 855 obf: bootstrap.ob._flm._bdo
class_98.field_2599.handler = ServerProt.field_2599.handler;

// 855 obf: bootstrap.zs._flp._bdo
ServerProt.field_2601.handler = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_705();
    const var5 = arg0.method_677();
    const var6 = var5 & 3;
    let var7 = var5 >> 2;
    const var8 = LocShape.getLayer(var7);
    const var9 = arg0.method_677();
    const var10 = arg0.g1();
    const var11 = field_6316.x + ((var10 >> 4) & 7);
    const var12 = field_6316.field_1636 + (var10 & 7);
    if (var7 === LocShape.field_2060) {
        var7 = LocShape.field_2059;
    }
    let var13: unknown;
    if ((var9 & 1) === 0) {
        if ((var9 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var9 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<unknown>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.method_142();
            }
        }
        if ((var9 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_142();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_15({
                model$0: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_100({
        field_2112: var4,
        field_2895: var11,
        field_2896: var12,
        level: field_6316.level,
        angle: var6,
        field_2116: var7,
        field_3336: var8,
        field_2119: var13
    });
    field_6314.field_2486.addRequest(var20);
};
// 855 obf: bootstrap.ob._flp._bdo
class_98.field_2601.handler = ServerProt.field_2601.handler;

// 855 obf: bootstrap.zs._flo._bdo
ServerProt.field_2600.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_677();
    const var2 = field_6316.x + ((var1 >> 4) & 7);
    const var3 = field_6316.field_1636 + (var1 & 7);
    const var4 = arg0.g1();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new class_100({
        field_2112: -1,
        field_2895: var2,
        field_2896: var3,
        level: field_6316.level,
        angle: var5,
        field_2116: var6,
        field_3336: var7
    });
    field_6314.field_2486.addRequest(var8);
    field_6314.interfaceManager.method_3313();
};
// 855 obf: bootstrap.ob._flo._bdo
class_98.field_2600.handler = ServerProt.field_2600.handler;

// 855 obf: bootstrap.zs._flr._bdo
ServerProt.field_2602.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_677();
    const var2 = field_6316.x + ((var1 >> 4) & 7);
    const var3 = field_6316.field_1636 + (var1 & 7);
    const var4 = arg0.method_677();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = arg0.method_679();
    const var9 = arg0.method_704();
    const var10 = new class_100({
        field_2895: var2,
        field_2896: var3,
        level: field_6316.level,
        angle: var5,
        field_2116: var6,
        field_3336: var7,
        seq: var9,
        field_3337: var8
    });
    field_6314.field_2486.addRequest(var10);
};
// 855 obf: bootstrap.ob._flr._bdo
class_98.field_2602.handler = ServerProt.field_2602.handler;

// 855 obf: bootstrap.zs._flw._bdo
ServerProt.field_2605.handler = (arg0, arg1): void => {
    const var1 = field_6314.field_1322.method_2287();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_6316.x + ((var2 >> 3) & 7);
    let var5 = field_6316.field_1636 + (var2 & 7);
    let var6 = var4 + arg0.method_145();
    let var7 = var5 + arg0.method_145();
    const var8 = arg0.method_647();
    const var9 = arg0.method_142();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_142();
    const var13 = arg0.method_142();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_142();
    arg0.method_142();
    var4 = (var4 + 0.5) * MapConstants.field_1418;
    var5 = (var5 + 0.5) * MapConstants.field_1418;
    var6 = (var6 + 0.5) * MapConstants.field_1418;
    var7 = (var7 + 0.5) * MapConstants.field_1418;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_6314.field_2487.add({
        field_3338: var9,
        field_807: var12 + var1,
        field_809: var13 + var1,
        field_3339: 0,
        field_3340: var8,
        field_3341: var3,
        field_3342: var10,
        field_3343: var11,
        field_3344: -1,
        field_3345: var4,
        field_3346: var5,
        field_3347: var6,
        field_3348: var7,
        field_3349: var15,
        field_1002: var14
    });
};
// 855 obf: bootstrap.ob._flw._bdo
class_98.field_2605.handler = ServerProt.field_2605.handler;

// 855 obf: bootstrap.zs._fmd._bdo
ServerProt.field_2610.handler = (arg0, arg1): void => {
    const var1 = field_6314.field_1322.method_2287();
    const var2 = arg0.g1();
    let var3 = field_6316.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_6316.field_1636 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_145();
    let var10 = var4 + arg0.method_145();
    const var11 = arg0.method_647();
    const var12 = arg0.method_647();
    const var13 = arg0.method_142();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_142();
    const var17 = arg0.method_142();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_142();
    arg0.method_142();
    var3 = (var3 * MapConstants.field_1418) / 2;
    var4 = (var4 * MapConstants.field_1418) / 2;
    var9 = (var9 * MapConstants.field_1418) / 2;
    var10 = (var10 * MapConstants.field_1418) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_6314.field_2487.add({
        field_3338: var13,
        field_807: var16 + var1,
        field_809: var17 + var1,
        field_3339: var11,
        field_3340: var12,
        field_3341: var6,
        field_3342: var14,
        field_3343: var15,
        field_3344: var8,
        field_3345: var3,
        field_3346: var4,
        field_3347: var9,
        field_3348: var10,
        field_3349: var19,
        field_1002: var18
    });
};
// 855 obf: bootstrap.ob._fmd._bdo
class_98.field_2610.handler = ServerProt.field_2610.handler;

// 855 obf: bootstrap.zs._flx._bdo
ServerProt.field_2606.handler = (arg0, arg1): void => {
    const var1 = field_6314.field_1322.method_2287();
    const var2 = arg0.g1();
    const var3 = field_6316.x + ((var2 >> 4) & 7);
    const var4 = field_6316.field_1636 + (var2 & 7);
    let var5 = arg0.method_142();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_142();
    const var7 = arg0.method_142();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_647();
    const var9 = (var3 + 0.5) * MapConstants.field_1418;
    const var10 = (var4 + 0.5) * MapConstants.field_1418;
    const var11 =
        (
            (
                field_6314.sceneManager.method_1323() as (
                    | { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } }
                    | { method_1328: () => { method_1329: unknown } }
                    | { method_1330: () => { method_1974: unknown } }
                    | { method_1330: () => { method_1331: unknown } }
                ) & { method_1328: () => { method_1329: (arg0: number, arg1: number) => unknown } }
            ).method_1328().method_1329 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_6316.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_6314.sceneManager.method_1323() as (
                | { method_2908: (arg0: number, arg1: number) => { method_2749: unknown } }
                | { method_1328: () => { method_1329: unknown } }
                | { method_1330: () => { method_1974: unknown } }
                | { method_1330: () => { method_1331: unknown } }
            ) & { method_1330: () => { method_1974: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1330() as ({ method_1974: unknown } | { method_1331: unknown }) & {
            method_1974: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_1974(field_6316.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_6314.field_2490.method_3162(var9, var10);
    } else {
        field_6314.field_2490.add({
            field_3338: var5,
            field_1811: var7,
            field_3345: var9,
            field_3346: var10,
            field_3350: var6,
            level: field_6316.level + var11,
            field_1002: var8,
            field_3351: false,
            entity: null
        });
    }
};
// 855 obf: bootstrap.ob._flx._bdo
class_98.field_2606.handler = ServerProt.field_2606.handler;

// 855 obf: bootstrap.zs._flt._bdo
ServerProt.field_2603.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_6316.x + ((var1 >> 4) & 7);
    const var3 = field_6316.field_1636 + (var1 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var2 * MapConstants.field_1418;
    field_6320.field_1638[2] = var3 * MapConstants.field_1418;
    const var4 = arg0.method_686();
    const var5 = arg0.method_142();
    const var6 = field_6314.field_2485.method_3633(field_6320);
    if (var6 || field_6314.field_2774.method_2399().field_2466) {
        field_6314.field_2485.method_3634(CoordFine(field_6320), var5, var4);
    }
};
// 855 obf: bootstrap.ob._flt._bdo
class_98.field_2603.handler = ServerProt.field_2603.handler;

// 855 obf: bootstrap.zs._flu._bdo
ServerProt.field_2604.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.method_679();
    const var3 = field_6316.x + ((var2 >> 4) & 7);
    const var4 = field_6316.field_1636 + (var2 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var3 * MapConstants.field_1418;
    field_6320.field_1638[2] = var4 * MapConstants.field_1418;
    field_6314.field_2485.method_3635(CoordFine(field_6320), var1);
};
// 855 obf: bootstrap.ob._flu._bdo
class_98.field_2604.handler = ServerProt.field_2604.handler;

// 855 obf: bootstrap.zs._flz._bdo
ServerProt.field_2607.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_679();
    const var2 = field_6316.x + ((var1 >> 4) & 7);
    const var3 = field_6316.field_1636 + (var1 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var2 * MapConstants.field_1418;
    field_6320.field_1638[2] = var3 * MapConstants.field_1418;
    const var4 = arg0.method_688();
    const var5 = arg0.method_687();
    const var6 = arg0.method_686();
    const var7 = field_6314.method_1149().method_1153();
    if (var5 !== var7) {
        const var8 = field_6314.field_2485.method_3633(field_6320);
        if (var8 || field_6314.field_2774.method_2399().field_2466) {
            field_6314.field_2485.method_3634(CoordFine(field_6320), var4, var6);
        }
    }
};
// 855 obf: bootstrap.ob._flz._bdo
class_98.field_2607.handler = ServerProt.field_2607.handler;

// 855 obf: bootstrap.zs._fma._bdo
ServerProt.field_2608.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_6316.x + ((var1 >> 4) & 7);
    const var3 = field_6316.field_1636 + (var1 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var2 * MapConstants.field_1418;
    field_6320.field_1638[2] = var3 * MapConstants.field_1418;
    const var4 = arg0.method_142();
    const var5 = arg0.method_142();
    const var6 = arg0.method_142();
    const var7 = field_6314.method_1149().method_1153();
    field_6314.field_2485.method_3636(CoordFine(field_6320), var4, var5, var6);
};
// 855 obf: bootstrap.ob._fma._bdo
class_98.field_2608.handler = ServerProt.field_2608.handler;

// 855 obf: bootstrap.zs._fmc._bdo
ServerProt.field_2609.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_142();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_142();
    const var9 = field_6316.x + ((var1 >> 4) & 7);
    const var10 = field_6316.field_1636 + (var1 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var9 * MapConstants.field_1418;
    field_6320.field_1638[2] = var10 * MapConstants.field_1418;
    const var11 = field_6314.field_2485.method_3633(field_6320);
    if (var11) {
        const var12 = field_6314.sceneManager.method_1323();
        field_6319[0] = field_6320.field_1638[0];
        field_6319[2] = field_6320.field_1638[2];
        field_6319[1] = (
            (
                var12 as typeof var12 & {
                    method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1330() as ({ method_1974: unknown } | { method_1331: unknown }) & {
                method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1331(field_6320.level, field_6319[0], field_6319[2], true);
        (
            SoundSystem.method_1685 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1941: number; maxDistance: number },
                arg7: typeof field_6319,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1685>) &
                typeof SoundSystem.method_1685
        )(
            SoundType.field_1676,
            var2,
            var5,
            var7,
            SubBussType.field_1711,
            SoundShape.field_1696,
            {
                field_1941: 1,
                maxDistance: var4
            },
            field_6319,
            0,
            var8,
            var6
        );
    }
};
// 855 obf: bootstrap.ob._fmc._bdo
class_98.field_2609.handler = ServerProt.field_2609.handler;

// 855 obf: bootstrap.ob._mnw._bdo
class_98.field_3664.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_142();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_142();
    const var9 = arg0.g1() === 1;
    const var10 = field_6316.x + ((var1 >> 4) & 7);
    const var11 = field_6316.field_1636 + (var1 & 7);
    field_6320.level = field_6316.level;
    field_6320.field_1638[0] = var10 * MapConstants.field_1418;
    field_6320.field_1638[2] = var11 * MapConstants.field_1418;
    const var12 = field_6314.field_2485.method_3633(field_6320);
    if (var12) {
        const var13 = field_6314.sceneManager.method_1323();
        field_6319[0] = field_6320.field_1638[0];
        field_6319[2] = field_6320.field_1638[2];
        field_6319[1] = (
            (
                var13 as typeof var13 & {
                    method_1330: () => { method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1330() as ({ method_1974: unknown } | { method_1331: unknown }) & {
                method_1331: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1331(field_6320.level, field_6319[0], field_6319[2], true);
        const var14 = var9 ? SubBussType.field_1713 : SubBussType.field_1711;
        (
            SoundSystem.method_1685 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1941: number; maxDistance: number },
                arg7: typeof field_6319,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1685>) &
                typeof SoundSystem.method_1685
        )(
            SoundType.field_1676,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1696,
            {
                field_1941: 1,
                maxDistance: var4
            },
            field_6319,
            0,
            var8,
            var6
        );
    }
};
