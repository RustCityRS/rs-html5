import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { class_137 } from '../../../unidentified/class_137';
import { class_107 } from '../../../unidentified/class_107';
import { class_88 } from '../../../unidentified/class_88';
import { class_16 } from '../../../unidentified/class_16';
import { class_135 } from '../../../unidentified/class_135';
import { class_66 } from '../../../unidentified/class_66';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 822 obf: bootstrap.bfc.a
let field_6265: {
    // 822 obf: bootstrap._cmv
    field_3261: typeof DelayedStateChange;
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_3346: (arg0: unknown) => void;
        method_3343: (arg0: unknown) => void;
        method_3318: () => unknown;
        method_1806: () => InterfaceList;
        method_3347: (arg0: unknown, arg1: boolean) => void;
        method_3320: (arg0: unknown) => unknown;
        method_3348: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_3321: (arg0: null) => void;
        method_3349: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_3352: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
        method_3357: (arg0: number) => void;
    };
    // 822 obf: bootstrap._cnc
    field_1592: unknown;
    // 822 obf: bootstrap._og
    field_1654: unknown;
    // 822 obf: bootstrap._oe
    field_1591: unknown;
    // 822 obf: bootstrap._cla
    sceneManager: unknown;
    // 822 obf: bootstrap._cqz
    field_2997: unknown;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1737: () => unknown };

    // 822 obf: bootstrap._cki
    method_2922: () => { method_1737: () => unknown };
    // 822 obf: bootstrap._ir
    field_1488: {
        method_1505: (
            arg0: number,
            arg1: number
        ) => { method_3196: () => unknown[]; method_3197: () => unknown[]; method_3195: () => unknown };
    };
};

// 822 obf: bootstrap.bfc.b
// 822 obf: bootstrap.bfc
export class Interfaces {
    private constructor() {}

    // 822 obf: bootstrap.bfc._bg
    static method_1(arg0: {
        // 822 obf: bootstrap._cmv
        field_3261: typeof DelayedStateChange;
        // 822 obf: bootstrap._coy
        interfaceManager: {
            method_3346: (arg0: unknown) => void;
            method_3343: (arg0: unknown) => void;
            method_3318: () => unknown;
            method_1806: () => InterfaceList;
            method_3347: (arg0: unknown, arg1: boolean) => void;
            method_3320: (arg0: unknown) => unknown;
            method_3348: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_3321: (arg0: null) => void;
            method_3349: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_3352: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
            method_3357: (arg0: number) => void;
        };
        // 822 obf: bootstrap._cnc
        field_1592: unknown;
        // 822 obf: bootstrap._og
        field_1654: typeof ScriptRunner;
        // 822 obf: bootstrap._oe
        field_1591: unknown;
        // 822 obf: bootstrap._cla
        sceneManager: unknown;
        // 822 obf: bootstrap._cqz
        field_2997: unknown;

        // 822 obf: bootstrap._cke
        method_1809: () => { method_1737: () => unknown };

        // 822 obf: bootstrap._cki
        method_2922: () => { method_1737: () => unknown };
        // 822 obf: bootstrap._ir
        field_1488: {
            method_1505: (
                arg0: number,
                arg1: number
            ) => { method_3196: () => unknown[]; method_3197: () => unknown[]; method_3195: () => unknown };
        };
    }): void {
        field_6265 = arg0;
    }
}

// 822 obf: bootstrap.tk._fnh._bdy
class_137.field_2258.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_572();
    const var2 = arg0.method_868();
    const var3 = arg0.method_885();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3387(true, var3, var2, var1);
};

// 822 obf: bootstrap.tk._fni._bdy
class_137.field_2259.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_884();
    const var2 = arg0.method_866();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3388(true, var1, var2);
};

// 822 obf: bootstrap.tk._fnr._bdy
class_137.field_2265.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.g4();
    const var3 = arg0.method_885();
    const var4 = arg0.method_885();
    const var5 = arg0.method_116();
    const var6 = arg0.method_883();
    field_6265.field_3261.method_3242();
    field_6265.interfaceManager.method_3346(var5);
    field_6265.interfaceManager.method_3343(var5);
};

// 822 obf: bootstrap.tk._fnt._bdy
class_137.field_2266.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_866();
    const var2 = arg0.method_885();
    const var3 = arg0.method_883();
    const var4 = arg0.g1();
    const var5 = arg0.method_885();
    const var6 = arg0.method_883();
    const var7 = arg0.method_884();
    if (!field_6265.interfaceManager.method_3318()) {
        return true;
    }
    if (field_6265.interfaceManager.method_1806().method_1814(var1, false, undefined) === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    const var8 = class_88({
        field_3182: var1,
        field_3366: var5,
        field_3367: var4,
        field_3368: false
    });
    field_6265.interfaceManager.method_3347(var8, false);
};

// 822 obf: bootstrap.tk._fnv._bdy
class_137.field_2267.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_885();
    const var2 = arg0.method_865();
    const var3 = arg0.g1();
    const var4 = arg0.g4();
    const var5 = arg0.method_884();
    const var6 = arg0.method_865();
    const var7 = arg0.method_885();
    const var8 = arg0.method_885();
    if (!field_6265.interfaceManager.method_3318()) {
        return true;
    }
    if (field_6265.interfaceManager.method_1806().method_1814(var2, false, undefined) === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    const var9 = (
        class_16 as ((arg0: {
            field_3182: unknown;
            field_3366: unknown;
            field_3367: number;
            field_3368: boolean;
            field_3369: unknown;
            field_1592: unknown;
            field_1654: unknown;
        }) => class_88) &
            typeof class_16
    )({
        field_3182: var2,
        field_3366: var8,
        field_3367: var3,
        field_3368: false,
        field_3369: var6,
        field_1592: field_6265.field_1592,
        field_1654: field_6265.field_1654
    });
    field_6265.interfaceManager.method_3347(var9, false);
};

// 822 obf: bootstrap.tk._fny._bdy
class_137.field_2268.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    const var2 = arg0.method_866();
    const var3 = arg0.method_883();
    const var4 = arg0.g4();
    const var5 = arg0.method_884();
    const var6 = arg0.method_866();
    const var7 = arg0.method_885();
    const var8 = arg0.g1();
    if (!field_6265.interfaceManager.method_3318()) {
        return true;
    }
    if (field_6265.interfaceManager.method_1806().method_1814(var2, false, undefined) === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    const var9 = (
        class_135 as ((arg0: {
            field_3182: unknown;
            field_3366: unknown;
            field_3367: number;
            field_3368: boolean;
            field_3487: unknown;
            field_1591: unknown;
            field_1654: unknown;
        }) => class_88) &
            typeof class_135
    )({
        field_3182: var2,
        field_3366: var3,
        field_3367: var8,
        field_3368: false,
        field_3487: var6,
        field_1591: field_6265.field_1591,
        field_1654: field_6265.field_1654
    });
    field_6265.interfaceManager.method_3347(var9, false);
};

// 822 obf: bootstrap.tk._foa._bdy
class_137.field_2269.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_884();
    const var2 = arg0.method_858();
    const var3 = arg0.method_883();
    const var4 = new CoordGrid(arg0.method_885());
    const var5 = arg0.g1();
    const var6 = var5 >> 2;
    const var7 = var5 & 3;
    const var8 = arg0.method_885();
    const var9 = arg0.method_866();
    const var10 = arg0.g4();
    const var11 = arg0.method_884();
    const var12 = arg0.method_885();
    if (!field_6265.interfaceManager.method_3318()) {
        return true;
    }
    if (field_6265.interfaceManager.method_1806().method_1814(var9, false, undefined) === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    const var13 = new class_107({
        field_1857: var10,
        level: var4.level,
        field_2108: var4.x,
        field_2109: var4.field_1519,
        angle: var7,
        field_1871: var6,
        field_2990: LocShape.getLayer(var6)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_88) & typeof SubInterfaceActiveLoc)({
        field_3182: var9,
        field_3366: var12,
        field_3367: var2,
        field_3368: false,
        field_3408: var13,
        field_1654: field_6265.field_1654,
        sceneManager: field_6265.sceneManager
    });
    field_6265.interfaceManager.method_3347(var14, false);
};

// 822 obf: bootstrap.tk._foc._bdy
class_137.field_2270.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_884();
    const var2 = arg0.method_884();
    const var3 = new CoordGrid(arg0.g4());
    const var4 = arg0.method_858();
    const var5 = arg0.method_866();
    const var6 = arg0.method_885();
    const var7 = arg0.method_116();
    const var8 = arg0.g4();
    const var9 = arg0.method_884();
    if (!field_6265.interfaceManager.method_3318()) {
        return true;
    }
    if (field_6265.interfaceManager.method_1806().method_1814(var7, false, undefined) === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    const var10 = (
        class_66 as ((arg0: {
            field_3182: unknown;
            field_3366: unknown;
            field_3367: unknown;
            field_3368: boolean;
            field_1094: unknown;
            position: CoordGrid;
            field_1654: unknown;
            field_2997: unknown;
        }) => class_88) &
            typeof class_66
    )({
        field_3182: var7,
        field_3366: var1,
        field_3367: var4,
        field_3368: false,
        field_1094: var5,
        position: var3,
        field_1654: field_6265.field_1654,
        field_2997: field_6265.field_2997
    });
    field_6265.interfaceManager.method_3347(var10, false);
};

// 822 obf: bootstrap.tk._fod._bdy
class_137.field_2271.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_884();
    field_6265.field_3261.method_3242();
    const var2 = field_6265.interfaceManager.method_3320(var1);
    if (var2 !== undefined) {
        field_6265.interfaceManager.method_3348(var2, true, false);
    }
    field_6265.interfaceManager.method_3321(null);
};

// 822 obf: bootstrap.tk._fof._bdy
class_137.field_2272.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.method_885();
    field_6265.field_3261.method_3242();
    const var3 = field_6265.interfaceManager.method_3320(var2);
    const var4 = field_6265.interfaceManager.method_3320(var1);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6265.interfaceManager.method_3348(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6265.interfaceManager.method_3349(var3 as { getInterfaceID: () => unknown }, var1);
    }
};

// 822 obf: bootstrap.tk._fno._bdy
class_137.field_2263.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_885();
    let var2 = arg0.method_867();
    if (var2 === 65535) {
        var2 = -1;
    }
    let var3 = arg0.method_867();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_884();
    const var5 = field_6265.interfaceManager.method_1806().getStaticComponent(var1);
    if (var5 === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    field_6265.interfaceManager.method_3352(var1, var3, var2, var4, undefined);
};

// 822 obf: bootstrap.tk._fnn._bdy
class_137.field_2262.method_2159 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_866();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_885();
    const var3 = arg0.method_866();
    let var4 = arg0.method_116();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6265.interfaceManager.method_1806().getStaticComponent(var2);
    if (var5 === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    field_6265.interfaceManager.method_3352(var2, var1, var4, undefined, var3);
};

// 822 obf: bootstrap.tk._fmr._bdy
class_137.field_2246.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_841();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3389(true, var1, var2);
};

// 822 obf: bootstrap.tk._fne._bdy
class_137.field_2256.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_884();
    const var2 = arg0.method_857() === 1;
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3390(true, var1, var2);
};

// 822 obf: bootstrap.tk._foi._bdy
class_137.field_2274.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.method_886();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3391(true, var1, var2);
};

// 822 obf: bootstrap.tk._foj._bdy
class_137.field_2275.method_2159 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_883();
    const var2 = arg0.method_886();
    const var3 = field_6265.interfaceManager.method_1806().getStaticComponent(var1);
    if (var3 === null) {
        return true;
    }
    field_6265.field_3261.method_3242();
    (var3 as typeof var3 & { method_3178: (arg0: unknown) => void }).method_3178(var2);
};

// 822 obf: bootstrap.tk._fmt._bdy
class_137.field_2248.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.method_866();
    const var3 = arg0.method_885();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2924, var2, var3);
};

// 822 obf: bootstrap.tk._fmv._bdy
class_137.field_2249.method_2159 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2924, field_6265.method_1809().method_1737(), 0);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fta._bdy
class_137.field_2353.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_885();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2924, field_6265.method_2922().method_1737(), 0);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fmw._bdy
class_137.field_2250.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_888();
    const var2 = arg0.method_883();
    field_6265.field_3261.method_3392(true, var2, ComponentModelType.field_2921, var1, -1);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fmx._bdy
class_137.field_2251.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_883();
    field_6265.field_3261.method_3393(true, var2, var1);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fmy._bdy
class_137.field_2252.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.g4s();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2922, var2, -1);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fmz._bdy
class_137.field_2253.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_885();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2923, field_6265.method_1809().method_1737(), 0);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fna._bdy
class_137.field_2254.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_883();
    const var2 = arg0.g4s();
    const var3 = arg0.method_867();
    field_6265.field_3261.method_3392(true, var1, ComponentModelType.field_2923, var3, var2);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fnm._bdy
class_137.field_2261.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_865();
    const var2 = arg0.method_865();
    const var3 = arg0.method_865();
    const var4 = arg0.method_885();
    field_6265.field_3261.method_3392(true, var4, ComponentModelType.field_2926, (var1 << 16) | var3, var2);
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fnf._bdy
class_137.field_2257.method_2159 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_866();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_885();
    const var3 = arg0.method_883();
    const var4 = field_6265.interfaceManager.method_1806().getStaticComponent(var2);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 822 obf: bootstrap._kyv
              method_3196: () => unknown[];

              // 822 obf: bootstrap._kyw
              method_3197: () => unknown[];

              // 822 obf: bootstrap._kyu
              method_3195: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_24: () => number }).method_24() === ComponentType.field_2921) {
        var5 = field_6265.field_1488.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
        if (var5 === null) {
            return true;
        }
    }
    field_6265.field_3261.method_3394(true, var2, var1, var3);
    if (var4 !== null && (var4 as typeof var4 & { method_24: () => number }).method_24() === ComponentType.field_2921) {
        const var6 = var5!.method_3196();
        const var7 = var5!.method_3197();
        const var8 = var5!.method_3195();
        field_6265.field_3261.method_3395(true, var2, var6[0], var6[1], var8);
        field_6265.field_3261.method_3396(true, var2, var7[0], var7[1], var6[2]);
    }
    field_6265.field_3261.method_3242();
};

// 822 obf: bootstrap.tk._fol._bdy
class_137.field_2276.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_885();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3397(true, var1, var2);
};

// 822 obf: bootstrap.tk._fnc._bdy
class_137.field_2255.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_867();
    const var2 = arg0.method_884();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3398(true, var2, var6);
};

// 822 obf: bootstrap.tk._fqs._bdy
class_137.field_2314.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_116();
    const var3 = arg0.method_867();
    const var4 = arg0.method_883();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3399(true, var4, var1, var2, var3);
};

// 822 obf: bootstrap.tk._fqu._bdy
class_137.field_2315.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_867();
    const var2 = arg0.method_867();
    const var3 = arg0.method_883();
    const var4 = arg0.method_858();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3400(true, var3, var4, var2, var1);
};

// 822 obf: bootstrap.tk._fqv._bdy
class_137.field_2316.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_885();
    const var2 = arg0.method_857() == 1;
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3401(true, var1, var2);
};

// 822 obf: bootstrap.tk._fms._bdy
class_137.field_2247.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_884();
    const var2 = arg0.method_858() == 1;
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3402(true, var1, var2);
};

// 822 obf: bootstrap.tk._flk._bdy
class_137.field_2226.method_2159 = (arg0, arg1): void => {
    field_6265.interfaceManager.method_3357(0);
};

// 822 obf: bootstrap.tk._fnk._bdy
class_137.field_2260.method_2159 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_116();
    const var2 = arg0.method_866();
    const var3 = arg0.method_883();
    const var4 = arg0.method_866();
    field_6265.field_3261.method_3242();
    field_6265.field_3261.method_3395(true, var3, var2, var1, var4);
};
