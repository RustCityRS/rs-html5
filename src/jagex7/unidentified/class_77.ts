import type { NPCEntity } from '../client/scene/entities/NPCEntity';
import type { PlayerEntity } from '../client/scene/entities/PlayerEntity';
import type { MainLogicManager } from '../client/logic/MainLogicManager';
import type { Packet } from '../bytepacking/Packet';
import { MapConstants } from '../constants/MapConstants';
import { LocShape } from '../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../game/shared/movement/CoordFine';
import { class_151 } from './class_151';
import { class_50 } from './class_50';

// 780 obf: bootstrap.btb.c
let method_4662: (arg0: {
    // 780 obf: bootstrap._lpj
    method_2951: () => void;
}) => void;
// 780 obf: bootstrap.btb.a
let method_4663: (arg0: {
    // 780 obf: bootstrap._lpj
    method_2951: () => void;
}) => void;

// 780 obf: bootstrap.btb.b
let field_5914: {
    // 780 obf: bootstrap._cpx
    field_1692: { addRequest: (arg0: unknown) => void };
    // 780 obf: bootstrap._cnh
    field_1689: typeof MainLogicManager;
    // 780 obf: bootstrap._cms
    field_1693: {
        add: (arg0: {
            field_1462: unknown;
            field_821: unknown;
            field_823: unknown;
            field_1463: unknown;
            field_1464: unknown;
            field_1465: boolean;
            field_1466: number;
            field_1467: number;
            field_1468: number;
            field_1469: number;
            field_1470: number;
            field_1471: number;
            field_1472: number;
            field_1473: number;
            field_1127: number;
        }) => void;
    };
    // 780 obf: bootstrap._ckk
    sceneManager: { method_1518: () => { method_1438: () => { method_1439: unknown } } };
    // 780 obf: bootstrap._cmu
    field_1694: {
        method_1522: (arg0: number, arg1: number) => void;
        add: (arg0: {
            field_1462: number;
            field_1420: unknown;
            field_1469: number;
            field_1470: number;
            field_1695: unknown;
            level: number;
            field_1127: number;
            field_1696: boolean;
            entity: null;
        }) => void;
        method_3205: (arg0: {
            field_1462: number;
            field_1420: unknown;
            field_1469: number;
            field_1470: number;
            field_1695: unknown;
            level: unknown;
            field_1127: number;
            field_1696: boolean;
            entity: { method_1394: unknown };
            slotID: unknown;
        }) => void;
    };
    // 780 obf: bootstrap._nv
    field_1461: {
        method_1482: (arg0: number) => NPCEntity | undefined;
        method_3085: (arg0: (arg0: { method_2951: () => unknown }) => void) => void;
    };
    // 780 obf: bootstrap._cmm
    field_1460: {
        method_1481: (arg0: number) => PlayerEntity | undefined;
        method_3086: (arg0: (arg0: { method_2951: () => unknown }) => void) => void;
    };
};

// 780 obf: bootstrap.btb.e
// 780 obf: bootstrap.btb
export class class_77 {
    private constructor() {}

    // 780 obf: bootstrap.btb._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cpx
        field_1692: { addRequest: (arg0: unknown) => void };
        // 780 obf: bootstrap._cnh
        field_1689: typeof MainLogicManager;
        // 780 obf: bootstrap._cms
        field_1693: {
            add: (arg0: {
                field_1462: unknown;
                field_821: unknown;
                field_823: unknown;
                field_1463: unknown;
                field_1464: unknown;
                field_1465: boolean;
                field_1466: number;
                field_1467: number;
                field_1468: number;
                field_1469: number;
                field_1470: number;
                field_1471: number;
                field_1472: number;
                field_1473: number;
                field_1127: number;
            }) => void;
        };
        // 780 obf: bootstrap._ckk
        sceneManager: { method_1518: () => { method_1438: () => { method_1439: unknown } } };
        // 780 obf: bootstrap._cmu
        field_1694: {
            method_1522: (arg0: number, arg1: number) => void;
            add: (arg0: {
                field_1462: number;
                field_1420: unknown;
                field_1469: number;
                field_1470: number;
                field_1695: unknown;
                level: number;
                field_1127: number;
                field_1696: boolean;
                entity: null;
            }) => void;
            method_3205: (arg0: {
                field_1462: number;
                field_1420: unknown;
                field_1469: number;
                field_1470: number;
                field_1695: unknown;
                level: unknown;
                field_1127: number;
                field_1696: boolean;
                entity: { method_1394: unknown };
                slotID: unknown;
            }) => void;
        };
        // 780 obf: bootstrap._nv
        field_1461: {
            method_1482: (arg0: number) => NPCEntity | undefined;
            method_3085: (arg0: (arg0: { method_2951: () => unknown }) => void) => void;
        };
        // 780 obf: bootstrap._cmm
        field_1460: {
            method_1481: (arg0: number) => PlayerEntity | undefined;
            method_3086: (arg0: (arg0: { method_2951: () => unknown }) => void) => void;
        };
    }): void {
        field_5914 = arg0;
    }

    // 780 obf: bootstrap.btb.d
    static readonly #field_5916 = CoordFine();
}

// 780 obf: bootstrap.blh._fgx._beb
class_50.field_1597.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_359();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    const var4 = arg0.g1();
    const var5 = (var1 >> 28) & 3;
    const var6 = (var1 >> 14) & 16383;
    const var7 = var1 & 16383;
    const var8 = var3 & 3;
    const var9 = var3 >> 2;
    const var10 = LocShape.method_1508(var9);
    const var11 = new class_151({
        field_1496: var6,
        field_1497: var7,
        level: var5,
        angle: var8,
        field_1498: var9,
        field_1499: var10,
        seq: var2,
        field_1501: var4
    });
    field_5914.field_1692.addRequest(var11);
};

// 780 obf: bootstrap.blh._fha._beb
class_50.field_1599.method_1526 = (arg0: Packet, arg1): void => {
    let var1 = arg0.g1();
    if (var1 === 255) {
        var1 = -1;
    }
    let var2 = arg0.method_333() * 4;
    const var3 = arg0.g1();
    let var4 = arg0.method_69();
    const var5 = arg0.method_340();
    const var6 = arg0.method_69();
    const var7 = arg0.method_341();
    const var8 = arg0.method_341();
    const var9 = arg0.method_340();
    const var10 = arg0.method_343();
    const var11 = arg0.method_343();
    let var12 = arg0.method_333();
    let var13 = arg0.method_334();
    let var14 = arg0.method_70();
    const var15 = (var3 & 1) !== 0;
    const var16 = (var3 & 2) !== 0;
    const var17 = var16 ? var3 >> 2 : -1;
    if (!var16) {
        var12 *= 4;
    }
    const var18 = field_5914.field_1689.method_1511();
    let var19 = var6 - var18.x * 2;
    let var20 = var7 - var18.field_954 * 2;
    var13 += var6;
    var14 += var7;
    var19 = (var19 * MapConstants.field_937) / 2;
    var20 = (var20 * MapConstants.field_937) / 2;
    var13 = (var13 * MapConstants.field_937) / 2;
    var14 = (var14 * MapConstants.field_937) / 2;
    var12 *= 4;
    var2 *= 4;
    var4 *= 4;
    field_5914.field_1693.add({
        field_1462: var5,
        field_821: var8,
        field_823: var9,
        field_1463: var11,
        field_1464: var10,
        field_1465: var15,
        field_1466: var12,
        field_1467: var2,
        field_1468: var17,
        field_1469: var19,
        field_1470: var20,
        field_1471: var13,
        field_1472: var14,
        field_1473: var4,
        field_1127: var1
    });
};

// 780 obf: bootstrap.blh._fgz._beb
class_50.field_1598.method_1526 = (arg0: Packet, arg1): void => {
    let var1 = arg0.method_342();
    const var2 = arg0.method_331();
    let var3 = arg0.method_69();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_332();
    const var5 = arg0.g4();
    const var6 = arg0.method_340();
    const var7 = ((var2 & 7) * Math.PI) / 4;
    const var8 = ((var2 >> 7) & 1) === 1;
    if (var5 >> 30 !== 0) {
        const var9 = (var5 >> 28) & 3;
        const var10 = ((var5 >> 14) & 16383) * MapConstants.field_937 + MapConstants.field_952;
        const var11 = (var5 & 16383) * MapConstants.field_937 + MapConstants.field_952;
        var1 += (
            field_5914.sceneManager.method_1518().method_1438().method_1439 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var3 === -1) {
            field_5914.field_1694.method_1522(var10, var11);
        } else {
            field_5914.field_1694.add({
                field_1462: var3,
                field_1420: var6,
                field_1469: var10,
                field_1470: var11,
                field_1695: var1,
                level: var9,
                field_1127: var7,
                field_1696: var8,
                entity: null
            });
        }
    } else {
        const var12 = var5 >> 29 !== 0;
        let var13: {
            // 780 obf: bootstrap._fqn
            method_1394: () => unknown;
        };
        if (var12) {
            var13 = field_5914.field_1461.method_1482(var5 & 65535) as {
                // 780 obf: bootstrap._fqn
                method_1394: () => unknown;
            };
        } else {
            var13 = field_5914.field_1460.method_1481(var5 & 65535) as {
                // 780 obf: bootstrap._fqn
                method_1394: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_5914.field_1694.method_3205({
                field_1462: var3,
                field_1420: var6,
                field_1469: 0,
                field_1470: 0,
                field_1695: var1,
                level: var13.method_1394(),
                field_1127: var7,
                field_1696: var8,
                entity: var13,
                slotID: var4
            });
        }
    }
};

// 780 obf: bootstrap.blh._fgw._beb
class_50.field_1596.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = new Array<unknown>(MoveSpeed.field_1507);
    for (let var3 = 0; var3 < MoveSpeed.field_1507; var3++) {
        var2[var3] = arg0.method_359();
    }
    const var4 = arg0.method_331();
    const var5 = field_5914.field_1461.method_1482(var1);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_3040: (arg0: unknown[], arg1: unknown) => void }).method_3040(var2, var4);
    }
};

// 780 obf: bootstrap.blh._fen._beb
class_50.field_1557.method_1526 = (arg0, arg1): void => {
    field_5914.field_1460.method_3086(method_4662);
    field_5914.field_1461.method_3085(method_4663);
};

// 780 obf: bootstrap.btb.c
method_4662 = (arg0): void => {
    arg0.method_2951();
};

// 780 obf: bootstrap.btb.a
method_4663 = (arg0): void => {
    arg0.method_2951();
};
