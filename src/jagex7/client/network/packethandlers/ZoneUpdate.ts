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
import { class_62 } from '../../../unidentified/class_62';
import { class_124 } from '../../../unidentified/class_124';
import { class_151 } from '../../../unidentified/class_151';
import { class_50 } from '../../../unidentified/class_50';

// 780 obf: bootstrap.ez.a
let field_5096: {
    // 780 obf: bootstrap._cnh
    field_1689: {
        method_1511: () => { x: number; field_954: number } | { field_954: number; x: number };
        method_1512: () => { field_1690: unknown };
    };
    // 780 obf: bootstrap._cpw
    field_1691: {
        method_1513: (arg0: CoordFine, arg1: CoordFine) => void;
        method_1514: (arg0: CoordFine) => unknown;
        method_1515: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
        method_1516: (arg0: CoordFine, arg1: number) => void;
        method_1517: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
    };
    // 780 obf: bootstrap._ckk
    sceneManager: {
        method_1518: () =>
            | { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } }
            | { method_1436: () => { method_1437: unknown } }
            | { method_1438: () => { method_1521: unknown } }
            | { method_1438: () => { method_1439: unknown } };
    };
    // 780 obf: bootstrap._cpx
    field_1692: { addRequest: (arg0: unknown) => void };
    // 780 obf: bootstrap._bwp
    field_1459: typeof GameStateManager;
    // 780 obf: bootstrap._cms
    field_1693: {
        add: (
            arg0:
                | {
                      field_1462: unknown;
                      field_821: unknown;
                      field_823: unknown;
                      field_1463: number;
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
                  }
                | {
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
                  }
        ) => void;
    };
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
    };

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1524: () => unknown };
};
// 780 obf: bootstrap.ez.e
const field_5097 = false;
// 780 obf: bootstrap.ez.h
const field_5098 = new CoordGrid();
// 780 obf: bootstrap.ez.d
const field_5099 = CoordFine();
// 780 obf: bootstrap.ez.g
const field_5100 = CoordFine();
// 780 obf: bootstrap.ez.b
const field_5101 = vec3.create();
// 780 obf: bootstrap.ez.f
const field_5102 = CoordFine();

// 780 obf: bootstrap.ez.c
// 780 obf: bootstrap.ez
export class ZoneUpdate {
    private constructor() {}

    // 780 obf: bootstrap.ez._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cnh
        field_1689: {
            method_1511: () => { x: number; field_954: number } | { field_954: number; x: number };
            method_1512: () => { field_1690: unknown };
        };
        // 780 obf: bootstrap._cpw
        field_1691: {
            method_1513: (arg0: CoordFine, arg1: CoordFine) => void;
            method_1514: (arg0: CoordFine) => unknown;
            method_1515: (arg0: CoordFine, arg1: unknown, arg2: unknown) => void;
            method_1516: (arg0: CoordFine, arg1: number) => void;
            method_1517: (arg0: CoordFine, arg1: number, arg2: unknown, arg3: unknown) => void;
        };
        // 780 obf: bootstrap._ckk
        sceneManager: {
            method_1518: () =>
                | { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } }
                | { method_1436: () => { method_1437: unknown } }
                | { method_1438: () => { method_1521: unknown } }
                | { method_1438: () => { method_1439: unknown } };
        };
        // 780 obf: bootstrap._cpx
        field_1692: { addRequest: (arg0: unknown) => void };
        // 780 obf: bootstrap._bwp
        field_1459: typeof GameStateManager;
        // 780 obf: bootstrap._cms
        field_1693: {
            add: (
                arg0:
                    | {
                          field_1462: unknown;
                          field_821: unknown;
                          field_823: unknown;
                          field_1463: number;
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
                      }
                    | {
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
                      }
            ) => void;
        };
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
        };

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1524: () => unknown };
    }): void {
        field_5096 = arg0;
    }

    // 780 obf: bootstrap.ez._hne
    static method_1525(): number {
        return field_5098.level;
    }
}

// 780 obf: bootstrap.blh._fiu._beb
class_50.field_1632.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = field_5096.field_1689.method_1511();
    field_5098.x = arg0.method_334() * MapConstants.field_936 + var1.x;
    field_5098.level = arg0.method_331();
    field_5098.field_954 = arg0.method_336() * MapConstants.field_936 + var1.field_954;
};

// 780 obf: bootstrap.blh._fiv._beb
class_50.field_1633.method_1526 = (arg0: Packet, arg1) => {
    const var1 = field_5096.field_1689.method_1511();
    field_5098.field_954 = arg0.method_335() * MapConstants.field_936 + var1.field_954;
    field_5098.level = arg0.method_331();
    field_5098.x = arg0.method_336() * MapConstants.field_936 + var1.x;
    (field_5098.method_1493 as ((arg0: boolean, arg1: typeof field_5099) => CoordFine | undefined) & typeof field_5098.method_1493)(
        false,
        field_5099
    );
    field_5100.level = field_5099.level;
    field_5100.field_953[0] = field_5099.field_953[0] + MapConstants.field_936 * MapConstants.field_937;
    field_5100.field_953[2] = field_5099.field_953[2] + MapConstants.field_936 * MapConstants.field_937;
    field_5096.field_1691.method_1513(field_5099, field_5100);
    const var2 = field_5096.sceneManager.method_1518();
    const var3 = Math.floor(field_5098.x / MapConstants.field_948);
    const var4 = Math.floor(field_5098.field_954 / MapConstants.field_948);
    const var5 = (var2 as typeof var2 & { method_1519: (arg0: number, arg1: number) => unknown }).method_1519(var3, var4);
    if (var5 === undefined) {
        return;
    }
    const var6 = field_5098.x % MapConstants.field_948;
    const var7 = field_5098.field_954 % MapConstants.field_948;
    const var8 = (var5 as typeof var5 & { method_1520: (arg0: number, arg1: number) => LocationContainer }).method_1520(var6, var7);
    if (var8 === null) {
        return;
    }
    const var9 = var8.method_1527();
    field_5100.field_953[0] %= var9;
    field_5100.field_953[2] %= var9;
    field_5099.field_953[0] %= var9;
    field_5099.field_953[2] %= var9;
    var8.method_1528(field_5099, field_5100);
};

// 780 obf: bootstrap.blh._fiw._beb
class_50.field_1634.method_1526 = (arg0: Packet, arg1: number): void => {
    const var1 = field_5096.field_1689.method_1511();
    field_5098.field_954 = arg0.method_70() * MapConstants.field_936 + var1.field_954;
    field_5098.x = arg0.method_334() * MapConstants.field_936 + var1.x;
    field_5098.level = arg0.method_333();
    while (arg0.getPos() < arg1) {
        const var2 = arg0.g1();
        const var3 = class_124.field_1492[var2];
        if (var3 === undefined) {
            throw new Error('860 ' + var2);
        }
        if (var3.method_1526 === undefined) {
            arg0.setPos(arg0.getPos() + var3.field_1477);
        } else {
            var3.method_1526(arg0, var3.field_1477);
        }
    }
};

// 780 obf: bootstrap.blh._fiy._beb
class_50.field_1475.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5098.x + ((var1 >> 4) & 7);
    const var3 = field_5098.field_954 + (var1 & 7);
    const var4 = arg0.method_358();
    const var5 = arg0.g1();
    const var6 = var5 & 3;
    const var7 = var5 >> 2;
    const var8 = LocShape.method_1508(var7);
    const var9 = new class_151({
        field_1495: var4,
        field_1496: var2,
        field_1497: var3,
        level: field_5098.level,
        angle: var6,
        field_1498: var7,
        field_1499: var8
    });
    field_5096.field_1692.addRequest(var9);
};
// 780 obf: bootstrap.hk._fiy._beb
class_124.field_1475.method_1526 = class_50.field_1475.method_1526;

// 780 obf: bootstrap.blh._fjb._beb
class_50.field_1479.method_1526 = (arg0: Packet, arg1): void => {
    let var1: unknown[] | undefined;
    let var2: unknown[] | undefined;

    let var3: number[] | undefined;

    const var4 = arg0.g1();
    const var5 = var4 & 3;
    let var6 = var4 >> 2;
    const var7 = LocShape.method_1508(var6);
    const var8 = arg0.method_331();
    const var9 = arg0.g1();
    const var10 = field_5098.x + ((var9 >> 4) & 7);
    const var11 = field_5098.field_954 + (var9 & 7);
    const var12 = arg0.method_358();
    if (var6 === LocShape.field_1532) {
        var6 = LocShape.field_1531;
    }
    let var13: unknown;
    if ((var8 & 1) === 0) {
        if ((var8 & 2) !== 0) {
            const var14 = arg0.g1();
            var3 = new Array<number>(var14);
            for (let var15 = 0; var15 < var14; var15++) {
                var3[var15] = arg0.g4();
            }
        }
        if ((var8 & 4) !== 0) {
            const var16 = arg0.g1();
            var1 = new Array<unknown>(var16);
            for (let var17 = 0; var17 < var16; var17++) {
                var1[var17] = arg0.method_69();
            }
        }
        if ((var8 & 8) !== 0) {
            const var18 = arg0.g1();
            var2 = new Array<unknown>(var18);
            for (let var19 = 0; var19 < var18; var19++) {
                var2[var19] = arg0.method_69();
            }
        }
        if (var3 !== undefined || var1 !== undefined || var2 !== undefined) {
            var13 = new class_62({
                field_1474: var3,
                recol_d: var1,
                retextureTo: var2
            });
        }
    }
    const var20 = new class_151({
        field_1495: var12,
        field_1496: var10,
        field_1497: var11,
        level: field_5098.level,
        angle: var5,
        field_1498: var6,
        field_1499: var7,
        field_1500: var13
    });
    field_5096.field_1692.addRequest(var20);
};
// 780 obf: bootstrap.hk._fjb._beb
class_124.field_1479.method_1526 = class_50.field_1479.method_1526;

// 780 obf: bootstrap.blh._fiz._beb
class_50.field_1478.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_333();
    const var2 = field_5098.x + ((var1 >> 4) & 7);
    const var3 = field_5098.field_954 + (var1 & 7);
    const var4 = arg0.g1();
    const var5 = var4 & 3;
    const var6 = var4 >> 2;
    const var7 = LocShape.method_1508(var6);
    const var8 = new class_151({
        field_1495: -1,
        field_1496: var2,
        field_1497: var3,
        level: field_5098.level,
        angle: var5,
        field_1498: var6,
        field_1499: var7
    });
    field_5096.field_1692.addRequest(var8);
};
// 780 obf: bootstrap.hk._fiz._beb
class_124.field_1478.method_1526 = class_50.field_1478.method_1526;

// 780 obf: bootstrap.blh._fjc._beb
class_50.field_1480.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_331();
    const var2 = arg0.g1();
    const var3 = var2 & 3;
    const var4 = var2 >> 2;
    const var5 = LocShape.method_1508(var4);
    const var6 = arg0.g1();
    const var7 = field_5098.x + ((var6 >> 4) & 7);
    const var8 = field_5098.field_954 + (var6 & 7);
    const var9 = arg0.method_358();
    const var10 = new class_151({
        field_1496: var7,
        field_1497: var8,
        level: field_5098.level,
        angle: var3,
        field_1498: var4,
        field_1499: var5,
        seq: var9,
        field_1501: var1
    });
    field_5096.field_1692.addRequest(var10);
};
// 780 obf: bootstrap.hk._fjc._beb
class_124.field_1480.method_1526 = class_50.field_1480.method_1526;

// 780 obf: bootstrap.blh._fji._beb
class_50.field_1483.method_1526 = (arg0, arg1): void => {
    const var1 = field_5096.field_1459.method_1480();
    const var2 = arg0.g1();
    const var3 = (var2 & 128) !== 0;
    let var4 = field_5098.x + ((var2 >> 3) & 7);
    let var5 = field_5098.field_954 + (var2 & 7);
    let var6 = var4 + arg0.method_70();
    let var7 = var5 + arg0.method_70();
    const var8 = arg0.method_302();
    const var9 = arg0.method_69();
    let var10 = arg0.g1() * 4;
    let var11 = arg0.g1() * 4;
    const var12 = arg0.method_69();
    const var13 = arg0.method_69();
    let var14 = arg0.g1();
    if (var14 === 255) {
        var14 = -1;
    }
    let var15 = arg0.method_69();
    arg0.method_69();
    var4 = (var4 + 0.5) * MapConstants.field_937;
    var5 = (var5 + 0.5) * MapConstants.field_937;
    var6 = (var6 + 0.5) * MapConstants.field_937;
    var7 = (var7 + 0.5) * MapConstants.field_937;
    var10 *= 4;
    var11 *= 4;
    var15 *= 4;

    field_5096.field_1693.add({
        field_1462: var9,
        field_821: var12 + var1,
        field_823: var13 + var1,
        field_1463: 0,
        field_1464: var8,
        field_1465: var3,
        field_1466: var10,
        field_1467: var11,
        field_1468: -1,
        field_1469: var4,
        field_1470: var5,
        field_1471: var6,
        field_1472: var7,
        field_1473: var15,
        field_1127: var14
    });
};
// 780 obf: bootstrap.hk._fji._beb
class_124.field_1483.method_1526 = class_50.field_1483.method_1526;

// 780 obf: bootstrap.blh._fjn._beb
class_50.field_1489.method_1526 = (arg0, arg1): void => {
    const var1 = field_5096.field_1459.method_1480();
    const var2 = arg0.g1();
    let var3 = field_5098.x * 2 + ((var2 >> 4) & 15);
    let var4 = field_5098.field_954 * 2 + (var2 & 15);
    const var5 = arg0.g1();
    const var6 = (var5 & 1) !== 0;
    const var7 = (var5 & 2) !== 0;
    const var8 = var7 ? var5 >> 2 : -1;
    let var9 = var3 + arg0.method_70();
    let var10 = var4 + arg0.method_70();
    const var11 = arg0.method_302();
    const var12 = arg0.method_302();
    const var13 = arg0.method_69();
    let var14 = arg0.g1();
    if (!var7) {
        var14 *= 4;
    }
    let var15 = arg0.g1() * 4;
    const var16 = arg0.method_69();
    const var17 = arg0.method_69();
    let var18 = arg0.g1();
    if (var18 === 255) {
        var18 = -1;
    }
    let var19 = arg0.method_69();
    arg0.method_69();
    var3 = (var3 * MapConstants.field_937) / 2;
    var4 = (var4 * MapConstants.field_937) / 2;
    var9 = (var9 * MapConstants.field_937) / 2;
    var10 = (var10 * MapConstants.field_937) / 2;
    var14 *= 4;
    var15 *= 4;
    var19 *= 4;

    field_5096.field_1693.add({
        field_1462: var13,
        field_821: var16 + var1,
        field_823: var17 + var1,
        field_1463: var11,
        field_1464: var12,
        field_1465: var6,
        field_1466: var14,
        field_1467: var15,
        field_1468: var8,
        field_1469: var3,
        field_1470: var4,
        field_1471: var9,
        field_1472: var10,
        field_1473: var19,
        field_1127: var18
    });
};
// 780 obf: bootstrap.hk._fjn._beb
class_124.field_1489.method_1526 = class_50.field_1489.method_1526;

// 780 obf: bootstrap.blh._fjj._beb
class_50.field_1484.method_1526 = (arg0, arg1): void => {
    const var1 = field_5096.field_1459.method_1480();
    const var2 = arg0.g1();
    const var3 = field_5098.x + ((var2 >> 4) & 7);
    const var4 = field_5098.field_954 + (var2 & 7);
    let var5 = arg0.method_69();
    if (var5 === 65535) {
        var5 = -1;
    }
    let var6 = arg0.method_69();
    const var7 = arg0.method_69();
    const var8 = (arg0.g1() * Math.PI) / 4;
    arg0.method_302();
    const var9 = (var3 + 0.5) * MapConstants.field_937;
    const var10 = (var4 + 0.5) * MapConstants.field_937;
    const var11 =
        (
            (
                field_5096.sceneManager.method_1518() as (
                    | { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } }
                    | { method_1436: () => { method_1437: unknown } }
                    | { method_1438: () => { method_1521: unknown } }
                    | { method_1438: () => { method_1439: unknown } }
                ) & { method_1436: () => { method_1437: (arg0: number, arg1: number) => unknown } }
            ).method_1436().method_1437 as (arg0: number, arg1: number) => unknown
        )(var3, var4) && field_5098.level < 3
            ? 1
            : 0;
    var6 += (
        (
            field_5096.sceneManager.method_1518() as (
                | { method_1519: (arg0: number, arg1: number) => { method_1520: unknown } }
                | { method_1436: () => { method_1437: unknown } }
                | { method_1438: () => { method_1521: unknown } }
                | { method_1438: () => { method_1439: unknown } }
            ) & { method_1438: () => { method_1521: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => unknown } }
        ).method_1438() as ({ method_1521: unknown } | { method_1439: unknown }) & {
            method_1521: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: boolean) => number;
        }
    ).method_1521(field_5098.level + var11, var3, var4, false, true);
    if (var5 === -1) {
        field_5096.field_1694.method_1522(var9, var10);
    } else {
        field_5096.field_1694.add({
            field_1462: var5,
            field_1420: var7,
            field_1469: var9,
            field_1470: var10,
            field_1695: var6,
            level: field_5098.level + var11,
            field_1127: var8,
            field_1696: false,
            entity: null
        });
    }
};
// 780 obf: bootstrap.hk._fjj._beb
class_124.field_1484.method_1526 = class_50.field_1484.method_1526;

// 780 obf: bootstrap.blh._fje._beb
class_50.field_1481.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_331();
    const var2 = field_5098.x + ((var1 >> 4) & 7);
    const var3 = field_5098.field_954 + (var1 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var2 * MapConstants.field_937;
    field_5102.field_953[2] = var3 * MapConstants.field_937;
    const var4 = arg0.method_341();
    const var5 = arg0.method_340();
    const var6 = field_5096.field_1691.method_1514(field_5102);
    if (var6 || field_5096.field_1689.method_1512().field_1690) {
        field_5096.field_1691.method_1515(CoordFine(field_5102), var4, var5);
    }
};
// 780 obf: bootstrap.hk._fje._beb
class_124.field_1481.method_1526 = class_50.field_1481.method_1526;

// 780 obf: bootstrap.blh._fjg._beb
class_50.field_1482.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_341();
    const var2 = arg0.method_333();
    const var3 = field_5098.x + ((var2 >> 4) & 7);
    const var4 = field_5098.field_954 + (var2 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var3 * MapConstants.field_937;
    field_5102.field_953[2] = var4 * MapConstants.field_937;
    field_5096.field_1691.method_1516(field_5102, var1 & 32767);
};
// 780 obf: bootstrap.hk._fjg._beb
class_124.field_1482.method_1526 = class_50.field_1482.method_1526;

// 780 obf: bootstrap.blh._fjk._beb
class_50.field_1485.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5098.x + ((var1 >> 4) & 7);
    const var3 = field_5098.field_954 + (var1 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var2 * MapConstants.field_937;
    field_5102.field_953[2] = var3 * MapConstants.field_937;
    const var4 = arg0.method_340();
    const var5 = arg0.method_342();
    const var6 = arg0.method_342();
    const var7 = field_5096.method_1523().method_1524();
    if (var6 !== var7) {
        const var8 = field_5096.field_1691.method_1514(field_5102);
        if (var8 || field_5096.field_1689.method_1512().field_1690) {
            field_5096.field_1691.method_1515(field_5102, var5, var4);
        }
    }
};
// 780 obf: bootstrap.hk._fjk._beb
class_124.field_1485.method_1526 = class_50.field_1485.method_1526;

// 780 obf: bootstrap.blh._fjl._beb
class_50.field_1486.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = field_5098.x + ((var1 >> 4) & 7);
    const var3 = field_5098.field_954 + (var1 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var2 * MapConstants.field_937;
    field_5102.field_953[2] = var3 * MapConstants.field_937;
    const var4 = arg0.method_69();
    const var5 = arg0.method_69();
    const var6 = arg0.method_69();
    const var7 = field_5096.method_1523().method_1524();
    field_5096.field_1691.method_1517(field_5102, var4 & 32767, var5, var6);
};
// 780 obf: bootstrap.hk._fjl._beb
class_124.field_1486.method_1526 = class_50.field_1486.method_1526;

// 780 obf: bootstrap.blh._fjm._beb
class_50.field_1487.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_69();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_69();
    const var9 = field_5098.x + ((var1 >> 4) & 7);
    const var10 = field_5098.field_954 + (var1 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var9 * MapConstants.field_937;
    field_5102.field_953[2] = var10 * MapConstants.field_937;
    const var11 = field_5096.field_1691.method_1514(field_5102);
    if (var11) {
        const var12 = field_5096.sceneManager.method_1518();
        field_5101[0] = field_5102.field_953[0];
        field_5101[2] = field_5102.field_953[2];
        field_5101[1] = (
            (
                var12 as typeof var12 & {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1438() as ({ method_1521: unknown } | { method_1439: unknown }) & {
                method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1439(field_5102.level, field_5101[0], field_5101[2], true);
        (
            SoundSystem.method_1390 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1368: number; maxDistance: number },
                arg7: typeof field_5101,
                arg8: number,
                arg9: typeof var8
            ) => ReturnType<typeof SoundSystem.method_1390>) &
                typeof SoundSystem.method_1390
        )(
            SoundType.field_1171,
            var2,
            var5,
            var7,
            SubBussType.field_1268,
            SoundShape.field_1369,
            {
                field_1368: 1,
                maxDistance: var4
            },
            field_5101,
            0,
            var8
        );
    }
};
// 780 obf: bootstrap.hk._fjm._beb
class_124.field_1487.method_1526 = class_50.field_1487.method_1526;

// 780 obf: bootstrap.hk._lzn._beb
class_124.field_1488.method_1526 = (arg0, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_69();
    const var3 = arg0.g1();
    const var4 = (var3 >> 4) & 15;
    const var5 = var3 & 7;
    const var6 = arg0.g1();
    const var7 = arg0.g1();
    const var8 = arg0.method_69();
    const var9 = arg0.g1() === 1;
    const var10 = field_5098.x + ((var1 >> 4) & 7);
    const var11 = field_5098.field_954 + (var1 & 7);
    field_5102.level = field_5098.level;
    field_5102.field_953[0] = var10 * MapConstants.field_937;
    field_5102.field_953[2] = var11 * MapConstants.field_937;
    const var12 = field_5096.field_1691.method_1514(field_5102);
    if (var12) {
        const var13 = field_5096.sceneManager.method_1518();
        field_5101[0] = field_5102.field_953[0];
        field_5101[2] = field_5102.field_953[2];
        field_5101[1] = (
            (
                var13 as typeof var13 & {
                    method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number };
                }
            ).method_1438() as ({ method_1521: unknown } | { method_1439: unknown }) & {
                method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean) => number;
            }
        ).method_1439(field_5102.level, field_5101[0], field_5101[2], true);
        const var14 = var9 ? SubBussType.field_1270 : SubBussType.field_1268;
        (
            SoundSystem.method_1390 as ((
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: number,
                arg4: number,
                arg5: number,
                arg6: { field_1368: number; maxDistance: number },
                arg7: typeof field_5101,
                arg8: number,
                arg9: typeof var8
            ) => ReturnType<typeof SoundSystem.method_1390>) &
                typeof SoundSystem.method_1390
        )(
            SoundType.field_1171,
            var2,
            var5,
            var7,
            var14,
            SoundShape.field_1369,
            {
                field_1368: 1,
                maxDistance: var4
            },
            field_5101,
            0,
            var8
        );
    }
};
