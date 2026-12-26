import type { NPCEntity } from '../../scene/entities/NPCEntity';
import type { PlayerEntity } from '../../scene/entities/PlayerEntity';
import type { MainLogicManager } from '../../logic/MainLogicManager';
import type { Packet } from '../../../bytepacking/Packet';
import { MapConstants } from '../../../constants/MapConstants';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { MoveSpeed } from '../../../game/runetek5/movement/MoveSpeed';
import { CoordFine } from '../../../game/shared/movement/CoordFine';
import { class_137 } from '../../../unidentified/class_137';
import { class_107 } from '../../../unidentified/class_107';

// 822 obf: bootstrap.bie.c
let method_4854: (arg0: {
    // 822 obf: bootstrap._lyz
    method_1552: () => void;
}) => void;
// 822 obf: bootstrap.bie.a
let method_4855: (arg0: {
    // 822 obf: bootstrap._lyz
    method_1552: () => void;
}) => void;

// 822 obf: bootstrap.bie.d
let field_6175: {
    // 822 obf: bootstrap._crb
    field_2998: { addRequest: (arg0: unknown) => void };
    // 822 obf: bootstrap._coc
    field_1653: typeof MainLogicManager;
    // 822 obf: bootstrap._cnk
    field_2999: {
        add: (arg0: {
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
        }) => void;
    };
    // 822 obf: bootstrap._cla
    sceneManager: { method_1810: () => { method_1674: () => { method_1675: unknown } } };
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
        method_2502: (arg0: {
            field_2992: number;
            field_1062: unknown;
            field_2993: number;
            field_2995: number;
            field_2994: unknown;
            level: unknown;
            field_711: number;
            field_2996: boolean;
            entity: { method_1630: unknown };
            slotID: number;
        }) => void;
    };
    // 822 obf: bootstrap._oe
    field_1591: {
        method_1617: (arg0: number) => NPCEntity | undefined;
        method_2966: (arg0: (arg0: { method_1552: () => unknown }) => void) => void;
    };
    // 822 obf: bootstrap._cnc
    field_1592: {
        method_1608: (arg0: number) => PlayerEntity | undefined;
        method_2967: (arg0: (arg0: { method_1552: () => unknown }) => void) => void;
    };
};

// 822 obf: bootstrap.bie.e
// 822 obf: bootstrap.bie
export class Animations {
    private constructor() {}

    // 822 obf: bootstrap.bie._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._crb
        field_2998: { addRequest: (arg0: unknown) => void };
        // 822 obf: bootstrap._coc
        field_1653: typeof MainLogicManager;
        // 822 obf: bootstrap._cnk
        field_2999: {
            add: (arg0: {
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
            }) => void;
        };
        // 822 obf: bootstrap._cla
        sceneManager: { method_1810: () => { method_1674: () => { method_1675: unknown } } };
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
            method_2502: (arg0: {
                field_2992: number;
                field_1062: unknown;
                field_2993: number;
                field_2995: number;
                field_2994: unknown;
                level: unknown;
                field_711: number;
                field_2996: boolean;
                entity: { method_1630: unknown };
                slotID: number;
            }) => void;
        };
        // 822 obf: bootstrap._oe
        field_1591: {
            method_1617: (arg0: number) => NPCEntity | undefined;
            method_2966: (arg0: (arg0: { method_1552: () => unknown }) => void) => void;
        };
        // 822 obf: bootstrap._cnc
        field_1592: {
            method_1608: (arg0: number) => PlayerEntity | undefined;
            method_2967: (arg0: (arg0: { method_1552: () => unknown }) => void) => void;
        };
    }): void {
        field_6175 = arg0;
    }

    // 822 obf: bootstrap.bie.b
    static readonly #field_6177 = CoordFine();
}

// 822 obf: bootstrap.tk._fml._bdy
class_137.field_2242.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_857();
    const var2 = arg0.method_883();
    const var3 = arg0.g1();
    const var4 = arg0.g4();
    const var5 = (var2 >> 28) & 3;
    const var6 = (var2 >> 14) & 16383;
    const var7 = var2 & 16383;
    const var8 = var1 & 3;
    const var9 = var1 >> 2;
    const var10 = LocShape.getLayer(var9);
    const var11 = new class_107({
        field_2108: var6,
        field_2109: var7,
        level: var5,
        angle: var8,
        field_1871: var9,
        field_2990: var10,
        seq: var4,
        field_2991: var3
    });
    field_6175.field_2998.addRequest(var11);
};

// 822 obf: bootstrap.tk._fmp._bdy
class_137.field_2244.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_869();
    let var2 = arg0.method_865();
    let var3 = arg0.method_861();
    const var4 = arg0.method_866();
    let var5 = arg0.method_858();
    let var6 = arg0.g1();
    if (var6 === 255) {
        var6 = -1;
    }
    const var7 = arg0.method_572();
    const var8 = arg0.method_865();
    const var9 = arg0.method_866();
    let var10 = arg0.method_861();
    const var11 = arg0.method_116();
    let var12 = arg0.g1() * 4;
    const var13 = arg0.method_866();
    const var14 = arg0.method_857();
    const var15 = (var14 & 1) !== 0;
    const var16 = (var14 & 2) !== 0;
    const var17 = var16 ? var14 >> 2 : -1;
    if (!var16) {
        var5 *= 4;
    }
    const var18 = field_6175.field_1653.method_2352();
    let var19 = var13 - var18.x * 2;
    let var20 = var11 - var18.field_1519 * 2;
    var3 += var13;
    var10 += var11;
    var19 = (var19 * MapConstants.field_1133) / 2;
    var20 = (var20 * MapConstants.field_1133) / 2;
    var3 = (var3 * MapConstants.field_1133) / 2;
    var10 = (var10 * MapConstants.field_1133) / 2;
    var5 *= 4;
    var12 *= 4;
    var2 *= 4;

    field_6175.field_2999.add({
        field_2992: var9,
        field_509: var8,
        field_510: var4,
        field_3000: var1,
        field_3001: var7,
        field_3002: var15,
        field_3003: var5,
        field_3004: var12,
        field_3005: var17,
        field_2993: var19,
        field_2995: var20,
        field_3006: var3,
        field_3007: var10,
        field_3008: var2,
        field_711: var6
    });
};

// 822 obf: bootstrap.tk._fmn._bdy
class_137.field_2243.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_865();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    const var4 = arg0.g1();
    let var5 = arg0.method_867();
    let var6 = arg0.method_866();
    if (var6 === 65535) {
        var6 = -1;
    }
    const var7 = ((var3 & 7) * Math.PI) / 4;
    const var8 = ((var3 >> 7) & 1) === 1;
    if (var2 >> 30 !== 0) {
        const var9 = (var2 >> 28) & 3;
        const var10 = ((var2 >> 14) & 16383) * MapConstants.field_1133 + MapConstants.field_1148;
        const var11 = (var2 & 16383) * MapConstants.field_1133 + MapConstants.field_1148;
        var5 += (
            field_6175.sceneManager.method_1810().method_1674().method_1675 as (
                arg0: number,
                arg1: number,
                arg2: number,
                arg3: boolean
            ) => number
        )(var9, var10, var11, true);
        if (var6 === -1) {
            field_6175.field_1823.method_2500(var10, var11);
        } else {
            field_6175.field_1823.add({
                field_2992: var6,
                field_1062: var1,
                field_2993: var10,
                field_2995: var11,
                field_2994: var5,
                level: var9,
                field_711: var7,
                field_2996: var8,
                entity: null
            });
        }
    } else {
        const var12 = var2 >> 29 !== 0;
        let var13: {
            // 822 obf: bootstrap._fwe
            method_1630: () => unknown;
        };
        if (var12) {
            var13 = field_6175.field_1591.method_1617(var2 & 65535) as {
                // 822 obf: bootstrap._fwe
                method_1630: () => unknown;
            };
        } else {
            var13 = field_6175.field_1592.method_1608(var2 & 65535) as {
                // 822 obf: bootstrap._fwe
                method_1630: () => unknown;
            };
        }
        if (var13 !== undefined) {
            field_6175.field_1823.method_2502({
                field_2992: var6,
                field_1062: var1,
                field_2993: 0,
                field_2995: 0,
                field_2994: var5,
                level: var13.method_1630(),
                field_711: var7,
                field_2996: var8,
                entity: var13,
                slotID: var4
            });
        }
    }
};

// 822 obf: bootstrap.tk._fmj._bdy
class_137.field_2241.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_866();
    const var3 = new Array<unknown>(MoveSpeed.field_1649);
    for (let var4 = 0; var4 < MoveSpeed.field_1649; var4++) {
        var3[var4] = arg0.method_884();
    }
    const var5 = field_6175.field_1591.method_1617(var2);
    if (var5 !== undefined && var5 !== null) {
        (var5 as typeof var5 & { method_1798: (arg0: unknown[], arg1: number) => void }).method_1798(var3, var1);
    }
};

// 822 obf: bootstrap.tk._fjx._bdy
class_137.field_2202.method_2159 = (arg0, arg1): void => {
    field_6175.field_1592.method_2967(method_4854);
    field_6175.field_1591.method_2966(method_4855);
};

// 822 obf: bootstrap.bie.c
method_4854 = (arg0): void => {
    arg0.method_1552();
};

// 822 obf: bootstrap.bie.a
method_4855 = (arg0): void => {
    arg0.method_1552();
};
