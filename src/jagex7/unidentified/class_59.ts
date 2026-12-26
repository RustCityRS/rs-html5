import type { NPCEntity } from '../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { LocShape } from '../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_110 } from './class_110';
import { class_69 } from './class_69';

// 783 obf: bootstrap.bqx.b
let method_4643: (arg0: {
    // 783 obf: bootstrap._los
    method_2067: () => void;
}) => void;
// 783 obf: bootstrap.bqx.a
let method_4644: (arg0: {
    // 783 obf: bootstrap._los
    method_2067: () => void;
}) => void;

// 783 obf: bootstrap.bqx.d
let field_5812: {
    // 783 obf: bootstrap._cpq
    field_3233: { addRequest: (arg0: unknown) => void };
    // 783 obf: bootstrap._cmu
    field_1691: typeof MainLogicManager;
    // 783 obf: bootstrap._cmc
    field_3234: {
        add: (arg0: {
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
        }) => void;
    };
    // 783 obf: bootstrap._cjz
    sceneManager: { method_1745: () => { method_1671: () => { method_1672: unknown } } };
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
        method_2893: (arg0: {
            field_3235: number;
            field_2260: unknown;
            field_3242: number;
            field_3243: number;
            field_3247: unknown;
            level: unknown;
            field_1387: number;
            field_3248: boolean;
            entity: { method_1628: unknown };
            slotID: unknown;
        }) => void;
    };
    // 783 obf: bootstrap._od
    field_2701: {
        method_2343: (arg0: number) => NPCEntity | undefined;
        method_2280: (arg0: (arg0: { method_2067: () => unknown }) => void) => void;
    };
    // 783 obf: bootstrap._clx
    field_2702: {
        method_1748: (arg0: number) => PlayerEntity | undefined;
        method_2289: (arg0: (arg0: { method_2067: () => unknown }) => void) => void;
    };
};

// 783 obf: bootstrap.bqx.e
// 783 obf: bootstrap.bqx
export class class_59 {
    private constructor() {}

    // 783 obf: bootstrap.bqx._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cpq
        field_3233: { addRequest: (arg0: unknown) => void };
        // 783 obf: bootstrap._cmu
        field_1691: typeof MainLogicManager;
        // 783 obf: bootstrap._cmc
        field_3234: {
            add: (arg0: {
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
            }) => void;
        };
        // 783 obf: bootstrap._cjz
        sceneManager: { method_1745: () => { method_1671: () => { method_1672: unknown } } };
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
            method_2893: (arg0: {
                field_3235: number;
                field_2260: unknown;
                field_3242: number;
                field_3243: number;
                field_3247: unknown;
                level: unknown;
                field_1387: number;
                field_3248: boolean;
                entity: { method_1628: unknown };
                slotID: unknown;
            }) => void;
        };
        // 783 obf: bootstrap._od
        field_2701: {
            method_2343: (arg0: number) => NPCEntity | undefined;
            method_2280: (arg0: (arg0: { method_2067: () => unknown }) => void) => void;
        };
        // 783 obf: bootstrap._clx
        field_2702: {
            method_1748: (arg0: number) => PlayerEntity | undefined;
            method_2289: (arg0: (arg0: { method_2067: () => unknown }) => void) => void;
        };
    }): void {
        field_5812 = arg0;
    }

    // 783 obf: bootstrap.bqx.c
    static readonly #field_5814 = CoordFine();
}

// 783 obf: bootstrap.gn._fhc._bdr
class_110.field_2130.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_525();
    const var3 = arg0.method_500();
    const var4 = arg0.method_527();
    const var5 = (var4 >> 28) & 3;
    const var6 = (var4 >> 14) & 16383;
    const var7 = var4 & 16383;
    const var8 = var3 & 3;
    const var9 = var3 >> 2;
    const var10 = LocShape.method_2082(var9);
    const var11 = new class_69({
        field_2347: var6,
        field_2348: var7,
        level: var5,
        angle: var8,
        field_2308: var9,
        field_3231: var10,
        seq: var2,
        field_3232: var1
    });
    field_5812.field_3233.addRequest(var11);
};

// 783 obf: bootstrap.gn._fhf._bdr
class_110.field_2132.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_508();
    const var2 = arg0.method_171();
    const var3 = arg0.method_188();
    let var4 = arg0.method_507();
    const var5 = arg0.method_509();
    const var6 = arg0.method_509();
    let var7 = arg0.method_499() * 4;
    const var8 = arg0.method_510();
    let var9 = arg0.method_189();
    const var10 = arg0.method_508();
    const var11 = arg0.g1();
    let var12 = arg0.method_503();
    let var13 = arg0.method_499();
    let var14 = arg0.method_500();
    if (var14 === 255) {
        var14 = -1;
    }
    const var15 = (var11 & 1) !== 0;
    const var16 = (var11 & 2) !== 0;
    const var17 = var16 ? var11 >> 2 : -1;
    if (!var16) {
        var13 *= 4;
    }
    const var18 = field_5812.field_1691.method_1702();
    let var19 = var5 - var18.x * 2;
    let var20 = var2 - var18.field_1784 * 2;
    var9 += var5;
    var12 += var2;
    var19 = (var19 * MapConstants.field_1586) / 2;
    var20 = (var20 * MapConstants.field_1586) / 2;
    var9 = (var9 * MapConstants.field_1586) / 2;
    var12 = (var12 * MapConstants.field_1586) / 2;
    var13 *= 4;
    var7 *= 4;
    var4 *= 4;
    field_5812.field_3234.add({
        field_3235: var6,
        field_963: var1,
        field_962: var10,
        field_3236: var8,
        field_3237: var3,
        field_3238: var15,
        field_3239: var13,
        field_3240: var7,
        field_3241: var17,
        field_3242: var19,
        field_3243: var20,
        field_3244: var9,
        field_3245: var12,
        field_3246: var4,
        field_1387: var14
    });
};

// 783 obf: bootstrap.gn._fhe._bdr
class_110.field_2131.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_171();
    let var2 = arg0.method_171();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_527();
    const var4 = arg0.g1();
    let var5 = arg0.method_507();
    const var6 = arg0.method_498();
    const var7 = ((var4 & 7) * Math.PI) / 4;
    const var8 = ((var4 >> 7) & 1) === 1;
    if (var3 >> 30 !== 0) {
        const var9 = (var3 >> 28) & 3;
        const var10 = ((var3 >> 14) & 16383) * MapConstants.field_1586 + MapConstants.field_1601;
        const var11 = (var3 & 16383) * MapConstants.field_1586 + MapConstants.field_1601;
        var5 += (
            field_5812.sceneManager.method_1745().method_1671().method_1672 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var2 === -1) {
            field_5812.field_3000.method_2892(var10, var11);
        } else {
            field_5812.field_3000.add({
                field_3235: var2,
                field_2260: var1,
                field_3242: var10,
                field_3243: var11,
                field_3247: var5,
                level: var9,
                field_1387: var7,
                field_3248: var8,
                entity: null
            });
        }
    } else {
        const var12 = var3 >> 29 !== 0;
        let var13: {
            // 783 obf: bootstrap._fqj
            method_1628: () => unknown;
        };
        if (var12) {
            var13 = field_5812.field_2701.method_2343(var3 & 65535) as {
                // 783 obf: bootstrap._fqj
                method_1628: () => unknown;
            };
        } else {
            var13 = field_5812.field_2702.method_1748(var3 & 65535) as {
                // 783 obf: bootstrap._fqj
                method_1628: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_5812.field_3000.method_2893({
                field_3235: var2,
                field_2260: var1,
                field_3242: 0,
                field_3243: 0,
                field_3247: var5,
                level: var13.method_1628(),
                field_1387: var7,
                field_3248: var8,
                entity: var13,
                slotID: var6
            });
        }
    }
};

// 783 obf: bootstrap.gn._fhb._bdr
class_110.field_2129.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_171();
    const var2 = arg0.method_499();
    const var3 = new Array<unknown>(MoveSpeed.field_1743);
    for (let var4 = 0; var4 < MoveSpeed.field_1743; var4++) {
        var3[var4] = arg0.method_525();
    }
    const var5 = field_5812.field_2701.method_2343(var1);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_2427: (arg0: unknown[], arg1: unknown) => void }).method_2427(var3, var2);
    }
};

// 783 obf: bootstrap.gn._feu._bdr
class_110.field_2089.method_1925 = (arg0, arg1): void => {
    field_5812.field_2702.method_2289(method_4643);
    field_5812.field_2701.method_2280(method_4644);
};

// 783 obf: bootstrap.bqx.b
method_4643 = (arg0): void => {
    arg0.method_2067();
};

// 783 obf: bootstrap.bqx.a
method_4644 = (arg0): void => {
    arg0.method_2067();
};
