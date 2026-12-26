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
import { class_51 } from '../../../unidentified/class_51';
import { class_74 } from '../../../unidentified/class_74';
import { class_46 } from '../../../unidentified/class_46';
import { class_18 } from '../../../unidentified/class_18';
import { class_5 } from '../../../unidentified/class_5';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 854 obf: bootstrap.bav.a
let field_6218: {
    // 854 obf: bootstrap._cnm
    field_3216: typeof DelayedStateChange;
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_3189: (arg0: unknown) => void;
        method_3190: (arg0: unknown) => void;
        method_3191: () => unknown;
        method_3192: () => InterfaceList;
        method_2774: (arg0: unknown, arg1: boolean) => void;
        method_2775: (arg0: unknown) => unknown;
        method_2776: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_2736: (arg0: null) => void;
        method_3193: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_3194: (arg0: unknown, arg1: number, arg2: number, arg3: number | undefined, arg4: unknown) => void;
        method_3195: (arg0: number) => void;
    };
    // 854 obf: bootstrap._cns
    field_2342: unknown;
    // 854 obf: bootstrap._om
    field_3123: unknown;
    // 854 obf: bootstrap._oi
    field_2341: unknown;
    // 854 obf: bootstrap._clo
    sceneManager: unknown;
    // 854 obf: bootstrap._cri
    field_2811: unknown;

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2312: () => unknown };
    // 854 obf: bootstrap._iv
    field_1662: {
        method_1522: (
            arg0: number,
            arg1: number
        ) => { method_3070: () => unknown[]; method_3071: () => unknown[]; method_3069: () => unknown };
    };
};

// 854 obf: bootstrap.bav.b
// 854 obf: bootstrap.bav
export class Interfaces {
    private constructor() {}

    // 854 obf: bootstrap.bav._bg
    static method_1(arg0: {
        // 854 obf: bootstrap._cnm
        field_3216: typeof DelayedStateChange;
        // 854 obf: bootstrap._cpi
        interfaceManager: {
            method_3189: (arg0: unknown) => void;
            method_3190: (arg0: unknown) => void;
            method_3191: () => unknown;
            method_3192: () => InterfaceList;
            method_2774: (arg0: unknown, arg1: boolean) => void;
            method_2775: (arg0: unknown) => unknown;
            method_2776: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_2736: (arg0: null) => void;
            method_3193: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_3194: (arg0: unknown, arg1: number, arg2: number, arg3: number | undefined, arg4: unknown) => void;
            method_3195: (arg0: number) => void;
        };
        // 854 obf: bootstrap._cns
        field_2342: unknown;
        // 854 obf: bootstrap._om
        field_3123: typeof ScriptRunner;
        // 854 obf: bootstrap._oi
        field_2341: unknown;
        // 854 obf: bootstrap._clo
        sceneManager: unknown;
        // 854 obf: bootstrap._cri
        field_2811: unknown;

        // 854 obf: bootstrap._ckq
        method_2311: () => { method_2312: () => unknown };
        // 854 obf: bootstrap._iv
        field_1662: {
            method_1522: (
                arg0: number,
                arg1: number
            ) => { method_3070: () => unknown[]; method_3071: () => unknown[]; method_3069: () => unknown };
        };
    }): void {
        field_6218 = arg0;
    }
}

// 854 obf: bootstrap.vu._fkp._bds
ServerProt.field_2469.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_219();
    const var2 = arg0.method_163();
    const var3 = arg0.method_204();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3161(true, var1, var3, var2);
};

// 854 obf: bootstrap.vu._fkq._bds
ServerProt.field_2470.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_218();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3167(true, var2, var1);
};

// 854 obf: bootstrap.vu._fkx._bds
ServerProt.field_2476.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_190();
    const var2 = arg0.method_200();
    const var3 = arg0.method_217();
    const var4 = arg0.g4();
    const var5 = arg0.method_217();
    const var6 = arg0.g4();
    field_6218.field_3216.method_3188();
    field_6218.interfaceManager.method_3189(var2);
    field_6218.interfaceManager.method_3190(var2);
};

// 854 obf: bootstrap.vu._fky._bds
ServerProt.field_2477.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_218();
    const var2 = arg0.method_217();
    const var3 = arg0.method_217();
    const var4 = arg0.g4();
    const var5 = arg0.method_217();
    const var6 = arg0.method_192();
    const var7 = arg0.method_199();
    if (!field_6218.interfaceManager.method_3191()) {
        return true;
    }
    if (field_6218.interfaceManager.method_3192().method_2733(var7, false, undefined) === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    const var8 = class_74({
        field_3241: var7,
        field_3331: var3,
        field_3332: var6,
        field_3333: false
    });
    field_6218.interfaceManager.method_2774(var8, false);
};

// 854 obf: bootstrap.vu._fkz._bds
ServerProt.field_2478.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_191();
    const var2 = arg0.method_219();
    const var3 = arg0.method_219();
    const var4 = arg0.method_112();
    const var5 = arg0.g4();
    const var6 = arg0.method_219();
    const var7 = arg0.method_219();
    const var8 = arg0.method_200();
    if (!field_6218.interfaceManager.method_3191()) {
        return true;
    }
    if (field_6218.interfaceManager.method_3192().method_2733(var8, false, undefined) === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    const var9 = (
        class_18 as ((arg0: {
            field_3241: unknown;
            field_3331: number;
            field_3332: unknown;
            field_3333: boolean;
            field_3523: unknown;
            field_2342: unknown;
            field_3123: unknown;
        }) => class_74) &
            typeof class_18
    )({
        field_3241: var8,
        field_3331: var5,
        field_3332: var1,
        field_3333: false,
        field_3523: var4,
        field_2342: field_6218.field_2342,
        field_3123: field_6218.field_3123
    });
    field_6218.interfaceManager.method_2774(var9, false);
};

// 854 obf: bootstrap.vu._fla._bds
ServerProt.field_2479.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_218();
    const var2 = arg0.method_219();
    const var3 = arg0.method_217();
    const var4 = arg0.method_192();
    const var5 = arg0.method_201();
    const var6 = arg0.g4();
    const var7 = arg0.method_217();
    const var8 = arg0.method_112();
    if (!field_6218.interfaceManager.method_3191()) {
        return true;
    }
    if (field_6218.interfaceManager.method_3192().method_2733(var5, false, undefined) === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    const var9 = (
        class_46 as ((arg0: {
            field_3241: unknown;
            field_3331: unknown;
            field_3332: unknown;
            field_3333: boolean;
            field_3521: unknown;
            field_2341: unknown;
            field_3123: unknown;
        }) => class_74) &
            typeof class_46
    )({
        field_3241: var5,
        field_3331: var2,
        field_3332: var4,
        field_3333: false,
        field_3521: var8,
        field_2341: field_6218.field_2341,
        field_3123: field_6218.field_3123
    });
    field_6218.interfaceManager.method_2774(var9, false);
};

// 854 obf: bootstrap.vu._flb._bds
ServerProt.field_2480.handler = (arg0: Packet, arg1) => {
    const var1 = new CoordGrid(arg0.g4());
    const var2 = arg0.method_217();
    const var3 = arg0.method_219();
    const var4 = arg0.method_217();
    const var5 = arg0.g4();
    const var6 = arg0.method_217();
    const var7 = arg0.method_192();
    const var8 = var7 >> 2;
    const var9 = var7 & 3;
    const var10 = arg0.method_217();
    const var11 = arg0.method_200();
    const var12 = arg0.g1();
    if (!field_6218.interfaceManager.method_3191()) {
        return true;
    }
    if (field_6218.interfaceManager.method_3192().method_2733(var11, false, undefined) === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    const var13 = new class_51({
        field_1695: var6,
        level: var1.level,
        field_1748: var1.x,
        field_1749: var1.field_948,
        angle: var9,
        field_1580: var8,
        field_2809: LocShape.getLayer(var8)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_74) & typeof SubInterfaceActiveLoc)({
        field_3241: var11,
        field_3331: var2,
        field_3332: var12,
        field_3333: false,
        field_3522: var13,
        field_3123: field_6218.field_3123,
        sceneManager: field_6218.sceneManager
    });
    field_6218.interfaceManager.method_2774(var14, false);
};

// 854 obf: bootstrap.vu._flc._bds
ServerProt.field_2481.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_219();
    const var2 = new CoordGrid(arg0.g4());
    const var3 = arg0.method_218();
    const var4 = arg0.g4();
    const var5 = arg0.method_199();
    const var6 = arg0.method_217();
    const var7 = arg0.method_219();
    const var8 = arg0.method_191();
    const var9 = arg0.method_200();
    if (!field_6218.interfaceManager.method_3191()) {
        return true;
    }
    if (field_6218.interfaceManager.method_3192().method_2733(var9, false, undefined) === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    const var10 = (
        class_5 as ((arg0: {
            field_3241: unknown;
            field_3331: unknown;
            field_3332: unknown;
            field_3333: boolean;
            field_3524: unknown;
            position: CoordGrid;
            field_3123: unknown;
            field_2811: unknown;
        }) => class_74) &
            typeof class_5
    )({
        field_3241: var9,
        field_3331: var6,
        field_3332: var8,
        field_3333: false,
        field_3524: var5,
        position: var2,
        field_3123: field_6218.field_3123,
        field_2811: field_6218.field_2811
    });
    field_6218.interfaceManager.method_2774(var10, false);
};

// 854 obf: bootstrap.vu._fld._bds
ServerProt.field_2482.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_219();
    field_6218.field_3216.method_3188();
    const var2 = field_6218.interfaceManager.method_2775(var1);
    if (var2 !== undefined) {
        field_6218.interfaceManager.method_2776(var2, true, false);
    }
    field_6218.interfaceManager.method_2736(null);
};

// 854 obf: bootstrap.vu._fle._bds
ServerProt.field_2483.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_218();
    const var2 = arg0.method_219();
    field_6218.field_3216.method_3188();
    const var3 = field_6218.interfaceManager.method_2775(var2);
    const var4 = field_6218.interfaceManager.method_2775(var1);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_6218.interfaceManager.method_2776(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_6218.interfaceManager.method_3193(var3 as { getInterfaceID: () => unknown }, var1);
    }
};

// 854 obf: bootstrap.vu._fkv._bds
ServerProt.field_2474.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4();
    let var2 = arg0.method_201();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.g4();
    let var4 = arg0.method_201();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6218.interfaceManager.method_3192().getStaticComponent(var1);
    if (var5 === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    field_6218.interfaceManager.method_3194(var1, var4, var2, var3, undefined);
};

// 854 obf: bootstrap.vu._fku._bds
ServerProt.field_2473.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_219();
    let var3 = arg0.method_112();
    if (var3 === 65535) {
        var3 = -1;
    }
    let var4 = arg0.method_201();
    if (var4 === 65535) {
        var4 = -1;
    }
    const var5 = field_6218.interfaceManager.method_3192().getStaticComponent(var2);
    if (var5 === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    field_6218.interfaceManager.method_3194(var2, var4, var3, undefined, var1);
};

// 854 obf: bootstrap.vu._fjy._bds
ServerProt.field_2457.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_217();
    const var2 = arg0.method_111();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3172(true, var1, var2);
};

// 854 obf: bootstrap.vu._fkn._bds
ServerProt.field_2467.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_192() === 1;
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3162(true, var1, var2);
};

// 854 obf: bootstrap.vu._flj._bds
ServerProt.field_2485.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_217();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3168(true, var2, var1);
};

// 854 obf: bootstrap.vu._fll._bds
ServerProt.field_2486.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_219();
    const var3 = field_6218.interfaceManager.method_3192().getStaticComponent(var2);
    if (var3 === null) {
        return true;
    }
    field_6218.field_3216.method_3188();
    (var3 as typeof var3 & { method_3051: (arg0: number) => void }).method_3051(var1);
};

// 854 obf: bootstrap.vu._fkb._bds
ServerProt.field_2459.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.g4();
    const var3 = arg0.method_201();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3169(true, var2, ComponentModelType.field_1898, var3, var1);
};

// 854 obf: bootstrap.vu._fkc._bds
ServerProt.field_2460.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_217();
    field_6218.field_3216.method_3169(true, var1, ComponentModelType.field_1898, field_6218.method_2311().method_2312(), 0);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fqn._bds
ServerProt.field_2566.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_218();
    let var2 = arg0.method_190();
    var2 = -var2 - 2;
    field_6218.field_3216.method_3169(true, var1, ComponentModelType.field_1898, var2, 0);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fke._bds
ServerProt.field_2461.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_222();
    const var2 = arg0.method_217();
    field_6218.field_3216.method_3169(true, var2, ComponentModelType.field_1895, var1, -1);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fkg._bds
ServerProt.field_2462.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_217();
    const var2 = arg0.method_221();
    field_6218.field_3216.method_3174(true, var1, var2);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fkh._bds
ServerProt.field_2463.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_218();
    const var2 = arg0.method_221();
    field_6218.field_3216.method_3169(true, var1, ComponentModelType.field_1896, var2, -1);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fkj._bds
ServerProt.field_2464.handler = (arg0, arg1): void => {
    const var1 = arg0.g4();
    field_6218.field_3216.method_3169(true, var1, ComponentModelType.field_1897, field_6218.method_2311().method_2312(), 0);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fkk._bds
ServerProt.field_2465.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_200();
    const var2 = arg0.g4s();
    const var3 = arg0.g4();
    field_6218.field_3216.method_3169(true, var3, ComponentModelType.field_1897, var1, var2);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fks._bds
ServerProt.field_2472.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_112();
    const var3 = arg0.method_218();
    const var4 = arg0.method_200();
    field_6218.field_3216.method_3169(true, var3, ComponentModelType.field_1900, (var1 << 16) | var4, var2);
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._fko._bds
ServerProt.field_2468.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_217();
    let var2 = arg0.method_200();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_217();
    const var4 = field_6218.interfaceManager.method_3192().getStaticComponent(var3);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 854 obf: bootstrap._ldm
              method_3070: () => unknown[];

              // 854 obf: bootstrap._ldo
              method_3071: () => unknown[];

              // 854 obf: bootstrap._ldl
              method_3069: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_353: () => number }).method_353() === ComponentType.field_1895) {
        var5 = field_6218.field_1662.method_1522(Js5ConfigGroup_.field_597.field_587, var2);
        if (var5 === null) {
            return true;
        }
    }
    field_6218.field_3216.method_3164(true, var3, var2, var1);
    if (var4 !== null && (var4 as typeof var4 & { method_353: () => number }).method_353() === ComponentType.field_1895) {
        const var6 = var5!.method_3070();
        const var7 = var5!.method_3071();
        const var8 = var5!.method_3069();
        field_6218.field_3216.method_3165(true, var3, var6[0], var6[1], var8);
        field_6218.field_3216.method_3166(true, var3, var7[0], var7[1], var6[2]);
    }
    field_6218.field_3216.method_3188();
};

// 854 obf: bootstrap.vu._flm._bds
ServerProt.field_2487.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_218();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3173(true, var1, var2);
};

// 854 obf: bootstrap.vu._fkl._bds
ServerProt.field_2466.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_217();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3163(true, var2, var6);
};

// 854 obf: bootstrap.vu._fnw._bds
ServerProt.field_2526.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_200();
    const var2 = arg0.method_201();
    const var3 = arg0.g4();
    const var4 = arg0.method_192();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3158(true, var3, var4, var1, var2);
};

// 854 obf: bootstrap.vu._fny._bds
ServerProt.field_2527.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_201();
    const var2 = arg0.method_112();
    const var3 = arg0.method_218();
    const var4 = arg0.g1();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3159(true, var3, var4, var2, var1);
};

// 854 obf: bootstrap.vu._fob._bds
ServerProt.field_2528.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_191() == 1;
    const var2 = arg0.method_218();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3171(true, var2, var1);
};

// 854 obf: bootstrap.vu._fka._bds
ServerProt.field_2458.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_219();
    const var2 = arg0.method_191() == 1;
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3170(true, var1, var2);
};

// 854 obf: bootstrap.vu._fiv._bds
ServerProt.field_2436.handler = (arg0, arg1): void => {
    field_6218.interfaceManager.method_3195(0);
};

// 854 obf: bootstrap.vu._fkr._bds
ServerProt.field_2471.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_199();
    const var2 = arg0.method_218();
    const var3 = arg0.method_201();
    const var4 = arg0.method_199();
    field_6218.field_3216.method_3188();
    field_6218.field_3216.method_3165(true, var2, var3, var1, var4);
};
