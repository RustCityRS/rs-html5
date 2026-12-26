import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { class_35 } from '../../../unidentified/class_35';
import { class_154 } from '../../../unidentified/class_154';
import { class_139 } from '../../../unidentified/class_139';
import { class_53 } from '../../../unidentified/class_53';
import { class_185 } from '../../../unidentified/class_185';
import { class_84 } from '../../../unidentified/class_84';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 789 obf: bootstrap.lh.a
let field_6068: {
    // 789 obf: bootstrap._cmm
    field_3250: typeof DelayedStateChange;
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_3205: (arg0: unknown) => void;
        method_3206: (arg0: unknown) => void;
        method_3207: () => unknown;
        method_1781: () => InterfaceList;
        method_3208: (arg0: unknown, arg1: boolean) => void;
        method_3209: (arg0: unknown) => unknown;
        method_3210: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_3191: (arg0: null) => void;
        method_3211: (arg0: { getInterfaceID: () => unknown }, arg1: number) => void;
        method_3212: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
        method_3213: (arg0: number) => void;
    };
    // 789 obf: bootstrap._cms
    field_1663: unknown;
    // 789 obf: bootstrap._oe
    field_1707: unknown;
    // 789 obf: bootstrap._oc
    field_1662: unknown;
    // 789 obf: bootstrap._ckr
    sceneManager: unknown;
    // 789 obf: bootstrap._cqk
    field_2691: unknown;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1712: () => unknown };
    // 789 obf: bootstrap._ih
    field_1523: {
        method_1493: (
            arg0: number,
            arg1: number
        ) => { method_3105: () => unknown[]; method_3106: () => unknown[]; method_3104: () => unknown };
    };
};

// 789 obf: bootstrap.lh.b
// 789 obf: bootstrap.lh
export class Interfaces {
    private constructor() {}

    // 789 obf: bootstrap.lh._bi
    static method_27(arg0: {
        // 789 obf: bootstrap._cmm
        field_3250: typeof DelayedStateChange;
        // 789 obf: bootstrap._coj
        interfaceManager: {
            method_3205: (arg0: unknown) => void;
            method_3206: (arg0: unknown) => void;
            method_3207: () => unknown;
            method_1781: () => InterfaceList;
            method_3208: (arg0: unknown, arg1: boolean) => void;
            method_3209: (arg0: unknown) => unknown;
            method_3210: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_3191: (arg0: null) => void;
            method_3211: (arg0: { getInterfaceID: () => unknown }, arg1: number) => void;
            method_3212: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
            method_3213: (arg0: number) => void;
        };
        // 789 obf: bootstrap._cms
        field_1663: unknown;
        // 789 obf: bootstrap._oe
        field_1707: typeof ScriptRunner;
        // 789 obf: bootstrap._oc
        field_1662: unknown;
        // 789 obf: bootstrap._ckr
        sceneManager: unknown;
        // 789 obf: bootstrap._cqk
        field_2691: unknown;

        // 789 obf: bootstrap._ckb
        method_1784: () => { method_1712: () => unknown };
        // 789 obf: bootstrap._ih
        field_1523: {
            method_1493: (
                arg0: number,
                arg1: number
            ) => { method_3105: () => unknown[]; method_3106: () => unknown[]; method_3104: () => unknown };
        };
    }): void {
        field_6068 = arg0;
    }
}

// 789 obf: bootstrap.ia._fjw._bdk
class_139.field_2614.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_292();
    const var2 = arg0.method_348();
    const var3 = arg0.method_335();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2103(true, var2, var1, var3);
};

// 789 obf: bootstrap.ia._fjy._bdk
class_139.field_2615.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_350();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2099(true, var2, var1);
};

// 789 obf: bootstrap.ia._fkh._bdk
class_139.field_2621.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_349();
    const var3 = arg0.method_348();
    const var4 = arg0.method_348();
    const var5 = arg0.method_46();
    const var6 = arg0.method_349();
    field_6068.field_3250.method_2089();
    field_6068.interfaceManager.method_3205(var5);
    field_6068.interfaceManager.method_3206(var5);
};

// 789 obf: bootstrap.ia._fki._bdk
class_139.field_2622.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_348();
    const var2 = arg0.method_349();
    const var3 = arg0.method_321();
    const var4 = arg0.method_350();
    const var5 = arg0.method_331();
    const var6 = arg0.method_350();
    const var7 = arg0.method_348();
    if (!field_6068.interfaceManager.method_3207()) {
        return true;
    }
    if (field_6068.interfaceManager.method_1781().method_1789(var5, false, undefined) === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    const var8 = class_35({
        field_2226: var5,
        field_2227: var2,
        field_2228: var3,
        field_2229: false
    });
    field_6068.interfaceManager.method_3208(var8, false);
};

// 789 obf: bootstrap.ia._fkk._bdk
class_139.field_2623.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    const var2 = arg0.method_46();
    const var3 = arg0.g4();
    const var4 = arg0.g4();
    const var5 = arg0.method_350();
    const var6 = arg0.method_332();
    const var7 = arg0.g4();
    const var8 = arg0.method_322();
    if (!field_6068.interfaceManager.method_3207()) {
        return true;
    }
    if (field_6068.interfaceManager.method_1781().method_1789(var6, false, undefined) === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    const var9 = (
        class_185 as ((arg0: {
            field_2226: unknown;
            field_2227: number;
            field_2228: unknown;
            field_2229: boolean;
            field_3552: unknown;
            field_1663: unknown;
            field_1707: unknown;
        }) => class_35) &
            typeof class_185
    )({
        field_2226: var6,
        field_2227: var4,
        field_2228: var8,
        field_2229: false,
        field_3552: var2,
        field_1663: field_6068.field_1663,
        field_1707: field_6068.field_1707
    });
    field_6068.interfaceManager.method_3208(var9, false);
};

// 789 obf: bootstrap.ia._fkl._bdk
class_139.field_2624.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_350();
    const var3 = arg0.method_332();
    const var4 = arg0.method_350();
    const var5 = arg0.method_46();
    const var6 = arg0.method_349();
    const var7 = arg0.method_349();
    const var8 = arg0.method_350();
    if (!field_6068.interfaceManager.method_3207()) {
        return true;
    }
    if (field_6068.interfaceManager.method_1781().method_1789(var3, false, undefined) === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    const var9 = (
        class_84 as ((arg0: {
            field_2226: unknown;
            field_2227: unknown;
            field_2228: number;
            field_2229: boolean;
            field_3560: unknown;
            field_1662: unknown;
            field_1707: unknown;
        }) => class_35) &
            typeof class_84
    )({
        field_2226: var3,
        field_2227: var8,
        field_2228: var1,
        field_2229: false,
        field_3560: var5,
        field_1662: field_6068.field_1662,
        field_1707: field_6068.field_1707
    });
    field_6068.interfaceManager.method_3208(var9, false);
};

// 789 obf: bootstrap.ia._fkn._bdk
class_139.field_2625.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_349();
    const var2 = arg0.method_349();
    const var3 = arg0.method_323();
    const var4 = arg0.method_332();
    const var5 = arg0.method_323();
    const var6 = var5 >> 2;
    const var7 = var5 & 3;
    const var8 = arg0.method_349();
    const var9 = arg0.method_349();
    const var10 = arg0.method_350();
    const var11 = arg0.method_349();
    const var12 = new CoordGrid(arg0.method_349());
    if (!field_6068.interfaceManager.method_3207()) {
        return true;
    }
    if (field_6068.interfaceManager.method_1781().method_1789(var4, false, undefined) === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    const var13 = new class_154({
        field_2516: var8,
        level: var12.level,
        field_2517: var12.x,
        field_2518: var12.field_118,
        angle: var7,
        field_2011: var6,
        field_2519: LocShape.getLayer(var6)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_35) & typeof SubInterfaceActiveLoc)({
        field_2226: var4,
        field_2227: var11,
        field_2228: var3,
        field_2229: false,
        field_2230: var13,
        field_1707: field_6068.field_1707,
        sceneManager: field_6068.sceneManager
    });
    field_6068.interfaceManager.method_3208(var14, false);
};

// 789 obf: bootstrap.ia._fkp._bdk
class_139.field_2626.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_349();
    const var2 = arg0.method_349();
    const var3 = arg0.method_349();
    const var4 = arg0.method_350();
    const var5 = arg0.method_321();
    const var6 = arg0.g4();
    const var7 = new CoordGrid(arg0.method_348());
    const var8 = arg0.method_330();
    const var9 = arg0.method_330();
    if (!field_6068.interfaceManager.method_3207()) {
        return true;
    }
    if (field_6068.interfaceManager.method_1781().method_1789(var9, false, undefined) === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    const var10 = (
        class_53 as ((arg0: {
            field_2226: unknown;
            field_2227: unknown;
            field_2228: unknown;
            field_2229: boolean;
            field_1561: unknown;
            position: CoordGrid;
            field_1707: unknown;
            field_2691: unknown;
        }) => class_35) &
            typeof class_53
    )({
        field_2226: var9,
        field_2227: var2,
        field_2228: var5,
        field_2229: false,
        field_1561: var8,
        position: var7,
        field_1707: field_6068.field_1707,
        field_2691: field_6068.field_2691
    });
    field_6068.interfaceManager.method_3208(var10, false);
};

// 789 obf: bootstrap.ia._fkr._bdk
class_139.field_2627.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_350();
    field_6068.field_3250.method_2089();
    const var2 = field_6068.interfaceManager.method_3209(var1);
    if (var2 !== undefined) {
        field_6068.interfaceManager.method_3210(var2, true, false);
    }
    field_6068.interfaceManager.method_3191(null);
};

// 789 obf: bootstrap.ia._fks._bdk
class_139.field_2628.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    const var2 = arg0.g4();
    field_6068.field_3250.method_2089();
    const var3 = field_6068.interfaceManager.method_3209(var1);
    const var4 = field_6068.interfaceManager.method_3209(var2);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6068.interfaceManager.method_3210(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6068.interfaceManager.method_3211(var3 as { getInterfaceID: () => unknown }, var2);
    }
};

// 789 obf: bootstrap.ia._fke._bdk
class_139.field_2619.method_2309 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_331();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g4();
    let var3 = arg0.method_332();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_349();
    const var5 = field_6068.interfaceManager.method_1781().getStaticComponent(var2);
    if (var5 === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    field_6068.interfaceManager.method_3212(var2, var1, var3, var4, undefined);
};

// 789 obf: bootstrap.ia._fkd._bdk
class_139.field_2618.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_330();
    let var2 = arg0.method_332();
    if (var2 === 65535) {
        var2 = -1;
    }
    let var3 = arg0.method_332();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_350();
    const var5 = field_6068.interfaceManager.method_1781().getStaticComponent(var4);
    if (var5 === null) {
        return true;
    }
    field_6068.field_3250.method_2089();
    field_6068.interfaceManager.method_3212(var4, var2, var3, undefined, var1);
};

// 789 obf: bootstrap.ia._fjh._bdk
class_139.field_2602.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_349();
    const var2 = arg0.method_305();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2093(true, var1, var2);
};

// 789 obf: bootstrap.ia._fju._bdk
class_139.field_2612.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_350();
    const var2 = arg0.method_322() === 1;
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2095(true, var1, var2);
};

// 789 obf: bootstrap.ia._fkw._bdk
class_139.field_2630.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_351();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2096(true, var1, var2);
};

// 789 obf: bootstrap.ia._fjk._bdk
class_139.field_2604.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_349();
    const var3 = arg0.method_330();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2098(true, var2, ComponentModelType.field_3555, var3, var1);
};

// 789 obf: bootstrap.ia._fjl._bdk
class_139.field_2605.method_2309 = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6068.field_3250.method_2098(true, var1, ComponentModelType.field_3555, field_6068.method_1784().method_1712(), 0);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjm._bdk
class_139.field_2606.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    const var2 = arg0.method_351();
    field_6068.field_3250.method_2098(true, var1, ComponentModelType.field_2249, var2, -1);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjn._bdk
class_139.field_2607.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_351();
    const var2 = arg0.g4();
    field_6068.field_3250.method_2100(true, var2, var1);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjo._bdk
class_139.field_2608.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    const var2 = arg0.method_353();
    field_6068.field_3250.method_2098(true, var1, ComponentModelType.field_3553, var2, -1);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjq._bdk
class_139.field_2609.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    field_6068.field_3250.method_2098(true, var1, ComponentModelType.field_3554, field_6068.method_1784().method_1712(), 0);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjr._bdk
class_139.field_2610.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_352();
    const var2 = arg0.method_348();
    const var3 = arg0.method_330();
    field_6068.field_3250.method_2098(true, var2, ComponentModelType.field_3554, var3, var1);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fkb._bdk
class_139.field_2617.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_46();
    const var3 = arg0.method_330();
    const var4 = arg0.method_332();
    field_6068.field_3250.method_2098(true, var1, ComponentModelType.field_3557, (var4 << 16) | var2, var3);
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fjv._bdk
class_139.field_2613.method_2309 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_350();
    let var2 = arg0.method_331();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_348();
    const var4 = field_6068.interfaceManager.method_1781().getStaticComponent(var3);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 789 obf: bootstrap._kum
              method_3105: () => unknown[];

              // 789 obf: bootstrap._kuo
              method_3106: () => unknown[];

              // 789 obf: bootstrap._kuk
              method_3104: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_1072: () => number }).method_1072() === ComponentType.field_2249) {
        var5 = field_6068.field_1523.method_1493(Js5ConfigGroup_.field_490.field_480, var2);
        if (var5 === null) {
            return true;
        }
    }
    field_6068.field_3250.method_2104(true, var3, var2, var1);
    if (var4 !== null && (var4 as typeof var4 & { method_1072: () => number }).method_1072() === ComponentType.field_2249) {
        const var6 = var5!.method_3105();
        const var7 = var5!.method_3106();
        const var8 = var5!.method_3104();
        field_6068.field_3250.method_2101(true, var3, var6[0], var6[1], var8);
        field_6068.field_3250.method_2102(true, var3, var7[0], var7[1], var6[2]);
    }
    field_6068.field_3250.method_2089();
};

// 789 obf: bootstrap.ia._fkx._bdk
class_139.field_2631.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_348();
    const var2 = arg0.g4();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2105(true, var2, var1);
};

// 789 obf: bootstrap.ia._fkz._bdk
class_139.field_2632.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.g4();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2109(true, var2, var1);
};

// 789 obf: bootstrap.ia._fjs._bdk
class_139.field_2611.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_331();
    const var2 = arg0.method_349();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2094(true, var2, var6);
};

// 789 obf: bootstrap.ia._fno._bdk
class_139.field_2660.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_321();
    const var3 = arg0.method_349();
    const var4 = arg0.method_332();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2108(true, var3, var2, var1, var4);
};

// 789 obf: bootstrap.ia._fnp._bdk
class_139.field_2661.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_332();
    const var3 = arg0.method_46();
    const var4 = arg0.method_321();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2107(true, var1, var4, var2, var3);
};

// 789 obf: bootstrap.ia._fnq._bdk
class_139.field_2662.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_323() == 1;
    const var2 = arg0.method_349();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2111(true, var2, var1);
};

// 789 obf: bootstrap.ia._fjj._bdk
class_139.field_2603.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_350();
    const var2 = arg0.method_323() == 1;
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2110(true, var1, var2);
};

// 789 obf: bootstrap.ia._fib._bdk
class_139.field_2582.method_2309 = (arg0, arg1): void => {
    field_6068.interfaceManager.method_3213(0);
};

// 789 obf: bootstrap.ia._fka._bdk
class_139.field_2616.method_2309 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_330();
    const var3 = arg0.method_332();
    const var4 = arg0.method_348();
    field_6068.field_3250.method_2089();
    field_6068.field_3250.method_2101(true, var4, var3, var1, var2);
};
