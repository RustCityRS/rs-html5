import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { class_162 } from '../../../unidentified/class_162';
import type { class_168 } from '../../../unidentified/class_168';
import type { ConfigProvider } from '../../config/ConfigProvider';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { ObjCountMode } from '../../../game/runetek5/config/iftype/ObjCountMode';
import { ServerKeyProperties } from '../../../game/runetek5/config/iftype/componentproperties/ServerKeyProperties';
import { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_23 } from '../../../unidentified/class_23';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 780 obf: bootstrap.buc.aN
let field_6301: {
    // 780 obf: bootstrap._ib
    field_1427: typeof ConfigProvider;
    // 780 obf: bootstrap._cku
    field_3094: {
        method_2631: () => { method_1687: () => number };
        method_2715: (arg0: boolean) => void;
        method_2764: (
            arg0:
                | {
                      method_1699: (arg0: number) => void;
                      method_1700: (arg0: number) => void;
                      method_1692: (arg0: number) => void;
                      method_1694: (arg0: number) => void;
                      method_1099: () => number;
                      getStaticID: () => number;
                      method_1687: () => number;
                  }
                | {
                      method_1701: (arg0: number) => void;
                      method_1702: (arg0: number) => void;
                      method_1099: () => number;
                      method_2440: (arg0: number) => void;
                      method_2442: (arg0: number) => void;
                      method_1696: (arg0: number) => void;
                      method_1698: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1099: () => number;
                  },
            arg1: unknown
        ) => void;
        method_2763: (
            arg0:
                | {
                      method_1699: (arg0: number) => void;
                      method_1700: (arg0: number) => void;
                      method_1692: (arg0: number) => void;
                      method_1694: (arg0: number) => void;
                      method_1099: () => number;
                      getStaticID: () => number;
                      method_1687: () => number;
                  }
                | {
                      method_1701: (arg0: number) => void;
                      method_1702: (arg0: number) => void;
                      method_1099: () => number;
                      method_2440: (arg0: number) => void;
                      method_2442: (arg0: number) => void;
                      method_1696: (arg0: number) => void;
                      method_1698: (arg0: number) => void;
                  }
                | { method_2408: (arg0: number) => void; method_2410: (arg0: number) => void; method_1099: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1099: () => number;
                  },
            arg1: unknown,
            arg2?: boolean
        ) => void;
        method_2773: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        method_1720: (arg0: unknown) => { method_1678: () => unknown };
        method_2708: () => unknown;
        method_2710: () => unknown;
        method_2767: () => void;
        method_2766: (arg0: unknown) => void;
    };
    // 780 obf: bootstrap._cnc
    field_3142: {
        method_3253: (arg0: boolean, arg1: unknown) => void;
        method_3251: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_3250: (arg0: boolean, arg1: unknown) => void;
        method_3247: (arg0: boolean, arg1: unknown) => void;
        method_3240: (arg0: boolean, arg1: unknown) => void;
        method_3239: (arg0: boolean, arg1: unknown) => void;
        method_3248: (arg0: boolean, arg1: unknown) => void;
        method_3245: (arg0: boolean, arg1: unknown) => void;
        method_3246: (arg0: boolean, arg1: unknown) => void;
        method_3243: (arg0: boolean, arg1: unknown) => void;
        method_3241: (arg0: boolean, arg1: unknown) => void;
        method_3242: (arg0: boolean, arg1: unknown) => void;
        method_3254: (arg0: boolean, arg1: unknown) => void;
        method_3255: (arg0: boolean, arg1: unknown) => void;
        method_3238: (arg0: boolean, arg1: unknown) => void;
        method_3249: (arg0: boolean, arg1: unknown) => void;
        method_3244: (arg0: boolean, arg1: unknown) => void;
    };
    // 780 obf: bootstrap._cki
    field_3046: { method_765: (arg0: unknown) => unknown };

    // 780 obf: bootstrap.ifbuttonx
    ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

    // 780 obf: bootstrap._nwv
    method_2708: () => number;

    // 780 obf: bootstrap._cjq
    method_1523: () => { method_1524: () => unknown };
};
// 780 obf: bootstrap.buc.ar
let field_6302: typeof field_6301.field_1427;
// 780 obf: bootstrap.buc.M
let field_6303: InterfaceList;
// 780 obf: bootstrap.buc.ac
let field_6304: {
    // 780 obf: bootstrap._obc
    method_2764: (
        arg0:
            | {
                  method_1699: (arg0: number) => void;
                  method_1700: (arg0: number) => void;
                  method_1692: (arg0: number) => void;
                  method_1694: (arg0: number) => void;
                  method_1099: () => number;
                  getStaticID: () => number;
                  method_1687: () => number;
              }
            | {
                  method_1701: (arg0: number) => void;
                  method_1702: (arg0: number) => void;
                  method_1099: () => number;
                  method_2440: (arg0: number) => void;
                  method_2442: (arg0: number) => void;
                  method_1696: (arg0: number) => void;
                  method_1698: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1099: () => number;
              },
        arg1: unknown
    ) => void;

    // 780 obf: bootstrap._oba
    method_2763: (
        arg0:
            | {
                  method_1699: (arg0: number) => void;
                  method_1700: (arg0: number) => void;
                  method_1692: (arg0: number) => void;
                  method_1694: (arg0: number) => void;
                  method_1099: () => number;
                  getStaticID: () => number;
                  method_1687: () => number;
              }
            | {
                  method_1701: (arg0: number) => void;
                  method_1702: (arg0: number) => void;
                  method_1099: () => number;
                  method_2440: (arg0: number) => void;
                  method_2442: (arg0: number) => void;
                  method_1696: (arg0: number) => void;
                  method_1698: (arg0: number) => void;
              }
            | { method_2408: (arg0: number) => void; method_2410: (arg0: number) => void; method_1099: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1099: () => number;
              },
        arg1: unknown,
        arg2?: boolean
    ) => void;

    // 780 obf: bootstrap._ocb
    method_2773: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 780 obf: bootstrap._hgf
    method_1720: (arg0: unknown) => { method_1678: () => unknown };

    // 780 obf: bootstrap._nwv
    method_2708: () => unknown;

    // 780 obf: bootstrap._nwz
    method_2710: () => unknown;

    // 780 obf: bootstrap._obh
    method_2767: () => void;

    // 780 obf: bootstrap._obf
    method_2766: (arg0: unknown) => void;
};
// 780 obf: bootstrap.buc.a
let field_6305: {
    // 780 obf: bootstrap._lam
    method_3253: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._laj
    method_3251: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 780 obf: bootstrap._lah
    method_3250: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._lae
    method_3247: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzu
    method_3240: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzt
    method_3239: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._laf
    method_3248: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._lab
    method_3245: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._lad
    method_3246: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzy
    method_3243: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzv
    method_3241: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzx
    method_3242: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._lao
    method_3254: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._laq
    method_3255: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._kzs
    method_3238: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._lag
    method_3249: (arg0: boolean, arg1: unknown) => void;

    // 780 obf: bootstrap._laa
    method_3244: (arg0: boolean, arg1: unknown) => void;
};
// 780 obf: bootstrap.buc.at
let field_6306: {
    // 780 obf: bootstrap._zi
    method_765: (arg0: unknown) => unknown;
};
// 780 obf: bootstrap.buc.V
let method_4813: typeof InterfaceCore.method_3572;
// 780 obf: bootstrap.buc.S
let method_4814: typeof InterfaceCore.method_3574;
// 780 obf: bootstrap.buc.Q
let method_4815: (
    arg0:
        | { field_1998: number[]; field_1999: number; field_2000: string[]; field_2001: number }
        | { field_1998: unknown[]; field_1999: number }
) => unknown;

// 780 obf: bootstrap.buc.bD
// 780 obf: bootstrap.buc
export class InterfaceComponents {
    private constructor() {}

    // 780 obf: bootstrap.buc._bi
    static method_7(
        arg0: {
            // 780 obf: bootstrap._ib
            field_1427: typeof ConfigProvider;
            // 780 obf: bootstrap._cku
            field_3094: {
                method_2631: () => { method_1687: () => number };
                method_2715: (arg0: boolean) => void;
                method_2764: (
                    arg0:
                        | {
                              method_1699: (arg0: number) => void;
                              method_1700: (arg0: number) => void;
                              method_1692: (arg0: number) => void;
                              method_1694: (arg0: number) => void;
                              method_1099: () => number;
                              getStaticID: () => number;
                              method_1687: () => number;
                          }
                        | {
                              method_1701: (arg0: number) => void;
                              method_1702: (arg0: number) => void;
                              method_1099: () => number;
                              method_2440: (arg0: number) => void;
                              method_2442: (arg0: number) => void;
                              method_1696: (arg0: number) => void;
                              method_1698: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1099: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_2763: (
                    arg0:
                        | {
                              method_1699: (arg0: number) => void;
                              method_1700: (arg0: number) => void;
                              method_1692: (arg0: number) => void;
                              method_1694: (arg0: number) => void;
                              method_1099: () => number;
                              getStaticID: () => number;
                              method_1687: () => number;
                          }
                        | {
                              method_1701: (arg0: number) => void;
                              method_1702: (arg0: number) => void;
                              method_1099: () => number;
                              method_2440: (arg0: number) => void;
                              method_2442: (arg0: number) => void;
                              method_1696: (arg0: number) => void;
                              method_1698: (arg0: number) => void;
                          }
                        | { method_2408: (arg0: number) => void; method_2410: (arg0: number) => void; method_1099: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1099: () => number;
                          },
                    arg1: unknown,
                    arg2?: boolean
                ) => void;
                method_2773: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_1720: (arg0: unknown) => { method_1678: () => unknown };
                method_2708: () => unknown;
                method_2710: () => unknown;
                method_2767: () => void;
                method_2766: (arg0: unknown) => void;
            };
            // 780 obf: bootstrap._cnc
            field_3142: {
                method_3253: (arg0: boolean, arg1: unknown) => void;
                method_3251: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_3250: (arg0: boolean, arg1: unknown) => void;
                method_3247: (arg0: boolean, arg1: unknown) => void;
                method_3240: (arg0: boolean, arg1: unknown) => void;
                method_3239: (arg0: boolean, arg1: unknown) => void;
                method_3248: (arg0: boolean, arg1: unknown) => void;
                method_3245: (arg0: boolean, arg1: unknown) => void;
                method_3246: (arg0: boolean, arg1: unknown) => void;
                method_3243: (arg0: boolean, arg1: unknown) => void;
                method_3241: (arg0: boolean, arg1: unknown) => void;
                method_3242: (arg0: boolean, arg1: unknown) => void;
                method_3254: (arg0: boolean, arg1: unknown) => void;
                method_3255: (arg0: boolean, arg1: unknown) => void;
                method_3238: (arg0: boolean, arg1: unknown) => void;
                method_3249: (arg0: boolean, arg1: unknown) => void;
                method_3244: (arg0: boolean, arg1: unknown) => void;
            };
            // 780 obf: bootstrap._cki
            field_3046: { method_765: (arg0: unknown) => unknown };

            // 780 obf: bootstrap.ifbuttonx
            ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

            // 780 obf: bootstrap._nwv
            method_2708: () => number;

            // 780 obf: bootstrap._cjq
            method_1523: () => { method_1524: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_6301 = arg0;
        field_6302 = field_6301.field_1427;
        field_6303 = arg1;
        field_6304 = field_6301.field_3094;
        field_6305 = field_6301.field_3142;
        field_6306 = field_6301.field_3046;
        method_4813 = InterfaceCore.method_3572;
        method_4814 = InterfaceCore.method_3574;
        method_4815 = InterfaceCore.method_3576;
    }
}

// 780 obf: bootstrap.buc.x
const method_4816 = (
    arg0: {
        // 780 obf: bootstrap._hij
        method_1752: (arg0: number, arg1: number) => void;

        // 780 obf: bootstrap._hil
        method_1753: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_168
) => {
    arg2.field_1999 -= 2;
    const var1 = arg2.field_1998[arg2.field_1999];
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    const var3 = field_6302.method_1446(Js5ConfigGroup_.field_338.field_327, var1);
    if (var3 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_1986: () => unknown }).method_1986()) {
        arg0.method_1752(var1, var2);
    } else {
        arg0.method_1753(var1);
    }
};

// 780 obf: bootstrap.bfm._qio._bce
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4816) => boolean) & typeof method_4814)(arg0, method_4816);

// 780 obf: bootstrap.bfm._qbu._bce
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4816) => boolean) & typeof method_4813)(arg0, method_4816);

// 780 obf: bootstrap.bfm._qci._bce
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4816) => boolean) & typeof method_4813)(arg0, method_4816);

// 780 obf: bootstrap.buc.aV
const method_4817 = (
    arg0: {
        // 780 obf: bootstrap._hij
        method_1752: (arg0: unknown, arg1: unknown) => void;

        // 780 obf: bootstrap._hil
        method_1753: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: class_168
) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_2000[--arg2.field_2001];
    const var3 = field_6302.method_1446(Js5ConfigGroup_.field_338.field_327, var1);
    if (var3 === null) {
        arg2.field_1999++;
        arg2.field_2001++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_1987: () => unknown }).method_1987()) {
        arg0.method_1752(var1, var2);
    } else {
        arg0.method_1753(var1);
    }
};

// 780 obf: bootstrap.bfm._qip._bce
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4817) => boolean) & typeof method_4814)(arg0, method_4817);

// 780 obf: bootstrap.bfm._qcb._bce
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4817) => boolean) & typeof method_4813)(arg0, method_4817);

// 780 obf: bootstrap.buc.L
const method_4818 = (
    arg0: { method_2446: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_1999 -= 3;
    const var1 = arg2.field_1998[arg2.field_1999];
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    const var3 = arg2.field_1998[arg2.field_1999 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2446(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3253(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qit._bce
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4818) => boolean) & typeof method_4814)(arg0, method_4818);

// 780 obf: bootstrap.bfm._qce._bce
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4818) => boolean) & typeof method_4813)(arg0, method_4818);

// 780 obf: bootstrap.buc.ai
const method_4819 = (
    arg0: { method_2559: () => number; method_2560: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    if (arg0.method_2559() !== var1) {
        arg0.method_2560(var1);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3253(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.buc.am
const method_4820 = (
    arg0: {
        method_1099: () => number;
        method_2559: () => number;
        method_2560: (arg0: number) => void;
        getStaticID: () => number;
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
) => {
    if (arg0.method_1099() !== ComponentType.field_2123) {
        return;
    }
    method_4819(arg0, arg1, arg2);
};

// 780 obf: bootstrap.bfm._qis._bce
ClientScriptOpCode.field_1870.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4820) => boolean) & typeof method_4814)(arg0, method_4820);

// 780 obf: bootstrap.bfm._qcd._bce
ClientScriptOpCode.field_1853.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4820) => boolean) & typeof method_4813)(arg0, method_4820);

// 780 obf: bootstrap.buc.E
const method_4821 = (
    arg0: {
        method_1099: () => unknown;
        method_2559: () => number;
        method_2560: (arg0: number) => void;
        getStaticID: () => number;
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
) => {
    if (arg0.method_1099() !== (ComponentType as typeof ComponentType & { field_2551: unknown }).field_2551) {
        return;
    }
    method_4819(arg0, arg1, arg2);
};

// 780 obf: bootstrap.bfm._qiq._bce
ClientScriptOpCode.field_1869.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4821) => boolean) & typeof method_4814)(arg0, method_4821);

// 780 obf: bootstrap.bfm._qcc._bce
ClientScriptOpCode.field_1852.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4821) => boolean) & typeof method_4813)(arg0, method_4821);

// 780 obf: bootstrap.buc.N
const method_4822 = (
    arg0: { method_2447: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_1999 -= 3;
    const var1 = arg2.field_1998[arg2.field_1999];
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    const var3 = arg2.field_1998[arg2.field_1999 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2447(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3251(false, arg0.method_1687(), var1);
    }
};

// 780 obf: bootstrap.bfm._qiu._bce
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4822) => boolean) & typeof method_4814)(arg0, method_4822);

// 780 obf: bootstrap.bfm._qcf._bce
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4822) => boolean) & typeof method_4813)(arg0, method_4822);

// 780 obf: bootstrap.buc.p
const method_4823 = (
    arg0: { method_2136: (arg0: boolean) => void; getStaticID: () => number; method_1687: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2136(arg2.field_1998[--arg2.field_1999] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3250(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qiv._bce
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4823) => boolean) & typeof method_4814)(arg0, method_4823);

// 780 obf: bootstrap.bfm._qcg._bce
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4823) => boolean) & typeof method_4813)(arg0, method_4823);

// 780 obf: bootstrap.bfm._rbr._bce
ClientScriptOpCode._cc_param.execute = (arg0: ClientScriptState & class_168) => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    const var2 = var1.method_2503();
    const var3 = arg0.field_1998[--arg0.field_1999];
    const var4 = field_6302.method_1446(Js5ConfigGroup_.field_338.field_327, var3);
    if (var4 === null) {
        arg0.field_1999++;
        return true;
    }
    if ((var4 as typeof var4 & { method_1989: () => unknown }).method_1989()) {
        arg0.field_2000[arg0.field_2001++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_1987: () => unknown }).method_1987()
        );
    } else {
        arg0.field_1998[arg0.field_1999++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_1986: () => unknown }).method_1986()
        );
    }
};

// 780 obf: bootstrap.buc.bm
const method_4824 = (
    arg0: {
        method_1699: (arg0: number) => void;
        method_1700: (arg0: number) => void;
        method_1692: (arg0: number) => void;
        method_1694: (arg0: number) => void;
        method_1099: () => number;
        getStaticID: () => number;
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 4;
    arg0.method_1699(arg2.field_1998[arg2.field_1999]);
    arg0.method_1700(arg2.field_1998[arg2.field_1999 + 1]);
    let var1 = arg2.field_1998[arg2.field_1999 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_1998[arg2.field_1999 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_1692(var1);
    arg0.method_1694(var2);
    field_6304.method_2764(arg0, arg1);
    if (arg0.method_1099() === ComponentType.field_2121) {
        field_6304.method_2763(arg0, arg1, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3247(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qgr._bce
ClientScriptOpCode.field_1866.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4824) => boolean) & typeof method_4814)(arg0, method_4824);

// 780 obf: bootstrap.bfm._pzq._bce
ClientScriptOpCode.field_1849.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4824) => boolean) & typeof method_4813)(arg0, method_4824);

// 780 obf: bootstrap.buc.ao
const method_4825 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.getCurrentX();
};

// 780 obf: bootstrap.bfm._rcm._bce
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4825) => boolean) & typeof method_4814)(arg0, method_4825);

// 780 obf: bootstrap.bfm._ral._bce
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4825) => boolean) & typeof method_4813)(arg0, method_4825);

// 780 obf: bootstrap.buc.al
const method_4826 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.getCurrentY();
};

// 780 obf: bootstrap.bfm._rcn._bce
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4826) => boolean) & typeof method_4814)(arg0, method_4826);

// 780 obf: bootstrap.bfm._ram._bce
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4826) => boolean) & typeof method_4813)(arg0, method_4826);

// 780 obf: bootstrap.buc.aL
const method_4827 = (
    arg0: {
        method_1701: (arg0: number) => void;
        method_1702: (arg0: number) => void;
        method_1099: () => number;
        method_2440: (arg0: number) => void;
        method_2442: (arg0: number) => void;
        method_1696: (arg0: number) => void;
        method_1698: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 4;
    arg0.method_1701(arg2.field_1998[arg2.field_1999]);
    arg0.method_1702(arg2.field_1998[arg2.field_1999 + 1]);
    if (arg0.method_1099() === ComponentType.field_2125) {
        arg0.method_2440(0);
        arg0.method_2442(0);
    }
    let var1 = arg2.field_1998[arg2.field_1999 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_1998[arg2.field_1999 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_1696(var1);
    arg0.method_1698(var2);
    field_6304.method_2764(arg0, arg1);
    if (arg0.method_1099() === ComponentType.field_2121) {
        field_6304.method_2763(arg0, arg1, false);
    }
};

// 780 obf: bootstrap.bfm._qgs._bce
ClientScriptOpCode.field_1867.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4827) => boolean) & typeof method_4814)(arg0, method_4827);

// 780 obf: bootstrap.bfm._pzr._bce
ClientScriptOpCode.field_1850.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4827) => boolean) & typeof method_4813)(arg0, method_4827);

// 780 obf: bootstrap.buc.f
const method_4828 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.getCurrentWidth();
};

// 780 obf: bootstrap.bfm._rcp._bce
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4828) => boolean) & typeof method_4814)(arg0, method_4828);

// 780 obf: bootstrap.bfm._ran._bce
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4828) => boolean) & typeof method_4813)(arg0, method_4828);

// 780 obf: bootstrap.buc.bd
const method_4829 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.getCurrentHeight();
};

// 780 obf: bootstrap.bfm._rcr._bce
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4829) => boolean) & typeof method_4814)(arg0, method_4829);

// 780 obf: bootstrap.bfm._rao._bce
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4829) => boolean) & typeof method_4813)(arg0, method_4829);

// 780 obf: bootstrap.buc.bi
const method_4830 = (
    arg0: { method_1708: (arg0: boolean) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999] === 1;
    arg0.method_1708(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3240(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qgu._bce
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4830) => boolean) & typeof method_4814)(arg0, method_4830);

// 780 obf: bootstrap.bfm._pzs._bce
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4830) => boolean) & typeof method_4813)(arg0, method_4830);

// 780 obf: bootstrap.buc.bE
const method_4831 = (arg0: { method_1707: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_1707() ? 1 : 0;
};

// 780 obf: bootstrap.bfm._rcs._bce
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4831) => boolean) & typeof method_4814)(arg0, method_4831);

// 780 obf: bootstrap.bfm._raq._bce
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4831) => boolean) & typeof method_4813)(arg0, method_4831);

// 780 obf: bootstrap.buc.aQ
const method_4832 = (
    arg0: { method_1717: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_1717(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3239(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qha._bce
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4832) => boolean) & typeof method_4814)(arg0, method_4832);

// 780 obf: bootstrap.bfm._pzy._bce
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4832) => boolean) & typeof method_4813)(arg0, method_4832);

// 780 obf: bootstrap.buc.af
const method_4833 = (arg0: { method_1719: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1719(255 - arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qhc._bce
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4833) => boolean) & typeof method_4814)(arg0, method_4833);

// 780 obf: bootstrap.bfm._qab._bce
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4833) => boolean) & typeof method_4813)(arg0, method_4833);

// 780 obf: bootstrap.buc.bf
const method_4834 = (arg0: { method_1718: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_1998[arg2.field_1999++] = 255 - arg0.method_1718();
};

// 780 obf: bootstrap.bfm._rdk._bce
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4834) => boolean) & typeof method_4814)(arg0, method_4834);

// 780 obf: bootstrap.bfm._rbk._bce
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4834) => boolean) & typeof method_4813)(arg0, method_4834);

// 780 obf: bootstrap.buc.X
const method_4835 = (arg0: { method_1726: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: class_168) => {
    const var1 = arg2.field_1998[--arg2.field_1999] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_2001--;
        return;
    }
    arg0.method_1726(var1, arg2.field_2000[--arg2.field_2001]);
};

// 780 obf: bootstrap.bfm._qjt._bce
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4835) => boolean) & typeof method_4814)(arg0, method_4835);

// 780 obf: bootstrap.bfm._qdk._bce
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4835) => boolean) & typeof method_4813)(arg0, method_4835);

// 780 obf: bootstrap.bfm._rel._bce
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: number[];
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._urk
        field_2000: string[];
        // 780 obf: bootstrap._ti
        field_2001: number;
    }
) => {
    const var1 = method_4815(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_1998[--arg0.field_1999] - 1;
    let var3 = (var1 as typeof var1 & { method_1725: (arg0: number) => unknown }).method_1725(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2000[arg0.field_2001++] = var3 as string;
};

// 780 obf: bootstrap.bfm._rce._bce
ClientScriptOpCode._cc_getop.execute = (arg0: ClientScriptState & class_168): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    const var2 = arg0.field_1998[--arg0.field_1999] - 1;
    let var3 = (var1 as { method_2503: () => { method_1725: (arg0: number) => unknown } }).method_2503().method_1725(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2000[arg0.field_2001++] = var3 as string;
};

// 780 obf: bootstrap.buc.a6
const method_4836 = (arg0: { method_1724: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1724(arg2.field_2000[--arg2.field_2001]);
};

// 780 obf: bootstrap.bfm._qka._bce
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4836) => boolean) & typeof method_4814)(arg0, method_4836);

// 780 obf: bootstrap.bfm._qdr._bce
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4836) => boolean) & typeof method_4813)(arg0, method_4836);

// 780 obf: bootstrap.buc.y
const method_4837 = (arg0: { method_1723: () => unknown }, arg1: unknown, arg2: class_168): void => {
    if (arg0.method_1723() === null) {
        arg2.field_2000[arg2.field_2001++] = '';
    } else {
        arg2.field_2000[arg2.field_2001++] = arg0.method_1723() as string;
    }
};

// 780 obf: bootstrap.bfm._ren._bce
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4837) => boolean) & typeof method_4814)(arg0, method_4837);

// 780 obf: bootstrap.bfm._rcg._bce
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4837) => boolean) & typeof method_4813)(arg0, method_4837);

// 780 obf: bootstrap.buc.by
const method_4838 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties | undefined;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_1721();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_1722(var1);
        } else {
            return;
        }
    }
    const var2 = var1.method_1671();
    var2[arg1] = arg2;
    if (arg2 > 0) {
        var1.setOpCharEnabled(true);
    } else {
        var1.setOpCharEnabled(false);
        for (let var3 = 0; var3 < var2.length; var3++) {
            if (var2[var3] !== undefined) {
                var1.setOpCharEnabled(true);
                break;
            }
        }
    }
};

// 780 obf: bootstrap.buc.an
const method_4839 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties | undefined;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 2;
    const var1 = arg2.field_1998[arg2.field_1999] - 1;
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('863 ' + var1);
    }
    method_4838(arg0, var1, var2, arg2);
};

// 780 obf: bootstrap.bfm._qkl._bce
ClientScriptOpCode.field_1875.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4839) => boolean) & typeof method_4814)(arg0, method_4839);

// 780 obf: bootstrap.bfm._qed._bce
ClientScriptOpCode.field_1858.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4839) => boolean) & typeof method_4813)(arg0, method_4839);

// 780 obf: bootstrap.buc.a3
const method_4840 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties | undefined;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_1998[--arg2.field_1999];
    method_4838(arg0, var1, var2, arg2);
};

// 780 obf: bootstrap.bfm._qkn._bce
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4840) => boolean) & typeof method_4814)(arg0, method_4840);

// 780 obf: bootstrap.bfm._qee._bce
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4840) => boolean) & typeof method_4813)(arg0, method_4840);

// 780 obf: bootstrap.buc.aw
const method_4841 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => unknown;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_1721();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_1722(var1 as ServerKeyProperties);
        } else {
            return;
        }
    }
    const var2 = (var1 as { method_1663: () => unknown }).method_1663();
    const var3 = (var1 as { method_1665: () => unknown }).method_1665();
    (var2 as (number[] | undefined)[])[arg1] = arg2;
    (var3 as (number[] | undefined)[])[arg1] = arg3;
    if (arg2 !== undefined) {
        (var1 as { setOpKeyEnabled: (arg0: boolean) => void }).setOpKeyEnabled(true);
    } else {
        (var1 as { setOpKeyEnabled: (arg0: boolean) => void }).setOpKeyEnabled(false);
        for (let var4 = 0; var4 < (var2 as { length: number }).length; var4++) {
            if ((var2 as unknown[])[var4] !== undefined) {
                (var1 as { setOpKeyEnabled: (arg0: boolean) => void }).setOpKeyEnabled(true);
                break;
            }
        }
    }
};

// 780 obf: bootstrap.buc.ag
const method_4842 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => unknown;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_1998[--arg3.field_1999] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('864 ');
    }
    method_4841(arg0, var1, arg1, arg2, arg3);
};

// 780 obf: bootstrap.bfm._qko._bce
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = [arg0.field_1998[arg0.field_1999]];
    const var2 = [arg0.field_1998[arg0.field_1999 + 1]];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    method_4842(
        var4 as {
            // 780 obf: bootstrap._hgi
            method_1721: () => unknown;

            // 780 obf: bootstrap._hgj
            method_1722: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 780 obf: bootstrap.bfm._qeg._bce
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
    }
): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    const var2 = (var1 as { method_2503: () => unknown }).method_2503();
    arg0.field_1999 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_1998[arg0.field_1999 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_1998[arg0.field_1999 + var5];
            var4[var5 / 2] = arg0.field_1998[arg0.field_1999 + var5 + 1];
        }
    }
    (method_4842 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_4842)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 780 obf: bootstrap.buc.n
const method_4843 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties | undefined;

        // 780 obf: bootstrap._hgj
        method_1722: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_1998[arg2.field_1999]];
    const var3 = [arg2.field_1998[arg2.field_1999 + 1]];
    method_4841(arg0, var1, var2, var3, arg2);
};

// 780 obf: bootstrap.bfm._qeh._bce
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4843) => boolean) & typeof method_4813)(arg0, method_4843);

// 780 obf: bootstrap.bfm._qkp._bce
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4843) => boolean) & typeof method_4814)(arg0, method_4843);

// 780 obf: bootstrap.buc.aj
const method_4844 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
): void => {
    const var1 = arg0.method_1721();
    if (var1 === undefined) {
        throw new Error('865 ');
    }
    const var2 = var1.method_1667();
    var2[arg1] = arg2;
};

// 780 obf: bootstrap.buc.D
const method_4845 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 2;
    const var1 = arg2.field_1998[arg2.field_1999] - 1;
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('866 ');
    }
    method_4844(arg0, var1, var2, arg2);
};

// 780 obf: bootstrap.bfm._qkq._bce
ClientScriptOpCode.field_1876.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4845) => boolean) & typeof method_4814)(arg0, method_4845);

// 780 obf: bootstrap.bfm._qej._bce
ClientScriptOpCode.field_1859.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4845) => boolean) & typeof method_4813)(arg0, method_4845);

// 780 obf: bootstrap.buc.bk
const method_4846 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_1998[--arg2.field_1999];
    method_4844(arg0, var1, var2, arg2);
};

// 780 obf: bootstrap.bfm._qek._bce
ClientScriptOpCode.field_1860.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4846) => boolean) & typeof method_4813)(arg0, method_4846);

// 780 obf: bootstrap.bfm._qkr._bce
ClientScriptOpCode.field_1877.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4846) => boolean) & typeof method_4814)(arg0, method_4846);

// 780 obf: bootstrap.buc.K
const method_4847 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_1721();
    if (var1 === undefined) {
        throw new Error('867 ');
    }
    let var2 = var1.method_1669();
    if (var2 === null) {
        var2 = new Int32Array(var1.method_1663().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.method_1670(var2);
};

// 780 obf: bootstrap.buc.aM
const method_4848 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 1;
    const var1 = arg2.field_1998[arg2.field_1999] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('868 ');
    }
    method_4847(arg0, var1, arg2);
};

// 780 obf: bootstrap.bfm._qkt._bce
ClientScriptOpCode.field_1878.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4848) => boolean) & typeof method_4814)(arg0, method_4848);

// 780 obf: bootstrap.bfm._qel._bce
ClientScriptOpCode.field_1861.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4848) => boolean) & typeof method_4813)(arg0, method_4848);

// 780 obf: bootstrap.buc.a4
const method_4849 = (
    arg0: {
        // 780 obf: bootstrap._hgi
        method_1721: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_4847(arg0, var1, arg2);
};

// 780 obf: bootstrap.bfm._qen._bce
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4849) => boolean) & typeof method_4813)(arg0, method_4849);

// 780 obf: bootstrap.bfm._qku._bce
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4849) => boolean) & typeof method_4814)(arg0, method_4849);

// 780 obf: bootstrap.buc.s
const method_4850 = (arg0: { method_1727: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_1727();
};

// 780 obf: bootstrap.bfm._qkd._bce
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4850) => boolean) & typeof method_4814)(arg0, method_4850);

// 780 obf: bootstrap.bfm._qdu._bce
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4850) => boolean) & typeof method_4813)(arg0, method_4850);

// 780 obf: bootstrap.buc.ae
const method_4851 = (arg0: { method_1716: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1716(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qgx._bce
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4851) => boolean) & typeof method_4814)(arg0, method_4851);

// 780 obf: bootstrap.bfm._pzv._bce
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4851) => boolean) & typeof method_4813)(arg0, method_4851);

// 780 obf: bootstrap.buc.aO
const method_4852 = (arg0: { method_1731: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_1731(var2 - 1, var1);
    }
};

// 780 obf: bootstrap.bfm._qkh._bce
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4852) => boolean) & typeof method_4814)(arg0, method_4852);

// 780 obf: bootstrap.bfm._qdx._bce
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4852) => boolean) & typeof method_4813)(arg0, method_4852);

// 780 obf: bootstrap.buc.h
const method_4853 = (arg0: { method_1729: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1729(arg2.field_2000[--arg2.field_2001]);
};

// 780 obf: bootstrap.bfm._qki._bce
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4853) => boolean) & typeof method_4814)(arg0, method_4853);

// 780 obf: bootstrap.bfm._qdz._bce
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4853) => boolean) & typeof method_4813)(arg0, method_4853);

// 780 obf: bootstrap.buc.az
const method_4854 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: ClientScriptState
) => {
    arg4.field_1999 -= 2;
    const var1 = arg4.field_1998[arg4.field_1999];
    const var2 = arg4.field_1998[arg4.field_1999 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3248(false, arg0.method_1687());
        field_6305.method_3245(false, arg0.method_1687());
        field_6305.method_3246(false, arg0.method_1687());
    }
    if (var1 === -1) {
        if (arg0.method_1099() === ComponentType.field_2125) {
            arg0.method_2428(ComponentModelType.field_2125);
            arg0.method_2429(-1);
        }
        arg0.method_2459(-1);
        return;
    }
    const var3 = field_6302.method_1446(Js5ConfigGroup_.field_337.field_327, var1);
    if (var3 === null) {
        arg4.field_1999 += 2;
        return true;
    }
    arg0.method_2459(var1);
    arg0.method_2461(var2);
    if (arg0.method_1099() === ComponentType.field_2125) {
        arg0.method_2463(arg2);
        arg0.method_2433((var3 as typeof var3 & { method_2020: () => unknown }).method_2020());
        arg0.method_2467((var3 as typeof var3 & { method_2021: () => unknown }).method_2021());
        arg0.method_2436((var3 as typeof var3 & { method_2019: () => unknown }).method_2019());
        if (arg0.method_2439() > 0) {
            arg0.method_2436((arg0.method_2435() * 32) / arg0.method_2439());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2436((arg0.method_2435() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_1099() === ComponentType.field_2124) {
        arg0.method_2463(arg2);
        arg0.method_2545(arg3);
    }
};

// 780 obf: bootstrap.buc.c
const method_4855 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, false, ObjCountMode.field_3001, arg2);
};

// 780 obf: bootstrap.bfm._qiz._bce
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4855) => boolean) & typeof method_4814)(arg0, method_4855);

// 780 obf: bootstrap.bfm._qcm._bce
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4855) => boolean) & typeof method_4813)(arg0, method_4855);

// 780 obf: bootstrap.buc.aT
const method_4856 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, false, ObjCountMode.field_2999, arg2);
};

// 780 obf: bootstrap.bfm._qjf._bce
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4856) => boolean) & typeof method_4814)(arg0, method_4856);

// 780 obf: bootstrap.bfm._qcu._bce
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4856) => boolean) & typeof method_4813)(arg0, method_4856);

// 780 obf: bootstrap.buc.u
const method_4857 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, false, ObjCountMode.field_3000, arg2);
};

// 780 obf: bootstrap.bfm._qjq._bce
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4857) => boolean) & typeof method_4814)(arg0, method_4857);

// 780 obf: bootstrap.bfm._qdh._bce
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4857) => boolean) & typeof method_4813)(arg0, method_4857);

// 780 obf: bootstrap.buc.aG
const method_4858 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, true, ObjCountMode.field_3001, arg2);
};

// 780 obf: bootstrap.bfm._qjj._bce
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4858) => boolean) & typeof method_4814)(arg0, method_4858);

// 780 obf: bootstrap.bfm._qda._bce
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4858) => boolean) & typeof method_4813)(arg0, method_4858);

// 780 obf: bootstrap.buc.R
const method_4859 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, true, ObjCountMode.field_2999, arg2);
};

// 780 obf: bootstrap.bfm._qjl._bce
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4859) => boolean) & typeof method_4814)(arg0, method_4859);

// 780 obf: bootstrap.bfm._qdc._bce
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4859) => boolean) & typeof method_4813)(arg0, method_4859);

// 780 obf: bootstrap.buc.i
const method_4860 = (
    arg0: {
        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;

        // 780 obf: bootstrap._bfv
        method_1099: () => number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._jsk
        method_2459: (arg0: number) => void;

        // 780 obf: bootstrap._jsn
        method_2461: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._ufu
        method_2433: (arg0: unknown) => void;

        // 780 obf: bootstrap._uhq
        method_2467: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufz
        method_2436: (arg0: unknown) => void;

        // 780 obf: bootstrap._ugd
        method_2439: () => number;

        // 780 obf: bootstrap._ufx
        method_2435: () => number;

        // 780 obf: bootstrap._heo
        getDataWidth: () => number;

        // 780 obf: bootstrap._jsp
        method_2545: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4854(arg0, arg1, true, ObjCountMode.field_3000, arg2);
};

// 780 obf: bootstrap.bfm._qjs._bce
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4860) => boolean) & typeof method_4814)(arg0, method_4860);

// 780 obf: bootstrap.bfm._qdi._bce
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4860) => boolean) & typeof method_4813)(arg0, method_4860);

// 780 obf: bootstrap.buc.J
const method_4861 = (arg0: { method_1735: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_1999 -= 2;
    const var1 = arg2.field_1998[arg2.field_1999];
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_1735(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_6303.method_2669(var1, var2);
        if (var3 === null) {
            arg2.field_1999 += 2;
            return true;
        } else {
            arg0.method_1735(var3);
        }
    } else {
        const var4: unknown = field_6303.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_1999 += 2;
            return true;
        } else {
            arg0.method_1735(var4);
        }
    }
};

// 780 obf: bootstrap.bfm._qjv._bce
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4861) => boolean) & typeof method_4814)(arg0, method_4861);

// 780 obf: bootstrap.bfm._qdl._bce
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4861) => boolean) & typeof method_4813)(arg0, method_4861);

// 780 obf: bootstrap.buc.bA
const method_4862 = (arg0: { method_1741: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    if (var1 !== DragRenderBehaviour.field_2057 && var1 !== DragRenderBehaviour.field_2058 && var1 !== DragRenderBehaviour.field_2059 && var1 !== DragRenderBehaviour.field_2060) {
        return;
    }
    arg0.method_1741(var1);
};

// 780 obf: bootstrap.bfm._qjx._bce
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4862) => boolean) & typeof method_4814)(arg0, method_4862);

// 780 obf: bootstrap.bfm._qdm._bce
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4862) => boolean) & typeof method_4813)(arg0, method_4862);

// 780 obf: bootstrap.buc.W
const method_4863 = (arg0: { method_1737: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1737(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qjy._bce
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4863) => boolean) & typeof method_4814)(arg0, method_4863);

// 780 obf: bootstrap.bfm._qdo._bce
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4863) => boolean) & typeof method_4813)(arg0, method_4863);

// 780 obf: bootstrap.buc.aH
const method_4864 = (arg0: { method_1739: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1739(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qjz._bce
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4864) => boolean) & typeof method_4814)(arg0, method_4864);

// 780 obf: bootstrap.bfm._qdp._bce
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4864) => boolean) & typeof method_4813)(arg0, method_4864);

// 780 obf: bootstrap.buc.z
const method_4865 = (arg0: unknown, arg1: unknown, arg2: class_168): void => {
    arg2.field_1999 -= 2;
    const var1 = arg2.field_1998[arg2.field_1999];
    const var2 = arg2.field_1998[arg2.field_1999 + 1];
    field_6304.method_2773(arg0, var1, var2, arg1);
};

// 780 obf: bootstrap.bfm._qnr._bce
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4865) => boolean) & typeof method_4814)(arg0, method_4865);

// 780 obf: bootstrap.bfm._qns._bce
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4865) => boolean) & typeof method_4813)(arg0, method_4865);

// 780 obf: bootstrap.buc.a5
const method_4866 = (
    arg0: { method_1714: (arg0: number) => void; method_1712: (arg0: number) => void },
    arg1: unknown,
    arg2: class_168
): void => {
    arg0.method_1714(arg2.field_1998[--arg2.field_1999]);
    arg0.method_1712(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qkf._bce
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4866) => boolean) & typeof method_4814)(arg0, method_4866);

// 780 obf: bootstrap.bfm._qdv._bce
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4866) => boolean) & typeof method_4813)(arg0, method_4866);

// 780 obf: bootstrap.buc.k
const method_4867 = (arg0: { method_1733: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1733(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qkj._bce
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4867) => boolean) & typeof method_4814)(arg0, method_4867);

// 780 obf: bootstrap.bfm._qeb._bce
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4867) => boolean) & typeof method_4813)(arg0, method_4867);

// 780 obf: bootstrap.bfm._rej._bce
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = method_4815(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_1998[arg0.field_1999++] = field_6304.method_1720(var1).method_1678() as number;
    }
};

// 780 obf: bootstrap.bfm._rcd._bce
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._ug
        field_3836: unknown;
        // 780 obf: bootstrap._dwz
        field_3837: unknown;
        // 780 obf: bootstrap._dxa
        field_3838: unknown;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    const var1 = arg0.field_3836 ? arg0.field_3837 : arg0.field_3838;
    arg0.field_1998[arg0.field_1999++] = field_6304
        .method_1720((var1 as { method_2503: () => unknown }).method_2503())
        .method_1678() as number;
};

// 780 obf: bootstrap.buc.aA
const method_4868 = (arg0: { method_1743: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1743(arg2.field_2000[--arg2.field_2001]);
};

// 780 obf: bootstrap.bfm._qkc._bce
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4868) => boolean) & typeof method_4814)(arg0, method_4868);

// 780 obf: bootstrap.bfm._qdt._bce
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4868) => boolean) & typeof method_4813)(arg0, method_4868);

// 780 obf: bootstrap.buc.aF
const method_4869 = (
    arg0: { method_2408: (arg0: number) => void; method_2410: (arg0: number) => void; method_1099: () => number },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 2;
    arg0.method_2408(arg2.field_1998[arg2.field_1999]);
    arg0.method_2410(arg2.field_1998[arg2.field_1999 + 1]);
    if (arg0.method_1099() === ComponentType.field_2121) {
        field_6304.method_2763(arg0, false);
    }
};

// 780 obf: bootstrap.bfm._qig._bce
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4869) => boolean) & typeof method_4814)(arg0, method_4869);

// 780 obf: bootstrap.bfm._qbk._bce
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4869) => boolean) & typeof method_4813)(arg0, method_4869);

// 780 obf: bootstrap.buc.a9
const method_4870 = (
    arg0: { method_2407: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2407();
};

// 780 obf: bootstrap.bfm._rdb._bce
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4870) => boolean) & typeof method_4814)(arg0, method_4870);

// 780 obf: bootstrap.bfm._rbb._bce
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4870) => boolean) & typeof method_4813)(arg0, method_4870);

// 780 obf: bootstrap.buc.aP
const method_4871 = (
    arg0: { method_2409: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2409();
};

// 780 obf: bootstrap.bfm._rdc._bce
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4871) => boolean) & typeof method_4814)(arg0, method_4871);

// 780 obf: bootstrap.bfm._rbd._bce
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4871) => boolean) & typeof method_4813)(arg0, method_4871);

// 780 obf: bootstrap.buc.bl
const method_4872 = (
    arg0: {
        method_2405: (arg0: number) => void;
        method_1759: () => number;
        method_2407: () => number;
        getCurrentWidth: () => number;
        method_2406: (arg0: number) => void;
        method_1760: () => number;
        method_2409: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg2.field_1999 -= 2;
    arg0.method_2405(arg2.field_1998[arg2.field_1999]);
    if (arg0.method_1759() > arg0.method_2407() - arg0.getCurrentWidth()) {
        arg0.method_2405(arg0.method_2407() - arg0.getCurrentWidth());
    }
    if (arg0.method_1759() < 0) {
        arg0.method_2405(0);
    }
    arg0.method_2406(arg2.field_1998[arg2.field_1999 + 1]);
    if (arg0.method_1760() > arg0.method_2409() - arg0.getCurrentHeight()) {
        arg0.method_2406(arg0.method_2409() - arg0.getCurrentHeight());
    }
    if (arg0.method_1760() < 0) {
        arg0.method_2406(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3243(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qgz._bce
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4872) => boolean) & typeof method_4814)(arg0, method_4872);

// 780 obf: bootstrap.bfm._pzx._bce
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4872) => boolean) & typeof method_4813)(arg0, method_4872);

// 780 obf: bootstrap.buc.bw
const method_4873 = (
    arg0: { method_647: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_647();
};

// 780 obf: bootstrap.bfm._rcw._bce
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4873) => boolean) & typeof method_4814)(arg0, method_4873);

// 780 obf: bootstrap.bfm._rau._bce
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4873) => boolean) & typeof method_4813)(arg0, method_4873);

// 780 obf: bootstrap.buc.U
const method_4874 = (
    arg0: { method_1759: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_1759();
};

// 780 obf: bootstrap.bfm._rcx._bce
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4874) => boolean) & typeof method_4814)(arg0, method_4874);

// 780 obf: bootstrap.bfm._raw._bce
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4874) => boolean) & typeof method_4813)(arg0, method_4874);

// 780 obf: bootstrap.buc.T
const method_4875 = (
    arg0: { method_1760: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_1760();
};

// 780 obf: bootstrap.bfm._rcy._bce
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4875) => boolean) & typeof method_4814)(arg0, method_4875);

// 780 obf: bootstrap.bfm._ray._bce
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4875) => boolean) & typeof method_4813)(arg0, method_4875);

// 780 obf: bootstrap.bfm._sbm._bce
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = field_6304.method_2708() as number;
};

// 780 obf: bootstrap.bfm._qyo._bce
ClientScriptOpCode.field_1912.execute = (arg0?: ClientScriptState): void => {};

// 780 obf: bootstrap.bfm._qyq._bce
ClientScriptOpCode.field_1913.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 1, '');
};

// 780 obf: bootstrap.bfm._qyr._bce
ClientScriptOpCode.field_1914.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 2, '');
};

// 780 obf: bootstrap.bfm._qyt._bce
ClientScriptOpCode.field_1915.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 3, '');
};

// 780 obf: bootstrap.bfm._qyu._bce
ClientScriptOpCode.field_1916.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 4, '');
};

// 780 obf: bootstrap.bfm._qyv._bce
ClientScriptOpCode.field_1917.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 5, '');
};

// 780 obf: bootstrap.bfm._qyx._bce
ClientScriptOpCode.field_1918.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 6, '');
};

// 780 obf: bootstrap.bfm._qyy._bce
ClientScriptOpCode.field_1919.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 7, '');
};

// 780 obf: bootstrap.bfm._qyz._bce
ClientScriptOpCode.field_1920.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 8, '');
};

// 780 obf: bootstrap.bfm._qzb._bce
ClientScriptOpCode.field_1921.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 9, '');
};

// 780 obf: bootstrap.bfm._qzc._bce
ClientScriptOpCode.field_1922.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6301.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 10, '');
};

// 780 obf: bootstrap.bfm._sbs._bce
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6303.method_2668(var1, false);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var2 as typeof var2 & { method_2661: () => { length: number } }).method_2661().length;
};

// 780 obf: bootstrap.bfm._sbu._bce
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6303.method_2668(var1, false);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2661: () => { method_135: () => unknown }[] }).method_2661()[var2].method_135();
    if (var4 === undefined) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = var4 as string;
    }
};

// 780 obf: bootstrap.bfm._sbv._bce
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 2;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = field_6303.method_2668(var1, false);
    if (var3 === null) {
        arg0.field_1999 += 2;
        return true;
    }
    arg0.field_1998[arg0.field_1999++] = (var3 as typeof var3 & { method_2661: () => { method_1690: () => number }[] })
        .method_2661()
        [var2].method_1690();
};

// 780 obf: bootstrap.bfm._sbo._bce
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_6304.method_2710() as { length: number }).length;
    if (field_6304.method_2708() !== -1) {
        var1++;
    }
    arg0.field_1998[arg0.field_1999++] = var1;
};

// 780 obf: bootstrap.bfm._sbq._bce
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_1998[--arg0.field_1999];
    if (field_6304.method_2708() !== -1) {
        if (var2 === 0) {
            arg0.field_1998[arg0.field_1999++] = field_6301.method_2708();
            return;
        }
        var2--;
    }
    const var3 = field_6304.method_2710();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_1998[arg0.field_1999++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 780 obf: bootstrap.bfm._sbr._bce
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_1998[--arg0.field_1999];
    const var2 = field_6303.method_2668(var1, false);
    if (var2 === null) {
        arg0.field_1999++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_135: () => unknown } })
        .getBaseComponent(0)
        .method_135();
    if (var3 === undefined) {
        arg0.field_2000[arg0.field_2001++] = '';
    } else {
        arg0.field_2000[arg0.field_2001++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 780 obf: bootstrap.bfm._qzd._bce
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_1999 -= 3;
    const var1 = arg0.field_1998[arg0.field_1999];
    const var2 = arg0.field_1998[arg0.field_1999 + 1];
    const var3 = arg0.field_1998[arg0.field_1999 + 2];
    const var4 = field_6303.method_2503((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_1999 += 3;
        return true;
    }
    field_6304.method_2767();
    field_6304.method_2766(var4);
};

// 780 obf: bootstrap.buc.r
const method_4876 = (
    arg0: { method_1758: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_1758(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3241(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhf._bce
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4814)(arg0, method_4876);

// 780 obf: bootstrap.bfm._qae._bce
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4813)(arg0, method_4876);

// 780 obf: bootstrap.buc.a7
const method_4877 = (
    arg0: { method_2149: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2149();
};

// 780 obf: bootstrap.bfm._rdo._bce
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4814)(arg0, method_4877);

// 780 obf: bootstrap.bfm._rbp._bce
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4813)(arg0, method_4877);

// 780 obf: bootstrap.buc.aU
const method_4878 = (arg0: { method_2537: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_2537(var1);
};

// 780 obf: bootstrap.bfm._qib._bce
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4814)(arg0, method_4878);

// 780 obf: bootstrap.bfm._qbg._bce
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4813)(arg0, method_4878);

// 780 obf: bootstrap.buc.bs
const method_4879 = (arg0: { method_2531: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_2531(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qhg._bce
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4879) => boolean) & typeof method_4814)(arg0, method_4879);

// 780 obf: bootstrap.bfm._qag._bce
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4879) => boolean) & typeof method_4813)(arg0, method_4879);

// 780 obf: bootstrap.buc.aJ
const method_4880 = (
    arg0: { method_2530: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2530();
};

// 780 obf: bootstrap.bfm._rdp._bce
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4814)(arg0, method_4880);

// 780 obf: bootstrap.bfm._rbs._bce
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4813)(arg0, method_4880);

// 780 obf: bootstrap.buc.j
const method_4881 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_2428(ComponentModelType.field_2125);
    arg0.method_2429(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhj._bce
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4814)(arg0, method_4881);

// 780 obf: bootstrap.bfm._qai._bce
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4813)(arg0, method_4881);

// 780 obf: bootstrap.buc.av
const method_4882 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_878() === 1 ? arg0.method_2430() : -1;
};

// 780 obf: bootstrap.bfm._rdr._bce
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4814)(arg0, method_4882);

// 780 obf: bootstrap.bfm._rbu._bce
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4813)(arg0, method_4882);

// 780 obf: bootstrap.buc.Z
const method_4883 = (
    arg0: {
        // 780 obf: bootstrap._mfz
        method_2570: () => number;
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2570();
};

// 780 obf: bootstrap.bfm._rdt._bce
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4814)(arg0, method_4883);

// 780 obf: bootstrap.bfm._rbv._bce
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4813)(arg0, method_4883);

// 780 obf: bootstrap.buc.H
const method_4884 = (
    arg0: { method_2562: () => unknown; method_2563: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
) => {
    const var1 = arg0.method_2562();
    const var2 = arg0.method_2563();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_1998[arg2.field_1999++] = var1;
    arg2.field_1998[arg2.field_1999++] = var2;
};

// 780 obf: bootstrap.bfm._rbw._bce
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4813)(arg0, method_4884);

// 780 obf: bootstrap.bfm._rdv._bce
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4814)(arg0, method_4884);

// 780 obf: bootstrap.buc.G
const method_4885 = (arg0: { method_2539: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2539(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qid._bce
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4814)(arg0, method_4885);

// 780 obf: bootstrap.bfm._qbh._bce
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4813)(arg0, method_4885);

// 780 obf: bootstrap.buc.bb
const method_4886 = (arg0: { method_2541: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2541(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qif._bce
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4814)(arg0, method_4886);

// 780 obf: bootstrap.bfm._qbi._bce
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4813)(arg0, method_4886);

// 780 obf: bootstrap.buc.a0
const method_4887 = (arg0: { method_2533: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2533(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qhi._bce
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4814)(arg0, method_4887);

// 780 obf: bootstrap.bfm._qah._bce
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4813)(arg0, method_4887);

// 780 obf: bootstrap.buc.F
const method_4888 = (
    arg0: { method_2584: (arg0: boolean) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2584(arg2.field_1998[--arg2.field_1999] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3254(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhy._bce
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4814)(arg0, method_4888);

// 780 obf: bootstrap.bfm._qbc._bce
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4813)(arg0, method_4888);

// 780 obf: bootstrap.buc.aY
const method_4889 = (arg0: { method_2534: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_2534(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qhz._bce
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4814)(arg0, method_4889);

// 780 obf: bootstrap.bfm._qbe._bce
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4813)(arg0, method_4889);

// 780 obf: bootstrap.buc.ak
const method_4890 = (arg0: { method_2542: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2542(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qih._bce
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4814)(arg0, method_4890);

// 780 obf: bootstrap.bfm._qbm._bce
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4813)(arg0, method_4890);

// 780 obf: bootstrap.buc.ab
const method_4891 = (
    arg0: { method_2544: (arg0: boolean) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2544(arg2.field_1998[--arg2.field_1999] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3255(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qix._bce
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4814)(arg0, method_4891);

// 780 obf: bootstrap.bfm._qck._bce
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4813)(arg0, method_4891);

// 780 obf: bootstrap.buc.bB
const method_4892 = (
    arg0: { method_1755: (arg0: unknown) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_2000[--arg2.field_2001];
    arg0.method_1755(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3238(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhr._bce
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4814)(arg0, method_4892);

// 780 obf: bootstrap.bfm._qaq._bce
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4813)(arg0, method_4892);

// 780 obf: bootstrap.buc.o
const method_4893 = (arg0: { method_1756: () => unknown }, arg1: unknown, arg2: class_168): void => {
    arg2.field_2000[arg2.field_2001++] = arg0.method_1756();
};

// 780 obf: bootstrap.bfm._rda._bce
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4814)(arg0, method_4893);

// 780 obf: bootstrap.bfm._rba._bce
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4813)(arg0, method_4893);

// 780 obf: bootstrap.buc.a1
const method_4894 = (
    arg0: { method_2571: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg0.method_2571(arg2.field_1998[--arg2.field_1999]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3249(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qht._bce
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4814)(arg0, method_4894);

// 780 obf: bootstrap.bfm._qas._bce
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4813)(arg0, method_4894);

// 780 obf: bootstrap.buc.aE
const method_4895 = (
    arg0: {
        // 780 obf: bootstrap._mfz
        method_2570: () => number;
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2570();
};

// 780 obf: bootstrap.bfm._rdw._bce
ClientScriptOpCode.field_1934.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4895) => boolean) & typeof method_4814)(arg0, method_4895);

// 780 obf: bootstrap.bfm._rby._bce
ClientScriptOpCode.field_1931.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4895) => boolean) & typeof method_4813)(arg0, method_4895);

// 780 obf: bootstrap.buc.aS
const method_4896 = (
    arg0: { method_2577: (arg0: number) => void; method_2579: (arg0: number) => void; method_2575: (arg0: number) => void },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 3;
    arg0.method_2577(arg2.field_1998[arg2.field_1999]);
    arg0.method_2579(arg2.field_1998[arg2.field_1999 + 1]);
    arg0.method_2575(arg2.field_1998[arg2.field_1999 + 2]);
};

// 780 obf: bootstrap.bfm._qhv._bce
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4814)(arg0, method_4896);

// 780 obf: bootstrap.bfm._qau._bce
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4813)(arg0, method_4896);

// 780 obf: bootstrap.buc.v
const method_4897 = (arg0: { method_2581: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2581(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qhw._bce
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4814)(arg0, method_4897);

// 780 obf: bootstrap.bfm._qba._bce
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4813)(arg0, method_4897);

// 780 obf: bootstrap.buc.ad
const method_4898 = (
    arg0: { method_2570: () => number; method_1756: () => string; getCurrentWidth: () => number; method_2574: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999];
    const var3 = arg0.method_2570();
    const var4 = field_6306.method_765(var3);
    if (var4 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_252 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_465: { method_240: () => unknown; method_243: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_252
    )(
        arg0.method_1756(),
        arg0.getCurrentWidth(),
        arg0.method_2574(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_3032 as {
                field_3033: unknown;
                field_3034: unknown;
                field_3035: unknown;
                field_3036: unknown;
                field_3037: unknown;
                field_3038: unknown;
                otherLevel: unknown;
                method_26: unknown;
                field_3039: unknown;
                field_3040: unknown;
                field_3041: unknown;
                field_3042: unknown;
                field_3043: unknown;
                field_3044: unknown;
            } & { modicon: { field_465: { method_240: () => unknown; method_243: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_1998[arg2.field_1999++] = var5;
};

// 780 obf: bootstrap.bfm._reo._bce
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4898) => boolean) & typeof method_4814)(arg0, method_4898);

// 780 obf: bootstrap.bfm._rci._bce
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4898) => boolean) & typeof method_4813)(arg0, method_4898);

// 780 obf: bootstrap.buc.bC
const method_4899 = (
    arg0: { method_2570: () => number; method_1756: () => string; getCurrentWidth: () => number; method_2574: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg0.method_2570();
    const var3 = field_6306.method_765(var2);
    if (var3 === null) {
        arg2.field_1999++;
        return true;
    }
    const var4 = (
        FontRenderer.method_251 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_229: () => { method_230: () => unknown; method_235: () => unknown } },
            arg4: number,
            arg5: { field_465: { method_240: () => unknown; method_243: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_251
    )(
        arg0.method_1756(),
        arg0.getCurrentWidth(),
        arg0.method_2574(),
        var3 as { method_229: () => { method_230: () => unknown; method_235: () => unknown } },
        var1,
        (
            HardCodedSprites.field_3032 as {
                field_3033: unknown;
                field_3034: unknown;
                field_3035: unknown;
                field_3036: unknown;
                field_3037: unknown;
                field_3038: unknown;
                otherLevel: unknown;
                method_26: unknown;
                field_3039: unknown;
                field_3040: unknown;
                field_3041: unknown;
                field_3042: unknown;
                field_3043: unknown;
                field_3044: unknown;
            } & { modicon: { field_465: { method_240: () => unknown; method_243: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_1998[arg2.field_1999++] = var4![0];
    arg2.field_1998[arg2.field_1999++] = var4![1];
};

// 780 obf: bootstrap.bfm._rep._bce
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4899) => boolean) & typeof method_4814)(arg0, method_4899);

// 780 obf: bootstrap.bfm._rck._bce
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4899) => boolean) & typeof method_4813)(arg0, method_4899);

// 780 obf: bootstrap.buc.aq
const method_4900 = (arg0: { method_2598: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2598(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qhb._bce
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4814)(arg0, method_4900);

// 780 obf: bootstrap.bfm._qaa._bce
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4813)(arg0, method_4900);

// 780 obf: bootstrap.buc.aD
const method_4901 = (arg0: { method_1770: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_1770(var1 === 1);
};

// 780 obf: bootstrap.bfm._qil._bce
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4901) => boolean) & typeof method_4814)(arg0, method_4901);

// 780 obf: bootstrap.bfm._qbq._bce
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4901) => boolean) & typeof method_4813)(arg0, method_4901);

// 780 obf: bootstrap.buc.aR
const method_4902 = (arg0: { method_1768: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1768(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qhd._bce
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4902) => boolean) & typeof method_4814)(arg0, method_4902);

// 780 obf: bootstrap.bfm._qac._bce
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4902) => boolean) & typeof method_4813)(arg0, method_4902);

// 780 obf: bootstrap.buc.P
const method_4903 = (arg0: { method_2583: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_2583(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qin._bce
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4814)(arg0, method_4903);

// 780 obf: bootstrap.bfm._qbs._bce
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4813)(arg0, method_4903);

// 780 obf: bootstrap.buc.br
const method_4904 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_1099: () => number },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_1998[arg2.field_1999]);
    arg0.setsetAspectRatioHeight(arg2.field_1998[arg2.field_1999 + 1]);
    field_6304.method_2764(arg0, arg1);
    if (arg0.method_1099() === ComponentType.field_2121) {
        field_6304.method_2763(arg0, arg1, false);
    }
};

// 780 obf: bootstrap.bfm._qgw._bce
ClientScriptOpCode.field_1868.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4904) => boolean) & typeof method_4814)(arg0, method_4904);

// 780 obf: bootstrap.bfm._pzt._bce
ClientScriptOpCode.field_1851.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4904) => boolean) & typeof method_4813)(arg0, method_4904);

// 780 obf: bootstrap.buc.ax
const method_4905 = (arg0: { method_2437: () => unknown[] }, arg1: unknown, arg2: class_168): void => {
    arg2.field_1999 -= 2;
    const var1 = arg0.method_2437();
    var1[0] = arg2.field_1998[arg2.field_1999];
    var1[1] = arg2.field_1998[arg2.field_1999 + 1];
};

// 780 obf: bootstrap.bfm._qim._bce
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4814)(arg0, method_4905);

// 780 obf: bootstrap.bfm._qbr._bce
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4813)(arg0, method_4905);

// 780 obf: bootstrap.buc.a8
const method_4906 = (arg0: { method_2444: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2444(arg2.field_1998[--arg2.field_1999] === 1);
};

// 780 obf: bootstrap.bfm._qhn._bce
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4814)(arg0, method_4906);

// 780 obf: bootstrap.bfm._qao._bce
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4813)(arg0, method_4906);

// 780 obf: bootstrap.buc.A
const method_4907 = (
    arg0: {
        method_2449: (arg0: number) => void;
        method_2451: (arg0: number) => void;
        method_2453: (arg0: number) => void;
        method_2455: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 4;
    arg0.method_2449(arg2.field_1998[arg2.field_1999]);
    arg0.method_2451(arg2.field_1998[arg2.field_1999 + 1]);
    arg0.method_2453(arg2.field_1998[arg2.field_1999 + 2]);
    arg0.method_2455(arg2.field_1998[arg2.field_1999 + 3]);
};

// 780 obf: bootstrap.bfm._qhp._bce
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4907) => boolean) & typeof method_4814)(arg0, method_4907);

// 780 obf: bootstrap.bfm._qap._bce
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4907) => boolean) & typeof method_4813)(arg0, method_4907);

// 780 obf: bootstrap.buc.b
const method_4908 = (
    arg0: { method_2436: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg0.method_2436(arg2.field_1998[--arg2.field_1999]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3245(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qij._bce
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4814)(arg0, method_4908);

// 780 obf: bootstrap.bfm._qbo._bce
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4813)(arg0, method_4908);

// 780 obf: bootstrap.buc.Y
const method_4909 = (
    arg0: { method_2464: (arg0: number) => void; getStaticID: () => number; method_1687: () => number },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    arg0.method_2464(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3244(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhl._bce
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4814)(arg0, method_4909);

// 780 obf: bootstrap.bfm._qam._bce
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4813)(arg0, method_4909);

// 780 obf: bootstrap.buc.au
const method_4910 = (
    arg0: {
        method_2548: (arg0: unknown) => void;
        method_2553: (arg0: number) => void;
        method_2555: (arg0: number) => void;
        method_2557: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 4;
    arg0.method_2548(arg2.field_1998[arg2.field_1999]);
    arg0.method_2553(arg2.field_1998[arg2.field_1999 + 1]);
    arg0.method_2555(arg2.field_1998[arg2.field_1999 + 2]);
    arg0.method_2557(arg2.field_1998[arg2.field_1999 + 3]);
};

// 780 obf: bootstrap.bfm._qjg._bce
ClientScriptOpCode.field_1871.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4814)(arg0, method_4910);

// 780 obf: bootstrap.bfm._qcv._bce
ClientScriptOpCode.field_1854.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4813)(arg0, method_4910);

// 780 obf: bootstrap.buc.m
const method_4911 = (
    arg0: { getSkyBoxZAngle: (arg0: unknown) => void; method_2552: (arg0: unknown) => void },
    arg1: unknown,
    arg2: class_168
): void => {
    arg2.field_1999 -= 2;
    arg0.getSkyBoxZAngle(arg2.field_1998[arg2.field_1999]);
    arg0.method_2552(arg2.field_1998[arg2.field_1999 + 1]);
};

// 780 obf: bootstrap.bfm._qjh._bce
ClientScriptOpCode.field_1872.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4911) => boolean) & typeof method_4814)(arg0, method_4911);

// 780 obf: bootstrap.bfm._qcx._bce
ClientScriptOpCode.field_1855.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4911) => boolean) & typeof method_4813)(arg0, method_4911);

// 780 obf: bootstrap.buc.t
const method_4912 = (
    arg0: {
        // 780 obf: bootstrap._hqj
        field_3870: number;
        // 780 obf: bootstrap._hql
        field_3871: number;

        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._jst
        method_2463: (arg0: boolean) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_1999 -= 4;
    arg0.field_3870 = arg2.field_1998[arg2.field_1999];
    arg0.field_3871 = arg2.field_1998[arg2.field_1999 + 1];
    if (arg2.field_1998[arg2.field_1999 + 2] === 1) {
        arg0.method_2428(9);
    } else {
        arg0.method_2428(ComponentModelType.field_2948);
    }
    const var1 = arg2.field_1998[arg2.field_1999 + 3] === 1;
    arg0.method_2463(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qjm._bce
ClientScriptOpCode.field_1874.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4814)(arg0, method_4912);

// 780 obf: bootstrap.bfm._qde._bce
ClientScriptOpCode.field_1857.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4813)(arg0, method_4912);

// 780 obf: bootstrap.buc.ay
const method_4913 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufq
        method_2431: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2428(ComponentModelType.field_2945);
    const var1 = field_6301.method_1523();
    if (var1 !== undefined) {
        arg0.method_2429(var1.method_1524());
    } else {
        arg0.method_2429(0);
    }
    arg0.method_2431(0);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qjo._bce
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4814)(arg0, method_4913);

// 780 obf: bootstrap.bfm._qdg._bce
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4813)(arg0, method_4913);

// 780 obf: bootstrap.bfm._rir._bce
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg0.field_1998[arg0.field_1999++] = field_6301.method_1523().method_1524() as number;
};

// 780 obf: bootstrap.buc.O
const method_4914 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: unknown) => void;

        // 780 obf: bootstrap._ufq
        method_2431: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2428(ComponentModelType.field_2944);
    const var1 = field_6301.method_1523();
    if (var1 !== undefined) {
        arg0.method_2429(var1.method_1524());
    } else {
        arg0.method_2429(0);
    }
    arg0.method_2431(0);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qjb._bce
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4914) => boolean) & typeof method_4814)(arg0, method_4914);

// 780 obf: bootstrap.bfm._qcp._bce
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4914) => boolean) & typeof method_4813)(arg0, method_4914);

// 780 obf: bootstrap.buc.aC
const method_4915 = (
    arg0: {
        method_2466: () => unknown[];
        method_2434: () => unknown[];
        method_2436: (arg0: number) => void;
        getStaticID: () => number;
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg2.field_1999 -= 6;
    const var1 = arg0.method_2466();
    var1[0] = arg2.field_1998[arg2.field_1999];
    var1[1] = arg2.field_1998[arg2.field_1999 + 1];
    const var2 = arg0.method_2434();
    var2[0] = arg2.field_1998[arg2.field_1999 + 2];
    var2[1] = arg2.field_1998[arg2.field_1999 + 3];
    var2[2] = arg2.field_1998[arg2.field_1999 + 4];
    arg0.method_2436(arg2.field_1998[arg2.field_1999 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3245(false, arg0.method_1687());
        field_6305.method_3246(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qhk._bce
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4814)(arg0, method_4915);

// 780 obf: bootstrap.bfm._qak._bce
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4813)(arg0, method_4915);

// 780 obf: bootstrap.buc.C
const method_4916 = (
    arg0: { method_2435: () => unknown },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    arg2.field_1998[arg2.field_1999++] = arg0.method_2435();
};

// 780 obf: bootstrap.bfm._rde._bce
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4814)(arg0, method_4916);

// 780 obf: bootstrap.bfm._rbe._bce
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4813)(arg0, method_4916);

// 780 obf: bootstrap.buc.aB
const method_4917 = (
    arg0: {
        // 780 obf: bootstrap._ufv
        method_2434: () => unknown[];
    },
    arg1: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2434();
    arg1.field_1998[arg1.field_1999++] = var1[arg2];
};

// 780 obf: bootstrap.buc.g
const method_4918 = (
    arg0: {
        // 780 obf: bootstrap._ufv
        method_2434: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    method_4917(arg0, arg2, 0);
};

// 780 obf: bootstrap.bfm._rdf._bce
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4814)(arg0, method_4918);

// 780 obf: bootstrap.bfm._rbg._bce
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4813)(arg0, method_4918);

// 780 obf: bootstrap.buc.e
const method_4919 = (
    arg0: {
        // 780 obf: bootstrap._ufv
        method_2434: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    method_4917(arg0, arg2, 1);
};

// 780 obf: bootstrap.bfm._rdj._bce
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4814)(arg0, method_4919);

// 780 obf: bootstrap.bfm._rbi._bce
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4813)(arg0, method_4919);

// 780 obf: bootstrap.buc.d
const method_4920 = (
    arg0: {
        // 780 obf: bootstrap._ufv
        method_2434: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    method_4917(arg0, arg2, 2);
};

// 780 obf: bootstrap.bfm._rdh._bce
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4814)(arg0, method_4920);

// 780 obf: bootstrap.bfm._rbh._bce
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4813)(arg0, method_4920);

// 780 obf: bootstrap.buc.I
const method_4921 = (
    arg0: {
        // 780 obf: bootstrap._uho
        method_2466: () => unknown[];
    },
    arg1: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2466();
    arg1.field_1998[arg1.field_1999++] = var1[arg2];
};

// 780 obf: bootstrap.buc.ap
const method_4922 = (
    arg0: {
        // 780 obf: bootstrap._uho
        method_2466: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    method_4921(arg0, arg2, 0);
};

// 780 obf: bootstrap.bfm._rdm._bce
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4814)(arg0, method_4922);

// 780 obf: bootstrap.bfm._rbm._bce
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4813)(arg0, method_4922);

// 780 obf: bootstrap.buc.ah
const method_4923 = (
    arg0: {
        // 780 obf: bootstrap._uho
        method_2466: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._tg
        field_1999: number;
        // 780 obf: bootstrap._uri
        field_1998: unknown[];
    }
): void => {
    method_4921(arg0, arg2, 1);
};

// 780 obf: bootstrap.bfm._rdn._bce
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4814)(arg0, method_4923);

// 780 obf: bootstrap.bfm._rbn._bce
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4813)(arg0, method_4923);

// 780 obf: bootstrap.buc.a2
const method_4924 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999] - 1;
    if (arg0.method_878() !== ComponentModelType.field_2946) {
        throw new Error('869 ');
    }
    const var3 = field_6302.method_1446(Js5ConfigGroup_.field_336.field_327, arg0.method_2430());
    if (var3 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    let var4 = arg0.method_2457();
    if (var4 === undefined) {
        var4 = (
            class_23 as ((arg0: unknown) => {
                method_1489: () => unknown;
                method_3060: (arg0: unknown) => void;
                method_1490: () => undefined;
                method_1840: () => undefined;
                method_1841: () => undefined;
                method_1842: () => undefined;
                method_1491: () => undefined;
                method_1492: () => undefined;
            }) &
                typeof class_23
        )({
            field_2333: var3,
            field_3354: true
        });
        arg0.method_2458(var4);
    }
    (var4 as { method_3060: (arg0: number) => void }).method_3060((class_23.method_3058() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_1843: () => { length: number } }).method_1843().length) {
        throw new Error('870 ' + var2);
    }
    (var4 as { method_1490: () => number[] }).method_1490()[var2] = var1;
};

// 780 obf: bootstrap.bfm._qmu._bce
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4814)(arg0, method_4924);

// 780 obf: bootstrap.bfm._qmw._bce
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4813)(arg0, method_4924);

// 780 obf: bootstrap.buc.B
const method_4925 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999] - 1;
    if (arg0.method_878() !== ComponentModelType.field_2943) {
        throw new Error('871 ');
    }
    const var3 = field_6302.method_1446(Js5ConfigGroup_.field_336.field_327, arg0.method_2430());
    if (var3 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    let var4 = arg0.method_2457();
    if (var4 === undefined) {
        var4 = (
            class_23 as ((arg0: unknown) => {
                method_1489: () => unknown;
                method_3060: (arg0: unknown) => void;
                method_1490: () => undefined;
                method_1840: () => undefined;
                method_1841: () => undefined;
                method_1842: () => undefined;
                method_1491: () => undefined;
                method_1492: () => undefined;
            }) &
                typeof class_23
        )({
            field_2333: var3,
            field_3354: false
        });
        arg0.method_2458(var4);
    }
    (var4 as { method_3060: (arg0: number) => void }).method_3060((class_23.method_3059() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2173: () => { length: number } }).method_2173().length) {
        throw new Error('872 ' + var2);
    }
    (var4 as { method_1490: () => number[] }).method_1490()[var2] = var1;
};

// 780 obf: bootstrap.bfm._qmx._bce
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4814)(arg0, method_4925);

// 780 obf: bootstrap.bfm._qmz._bce
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4813)(arg0, method_4925);

// 780 obf: bootstrap.buc.aW
const method_4926 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999] - 1;
    let var3 = var2;
    const var4 = arg0.method_878();
    if (var4 !== ComponentModelType.field_2946 && var4 !== ComponentModelType.field_2943) {
        throw new Error('873 ');
    }
    const var5 = field_6302.method_1446(Js5ConfigGroup_.field_336.field_327, arg0.method_2430());
    if (var5 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    let var6 = arg0.method_2457();
    if (var6 === undefined) {
        var6 = (
            class_23 as ((arg0: unknown) => {
                method_1489: () => unknown;
                method_3060: (arg0: unknown) => void;
                method_1490: () => undefined;
                method_1840: () => undefined;
                method_1841: () => undefined;
                method_1842: () => undefined;
                method_1491: () => undefined;
                method_1492: () => undefined;
            }) &
                typeof class_23
        )({
            field_2333: var5,
            field_3354: var4 === ComponentModelType.field_2946
        });
        arg0.method_2458(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_2946) {
        var7 = class_23.method_3058();
    } else {
        var7 = class_23.method_3059();
    }
    (var6 as { method_3060: (arg0: number) => void }).method_3060((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2175: () => unknown }).method_2175();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('874 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1491: () => unknown }).method_1491();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('875 ' + (var2 + 1));
    }
    (var6 as { method_1491: () => number[] }).method_1491()[var3] = var1;
};

// 780 obf: bootstrap.bfm._qna._bce
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4814)(arg0, method_4926);

// 780 obf: bootstrap.bfm._qnb._bce
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4813)(arg0, method_4926);

// 780 obf: bootstrap.buc.aZ
const method_4927 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_1998[--arg2.field_1999];
    const var2 = arg2.field_1998[--arg2.field_1999] - 1;
    let var3 = var2;
    const var4 = arg0.method_878();
    if (var4 !== ComponentModelType.field_2946 && var4 !== ComponentModelType.field_2943) {
        throw new Error('876 ');
    }
    const var5 = field_6302.method_1446(Js5ConfigGroup_.field_336.field_327, arg0.method_2430());
    if (var5 === null) {
        arg2.field_1999 += 2;
        return true;
    }
    let var6 = arg0.method_2457();
    if (var6 === undefined) {
        var6 = (
            class_23 as ((arg0: unknown) => {
                method_1489: () => unknown;
                method_3060: (arg0: unknown) => void;
                method_1490: () => undefined;
                method_1840: () => undefined;
                method_1841: () => undefined;
                method_1842: () => undefined;
                method_1491: () => undefined;
                method_1492: () => undefined;
            }) &
                typeof class_23
        )({
            field_2333: var5,
            field_3354: var4 === ComponentModelType.field_2946
        });
        arg0.method_2458(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_2946) {
        var7 = class_23.method_3058();
    } else {
        var7 = class_23.method_3059();
    }
    (var6 as { method_3060: (arg0: number) => void }).method_3060((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2176: () => unknown }).method_2176();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('877 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1492: () => unknown }).method_1492();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('878 ' + (var2 + 1));
    }
    (var6 as { method_1492: () => number[] }).method_1492()[var3] = var1;
};

// 780 obf: bootstrap.bfm._qnc._bce
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4814)(arg0, method_4927);

// 780 obf: bootstrap.bfm._qne._bce
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4813)(arg0, method_4927);

// 780 obf: bootstrap.buc.aa
const method_4928 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._uhk
        method_2458: (arg0: undefined) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg0.method_2428(ComponentModelType.field_2943);
    arg0.method_2458(undefined);
    arg0.method_2429(arg2.field_1998[--arg2.field_1999]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qja._bce
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4814)(arg0, method_4928);

// 780 obf: bootstrap.bfm._qco._bce
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4813)(arg0, method_4928);

// 780 obf: bootstrap.buc.q
const method_4929 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._uhk
        method_2458: (arg0: undefined) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg0.method_2428(ComponentModelType.field_2946);
    arg0.method_2458(undefined);
    arg0.method_2429(arg2.field_1998[--arg2.field_1999]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qjd._bce
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4814)(arg0, method_4929);

// 780 obf: bootstrap.bfm._qcr._bce
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4813)(arg0, method_4929);

// 780 obf: bootstrap.buc.aI
const method_4930 = (
    arg0: {
        // 780 obf: bootstrap._ufm
        method_2428: (arg0: number) => void;

        // 780 obf: bootstrap._ufn
        method_2429: (arg0: number) => void;

        // 780 obf: bootstrap._hdj
        getStaticID: () => number;

        // 780 obf: bootstrap._hdh
        method_1687: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_168
): void => {
    arg0.method_2428(ComponentModelType.field_2945);
    arg0.method_2429(arg2.field_1998[--arg2.field_1999]);
    if (arg0.getStaticID() === -1 && !arg1.method_2664()) {
        field_6305.method_3242(false, arg0.method_1687());
    }
};

// 780 obf: bootstrap.bfm._qje._bce
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4814)(arg0, method_4930);

// 780 obf: bootstrap.bfm._qcs._bce
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4813)(arg0, method_4930);

// 780 obf: bootstrap.buc.aX
const method_4931 = (arg0: { method_1710: (arg0: unknown) => void }, arg1: unknown, arg2: class_168): void => {
    arg0.method_1710(arg2.field_1998[--arg2.field_1999]);
};

// 780 obf: bootstrap.bfm._qkw._bce
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4814 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4814)(arg0, method_4931);

// 780 obf: bootstrap.bfm._qeo._bce
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4813 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4813)(arg0, method_4931);

// 780 obf: bootstrap.bfm._sfx._bce
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6301.field_3094.method_2631();
    arg0.field_1998[arg0.field_1999++] = var1 === undefined ? -1 : var1.method_1687();
};

// 780 obf: bootstrap.bfm._sfy._bce
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_6301.field_3094.method_2715(arg0.field_1998[--arg0.field_1999] === 1);
};
