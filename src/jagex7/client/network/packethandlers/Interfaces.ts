import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { ScriptRunner } from '../../clientscript/ScriptRunner';
import type { DelayedStateChange } from '../../logic/DelayedStateChange';
import type { Packet } from '../../../bytepacking/Packet';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { LocShape } from '../../../game/runetek5/config/loctype/LocShape';
import { ServerProt } from '../../../game/runetek5/network/protocol/ServerProt';
import { CoordGrid } from '../../../game/shared/movement/CoordGrid';
import { class_113 } from '../../../unidentified/class_113';
import { class_100 } from '../../../unidentified/class_100';
import { class_63 } from '../../../unidentified/class_63';
import { class_55 } from '../../../unidentified/class_55';
import { class_33 } from '../../../unidentified/class_33';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 855 obf: bootstrap.bgh.a
let field_6289: {
    // 855 obf: bootstrap._cmp
    field_1581: typeof DelayedStateChange;
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_3332: (arg0: unknown) => void;
        method_3329: (arg0: unknown) => void;
        method_3310: () => unknown;
        method_1246: () => InterfaceList;
        method_3333: (arg0: unknown, arg1: boolean) => void;
        method_3312: (arg0: unknown) => unknown;
        method_3334: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_1252: (arg0: null) => void;
        method_3335: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_3337: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
        method_3340: (arg0: number) => void;
    };
    // 855 obf: bootstrap._cmw
    field_1583: unknown;
    // 855 obf: bootstrap._om
    field_1584: unknown;
    // 855 obf: bootstrap._ol
    field_2318: unknown;
    // 855 obf: bootstrap._ckv
    sceneManager: unknown;
    // 855 obf: bootstrap._cqq
    field_2485: unknown;

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1153: () => unknown };
    // 855 obf: bootstrap._il
    field_1634: {
        method_1317: (
            arg0: number,
            arg1: number
        ) => { method_2283: () => unknown[]; method_2284: () => unknown[]; method_2282: () => unknown };
    };
};

// 855 obf: bootstrap.bgh.b
// 855 obf: bootstrap.bgh
export class Interfaces {
    private constructor() {}

    // 855 obf: bootstrap.bgh._bg
    static method_1(arg0: {
        // 855 obf: bootstrap._cmp
        field_1581: typeof DelayedStateChange;
        // 855 obf: bootstrap._coj
        interfaceManager: {
            method_3332: (arg0: unknown) => void;
            method_3329: (arg0: unknown) => void;
            method_3310: () => unknown;
            method_1246: () => InterfaceList;
            method_3333: (arg0: unknown, arg1: boolean) => void;
            method_3312: (arg0: unknown) => unknown;
            method_3334: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_1252: (arg0: null) => void;
            method_3335: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_3337: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
            method_3340: (arg0: number) => void;
        };
        // 855 obf: bootstrap._cmw
        field_1583: unknown;
        // 855 obf: bootstrap._om
        field_1584: typeof ScriptRunner;
        // 855 obf: bootstrap._ol
        field_2318: unknown;
        // 855 obf: bootstrap._ckv
        sceneManager: unknown;
        // 855 obf: bootstrap._cqq
        field_2485: unknown;

        // 855 obf: bootstrap._cka
        method_1149: () => { method_1153: () => unknown };
        // 855 obf: bootstrap._il
        field_1634: {
            method_1317: (
                arg0: number,
                arg1: number
            ) => { method_2283: () => unknown[]; method_2284: () => unknown[]; method_2282: () => unknown };
        };
    }): void {
        field_6289 = arg0;
    }
}

// 855 obf: bootstrap.zs._fka._bdo
ServerProt.field_2577.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_689();
    const var2 = arg0.method_689();
    const var3 = arg0.method_704();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3592(true, var3, var2, var1);
};

// 855 obf: bootstrap.zs._fkc._bdo
ServerProt.field_2578.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_688();
    const var2 = arg0.method_704();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3593(true, var2, var1);
};

// 855 obf: bootstrap.zs._fkm._bdo
ServerProt.field_2584.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_678();
    const var2 = arg0.method_705();
    const var3 = arg0.g4();
    const var4 = arg0.g4();
    const var5 = arg0.method_686();
    const var6 = arg0.method_706();
    field_6289.field_1581.method_3349();
    field_6289.interfaceManager.method_3332(var5);
    field_6289.interfaceManager.method_3329(var5);
};

// 855 obf: bootstrap.zs._fkn._bdo
ServerProt.field_2585.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_688();
    const var2 = arg0.method_706();
    const var3 = arg0.g4();
    const var4 = arg0.method_705();
    const var5 = arg0.method_678();
    const var6 = arg0.method_705();
    const var7 = arg0.method_706();
    if (!field_6289.interfaceManager.method_3310()) {
        return true;
    }
    if (field_6289.interfaceManager.method_1246().method_1305(var1, false, undefined) === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    const var8 = class_113({
        field_2372: var1,
        field_3135: var3,
        field_3136: var5,
        field_3137: false
    });
    field_6289.interfaceManager.method_3333(var8, false);
};

// 855 obf: bootstrap.zs._fkp._bdo
ServerProt.field_2586.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_688();
    const var2 = arg0.method_677();
    const var3 = arg0.method_704();
    const var4 = arg0.method_142();
    const var5 = arg0.method_705();
    const var6 = arg0.method_706();
    const var7 = arg0.method_704();
    const var8 = arg0.method_706();
    if (!field_6289.interfaceManager.method_3310()) {
        return true;
    }
    if (field_6289.interfaceManager.method_1246().method_1305(var4, false, undefined) === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    const var9 = (
        class_33 as ((arg0: {
            field_2372: unknown;
            field_3135: unknown;
            field_3136: unknown;
            field_3137: boolean;
            field_3642: unknown;
            field_1583: unknown;
            field_1584: unknown;
        }) => class_113) &
            typeof class_33
    )({
        field_2372: var4,
        field_3135: var6,
        field_3136: var2,
        field_3137: false,
        field_3642: var1,
        field_1583: field_6289.field_1583,
        field_1584: field_6289.field_1584
    });
    field_6289.interfaceManager.method_3333(var9, false);
};

// 855 obf: bootstrap.zs._fkr._bdo
ServerProt.field_2587.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g1();
    const var2 = arg0.method_686();
    const var3 = arg0.method_706();
    const var4 = arg0.method_706();
    const var5 = arg0.method_704();
    const var6 = arg0.method_688();
    const var7 = arg0.g4();
    const var8 = arg0.method_706();
    if (!field_6289.interfaceManager.method_3310()) {
        return true;
    }
    if (field_6289.interfaceManager.method_1246().method_1305(var2, false, undefined) === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    const var9 = (
        class_63 as ((arg0: {
            field_2372: unknown;
            field_3135: unknown;
            field_3136: number;
            field_3137: boolean;
            field_3639: unknown;
            field_2318: unknown;
            field_1584: unknown;
        }) => class_113) &
            typeof class_63
    )({
        field_2372: var2,
        field_3135: var8,
        field_3136: var1,
        field_3137: false,
        field_3639: var6,
        field_2318: field_6289.field_2318,
        field_1584: field_6289.field_1584
    });
    field_6289.interfaceManager.method_3333(var9, false);
};

// 855 obf: bootstrap.zs._fkt._bdo
ServerProt.field_2588.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_677();
    const var2 = var1 >> 2;
    const var3 = var1 & 3;
    const var4 = arg0.g4();
    const var5 = arg0.method_706();
    const var6 = arg0.g4();
    const var7 = arg0.method_704();
    const var8 = arg0.method_706();
    const var9 = arg0.g1();
    const var10 = new CoordGrid(arg0.g4());
    const var11 = arg0.method_704();
    const var12 = arg0.method_687();
    if (!field_6289.interfaceManager.method_3310()) {
        return true;
    }
    if (field_6289.interfaceManager.method_1246().method_1305(var12, false, undefined) === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    const var13 = new class_100({
        field_2112: var8,
        level: var10.level,
        field_2895: var10.x,
        field_2896: var10.field_1636,
        angle: var3,
        field_2116: var2,
        field_3336: LocShape.getLayer(var2)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_113) & typeof SubInterfaceActiveLoc)({
        field_2372: var12,
        field_3135: var11,
        field_3136: var9,
        field_3137: false,
        field_3138: var13,
        field_1584: field_6289.field_1584,
        sceneManager: field_6289.sceneManager
    });
    field_6289.interfaceManager.method_3333(var14, false);
};

// 855 obf: bootstrap.zs._fku._bdo
ServerProt.field_2589.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_705();
    const var2 = arg0.method_688();
    const var3 = new CoordGrid(arg0.g4());
    const var4 = arg0.method_705();
    const var5 = arg0.g4();
    const var6 = arg0.g4();
    const var7 = arg0.g1();
    const var8 = arg0.method_142();
    const var9 = arg0.g4();
    if (!field_6289.interfaceManager.method_3310()) {
        return true;
    }
    if (field_6289.interfaceManager.method_1246().method_1305(var8, false, undefined) === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    const var10 = (
        class_55 as ((arg0: {
            field_2372: unknown;
            field_3135: unknown;
            field_3136: number;
            field_3137: boolean;
            field_3294: unknown;
            position: CoordGrid;
            field_1584: unknown;
            field_2485: unknown;
        }) => class_113) &
            typeof class_55
    )({
        field_2372: var8,
        field_3135: var4,
        field_3136: var7,
        field_3137: false,
        field_3294: var2,
        position: var3,
        field_1584: field_6289.field_1584,
        field_2485: field_6289.field_2485
    });
    field_6289.interfaceManager.method_3333(var10, false);
};

// 855 obf: bootstrap.zs._fkw._bdo
ServerProt.field_2590.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_704();
    field_6289.field_1581.method_3349();
    const var2 = field_6289.interfaceManager.method_3312(var1);
    if (var2 !== undefined) {
        field_6289.interfaceManager.method_3334(var2, true, false);
    }
    field_6289.interfaceManager.method_1252(null);
};

// 855 obf: bootstrap.zs._fky._bdo
ServerProt.field_2591.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.g4();
    field_6289.field_1581.method_3349();
    const var3 = field_6289.interfaceManager.method_3312(var2);
    const var4 = field_6289.interfaceManager.method_3312(var1);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6289.interfaceManager.method_3334(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6289.interfaceManager.method_3335(var3 as { getInterfaceID: () => unknown }, var1);
    }
};

// 855 obf: bootstrap.zs._fki._bdo
ServerProt.field_2582.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_706();
    let var2 = arg0.method_688();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_706();
    let var4 = arg0.method_687();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6289.interfaceManager.method_1246().getStaticComponent(var1);
    if (var5 === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    field_6289.interfaceManager.method_3337(var1, var4, var2, var3, undefined);
};

// 855 obf: bootstrap.zs._fkh._bdo
ServerProt.field_2581.handler = (arg0: Packet, arg1) => {
    let var1 = arg0.method_686();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.method_706();
    let var3 = arg0.method_686();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_687();
    const var5 = field_6289.interfaceManager.method_1246().getStaticComponent(var2);
    if (var5 === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    field_6289.interfaceManager.method_3337(var2, var1, var3, undefined, var4);
};

// 855 obf: bootstrap.zs._fjj._bdo
ServerProt.field_2565.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.method_661();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3594(true, var1, var2);
};

// 855 obf: bootstrap.zs._fjw._bdo
ServerProt.field_2575.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_706();
    const var2 = arg0.g1() === 1;
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3595(true, var1, var2);
};

// 855 obf: bootstrap.zs._flb._bdo
ServerProt.field_2593.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_709();
    const var2 = arg0.method_704();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3596(true, var2, var1);
};

// 855 obf: bootstrap.zs._fld._bdo
ServerProt.field_2594.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    const var2 = arg0.method_708();
    const var3 = field_6289.interfaceManager.method_1246().getStaticComponent(var1);
    if (var3 === null) {
        return true;
    }
    field_6289.field_1581.method_3349();
    (var3 as typeof var3 & { method_2260: (arg0: unknown) => void }).method_2260(var2);
};

// 855 obf: bootstrap.zs._fjm._bdo
ServerProt.field_2567.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.method_688();
    const var3 = arg0.method_706();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_3093, var2, var3);
};

// 855 obf: bootstrap.zs._fjn._bdo
ServerProt.field_2568.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_706();
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_3093, field_6289.method_1149().method_1153(), 0);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fqa._bdo
ServerProt.field_2672.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    let var2 = arg0.method_677();
    var2 = -var2 - 2;
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_3093, var2, 0);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fjo._bdo
ServerProt.field_2569.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.method_707();
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_1621, var2, -1);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fjq._bdo
ServerProt.field_2570.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_707();
    const var2 = arg0.method_704();
    field_6289.field_1581.method_3598(true, var2, var1);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fjs._bdo
ServerProt.field_2571.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_706();
    const var2 = arg0.method_709();
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_3091, var2, -1);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fjt._bdo
ServerProt.field_2572.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6289.field_1581.method_3597(true, var1, ComponentModelType.field_3092, field_6289.method_1149().method_1153(), 0);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fju._bdo
ServerProt.field_2573.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_687();
    const var2 = arg0.method_707();
    const var3 = arg0.g4();
    field_6289.field_1581.method_3597(true, var3, ComponentModelType.field_3092, var1, var2);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fkg._bdo
ServerProt.field_2580.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_142();
    const var3 = arg0.method_705();
    const var4 = arg0.method_686();
    field_6289.field_1581.method_3597(true, var3, ComponentModelType.field_3095, (var2 << 16) | var1, var4);
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fjy._bdo
ServerProt.field_2576.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_705();
    let var2 = arg0.method_687();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.g4();
    const var4 = field_6289.interfaceManager.method_1246().getStaticComponent(var1);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 855 obf: bootstrap._lds
              method_2283: () => unknown[];

              // 855 obf: bootstrap._ldt
              method_2284: () => unknown[];

              // 855 obf: bootstrap._ldr
              method_2282: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_1145: () => number }).method_1145() === ComponentType.field_1621) {
        var5 = field_6289.field_1634.method_1317(Js5ConfigGroup_.field_340.field_330, var2);
        if (var5 === null) {
            return true;
        }
    }
    field_6289.field_1581.method_3599(true, var1, var2, var3);
    if (var4 !== null && (var4 as typeof var4 & { method_1145: () => number }).method_1145() === ComponentType.field_1621) {
        const var6 = var5!.method_2283();
        const var7 = var5!.method_2284();
        const var8 = var5!.method_2282();
        field_6289.field_1581.method_3600(true, var1, var6[0], var6[1], var8);
        field_6289.field_1581.method_3601(true, var1, var7[0], var7[1], var6[2]);
    }
    field_6289.field_1581.method_3349();
};

// 855 obf: bootstrap.zs._fle._bdo
ServerProt.field_2595.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.method_704();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3602(true, var2, var1);
};

// 855 obf: bootstrap.zs._fjv._bdo
ServerProt.field_2574.handler = (arg0, arg1): void => {
    const var1 = arg0.method_142();
    const var2 = arg0.g4();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3603(true, var2, var6);
};

// 855 obf: bootstrap.zs._fnp._bdo
ServerProt.field_2633.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_687();
    const var2 = arg0.g1();
    const var3 = arg0.method_705();
    const var4 = arg0.method_687();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3604(true, var3, var2, var1, var4);
};

// 855 obf: bootstrap.zs._fnq._bdo
ServerProt.field_2634.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_679();
    const var3 = arg0.method_686();
    const var4 = arg0.g4();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3605(true, var4, var2, var1, var3);
};

// 855 obf: bootstrap.zs._fnr._bdo
ServerProt.field_2635.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1() == 1;
    const var2 = arg0.method_706();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3606(true, var2, var1);
};

// 855 obf: bootstrap.zs._fjk._bdo
ServerProt.field_2566.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_705();
    const var2 = arg0.g1() == 1;
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3607(true, var1, var2);
};

// 855 obf: bootstrap.zs._fie._bdo
ServerProt.field_2545.handler = (arg0, arg1): void => {
    field_6289.interfaceManager.method_3340(0);
};

// 855 obf: bootstrap.zs._fke._bdo
ServerProt.field_2579.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_686();
    const var2 = arg0.method_686();
    const var3 = arg0.method_142();
    const var4 = arg0.method_704();
    field_6289.field_1581.method_3349();
    field_6289.field_1581.method_3600(true, var4, var2, var3, var1);
};
