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
import { class_35 } from '../../../unidentified/class_35';
import { class_94 } from '../../../unidentified/class_94';
import { class_66 } from '../../../unidentified/class_66';
import { class_7 } from '../../../unidentified/class_7';
import { class_29 } from '../../../unidentified/class_29';
import { SubInterfaceActiveLoc } from '../../interface/SubInterfaceActiveLoc';

// 831 obf: bootstrap.bui.a
let field_7034: {
    // 831 obf: bootstrap._cnq
    field_287: typeof DelayedStateChange;
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_3947: (arg0: unknown) => void;
        method_3944: (arg0: unknown) => void;
        method_3933: () => unknown;
        method_1807: () => InterfaceList;
        method_2354: (arg0: unknown, arg1: boolean) => void;
        method_2355: (arg0: unknown) => unknown;
        method_2356: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
        method_2313: (arg0: null) => void;
        method_3948: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
        method_3949: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
        method_3952: (arg0: number) => void;
    };
    // 831 obf: bootstrap._cnv
    field_2178: unknown;
    // 831 obf: bootstrap._on
    field_2256: unknown;
    // 831 obf: bootstrap._om
    field_2177: unknown;
    // 831 obf: bootstrap._clu
    sceneManager: unknown;
    // 831 obf: bootstrap._crv
    field_2377: unknown;

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1734: () => unknown };

    // 831 obf: bootstrap._cld
    method_1895: () => { method_1734: () => unknown };
    // 831 obf: bootstrap._il
    field_1946: {
        method_1483: (
            arg0: number,
            arg1: number
        ) => { method_2565: () => unknown[]; method_2566: () => unknown[]; method_2564: () => unknown };
    };
};

// 831 obf: bootstrap.bui.b
// 831 obf: bootstrap.bui
export class Interfaces {
    private constructor() {}

    // 831 obf: bootstrap.bui._bg
    static method_21(arg0: {
        // 831 obf: bootstrap._cnq
        field_287: typeof DelayedStateChange;
        // 831 obf: bootstrap._cpq
        interfaceManager: {
            method_3947: (arg0: unknown) => void;
            method_3944: (arg0: unknown) => void;
            method_3933: () => unknown;
            method_1807: () => InterfaceList;
            method_2354: (arg0: unknown, arg1: boolean) => void;
            method_2355: (arg0: unknown) => unknown;
            method_2356: (arg0: unknown, arg1: boolean, arg2: boolean) => void;
            method_2313: (arg0: null) => void;
            method_3948: (arg0: { getInterfaceID: () => unknown }, arg1: unknown) => void;
            method_3949: (arg0: unknown, arg1: number, arg2: number, arg3: unknown, arg4: unknown) => void;
            method_3952: (arg0: number) => void;
        };
        // 831 obf: bootstrap._cnv
        field_2178: unknown;
        // 831 obf: bootstrap._on
        field_2256: typeof ScriptRunner;
        // 831 obf: bootstrap._om
        field_2177: unknown;
        // 831 obf: bootstrap._clu
        sceneManager: unknown;
        // 831 obf: bootstrap._crv
        field_2377: unknown;

        // 831 obf: bootstrap._clb
        method_1810: () => { method_1734: () => unknown };

        // 831 obf: bootstrap._cld
        method_1895: () => { method_1734: () => unknown };
        // 831 obf: bootstrap._il
        field_1946: {
            method_1483: (
                arg0: number,
                arg1: number
            ) => { method_2565: () => unknown[]; method_2566: () => unknown[]; method_2564: () => unknown };
        };
    }): void {
        field_7034 = arg0;
    }
}

// 831 obf: bootstrap.cbl._fob._bel
ServerProt.field_186.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_227();
    const var2 = arg0.method_284();
    const var3 = arg0.method_227();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3911(true, var2, var3, var1);
};

// 831 obf: bootstrap.cbl._foc._bel
ServerProt.field_187.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_268();
    const var2 = arg0.g4();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3907(true, var2, var1);
};

// 831 obf: bootstrap.cbl._fol._bel
ServerProt.field_193.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_285();
    const var2 = arg0.g1();
    const var3 = arg0.method_286();
    const var4 = arg0.method_266();
    const var5 = arg0.g4();
    const var6 = arg0.g4();
    field_7034.field_287.method_42();
    field_7034.interfaceManager.method_3947(var4);
    field_7034.interfaceManager.method_3944(var4);
};

// 831 obf: bootstrap.cbl._fom._bel
ServerProt.field_194.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_284();
    const var3 = arg0.method_286();
    const var4 = arg0.method_284();
    const var5 = arg0.method_284();
    const var6 = arg0.method_259();
    const var7 = arg0.method_284();
    if (!field_7034.interfaceManager.method_3933()) {
        return true;
    }
    if (field_7034.interfaceManager.method_1807().method_1815(var1, false, undefined) === null) {
        return true;
    }
    field_7034.field_287.method_42();
    const var8 = class_35({
        field_2352: var1,
        field_2353: var7,
        field_2354: var6,
        field_2355: false
    });
    field_7034.interfaceManager.method_2354(var8, false);
};

// 831 obf: bootstrap.cbl._fon._bel
ServerProt.field_195.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_286();
    const var2 = arg0.method_284();
    const var3 = arg0.method_284();
    const var4 = arg0.g1();
    const var5 = arg0.method_268();
    const var6 = arg0.g4();
    const var7 = arg0.method_285();
    const var8 = arg0.method_226();
    if (!field_7034.interfaceManager.method_3933()) {
        return true;
    }
    if (field_7034.interfaceManager.method_1807().method_1815(var5, false, undefined) === null) {
        return true;
    }
    field_7034.field_287.method_42();
    const var9 = (
        class_7 as ((arg0: {
            field_2352: unknown;
            field_2353: unknown;
            field_2354: number;
            field_2355: boolean;
            field_3693: unknown;
            field_2178: unknown;
            field_2256: unknown;
        }) => class_35) &
            typeof class_7
    )({
        field_2352: var5,
        field_2353: var3,
        field_2354: var4,
        field_2355: false,
        field_3693: var8,
        field_2178: field_7034.field_2178,
        field_2256: field_7034.field_2256
    });
    field_7034.interfaceManager.method_2354(var9, false);
};

// 831 obf: bootstrap.cbl._fop._bel
ServerProt.field_196.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_259();
    const var2 = arg0.method_226();
    const var3 = arg0.method_286();
    const var4 = arg0.method_266();
    const var5 = arg0.method_286();
    const var6 = arg0.method_286();
    const var7 = arg0.method_286();
    const var8 = arg0.method_286();
    if (!field_7034.interfaceManager.method_3933()) {
        return true;
    }
    if (field_7034.interfaceManager.method_1807().method_1815(var4, false, undefined) === null) {
        return true;
    }
    field_7034.field_287.method_42();
    const var9 = (
        class_29 as ((arg0: {
            field_2352: unknown;
            field_2353: unknown;
            field_2354: unknown;
            field_2355: boolean;
            field_4210: unknown;
            field_2177: unknown;
            field_2256: unknown;
        }) => class_35) &
            typeof class_29
    )({
        field_2352: var4,
        field_2353: var3,
        field_2354: var1,
        field_2355: false,
        field_4210: var2,
        field_2177: field_7034.field_2177,
        field_2256: field_7034.field_2256
    });
    field_7034.interfaceManager.method_2354(var9, false);
};

// 831 obf: bootstrap.cbl._fot._bel
ServerProt.field_197.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_284();
    const var2 = arg0.g1();
    const var3 = var2 >> 2;
    const var4 = var2 & 3;
    const var5 = arg0.method_286();
    const var6 = arg0.method_285();
    const var7 = arg0.method_284();
    const var8 = arg0.method_257();
    const var9 = arg0.method_266();
    const var10 = arg0.g4();
    const var11 = arg0.method_284();
    const var12 = new CoordGrid(arg0.method_286());
    if (!field_7034.interfaceManager.method_3933()) {
        return true;
    }
    if (field_7034.interfaceManager.method_1807().method_1815(var9, false, undefined) === null) {
        return true;
    }
    field_7034.field_287.method_42();
    const var13 = new class_66({
        field_2378: var6,
        level: var12.level,
        field_2379: var12.x,
        field_2380: var12.field_1989,
        angle: var4,
        field_2381: var3,
        field_2382: LocShape.getLayer(var3)
    });
    const var14 = (SubInterfaceActiveLoc as ((arg0: unknown) => class_35) & typeof SubInterfaceActiveLoc)({
        field_2352: var9,
        field_2353: var7,
        field_2354: var8,
        field_2355: false,
        field_4209: var13,
        field_2256: field_7034.field_2256,
        sceneManager: field_7034.sceneManager
    });
    field_7034.interfaceManager.method_2354(var14, false);
};

// 831 obf: bootstrap.cbl._fou._bel
ServerProt.field_198.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_285();
    const var2 = arg0.g4();
    const var3 = arg0.g1();
    const var4 = arg0.method_266();
    const var5 = arg0.method_266();
    const var6 = new CoordGrid(arg0.method_286());
    const var7 = arg0.method_286();
    const var8 = arg0.method_286();
    const var9 = arg0.method_285();
    if (!field_7034.interfaceManager.method_3933()) {
        return true;
    }
    if (field_7034.interfaceManager.method_1807().method_1815(var4, false, undefined) === null) {
        return true;
    }
    field_7034.field_287.method_42();
    const var10 = (
        class_94 as ((arg0: {
            field_2352: unknown;
            field_2353: unknown;
            field_2354: number;
            field_2355: boolean;
            field_2193: unknown;
            position: CoordGrid;
            field_2256: unknown;
            field_2377: unknown;
        }) => class_35) &
            typeof class_94
    )({
        field_2352: var4,
        field_2353: var9,
        field_2354: var3,
        field_2355: false,
        field_2193: var5,
        position: var6,
        field_2256: field_7034.field_2256,
        field_2377: field_7034.field_2377
    });
    field_7034.interfaceManager.method_2354(var10, false);
};

// 831 obf: bootstrap.cbl._fow._bel
ServerProt.field_199.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_286();
    field_7034.field_287.method_42();
    const var2 = field_7034.interfaceManager.method_2355(var1);
    if (var2 !== undefined) {
        field_7034.interfaceManager.method_2356(var2, true, false);
    }
    field_7034.interfaceManager.method_2313(null);
};

// 831 obf: bootstrap.cbl._fox._bel
ServerProt.field_200.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    const var2 = arg0.method_286();
    field_7034.field_287.method_42();
    const var3 = field_7034.interfaceManager.method_2355(var1);
    const var4 = field_7034.interfaceManager.method_2355(var2);
    if (var4 !== undefined) {
        const var5 =
            var3 === undefined ||
            (var4 as typeof var4 & { getInterfaceID: () => unknown }).getInterfaceID() !==
                (var3 as typeof var3 & { getInterfaceID: () => unknown }).getInterfaceID();
        field_7034.interfaceManager.method_2356(var4, var5, false);
    }
    if (var3 !== undefined) {
        field_7034.interfaceManager.method_3948(var3 as { getInterfaceID: () => unknown }, var2);
    }
};

// 831 obf: bootstrap.cbl._foh._bel
ServerProt.field_191.handler = (arg0: Packet, arg1) => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    const var2 = arg0.g4();
    let var3 = arg0.method_267();
    if (var3 === 65535) {
        var3 = -1;
    }
    const var4 = arg0.method_284();
    const var5 = field_7034.interfaceManager.method_1807().getStaticComponent(var2);
    if (var5 === null) {
        return true;
    }
    field_7034.field_287.method_42();
    field_7034.interfaceManager.method_3949(var2, var3, var1, var4, undefined);
};

// 831 obf: bootstrap.cbl._fog._bel
ServerProt.field_190.handler = (arg0: Packet, arg1) => {
    let var1 = arg0.method_226();
    if (var1 === 65535) {
        var1 = -1;
    }
    let var2 = arg0.method_226();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_285();
    const var4 = arg0.method_268();
    const var5 = field_7034.interfaceManager.method_1807().getStaticComponent(var3);
    if (var5 === null) {
        return true;
    }
    field_7034.field_287.method_42();
    field_7034.interfaceManager.method_3949(var3, var1, var2, undefined, var4);
};

// 831 obf: bootstrap.cbl._fnj._bel
ServerProt.field_174.handler = (arg0, arg1): void => {
    const var1 = arg0.method_241();
    const var2 = arg0.g4();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3902(true, var2, var1);
};

// 831 obf: bootstrap.cbl._fnv._bel
ServerProt.field_184.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_258() === 1;
    const var2 = arg0.method_285();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3904(true, var2, var1);
};

// 831 obf: bootstrap.cbl._foz._bel
ServerProt.field_202.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_285();
    const var2 = arg0.g4s();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3905(true, var1, var2);
};

// 831 obf: bootstrap.cbl._fpa._bel
ServerProt.field_203.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_286();
    const var3 = field_7034.interfaceManager.method_1807().getStaticComponent(var2);
    if (var3 === null) {
        return true;
    }
    field_7034.field_287.method_42();
    (var3 as typeof var3 & { method_2542: (arg0: number) => void }).method_2542(var1);
};

// 831 obf: bootstrap.cbl._fnm._bel
ServerProt.field_176.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.g4();
    const var3 = arg0.method_284();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3906(true, var2, ComponentModelType.field_3470, var1, var3);
};

// 831 obf: bootstrap.cbl._fnn._bel
ServerProt.field_177.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_286();
    field_7034.field_287.method_3906(true, var1, ComponentModelType.field_3470, field_7034.method_1810().method_1734(), 0);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._ftq._bel
ServerProt.field_284.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    field_7034.field_287.method_3906(true, var1, ComponentModelType.field_3470, field_7034.method_1895().method_1734(), 0);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fno._bel
ServerProt.field_178.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4s();
    const var2 = arg0.method_285();
    field_7034.field_287.method_3906(true, var2, ComponentModelType.field_2023, var1, -1);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fnq._bel
ServerProt.field_179.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_287();
    const var2 = arg0.method_286();
    field_7034.field_287.method_3908(true, var2, var1);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fnr._bel
ServerProt.field_180.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_286();
    const var2 = arg0.method_287();
    field_7034.field_287.method_3906(true, var1, ComponentModelType.field_3468, var2, -1);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fns._bel
ServerProt.field_181.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    field_7034.field_287.method_3906(true, var1, ComponentModelType.field_3469, field_7034.method_1810().method_1734(), 0);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fnt._bel
ServerProt.field_182.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g4();
    const var2 = arg0.method_226();
    const var3 = arg0.method_289();
    field_7034.field_287.method_3906(true, var1, ComponentModelType.field_3469, var2, var3);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._foe._bel
ServerProt.field_189.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_267();
    const var3 = arg0.method_226();
    const var4 = arg0.g4();
    field_7034.field_287.method_3906(true, var4, ComponentModelType.field_3472, (var2 << 16) | var1, var3);
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._foa._bel
ServerProt.field_185.handler = (arg0: Packet, arg1) => {
    const var1 = arg0.method_284();
    let var2 = arg0.method_266();
    if (var2 === 65535) {
        var2 = -1;
    }
    const var3 = arg0.method_285();
    const var4 = field_7034.interfaceManager.method_1807().getStaticComponent(var3);
    if (var4 === null) {
        return true;
    }
    let var5:
        | {
              // 831 obf: bootstrap._lez
              method_2565: () => unknown[];

              // 831 obf: bootstrap._lfb
              method_2566: () => unknown[];

              // 831 obf: bootstrap._lex
              method_2564: () => unknown;
          }
        | undefined;
    if (var4 !== null && (var4 as typeof var4 & { method_1163: () => number }).method_1163() === ComponentType.field_2023) {
        var5 = field_7034.field_1946.method_1483(Js5ConfigGroup_.field_1277.field_1267, var2);
        if (var5 === null) {
            return true;
        }
    }
    field_7034.field_287.method_3912(true, var3, var2, var1);
    if (var4 !== null && (var4 as typeof var4 & { method_1163: () => number }).method_1163() === ComponentType.field_2023) {
        const var6 = var5!.method_2565();
        const var7 = var5!.method_2566();
        const var8 = var5!.method_2564();
        field_7034.field_287.method_3909(true, var3, var6[0], var6[1], var8);
        field_7034.field_287.method_3910(true, var3, var7[0], var7[1], var6[2]);
    }
    field_7034.field_287.method_42();
};

// 831 obf: bootstrap.cbl._fpb._bel
ServerProt.field_204.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    const var2 = arg0.g4();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3913(true, var1, var2);
};

// 831 obf: bootstrap.cbl._fnu._bel
ServerProt.field_183.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_286();
    const var3 = (var1 >> 10) & 31;
    const var4 = (var1 >> 5) & 31;
    const var5 = var1 & 31;
    const var6 = (var3 << 19) + (var4 << 11) + (var5 << 3);
    field_7034.field_287.method_42();
    field_7034.field_287.method_3903(true, var2, var6);
};

// 831 obf: bootstrap.cbl._frj._bel
ServerProt.field_244.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_259();
    const var2 = arg0.method_267();
    const var3 = arg0.method_266();
    const var4 = arg0.method_284();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3916(true, var4, var1, var2, var3);
};

// 831 obf: bootstrap.cbl._frk._bel
ServerProt.field_245.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1();
    const var2 = arg0.method_268();
    const var3 = arg0.method_285();
    const var4 = arg0.method_268();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3915(true, var3, var1, var2, var4);
};

// 831 obf: bootstrap.cbl._frm._bel
ServerProt.field_246.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_284();
    const var2 = arg0.method_257() == 1;
    field_7034.field_287.method_42();
    field_7034.field_287.method_3918(true, var1, var2);
};

// 831 obf: bootstrap.cbl._fnl._bel
ServerProt.field_175.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.g1() == 1;
    const var2 = arg0.method_284();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3917(true, var2, var1);
};

// 831 obf: bootstrap.cbl._flz._bel
ServerProt.field_153.handler = (arg0, arg1): void => {
    field_7034.interfaceManager.method_3952(0);
};

// 831 obf: bootstrap.cbl._fod._bel
ServerProt.field_188.handler = (arg0: Packet, arg1): void => {
    const var1 = arg0.method_266();
    const var2 = arg0.method_268();
    const var3 = arg0.g4();
    const var4 = arg0.method_267();
    field_7034.field_287.method_42();
    field_7034.field_287.method_3909(true, var3, var4, var2, var1);
};
