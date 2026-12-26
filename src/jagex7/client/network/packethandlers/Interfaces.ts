import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { class_151 } from '../../../unidentified/class_151';
import { class_50 } from '../../../unidentified/class_50';
import { class_87 } from '../../../unidentified/class_87';
import { class_53 } from '../../../unidentified/class_53';
import { class_90 } from '../../../unidentified/class_90';
import { class_166 } from '../../../unidentified/class_166';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 780 obf: bootstrap.df.a
let field_6133: {
    // 780 obf: bootstrap._cnc
    field_3142: typeof DelayedStateChange;
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2754: (arg0: unknown) => void;
        method_2750: (arg0: unknown) => void;
        method_2709: () => unknown;
        method_2701: () => InterfaceList;
        method_2755: (arg0: unknown, arg1: boolean) => void;
        method_2711: (arg0: unknown) => unknown;
        method_2756: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_2712: (arg0: null) => void;
        method_2757: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_2760: (arg0: unknown, arg1: number, arg2: number, arg3: number | undefined, arg4: unknown) => void;
        method_2765: (arg0: number) => void;
    };
    // 780 obf: bootstrap._cmm
    field_1460: unknown;
    // 780 obf: bootstrap._ob
    field_3124: unknown;
    // 780 obf: bootstrap._nv
    field_1461: unknown;
    // 780 obf: bootstrap._ckk
    sceneManager: unknown;
    // 780 obf: bootstrap._cpw
    field_1691: unknown;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1524: () => unknown };
    // 780 obf: bootstrap._ib
    field_1427: {
        method_1446: (
            arg0: number,
            arg1: number
        ) => { method_2020: () => unknown[]; method_2021: () => unknown[]; method_2019: () => unknown };
    };
};

// 780 obf: bootstrap.df.b
// 780 obf: bootstrap.df
export class Interfaces {
    private constructor() {}

    // 780 obf: bootstrap.df._bi
    static method_7(arg0: {
        // 780 obf: bootstrap._cnc
        field_3142: typeof DelayedStateChange;
        // 780 obf: bootstrap._cku
        field_3094: {
            method_2754: (arg0: unknown) => void;
            method_2750: (arg0: unknown) => void;
            method_2709: () => unknown;
            method_2701: () => InterfaceList;
            method_2755: (arg0: unknown, arg1: boolean) => void;
            method_2711: (arg0: unknown) => unknown;
            method_2756: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_2712: (arg0: null) => void;
            method_2757: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_2760: (arg0: unknown, arg1: number, arg2: number, arg3: number | undefined, arg4: unknown) => void;
            method_2765: (arg0: number) => void;
        };
        // 780 obf: bootstrap._cmm
        field_1460: unknown;
        // 780 obf: bootstrap._ob
        field_3124: typeof ScriptRunner;
        // 780 obf: bootstrap._nv
        field_1461: unknown;
        // 780 obf: bootstrap._ckk
        sceneManager: unknown;
        // 780 obf: bootstrap._cpw
        field_1691: unknown;

        // 780 obf: bootstrap._cjq
        method_1523: () => { method_1524: () => unknown };
        // 780 obf: bootstrap._ib
        field_1427: {
            method_1446: (
                arg0: number,
                arg1: number
            ) => { method_2020: () => unknown[]; method_2021: () => unknown[]; method_2019: () => unknown };
        };
    }): void {
        field_6133 = arg0;
    }
}

// 780 obf: bootstrap.blh._fhr._beb
class_50.field_1613.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_343();
    const var2 = arg0.method_302();
    const var3 = arg0.method_358();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3247(true, var3, var2, var1);
};

// 780 obf: bootstrap.blh._fht._beb
class_50.field_1614.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_341();
    const var2 = arg0.method_358();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3243(true, var2, var1);
};

// 780 obf: bootstrap.blh._fid._beb
class_50.field_1620.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_359();
    const var2 = arg0.method_69();
    const var3 = arg0.method_360();
    const var4 = arg0.method_360();
    const var5 = arg0.method_332();
    const var6 = arg0.method_359();
    field_6133.field_3142.method_3234();
    field_6133.field_3094.method_2754(var2);
    field_6133.field_3094.method_2750(var2);
};

// 780 obf: bootstrap.blh._fie._beb
class_50.field_1621.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_332();
    const var2 = arg0.g4();
    const var3 = arg0.g4();
    const var4 = arg0.method_360();
    const var5 = arg0.method_342();
    const var6 = arg0.method_359();
    const var7 = arg0.method_358();
    if (!field_6133.field_3094.method_2709()) {
        return true;
    }
    if (field_6133.field_3094.method_2701().method_2668(var5, false, undefined) === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    const var8 = class_87({
        field_2128: var5,
        field_3139: var4,
        field_3140: var1,
        field_3141: false
    });
    field_6133.field_3094.method_2755(var8, false);
};

// 780 obf: bootstrap.blh._fig._beb
class_50.field_1622.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_332();
    const var2 = arg0.method_359();
    const var3 = arg0.method_358();
    const var4 = arg0.method_341();
    const var5 = arg0.method_358();
    const var6 = arg0.method_358();
    const var7 = arg0.method_360();
    const var8 = arg0.method_342();
    if (!field_6133.field_3094.method_2709()) {
        return true;
    }
    if (field_6133.field_3094.method_2701().method_2668(var8, false, undefined) === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    const var9 = (
        class_166 as ((arg0: {
            field_2128: unknown;
            field_3139: unknown;
            field_3140: unknown;
            field_3141: boolean;
            field_3784: unknown;
            field_1460: unknown;
            field_3124: unknown;
        }) => class_87) &
            typeof class_166
    )({
        field_2128: var8,
        field_3139: var3,
        field_3140: var1,
        field_3141: false,
        field_3784: var4,
        field_1460: field_6133.field_1460,
        field_3124: field_6133.field_3124
    });
    field_6133.field_3094.method_2755(var9, false);
};

// 780 obf: bootstrap.blh._fih._beb
class_50.field_1623.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_333();
    const var2 = arg0.method_342();
    const var3 = arg0.method_359();
    const var4 = arg0.method_342();
    const var5 = arg0.method_359();
    const var6 = arg0.g4();
    const var7 = arg0.method_359();
    const var8 = arg0.method_359();
    if (!field_6133.field_3094.method_2709()) {
        return true;
    }
    if (field_6133.field_3094.method_2701().method_2668(var2, false, undefined) === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    const var9 = (
        class_53 as ((arg0: {
            field_2128: unknown;
            field_3139: unknown;
            field_3140: unknown;
            field_3141: boolean;
            field_3530: unknown;
            field_1461: unknown;
            field_3124: unknown;
        }) => class_87) &
            typeof class_53
    )({
        field_2128: var2,
        field_3139: var3,
        field_3140: var1,
        field_3141: false,
        field_3530: var4,
        field_1461: field_6133.field_1461,
        field_3124: field_6133.field_3124
    });
    field_6133.field_3094.method_2755(var9, false);
};

// 780 obf: bootstrap.blh._fii._beb
class_50.field_1624.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.method_359();
    const var2 = arg0.method_359();
    const var3 = arg0.method_331();
    const var4 = arg0.method_358();
    const var5 = new CoordGrid(arg0.method_358());
    const var6 = arg0.method_332();
    const var7 = var6 >> 2;
    const var8 = var6 & 3;
    const var9 = arg0.method_360();
    const var10 = arg0.g4();
    const var11 = arg0.method_359();
    const var12 = arg0.method_342();
    if (!field_6133.field_3094.method_2709()) {
        return true;
    }
    if (field_6133.field_3094.method_2701().method_2668(var12, false, undefined) === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    const var13 = new class_151({
        field_1495: var2,
        level: var5.level,
        field_1496: var5.x,
        field_1497: var5.field_954,
        angle: var8,
        field_1498: var7,
        field_1499: LocShape.method_1508(var7)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_87) & typeof SubInterfaceActiveLoc)({
        field_2128: var12,
        field_3139: var11,
        field_3140: var3,
        field_3141: false,
        field_3778: var13,
        field_3124: field_6133.field_3124,
        sceneManager: field_6133.sceneManager
    });
    field_6133.field_3094.method_2755(var14, false);
};

// 780 obf: bootstrap.blh._fik._beb
class_50.field_1625.method_1526 = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    const var2 = arg0.method_342();
    const var3 = arg0.g4();
    const var4 = arg0.method_359();
    const var5 = arg0.method_358();
    const var6 = arg0.method_360();
    const var7 = arg0.method_333();
    const var8 = new CoordGrid(arg0.g4());
    const var9 = arg0.method_69();
    if (!field_6133.field_3094.method_2709()) {
        return true;
    }
    if (field_6133.field_3094.method_2701().method_2668(var9, false, undefined) === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    const var10 = (
        class_90 as ((arg0: {
            field_2128: unknown;
            field_3139: unknown;
            field_3140: unknown;
            field_3141: boolean;
            field_2720: unknown;
            position: CoordGrid;
            field_3124: unknown;
            field_1691: unknown;
        }) => class_87) &
            typeof class_90
    )({
        field_2128: var9,
        field_3139: var6,
        field_3140: var7,
        field_3141: false,
        field_2720: var2,
        position: var8,
        field_3124: field_6133.field_3124,
        field_1691: field_6133.field_1691
    });
    field_6133.field_3094.method_2755(var10, false);
};

// 780 obf: bootstrap.blh._fim._beb
class_50.field_1626.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_359();
    field_6133.field_3142.method_3234();
    const var2 = field_6133.field_3094.method_2711(var1);
    if (var2 !== undefined) {
        field_6133.field_3094.method_2756(var2, true, false);
    }
    field_6133.field_3094.method_2712(null);
};

// 780 obf: bootstrap.blh._fin._beb
class_50.field_1627.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_358();
    const var2 = arg0.method_360();
    field_6133.field_3142.method_3234();
    const var3 = field_6133.field_3094.method_2711(var1);
    const var4 = field_6133.field_3094.method_2711(var2);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6133.field_3094.method_2756(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6133.field_3094.method_2757(var3 as { getInterfaceID: () => unknown }, var2);
    }
};

// 780 obf: bootstrap.blh._fia._beb
class_50.field_1618.method_1526 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_341();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g4();
    const var3 = arg0.method_359();
    let var4 = arg0.method_69();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6133.field_3094.method_2701().getStaticComponent(var3);
    if (var5 === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    field_6133.field_3094.method_2760(var3, var4, var1, var2, undefined);
};

// 780 obf: bootstrap.blh._fhy._beb
class_50.field_1617.method_1526 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_341();
    if (var1 === 65535) {
        var1 = -1;
    }
    let var2 = arg0.method_340();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_341();
    const var4 = arg0.g4();
    const var5 = field_6133.field_3094.method_2701().getStaticComponent(var4);
    if (var5 === null) {
        return true;
    }
    field_6133.field_3142.method_3234();
    field_6133.field_3094.method_2760(var4, var2, var1, undefined, var3);
};

// 780 obf: bootstrap.blh._fhc._beb
class_50.field_1601.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_315();
    const var2 = arg0.method_359();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3238(true, var2, var1);
};

// 780 obf: bootstrap.blh._fho._beb
class_50.field_1611.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_359();
    const var2 = arg0.method_332() === 1;
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3240(true, var1, var2);
};

// 780 obf: bootstrap.blh._fir._beb
class_50.field_1629.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_358();
    const var2 = arg0.g4s();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3241(true, var1, var2);
};

// 780 obf: bootstrap.blh._fhf._beb
class_50.field_1603.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_342();
    const var2 = arg0.g4();
    const var3 = arg0.method_360();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3242(true, var3, ComponentModelType.field_2945, var1, var2);
};

// 780 obf: bootstrap.blh._fhg._beb
class_50.field_1604.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_360();
    field_6133.field_3142.method_3242(true, var1, ComponentModelType.field_2945, field_6133.method_1523().method_1524(), 0);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhh._beb
class_50.field_1605.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_363();
    const var2 = arg0.g4();
    field_6133.field_3142.method_3242(true, var2, ComponentModelType.field_2125, var1, -1);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhi._beb
class_50.field_1606.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_363();
    const var2 = arg0.g4();
    field_6133.field_3142.method_3244(true, var2, var1);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhk._beb
class_50.field_1607.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_359();
    field_6133.field_3142.method_3242(true, var2, ComponentModelType.field_2943, var1, -1);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhl._beb
class_50.field_1608.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_359();
    field_6133.field_3142.method_3242(true, var1, ComponentModelType.field_2944, field_6133.method_1523().method_1524(), 0);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhm._beb
class_50.field_1609.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_358();
    const var2 = arg0.method_360();
    const var3 = arg0.method_342();
    field_6133.field_3142.method_3242(true, var2, ComponentModelType.field_2944, var3, var1);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhw._beb
class_50.field_1616.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_341();
    const var2 = arg0.method_341();
    const var3 = arg0.method_341();
    const var4 = arg0.method_359();
    field_6133.field_3142.method_3242(true, var4, ComponentModelType.field_2947, (var3 << 16) | var2, var1);
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fhq._beb
class_50.field_1612.method_1526 = (arg0: Packet, arg1) => {
    let var1 = arg0.method_69();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_359();
    const var3 = arg0.g4();
    const var4 = field_6133.field_3094.method_2701().getStaticComponent(var3);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 780 obf: bootstrap._kqr
              method_2020: () => unknown[];

              // 780 obf: bootstrap._kqs
              method_2021: () => unknown[];

              // 780 obf: bootstrap._kqp
              method_2019: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_1099: () => number }).method_1099() === ComponentType.field_2125) {
        var5 = field_6133.field_1427.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
        if (var5 === null) {
            return true;
        }
    }
    field_6133.field_3142.method_3248(true, var3, var1, var2);
    if (var4 !== null && (var4 as typeof var4 & { method_1099: () => number }).method_1099() === ComponentType.field_2125) {
        const var6 = var5!.method_2020();
        const var7 = var5!.method_2021();
        const var8 = var5!.method_2019();
        field_6133.field_3142.method_3245(true, var3, var6[0], var6[1], var8);
        field_6133.field_3142.method_3246(true, var3, var7[0], var7[1], var6[2]);
    }
    field_6133.field_3142.method_3234();
};

// 780 obf: bootstrap.blh._fis._beb
class_50.field_1630.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_358();
    const var2 = arg0.g4();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3249(true, var2, var1);
};

// 780 obf: bootstrap.blh._fit._beb
class_50.field_1631.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_342();
    const var2 = arg0.method_360();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3253(true, var2, var1);
};

// 780 obf: bootstrap.blh._fhn._beb
class_50.field_1610.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_341();
    const var2 = arg0.method_358();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3239(true, var2, var6);
};

// 780 obf: bootstrap.blh._fle._beb
class_50.field_1660.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_340();
    const var3 = arg0.method_331();
    const var4 = arg0.method_340();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3252(true, var1, var3, var4, var2);
};

// 780 obf: bootstrap.blh._flf._beb
class_50.field_1661.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_69();
    const var2 = arg0.method_341();
    const var3 = arg0.method_331();
    const var4 = arg0.method_359();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3251(true, var4, var3, var1, var2);
};

// 780 obf: bootstrap.blh._flh._beb
class_50.field_1662.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_360();
    const var2 = arg0.g1() == 1;
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3255(true, var1, var2);
};

// 780 obf: bootstrap.blh._fhd._beb
class_50.field_1602.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_360();
    const var2 = arg0.method_333() == 1;
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3254(true, var1, var2);
};

// 780 obf: bootstrap.blh._ffy._beb
class_50.field_1580.method_1526 = (arg0, arg1): void => {
    field_6133.field_3094.method_2765(0);
};

// 780 obf: bootstrap.blh._fhv._beb
class_50.field_1615.method_1526 = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_340();
    const var2 = arg0.method_340();
    const var3 = arg0.method_342();
    const var4 = arg0.method_358();
    field_6133.field_3142.method_3234();
    field_6133.field_3142.method_3245(true, var4, var2, var1, var3);
};
