import type { NPCEntity } from '../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { LocShape } from '../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';
import { ServerProt } from '../game/runetek5/network/protocol/ServerProt';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_66 } from './class_66';

// 831 obf: bootstrap.ed.b
let method_4675: (arg0: {
    // 831 obf: bootstrap._mfk
    method_1531: () => void;
}) => void;
// 831 obf: bootstrap.ed.a
let method_4676: (arg0: {
    // 831 obf: bootstrap._mfk
    method_1531: () => void;
}) => void;

// 831 obf: bootstrap.ed.c
let field_5579: {
    // 831 obf: bootstrap._crw
    field_2411: { addRequest: (arg0: unknown) => void };
    // 831 obf: bootstrap._coy
    field_2255: typeof MainLogicManager;
    // 831 obf: bootstrap._coc
    field_2412: {
        add: (arg0: {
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
        }) => void;
    };
    // 831 obf: bootstrap._clu
    sceneManager: { method_1811: () => { method_1681: () => { method_1682: unknown } } };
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
        method_1960: (arg0: {
            field_2413: number;
            field_1815: unknown;
            field_2420: number;
            field_2421: number;
            field_2425: unknown;
            level: unknown;
            field_1499: number;
            field_2426: boolean;
            entity: { method_1637: unknown };
            slotID: unknown;
        }) => void;
    };
    // 831 obf: bootstrap._om
    field_2177: {
        method_1699: (arg0: number) => NPCEntity | undefined;
        method_1961: (arg0: (arg0: { method_1531: () => unknown }) => void) => void;
    };
    // 831 obf: bootstrap._cnv
    field_2178: {
        method_1690: (arg0: number) => PlayerEntity | undefined;
        method_1899: (arg0: (arg0: { method_1531: () => unknown }) => void) => void;
    };
};

// 831 obf: bootstrap.ed.e
// 831 obf: bootstrap.ed
export class class_84 {
    private constructor() {}

    // 831 obf: bootstrap.ed._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._crw
        field_2411: { addRequest: (arg0: unknown) => void };
        // 831 obf: bootstrap._coy
        field_2255: typeof MainLogicManager;
        // 831 obf: bootstrap._coc
        field_2412: {
            add: (arg0: {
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
            }) => void;
        };
        // 831 obf: bootstrap._clu
        sceneManager: { method_1811: () => { method_1681: () => { method_1682: unknown } } };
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
            method_1960: (arg0: {
                field_2413: number;
                field_1815: unknown;
                field_2420: number;
                field_2421: number;
                field_2425: unknown;
                level: unknown;
                field_1499: number;
                field_2426: boolean;
                entity: { method_1637: unknown };
                slotID: unknown;
            }) => void;
        };
        // 831 obf: bootstrap._om
        field_2177: {
            method_1699: (arg0: number) => NPCEntity | undefined;
            method_1961: (arg0: (arg0: { method_1531: () => unknown }) => void) => void;
        };
        // 831 obf: bootstrap._cnv
        field_2178: {
            method_1690: (arg0: number) => PlayerEntity | undefined;
            method_1899: (arg0: (arg0: { method_1531: () => unknown }) => void) => void;
        };
    }): void {
        field_5579 = arg0;
    }

    // 831 obf: bootstrap.ed.d
    static readonly #field_5581 = CoordFine();
}

// 831 obf: bootstrap.cbl._fnd._bel
ServerProt.field_170.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_286();
    const var2 = arg0.g1();
    const var3 = arg0.method_259();
    const var4 = arg0.g4();
    const var5 = (var1 >> 28) & 3;
    const var6 = (var1 >> 14) & 16383;
    const var7 = var1 & 16383;
    const var8 = var2 & 3;
    const var9 = var2 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new class_66({
        field_2379: var6,
        field_2380: var7,
        level: var5,
        angle: var8,
        field_2381: var9,
        field_2382: var10,
        seq: var4,
        field_2384: var3
    });
    field_5579.field_2411.addRequest(var11);
};

// 831 obf: bootstrap.cbl._fnf._bel
ServerProt.field_172.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_271();
    const var2 = arg0.method_226();
    let var3 = arg0.g1();
    if (var3 === 255) {
        var3 = -1;
    }
    const var4 = arg0.method_258();
    const var5 = arg0.method_266();
    const var6 = arg0.method_267();
    let var7 = arg0.g1() * 4;
    const var8 = arg0.method_266();
    let var9 = arg0.method_257();
    const var10 = arg0.method_267();
    let var11 = arg0.method_261();
    let var12 = arg0.method_226();
    const var13 = arg0.method_270();
    let var14 = arg0.method_225();
    const var15 = (var4 & 1) !== 0;
    const var16 = (var4 & 2) !== 0;
    const var17 = var16 ? var4 >> 2 : -1;
    if (!var16) {
        var9 *= 4;
    }
    const var18 = field_5579.field_2255.method_1897();
    let var19 = var6 - var18.x * 2;
    let var20 = var10 - var18.field_1989 * 2;
    var14 += var6;
    var11 += var10;
    var19 = (var19 * MapConstants.field_912) / 2;
    var20 = (var20 * MapConstants.field_912) / 2;
    var14 = (var14 * MapConstants.field_912) / 2;
    var11 = (var11 * MapConstants.field_912) / 2;
    var9 *= 4;
    var7 *= 4;
    var12 *= 4;

    field_5579.field_2412.add({
        field_2413: var5,
        field_1099: var2,
        field_1101: var8,
        field_2414: var13,
        field_2415: var1,
        field_2416: var15,
        field_2417: var9,
        field_2418: var7,
        field_2419: var17,
        field_2420: var19,
        field_2421: var20,
        field_2422: var14,
        field_2423: var11,
        field_2424: var12,
        field_1499: var3
    });
};

// 831 obf: bootstrap.cbl._fne._bel
ServerProt.field_171.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_286();
    const var3 = arg0.method_267();
    const var4 = arg0.method_257();
    let var5 = arg0.method_268();
    let var6 = arg0.method_226();
    if (var6 === 65535) {
        var6 = -1;
    }
    const var7 = ((var1 & 7) * Math.PI) / 4;
    const var8 = ((var1 >> 7) & 1) === 1;
    if (var2 >> 30 !== 0) {
        const var9 = (var2 >> 28) & 3;
        const var10 = ((var2 >> 14) & 16383) * MapConstants.field_912 + MapConstants.field_927;
        const var11 = (var2 & 16383) * MapConstants.field_912 + MapConstants.field_927;
        var5 += (
            field_5579.sceneManager.method_1811().method_1681().method_1682 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var6 === -1) {
            field_5579.field_2328.method_1959(var10, var11);
        } else {
            field_5579.field_2328.add({
                field_2413: var6,
                field_1815: var3,
                field_2420: var10,
                field_2421: var11,
                field_2425: var5,
                level: var9,
                field_1499: var7,
                field_2426: var8,
                entity: null
            });
        }
    } else {
        const var12 = var2 >> 29 !== 0;
        let var13: {
            // 831 obf: bootstrap._fxc
            method_1637: () => unknown;
        };
        if (var12) {
            var13 = field_5579.field_2177.method_1699(var2 & 65535) as {
                // 831 obf: bootstrap._fxc
                method_1637: () => unknown;
            };
        } else {
            var13 = field_5579.field_2178.method_1690(var2 & 65535) as {
                // 831 obf: bootstrap._fxc
                method_1637: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_5579.field_2328.method_1960({
                field_2413: var6,
                field_1815: var3,
                field_2420: 0,
                field_2421: 0,
                field_2425: var5,
                level: var13.method_1637(),
                field_1499: var7,
                field_2426: var8,
                entity: var13,
                slotID: var4
            });
        }
    }
};

// 831 obf: bootstrap.cbl._fnb._bel
ServerProt.field_169.handler = (arg0: Packet, arg1): void => {
    const var1 = new Array<unknown>(MoveSpeed.field_103);
    for (let var2 = 0; var2 < MoveSpeed.field_103; var2++) {
        var1[var2] = arg0.method_286();
    }
    const var3 = arg0.method_266();
    const var4 = arg0.method_257();
    const var5 = field_5579.field_2177.method_1699(var3);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_1799: (arg0: unknown[], arg1: unknown) => void }).method_1799(var1, var4);
    }
};

// 831 obf: bootstrap.cbl._fkl._bel
ServerProt.field_128.handler = (arg0, arg1): void => {
    field_5579.field_2178.method_1899(method_4675);
    field_5579.field_2177.method_1961(method_4676);
};

// 831 obf: bootstrap.ed.b
method_4675 = (arg0): void => {
    arg0.method_1531();
};

// 831 obf: bootstrap.ed.a
method_4676 = (arg0): void => {
    arg0.method_1531();
};
