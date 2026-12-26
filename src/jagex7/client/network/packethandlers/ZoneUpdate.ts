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
import { class_66 } from '../../../unidentified/class_66';
import { class_37 } from '../../../unidentified/class_37';
import { class_95 } from '../../../unidentified/class_95';

// 831 obf: bootstrap.ru.e
let field_6038: {
    // 831 obf: bootstrap._coy
    field_2255: {
        method_1897: () => { field_1989: number; x: number } | { x: number; field_1989: number };
        method_2671: () => { field_3142: unknown };
    };
    // 831 obf: bootstrap._crv
    field_2377: {
        method_2675: (arg0: CoordFine, arg1: CoordFine) => void;
        method_2673: (arg0: CoordFine) => unknown;
        method_2773: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_2774: (arg0: CoordFine, arg1: unknown) => void;
        method_2480: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
    };
    // 831 obf: bootstrap._clu
    sceneManager: {
        method_1811: () =>
            | { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } }
            | { method_1679: () => { method_1680: unknown } }
            | { method_1681: () => { method_2776: unknown } }
            | { method_1681: () => { method_1682: unknown } };
    };
    // 831 obf: bootstrap._crw
    field_2411: { addRequest: (arg0: unknown) => void };
    // 831 obf: bootstrap._cpq
    interfaceManager: { method_2777: () => void };
    // 831 obf: bootstrap._bxs
    field_2119: typeof GameStateManager;
    // 831 obf: bootstrap._coc
    field_2412: {
        add: (
            arg0:
                | {
                      field_2413: unknown;
                      field_1099: unknown;
                      field_1101: unknown;
                      field_2414: number;
                      field_2415: unknown;
                      field_2416: boolean;
                      field_2417: number;
                      field_2418: number;
                      field_2419: number;
                      field_2420: number;
                      field_2421: number;
                      field_2422: number;
                      field_2423: number;
                      field_2424: number;
                      field_1499: number;
                  }
                | {
                      field_2413: unknown;
                      field_1099: unknown;
                      field_1101: unknown;
                      field_2414: unknown;
                      field_2415: unknown;
                      field_2416: boolean;
                      field_2417: number;
                      field_2418: number;
                      field_2419: number;
                      field_2420: number;
                      field_2421: number;
                      field_2422: number;
                      field_2423: number;
                      field_2424: number;
                      field_1499: number;
                  }
        ) => void;
    };
    // 831 obf: bootstrap._coe
    field_2328: {
        method_1959: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_2413: number;
            field_1815: unknown;
            field_2420: number;
            field_2421: number;
            field_2425: unknown;
            level: number;
            field_1499: number;
            field_2426: boolean;
            entity: null;
        }) => void;
    };

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1734: () => unknown };
};
// 831 obf: bootstrap.ru.g
const field_6039 = false;
// 831 obf: bootstrap.ru.j
const field_6040 = new CoordGrid();
// 831 obf: bootstrap.ru.d
let field_6041 = CoordFine();
// 831 obf: bootstrap.ru.i
const field_6042 = CoordFine();
// 831 obf: bootstrap.ru.b
const field_6043 = vec3.create();
// 831 obf: bootstrap.ru.h
const field_6044 = CoordFine();

// 831 obf: bootstrap.ru.c
// 831 obf: bootstrap.ru
export class ZoneUpdate {
    private constructor() {}

    // 831 obf: bootstrap.ru._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._coy
        field_2255: {
            method_1897: () => { field_1989: number; x: number } | { x: number; field_1989: number };
            method_2671: () => { field_3142: unknown };
        };
        // 831 obf: bootstrap._crv
        field_2377: {
            method_2675: (arg0: CoordFine, arg1: CoordFine) => void;
            method_2673: (arg0: CoordFine) => unknown;
            method_2773: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_2774: (arg0: CoordFine, arg1: unknown) => void;
            method_2480: (arg0: CoordFine, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        };
        // 831 obf: bootstrap._clu
        sceneManager: {
            method_1811: () =>
                | { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } }
                | { method_1679: () => { method_1680: unknown } }
                | { method_1681: () => { method_2776: unknown } }
                | { method_1681: () => { method_1682: unknown } };
        };
        // 831 obf: bootstrap._crw
        field_2411: { addRequest: (arg0: unknown) => void };
        // 831 obf: bootstrap._cpq
        interfaceManager: { method_2777: () => void };
        // 831 obf: bootstrap._bxs
        field_2119: typeof GameStateManager;
        // 831 obf: bootstrap._coc
        field_2412: {
            add: (
                arg0:
                    | {
                          field_2413: unknown;
                          field_1099: unknown;
                          field_1101: unknown;
                          field_2414: number;
                          field_2415: unknown;
                          field_2416: boolean;
                          field_2417: number;
                          field_2418: number;
                          field_2419: number;
                          field_2420: number;
                          field_2421: number;
                          field_2422: number;
                          field_2423: number;
                          field_2424: number;
                          field_1499: number;
                      }
                    | {
                          field_2413: unknown;
                          field_1099: unknown;
                          field_1101: unknown;
                          field_2414: unknown;
                          field_2415: unknown;
                          field_2416: boolean;
                          field_2417: number;
                          field_2418: number;
                          field_2419: number;
                          field_2420: number;
                          field_2421: number;
                          field_2422: number;
                          field_2423: number;
                          field_2424: number;
                          field_1499: number;
                      }
            ) => void;
        };
        // 831 obf: bootstrap._coe
        field_2328: {
            method_1959: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_2413: number;
                field_1815: unknown;
                field_2420: number;
                field_2421: number;
                field_2425: unknown;
                level: number;
                field_1499: number;
                field_2426: boolean;
                entity: null;
            }) => void;
        };

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1734: () => unknown };
    }): void {
        field_6038 = arg0;
    }

    // 831 obf: bootstrap.ru._hza
    static method_2778(): number {
        return field_6040.level;
    }
}

// 831 obf: bootstrap.cbl._fpd._bel
ServerProt.field_205.handler = (arg0: Packet, arg1): void => {
    const var1 = field_6038.field_2255.method_1897();
    field_6040.field_1989 = arg0.method_261() * MapConstants.field_911 + var1.field_1989;
    field_6040.level = arg0.method_257();
    field_6040.x = arg0.method_225() * MapConstants.field_911 + var1.x;
};

// 831 obf: bootstrap.cbl._fpf._bel
ServerProt.field_206.handler = (arg0: Packet, arg1) => {
    const var1 = field_6038.field_2255.method_1897();
    field_6040.field_1989 = arg0.method_225() * MapConstants.field_911 + var1.field_1989;
    field_6040.level = arg0.method_257();
    field_6040.x = arg0.method_261() * MapConstants.field_911 + var1.x;
    field_6041 = field_6040.method_1683(false)!;
    field_6042.level = field_6041.level;
    field_6042.field_1920[0] = field_6041.field_1920[0] + MapConstants.field_911 * MapConstants.field_912;
    field_6042.field_1920[2] = field_6041.field_1920[2] + MapConstants.field_911 * MapConstants.field_912;
    field_6038.field_2377.method_2675(field_6041, field_6042);
    const var2 = field_6038.sceneManager.method_1811();
    const var3 = Math.floor(field_6040.x / MapConstants.field_923);
    const var4 = Math.floor(field_6040.field_1989 / MapConstants.field_923);
    const var5 = (var2 as typeof var2 & { method_2425: (arg0: number, arg1: number) => unknown }).method_2425(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_6040.x % MapConstants.field_923;
    const var7 = field_6040.field_1989 % MapConstants.field_923;
    const var8 = (var5 as typeof var5 & { method_2775: (arg0: number, arg1: number) => LocationContainer }).method_2775(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_2779();
    field_6042.field_1920[0] %= var9;
    field_6042.field_1920[2] %= var9;
    field_6041.field_1920[0] %= var9;
    field_6041.field_1920[2] %= var9;
    var8.method_2780(field_6041, field_6042);
};

// 831 obf: bootstrap.cbl._fph._bel
ServerProt.field_207.handler = (arg0: Packet, arg1: number): void => {
    const var1 = field_6038.field_2255.method_1897();
    field_6040.level = arg0.method_257();
    field_6040.x = arg0.method_262() * MapConstants.field_911 + var1.x;
    field_6040.field_1989 = arg0.method_260() * MapConstants.field_911 + var1.field_1989;
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_37.field_285[var2];
        if (var3 === undefined) {
            throw new Error('245 ' + var2);
        }
        if (var3.handler === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_106);
        } else {
            var3.handler(arg0, var3.field_106);
        }
    }
};

// 831 obf: bootstrap.cbl._fpj._bel
ServerProt.field_208.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g1();
    const var3 = var2 & 3;
    const var4 = var2 >> 2;
    const var5 = LocShape.getLayer(var4);
    const var6 = arg0.method_259();
    const var7 = field_6040.x + ((var6 >> 4) & 7);
    const var8 = field_6040.field_1989 + (var6 & 7);
    const var9 = new class_66({
        field_2378: var1,
        field_2379: var7,
        field_2380: var8,
        level: field_6040.level,
        angle: var3,
        field_2381: var4,
        field_2382: var5
    });
    field_6038.field_2411.addRequest(var9);
    field_6038.interfaceManager.method_2777();
};
// 831 obf: bootstrap.blm._fpj._bel
class_37.field_208.handler = ServerProt.field_208.handler;

// 831 obf: bootstrap.cbl._fpl._bel
ServerProt.field_210.handler = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.method_258();
    const var5 = var4 & 3;
    let var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = arg0.method_258();
    const var9 = field_6040.x + ((var8 >> 4) & 7);
    const var10 = field_6040.field_1989 + (var8 & 7);
    const var11 = arg0.method_258();
    const var12 = arg0.method_286();
    if (var6 === LocShape.field_2409) {
        var6 = LocShape.field_2408;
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
                var1[var17] = arg0.method_226();
            }
        }
        if ((var11 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_226();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_95({
                field_3326: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_66({
        field_2378: var12,
        field_2379: var9,
        field_2380: var10,
        level: field_6040.level,
        angle: var5,
        field_2381: var6,
        field_2382: var7,
        field_2383: var13
    });
    field_6038.field_2411.addRequest(var20);
};
// 831 obf: bootstrap.blm._fpl._bel
class_37.field_210.handler = ServerProt.field_210.handler;

// 831 obf: bootstrap.cbl._fpk._bel
ServerProt.field_209.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_259();
    const var2 = field_6040.x + ((var1 >> 4) & 7);
    const var3 = field_6040.field_1989 + (var1 & 7);
    const var4 = arg0.g1();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.getLayer(var6);
    const var8 = new class_66({
        field_2378: -1,
        field_2379: var2,
        field_2380: var3,
        level: field_6040.level,
        angle: var5,
        field_2381: var6,
        field_2382: var7
    });
    field_6038.field_2411.addRequest(var8);
    field_6038.interfaceManager.method_2777();
};
// 831 obf: bootstrap.blm._fpk._bel
class_37.field_209.handler = ServerProt.field_209.handler;

// 831 obf: bootstrap.cbl._fpm._bel
ServerProt.field_211.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_6040.x + ((var1 >> 4) & 7);
    const var3 = field_6040.field_1989 + (var1 & 7);
    const var4 = arg0.method_285();
    const var5 = arg0.method_258();
    const var6 = arg0.g1();
    const var7 = var6 & 3;
    const var8 = var6 >> 2;
    const var9 = LocShape.getLayer(var8);
    const var10 = new class_66({
        field_2379: var2,
        field_2380: var3,
        level: field_6040.level,
        angle: var7,
        field_2381: var8,
        field_2382: var9,
        seq: var4,
        field_2384: var5
    });
    field_6038.field_2411.addRequest(var10);
};
// 831 obf: bootstrap.blm._fpm._bel
class_37.field_211.handler = ServerProt.field_211.handler;

// 831 obf: bootstrap.cbl._fpq._bel
ServerProt.field_214.handler = (arg0, arg1): void => {
    const var1 = field_6038.field_2119.method_1607();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_6040.x + ((var2 >> 3) & 7);
    let var5 = field_6040.field_1989 + (var2 & 7);
    let var6 = var4 + arg0.method_225();
    let var7 = var5 + arg0.method_225();
    const var8 = arg0.method_227();
    const var9 = arg0.method_226();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_226();
    const var13 = arg0.method_226();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_226();
    arg0.method_226();
    var4 = (var4 + 0.5) * MapConstants.field_912;
    var5 = (var5 + 0.5) * MapConstants.field_912;
    var6 = (var6 + 0.5) * MapConstants.field_912;
    var7 = (var7 + 0.5) * MapConstants.field_912;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_6038.field_2412.add({
        field_2413: var9,
        field_1099: var12 + var1,
        field_1101: var13 + var1,
        field_2414: 0,
        field_2415: var8,
        field_2416: var3,
        field_2417: var10,
        field_2418: var11,
        field_2419: -1,
        field_2420: var4,
        field_2421: var5,
        field_2422: var6,
        field_2423: var7,
        field_2424: var15,
        field_1499: var14
    });
};
// 831 obf: bootstrap.blm._fpq._bel
class_37.field_214.handler = ServerProt.field_214.handler;

// 831 obf: bootstrap.cbl._fpy._bel
ServerProt.field_219.handler = (arg0, arg1): void => {
    const var1 = field_6038.field_2119.method_1607();
    const var2 = arg0.g1();
    let var3 = field_6040.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_6040.field_1989 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_225();
    let var10 = var4 + arg0.method_225();
    const var11 = arg0.method_227();
    const var12 = arg0.method_227();
    const var13 = arg0.method_226();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_226();
    const var17 = arg0.method_226();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_226();
    arg0.method_226();
    var3 = (var3 * MapConstants.field_912) / 2;
    var4 = (var4 * MapConstants.field_912) / 2;
    var9 = (var9 * MapConstants.field_912) / 2;
    var10 = (var10 * MapConstants.field_912) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_6038.field_2412.add({
        field_2413: var13,
        field_1099: var16 + var1,
        field_1101: var17 + var1,
        field_2414: var11,
        field_2415: var12,
        field_2416: var6,
        field_2417: var14,
        field_2418: var15,
        field_2419: var8,
        field_2420: var3,
        field_2421: var4,
        field_2422: var9,
        field_2423: var10,
        field_2424: var19,
        field_1499: var18
    });
};
// 831 obf: bootstrap.blm._fpy._bel
class_37.field_219.handler = ServerProt.field_219.handler;

// 831 obf: bootstrap.cbl._fpr._bel
ServerProt.field_215.handler = (arg0, arg1): void => {
    const var1 = field_6038.field_2119.method_1607();
    const var2 = arg0.g1();
    const var3 = field_6040.x + ((var2 >> 4) & 7);
    const var4 = field_6040.field_1989 + (var2 & 7);
    let var5 = arg0.method_226();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_226();
    const var7 = arg0.method_226();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_227();
    const var9 = (var3 + 0.5) * MapConstants.field_912;
    const var10 = (var4 + 0.5) * MapConstants.field_912;
    const var11 =
        (
            (
                field_6038.sceneManager.method_1811() as (
                    | { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } }
                    | { method_1679: () => { method_1680: unknown } }
                    | { method_1681: () => { method_2776: unknown } }
                    | { method_1681: () => { method_1682: unknown } }
                ) & { method_1679: () => { method_1680: (arg0: number, arg1: number) => unknown } }
            ).method_1679().method_1680 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_6040.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_6038.sceneManager.method_1811() as (
                | { method_2425: (arg0: number, arg1: number) => { method_2775: unknown } }
                | { method_1679: () => { method_1680: unknown } }
                | { method_1681: () => { method_2776: unknown } }
                | { method_1681: () => { method_1682: unknown } }
            ) & { method_1681: () => { method_2776: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1681() as ({ method_2776: unknown } | { method_1682: unknown }) & {
            method_2776: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_2776(field_6040.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_6038.field_2328.method_1959(var9, var10);
    } else {
        field_6038.field_2328.add({
            field_2413: var5,
            field_1815: var7,
            field_2420: var9,
            field_2421: var10,
            field_2425: var6,
            level: field_6040.level + var11,
            field_1499: var8,
            field_2426: false,
            entity: null
        });
    }
};
// 831 obf: bootstrap.blm._fpr._bel
class_37.field_215.handler = ServerProt.field_215.handler;

// 831 obf: bootstrap.cbl._fpn._bel
ServerProt.field_212.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_267();
    const var2 = arg0.method_268();
    const var3 = arg0.method_257();
    const var4 = field_6040.x + ((var3 >> 4) & 7);
    const var5 = field_6040.field_1989 + (var3 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var4 * MapConstants.field_912;
    field_6044.field_1920[2] = var5 * MapConstants.field_912;
    const var6 = field_6038.field_2377.method_2673(field_6044);
    if (var6 || field_6038.field_2255.method_2671().field_3142) {
        field_6038.field_2377.method_2773(CoordFine(field_6044), var1, var2);
    }
};
// 831 obf: bootstrap.blm._fpn._bel
class_37.field_212.handler = ServerProt.field_212.handler;

// 831 obf: bootstrap.cbl._fpo._bel
ServerProt.field_213.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_268();
    const var2 = arg0.method_259();
    const var3 = field_6040.x + ((var2 >> 4) & 7);
    const var4 = field_6040.field_1989 + (var2 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var3 * MapConstants.field_912;
    field_6044.field_1920[2] = var4 * MapConstants.field_912;
    field_6038.field_2377.method_2774(CoordFine(field_6044), var1);
};
// 831 obf: bootstrap.blm._fpo._bel
class_37.field_213.handler = ServerProt.field_213.handler;

// 831 obf: bootstrap.cbl._fpt._bel
ServerProt.field_216.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_258();
    const var2 = field_6040.x + ((var1 >> 4) & 7);
    const var3 = field_6040.field_1989 + (var1 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var2 * MapConstants.field_912;
    field_6044.field_1920[2] = var3 * MapConstants.field_912;
    const var4 = arg0.method_266();
    const var5 = arg0.method_267();
    const var6 = arg0.method_226();
    const var7 = field_6038.method_1810().method_1734();
    if (var6 !== var7) {
        const var8 = field_6038.field_2377.method_2673(field_6044);
        if (var8 || field_6038.field_2255.method_2671().field_3142) {
            field_6038.field_2377.method_2773(CoordFine(field_6044), var5, var4);
        }
    }
};
// 831 obf: bootstrap.blm._fpt._bel
class_37.field_216.handler = ServerProt.field_216.handler;

// 831 obf: bootstrap.cbl._fpu._bel
ServerProt.field_217.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_6040.x + ((var1 >> 4) & 7);
    const var3 = field_6040.field_1989 + (var1 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var2 * MapConstants.field_912;
    field_6044.field_1920[2] = var3 * MapConstants.field_912;
    const var4 = arg0.method_226();
    const var5 = arg0.method_226();
    const var6 = arg0.method_226();
    const var7 = field_6038.method_1810().method_1734();
    field_6038.field_2377.method_2480(CoordFine(field_6044), var4, var5, var6);
};
// 831 obf: bootstrap.blm._fpu._bel
class_37.field_217.handler = ServerProt.field_217.handler;

// 831 obf: bootstrap.cbl._fpw._bel
ServerProt.field_218.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_226();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_226();
    const var9 = field_6040.x + ((var1 >> 4) & 7);
    const var10 = field_6040.field_1989 + (var1 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var9 * MapConstants.field_912;
    field_6044.field_1920[2] = var10 * MapConstants.field_912;
    const var11 = field_6038.field_2377.method_2673(field_6044);
    if (var11) {
        const var12 = field_6038.sceneManager.method_1811();
        field_6043[0] = field_6044.field_1920[0];
        field_6043[2] = field_6044.field_1920[2];
        field_6043[1] = (
            (
                var12 as typeof var12 & {
                    method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1681() as ({ method_2776: unknown } | { method_1682: unknown }) & {
                method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1682(field_6044.level, field_6043[0], field_6043[2], true);
        (
            SoundSystem.method_1479 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1759: number; maxDistance: number },
                arg7: typeof field_6043,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1479>) &
                typeof SoundSystem.method_1479
        )(
            SoundType.field_1693,
            var2,
            var5,
            var7,
            SubBussType.field_1909,
            SoundShape.field_1851,
            {
                field_1759: 1,
                maxDistance: var4
            },
            field_6043,
            0,
            var8,
            var6
        );
    }
};
// 831 obf: bootstrap.blm._fpw._bel
class_37.field_218.handler = ServerProt.field_218.handler;

// 831 obf: bootstrap.blm._moy._bel
class_37.field_3325.handler = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_226();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_226();
    const var9 = arg0.g1() === 1;
    const var10 = field_6040.x + ((var1 >> 4) & 7);
    const var11 = field_6040.field_1989 + (var1 & 7);
    field_6044.level = field_6040.level;
    field_6044.field_1920[0] = var10 * MapConstants.field_912;
    field_6044.field_1920[2] = var11 * MapConstants.field_912;
    const var12 = field_6038.field_2377.method_2673(field_6044);
    if (var12) {
        const var13 = field_6038.sceneManager.method_1811();
        field_6043[0] = field_6044.field_1920[0];
        field_6043[2] = field_6044.field_1920[2];
        field_6043[1] = (
            (
                var13 as typeof var13 & {
                    method_1681: () => { method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1681() as ({ method_2776: unknown } | { method_1682: unknown }) & {
                method_1682: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1682(field_6044.level, field_6043[0], field_6043[2], true);
        const var14 = var9 ? SubBussType.field_1911 : SubBussType.field_1909;
        (
            SoundSystem.method_1479 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1759: number; maxDistance: number },
                arg7: typeof field_6043,
                arg8: number,
                arg9: typeof var8,
                arg10: number
            ) => ReturnType<typeof SoundSystem.method_1479>) &
                typeof SoundSystem.method_1479
        )(
            SoundType.field_1693,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1851,
            {
                field_1759: 1,
                maxDistance: var4
            },
            field_6043,
            0,
            var8,
            var6
        );
    }
};
