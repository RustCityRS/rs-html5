import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { class_110 } from '../../../unidentified/class_110';
import { class_69 } from '../../../unidentified/class_69';
import { class_144 } from '../../../unidentified/class_144';
import { class_68 } from '../../../unidentified/class_68';
import { class_171 } from '../../../unidentified/class_171';
import { class_16 } from '../../../unidentified/class_16';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 783 obf: bootstrap.bgh.a
let field_6027: {
    // 783 obf: bootstrap._cmp
    field_2236: typeof DelayedStateChange;
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_3452: (arg0: unknown) => void;
        method_3453: (arg0: unknown) => void;
        method_3454: () => unknown;
        method_2435: () => InterfaceList;
        method_3455: (arg0: unknown, arg1: boolean) => void;
        method_3456: (arg0: unknown) => unknown;
        method_3457: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_2525: (arg0: null) => void;
        method_3458: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_3459: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
        method_3460: (arg0: number) => void;
    };
    // 783 obf: bootstrap._clx
    field_2702: unknown;
    // 783 obf: bootstrap._of
    field_2840: unknown;
    // 783 obf: bootstrap._od
    field_2701: unknown;
    // 783 obf: bootstrap._cjz
    sceneManager: unknown;
    // 783 obf: bootstrap._cpo
    field_3554: unknown;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2373: () => unknown };
    // 783 obf: bootstrap._ie
    field_2052: {
        method_2019: (
            arg0: number,
            arg1: number
        ) => { method_3021: () => unknown[]; method_3022: () => unknown[]; method_3020: () => unknown };
    };
};

// 783 obf: bootstrap.bgh.b
// 783 obf: bootstrap.bgh
export class Interfaces {
    private constructor() {}

    // 783 obf: bootstrap.bgh._bg
    static method_1(arg0: {
        // 783 obf: bootstrap._cmp
        field_2236: typeof DelayedStateChange;
        // 783 obf: bootstrap._ckj
        field_1694: {
            method_3452: (arg0: unknown) => void;
            method_3453: (arg0: unknown) => void;
            method_3454: () => unknown;
            method_2435: () => InterfaceList;
            method_3455: (arg0: unknown, arg1: boolean) => void;
            method_3456: (arg0: unknown) => unknown;
            method_3457: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_2525: (arg0: null) => void;
            method_3458: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_3459: (arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
            method_3460: (arg0: number) => void;
        };
        // 783 obf: bootstrap._clx
        field_2702: unknown;
        // 783 obf: bootstrap._of
        field_2840: typeof ScriptRunner;
        // 783 obf: bootstrap._od
        field_2701: unknown;
        // 783 obf: bootstrap._cjz
        sceneManager: unknown;
        // 783 obf: bootstrap._cpo
        field_3554: unknown;

        // 783 obf: bootstrap._cjd
        method_1744: () => { method_2373: () => unknown };
        // 783 obf: bootstrap._ie
        field_2052: {
            method_2019: (
                arg0: number,
                arg1: number
            ) => { method_3021: () => unknown[]; method_3022: () => unknown[]; method_3020: () => unknown };
        };
    }): void {
        field_6027 = arg0;
    }
}

// 783 obf: bootstrap.gn._fib._bdr
class_110.field_2146.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_188();
    const var2 = arg0.method_511();
    const var3 = arg0.method_525();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2814(true, var3, var1, var2);
};

// 783 obf: bootstrap.gn._fic._bdr
class_110.field_2147.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_525();
    const var2 = arg0.method_507();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2810(true, var1, var2);
};

// 783 obf: bootstrap.gn._fii._bdr
class_110.field_2153.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_498();
    const var3 = arg0.g4();
    const var4 = arg0.method_507();
    const var5 = arg0.method_527();
    const var6 = arg0.method_527();
    field_6027.field_2236.method_1909();
    field_6027.field_1694.method_3452(var4);
    field_6027.field_1694.method_3453(var4);
};

// 783 obf: bootstrap.gn._fij._bdr
class_110.field_2154.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_526();
    const var2 = arg0.g4();
    const var3 = arg0.method_507();
    const var4 = arg0.method_527();
    const var5 = arg0.g4();
    const var6 = arg0.method_525();
    const var7 = arg0.method_498();
    if (!field_6027.field_1694.method_3454()) {
        return true;
    }
    if (field_6027.field_1694.method_2435().method_2439(var3, false, undefined) === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    const var8 = class_144({
        field_170: var3,
        field_3381: var6,
        field_3382: var7,
        field_3383: false
    });
    field_6027.field_1694.method_3455(var8, false);
};

// 783 obf: bootstrap.gn._fil._bdr
class_110.field_2155.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_525();
    const var2 = arg0.method_171();
    const var3 = arg0.method_525();
    const var4 = arg0.method_526();
    const var5 = arg0.method_525();
    const var6 = arg0.method_171();
    const var7 = arg0.method_499();
    const var8 = arg0.method_527();
    if (!field_6027.field_1694.method_3454()) {
        return true;
    }
    if (field_6027.field_1694.method_2435().method_2439(var6, false, undefined) === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    const var9 = (
        class_68 as ((arg0: {
            field_170: unknown;
            field_3381: unknown;
            field_3382: unknown;
            field_3383: boolean;
            field_3384: unknown;
            field_2702: unknown;
            field_2840: unknown;
        }) => class_144) &
            typeof class_68
    )({
        field_170: var6,
        field_3381: var4,
        field_3382: var7,
        field_3383: false,
        field_3384: var2,
        field_2702: field_6027.field_2702,
        field_2840: field_6027.field_2840
    });
    field_6027.field_1694.method_3455(var9, false);
};

// 783 obf: bootstrap.gn._fin._bdr
class_110.field_2156.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_527();
    const var2 = arg0.method_525();
    const var3 = arg0.method_525();
    const var4 = arg0.g4();
    const var5 = arg0.g4();
    const var6 = arg0.method_508();
    const var7 = arg0.method_171();
    const var8 = arg0.method_500();
    if (!field_6027.field_1694.method_3454()) {
        return true;
    }
    if (field_6027.field_1694.method_2435().method_2439(var7, false, undefined) === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    const var9 = (
        class_16 as ((arg0: {
            field_170: unknown;
            field_3381: unknown;
            field_3382: unknown;
            field_3383: boolean;
            field_3691: unknown;
            field_2701: unknown;
            field_2840: unknown;
        }) => class_144) &
            typeof class_16
    )({
        field_170: var7,
        field_3381: var2,
        field_3382: var8,
        field_3383: false,
        field_3691: var6,
        field_2701: field_6027.field_2701,
        field_2840: field_6027.field_2840
    });
    field_6027.field_1694.method_3455(var9, false);
};

// 783 obf: bootstrap.gn._fio._bdr
class_110.field_2157.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_171();
    const var3 = arg0.method_527();
    const var4 = arg0.method_500();
    const var5 = var4 >> 2;
    const var6 = var4 & 3;
    const var7 = arg0.g4();
    const var8 = arg0.method_527();
    const var9 = new CoordGrid(arg0.g4());
    const var10 = arg0.method_527();
    const var11 = arg0.method_525();
    const var12 = arg0.method_525();
    if (!field_6027.field_1694.method_3454()) {
        return true;
    }
    if (field_6027.field_1694.method_2435().method_2439(var2, false, undefined) === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    const var13 = new class_69({
        field_2349: var7,
        level: var9.level,
        field_2347: var9.x,
        field_2348: var9.field_1784,
        angle: var6,
        field_2308: var5,
        field_3231: LocShape.method_2082(var5)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_144) & typeof SubInterfaceActiveLoc)({
        field_170: var2,
        field_3381: var12,
        field_3382: var1,
        field_3383: false,
        field_3690: var13,
        field_2840: field_6027.field_2840,
        sceneManager: field_6027.sceneManager
    });
    field_6027.field_1694.method_3455(var14, false);
};

// 783 obf: bootstrap.gn._fiq._bdr
class_110.field_2158.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_525();
    const var3 = new CoordGrid(arg0.g4());
    const var4 = arg0.method_527();
    const var5 = arg0.method_525();
    const var6 = arg0.method_507();
    const var7 = arg0.g1();
    const var8 = arg0.method_171();
    const var9 = arg0.method_526();
    if (!field_6027.field_1694.method_3454()) {
        return true;
    }
    if (field_6027.field_1694.method_2435().method_2439(var6, false, undefined) === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    const var10 = (
        class_171 as ((arg0: {
            field_170: unknown;
            field_3381: unknown;
            field_3382: number;
            field_3383: boolean;
            field_2883: unknown;
            position: CoordGrid;
            field_2840: unknown;
            field_3554: unknown;
        }) => class_144) &
            typeof class_171
    )({
        field_170: var6,
        field_3381: var9,
        field_3382: var7,
        field_3383: false,
        field_2883: var8,
        position: var3,
        field_2840: field_6027.field_2840,
        field_3554: field_6027.field_3554
    });
    field_6027.field_1694.method_3455(var10, false);
};

// 783 obf: bootstrap.gn._fir._bdr
class_110.field_2159.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6027.field_2236.method_1909();
    const var2 = field_6027.field_1694.method_3456(var1);
    if (var2 !== undefined) {
        field_6027.field_1694.method_3457(var2, true, false);
    }
    field_6027.field_1694.method_2525(null);
};

// 783 obf: bootstrap.gn._fit._bdr
class_110.field_2160.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_525();
    const var2 = arg0.method_526();
    field_6027.field_2236.method_1909();
    const var3 = field_6027.field_1694.method_3456(var1);
    const var4 = field_6027.field_1694.method_3456(var2);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6027.field_1694.method_3457(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6027.field_1694.method_3458(var3 as { getInterfaceID: () => unknown }, var2);
    }
};

// 783 obf: bootstrap.gn._fig._bdr
class_110.field_2151.method_1925 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_171();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_527();
    let var3 = arg0.method_507();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.g4();
    const var5 = field_6027.field_1694.method_2435().getStaticComponent(var4);
    if (var5 === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    field_6027.field_1694.method_3459(var4, var1, var3, var2, undefined);
};

// 783 obf: bootstrap.gn._fif._bdr
class_110.field_2150.method_1925 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_507();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_508();
    const var3 = arg0.g4();
    let var4 = arg0.method_509();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6027.field_1694.method_2435().getStaticComponent(var3);
    if (var5 === null) {
        return true;
    }
    field_6027.field_2236.method_1909();
    field_6027.field_1694.method_3459(var3, var1, var4, undefined, var2);
};

// 783 obf: bootstrap.gn._fhi._bdr
class_110.field_2134.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_190();
    const var2 = arg0.method_527();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2805(true, var2, var1);
};

// 783 obf: bootstrap.gn._fhy._bdr
class_110.field_2144.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_498() === 1;
    const var2 = arg0.g4();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2807(true, var2, var1);
};

// 783 obf: bootstrap.gn._fiw._bdr
class_110.field_2162.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_529();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2808(true, var1, var2);
};

// 783 obf: bootstrap.gn._fhm._bdr
class_110.field_2136.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_509();
    const var3 = arg0.method_527();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2809(true, var3, ComponentModelType.field_3474, var2, var1);
};

// 783 obf: bootstrap.gn._fhn._bdr
class_110.field_2137.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    field_6027.field_2236.method_2809(true, var1, ComponentModelType.field_3474, field_6027.method_1744().method_2373(), 0);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fho._bdr
class_110.field_2138.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_529();
    field_6027.field_2236.method_2809(true, var1, ComponentModelType.field_76, var2, -1);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fhq._bdr
class_110.field_2139.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_529();
    const var2 = arg0.method_526();
    field_6027.field_2236.method_2811(true, var2, var1);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fhs._bdr
class_110.field_2140.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_527();
    const var2 = arg0.g4s();
    field_6027.field_2236.method_2809(true, var1, ComponentModelType.field_3472, var2, -1);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fhu._bdr
class_110.field_2141.method_1925 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6027.field_2236.method_2809(true, var1, ComponentModelType.field_3473, field_6027.method_1744().method_2373(), 0);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fhv._bdr
class_110.field_2142.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_530();
    const var2 = arg0.method_527();
    const var3 = arg0.method_508();
    field_6027.field_2236.method_2809(true, var2, ComponentModelType.field_3473, var3, var1);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fie._bdr
class_110.field_2149.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_508();
    const var3 = arg0.method_171();
    const var4 = arg0.method_171();
    field_6027.field_2236.method_2809(true, var1, ComponentModelType.field_3476, (var2 << 16) | var4, var3);
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fia._bdr
class_110.field_2145.method_1925 = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    let var2 = arg0.method_508();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_527();
    const var4 = field_6027.field_1694.method_2435().getStaticComponent(var3);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 783 obf: bootstrap._kqn
              method_3021: () => unknown[];

              // 783 obf: bootstrap._kqp
              method_3022: () => unknown[];

              // 783 obf: bootstrap._kqm
              method_3020: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_199: () => number }).method_199() === ComponentType.field_76) {
        var5 = field_6027.field_2052.method_2019(Js5ConfigGroup_.field_1126.field_634, var2);
        if (var5 === null) {
            return true;
        }
    }
    field_6027.field_2236.method_2815(true, var3, var2, var1);
    if (var4 !== null && (var4 as typeof var4 & { method_199: () => number }).method_199() === ComponentType.field_76) {
        const var6 = var5!.method_3021();
        const var7 = var5!.method_3022();
        const var8 = var5!.method_3020();
        field_6027.field_2236.method_2812(true, var3, var6[0], var6[1], var8);
        field_6027.field_2236.method_2813(true, var3, var7[0], var7[1], var6[2]);
    }
    field_6027.field_2236.method_1909();
};

// 783 obf: bootstrap.gn._fix._bdr
class_110.field_2163.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_525();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2816(true, var1, var2);
};

// 783 obf: bootstrap.gn._fiy._bdr
class_110.field_2164.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_527();
    const var2 = arg0.method_509();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2820(true, var1, var2);
};

// 783 obf: bootstrap.gn._fhw._bdr
class_110.field_2143.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_509();
    const var3 = (var2 >> 10) & 31;
    const var4 = (var2 >> 5) & 31;
    const var5 = var2 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2806(true, var1, var6);
};

// 783 obf: bootstrap.gn._fld._bdr
class_110.field_2207.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_509();
    const var2 = arg0.method_498();
    const var3 = arg0.method_508();
    const var4 = arg0.method_525();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2819(true, var4, var2, var1, var3);
};

// 783 obf: bootstrap.gn._fle._bdr
class_110.field_2208.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_507();
    const var2 = arg0.method_498();
    const var3 = arg0.g4();
    const var4 = arg0.method_171();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2818(true, var3, var2, var4, var1);
};

// 783 obf: bootstrap.gn._flf._bdr
class_110.field_2209.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_499() == 1;
    const var2 = arg0.method_525();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2822(true, var2, var1);
};

// 783 obf: bootstrap.gn._fhk._bdr
class_110.field_2135.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_500() == 1;
    const var2 = arg0.method_526();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2821(true, var2, var1);
};

// 783 obf: bootstrap.gn._fgd._bdr
class_110.field_2113.method_1925 = (arg0, arg1): void => {
    field_6027.field_1694.method_3460(0);
};

// 783 obf: bootstrap.gn._fid._bdr
class_110.field_2148.method_1925 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_526();
    const var2 = arg0.method_508();
    const var3 = arg0.method_508();
    const var4 = arg0.method_508();
    field_6027.field_2236.method_1909();
    field_6027.field_2236.method_2812(true, var1, var2, var4, var3);
};
