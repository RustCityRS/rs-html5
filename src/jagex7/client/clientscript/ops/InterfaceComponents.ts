import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { class_172 } from '../../../unidentified/class_172';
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
import { class_87 } from '../../../unidentified/class_87';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 789 obf: bootstrap.xo.aM
let field_6283: {
    // 789 obf: bootstrap._ih
    field_1523: typeof ConfigProvider;
    // 789 obf: bootstrap._coj
    interfaceManager: {
        method_3041: () => { method_1713: () => number };
        method_3510: (arg0: boolean) => void;
        method_3533: (
            arg0:
                | {
                      method_2128: (arg0: number) => void;
                      method_2130: (arg0: number) => void;
                      method_2127: (arg0: number) => void;
                      method_2129: (arg0: number) => void;
                      method_1072: () => number;
                      getStaticID: () => number;
                      method_1713: () => number;
                  }
                | {
                      method_2572: (arg0: number) => void;
                      method_2573: (arg0: number) => void;
                      method_1072: () => number;
                      method_3423: (arg0: number) => void;
                      method_3425: (arg0: number) => void;
                      method_2569: (arg0: number) => void;
                      method_2571: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1072: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3532: (
            arg0:
                | {
                      method_2128: (arg0: number) => void;
                      method_2130: (arg0: number) => void;
                      method_2127: (arg0: number) => void;
                      method_2129: (arg0: number) => void;
                      method_1072: () => number;
                      getStaticID: () => number;
                      method_1713: () => number;
                  }
                | {
                      method_2572: (arg0: number) => void;
                      method_2573: (arg0: number) => void;
                      method_1072: () => number;
                      method_3423: (arg0: number) => void;
                      method_3425: (arg0: number) => void;
                      method_2569: (arg0: number) => void;
                      method_2571: (arg0: number) => void;
                  }
                | { method_2632: (arg0: number) => void; method_2633: (arg0: number) => void; method_1072: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1072: () => number;
                  },
            arg1: unknown,
            arg2?: boolean
        ) => void;
        method_3538: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        method_2589: (arg0: unknown) => { method_2555: () => unknown };
        method_3507: () => unknown;
        method_3508: () => unknown;
        method_3188: () => void;
        method_3189: (arg0: unknown) => void;
    };
    // 789 obf: bootstrap._cmm
    field_3250: {
        method_2109: (arg0: boolean, arg1: unknown) => void;
        method_2107: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_2106: (arg0: boolean, arg1: unknown) => void;
        method_2103: (arg0: boolean, arg1: unknown) => void;
        method_2095: (arg0: boolean, arg1: unknown) => void;
        method_2094: (arg0: boolean, arg1: unknown) => void;
        method_2104: (arg0: boolean, arg1: unknown) => void;
        method_2101: (arg0: boolean, arg1: unknown) => void;
        method_2102: (arg0: boolean, arg1: unknown) => void;
        method_2099: (arg0: boolean, arg1: unknown) => void;
        method_2096: (arg0: boolean, arg1: unknown) => void;
        method_2098: (arg0: boolean, arg1: unknown) => void;
        method_2110: (arg0: boolean, arg1: unknown) => void;
        method_2111: (arg0: boolean, arg1: unknown) => void;
        method_2093: (arg0: boolean, arg1: unknown) => void;
        method_2105: (arg0: boolean, arg1: unknown) => void;
        method_2100: (arg0: boolean, arg1: unknown) => void;
    };
    // 789 obf: bootstrap._ckp
    field_1964: { method_924: (arg0: unknown) => unknown };

    // 789 obf: bootstrap.ifbuttonx
    ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

    // 789 obf: bootstrap._oee
    method_3507: () => number;

    // 789 obf: bootstrap._ckb
    method_1784: () => { method_1712: () => unknown };
};
// 789 obf: bootstrap.xo.am
let field_6284: typeof field_6283.field_1523;
// 789 obf: bootstrap.xo.Q
let field_6285: InterfaceList;
// 789 obf: bootstrap.xo.a8
let field_6286: {
    // 789 obf: bootstrap._ohg
    method_3533: (
        arg0:
            | {
                  method_2128: (arg0: number) => void;
                  method_2130: (arg0: number) => void;
                  method_2127: (arg0: number) => void;
                  method_2129: (arg0: number) => void;
                  method_1072: () => number;
                  getStaticID: () => number;
                  method_1713: () => number;
              }
            | {
                  method_2572: (arg0: number) => void;
                  method_2573: (arg0: number) => void;
                  method_1072: () => number;
                  method_3423: (arg0: number) => void;
                  method_3425: (arg0: number) => void;
                  method_2569: (arg0: number) => void;
                  method_2571: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1072: () => number;
              },
        arg1: unknown
    ) => void;

    // 789 obf: bootstrap._ohf
    method_3532: (
        arg0:
            | {
                  method_2128: (arg0: number) => void;
                  method_2130: (arg0: number) => void;
                  method_2127: (arg0: number) => void;
                  method_2129: (arg0: number) => void;
                  method_1072: () => number;
                  getStaticID: () => number;
                  method_1713: () => number;
              }
            | {
                  method_2572: (arg0: number) => void;
                  method_2573: (arg0: number) => void;
                  method_1072: () => number;
                  method_3423: (arg0: number) => void;
                  method_3425: (arg0: number) => void;
                  method_2569: (arg0: number) => void;
                  method_2571: (arg0: number) => void;
              }
            | { method_2632: (arg0: number) => void; method_2633: (arg0: number) => void; method_1072: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1072: () => number;
              },
        arg1: unknown,
        arg2?: boolean
    ) => void;

    // 789 obf: bootstrap._oib
    method_3538: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 789 obf: bootstrap._hif
    method_2589: (arg0: unknown) => { method_2555: () => unknown };

    // 789 obf: bootstrap._oee
    method_3507: () => unknown;

    // 789 obf: bootstrap._oeh
    method_3508: () => unknown;

    // 789 obf: bootstrap._ohm
    method_3188: () => void;

    // 789 obf: bootstrap._ohk
    method_3189: (arg0: unknown) => void;
};
// 789 obf: bootstrap.xo.s
let field_6287: {
    // 789 obf: bootstrap._leu
    method_2109: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ler
    method_2107: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 789 obf: bootstrap._lep
    method_2106: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lei
    method_2103: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ldw
    method_2095: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ldv
    method_2094: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lej
    method_2104: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lef
    method_2101: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._leh
    method_2102: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lec
    method_2099: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ldx
    method_2096: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lea
    method_2098: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lew
    method_2110: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ley
    method_2111: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._ldt
    method_2093: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._lel
    method_2105: (arg0: boolean, arg1: unknown) => void;

    // 789 obf: bootstrap._led
    method_2100: (arg0: boolean, arg1: unknown) => void;
};
// 789 obf: bootstrap.xo.ak
let field_6288: {
    // 789 obf: bootstrap._yw
    method_924: (arg0: unknown) => unknown;
};
// 789 obf: bootstrap.xo.i
let method_4873: typeof InterfaceCore.method_3625;
// 789 obf: bootstrap.xo.e
let method_4874: typeof InterfaceCore.method_3627;
// 789 obf: bootstrap.xo.b
let method_4875: (
    arg0:
        | { field_2153: number[]; field_2154: number; field_2155: string[]; field_2156: number }
        | { field_2153: unknown[]; field_2154: number }
) => unknown;

// 789 obf: bootstrap.xo.bB
// 789 obf: bootstrap.xo
export class InterfaceComponents {
    private constructor() {}

    // 789 obf: bootstrap.xo._bi
    static method_27(
        arg0: {
            // 789 obf: bootstrap._ih
            field_1523: typeof ConfigProvider;
            // 789 obf: bootstrap._coj
            interfaceManager: {
                method_3041: () => { method_1713: () => number };
                method_3510: (arg0: boolean) => void;
                method_3533: (
                    arg0:
                        | {
                              method_2128: (arg0: number) => void;
                              method_2130: (arg0: number) => void;
                              method_2127: (arg0: number) => void;
                              method_2129: (arg0: number) => void;
                              method_1072: () => number;
                              getStaticID: () => number;
                              method_1713: () => number;
                          }
                        | {
                              method_2572: (arg0: number) => void;
                              method_2573: (arg0: number) => void;
                              method_1072: () => number;
                              method_3423: (arg0: number) => void;
                              method_3425: (arg0: number) => void;
                              method_2569: (arg0: number) => void;
                              method_2571: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1072: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3532: (
                    arg0:
                        | {
                              method_2128: (arg0: number) => void;
                              method_2130: (arg0: number) => void;
                              method_2127: (arg0: number) => void;
                              method_2129: (arg0: number) => void;
                              method_1072: () => number;
                              getStaticID: () => number;
                              method_1713: () => number;
                          }
                        | {
                              method_2572: (arg0: number) => void;
                              method_2573: (arg0: number) => void;
                              method_1072: () => number;
                              method_3423: (arg0: number) => void;
                              method_3425: (arg0: number) => void;
                              method_2569: (arg0: number) => void;
                              method_2571: (arg0: number) => void;
                          }
                        | { method_2632: (arg0: number) => void; method_2633: (arg0: number) => void; method_1072: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1072: () => number;
                          },
                    arg1: unknown,
                    arg2?: boolean
                ) => void;
                method_3538: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_2589: (arg0: unknown) => { method_2555: () => unknown };
                method_3507: () => unknown;
                method_3508: () => unknown;
                method_3188: () => void;
                method_3189: (arg0: unknown) => void;
            };
            // 789 obf: bootstrap._cmm
            field_3250: {
                method_2109: (arg0: boolean, arg1: unknown) => void;
                method_2107: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_2106: (arg0: boolean, arg1: unknown) => void;
                method_2103: (arg0: boolean, arg1: unknown) => void;
                method_2095: (arg0: boolean, arg1: unknown) => void;
                method_2094: (arg0: boolean, arg1: unknown) => void;
                method_2104: (arg0: boolean, arg1: unknown) => void;
                method_2101: (arg0: boolean, arg1: unknown) => void;
                method_2102: (arg0: boolean, arg1: unknown) => void;
                method_2099: (arg0: boolean, arg1: unknown) => void;
                method_2096: (arg0: boolean, arg1: unknown) => void;
                method_2098: (arg0: boolean, arg1: unknown) => void;
                method_2110: (arg0: boolean, arg1: unknown) => void;
                method_2111: (arg0: boolean, arg1: unknown) => void;
                method_2093: (arg0: boolean, arg1: unknown) => void;
                method_2105: (arg0: boolean, arg1: unknown) => void;
                method_2100: (arg0: boolean, arg1: unknown) => void;
            };
            // 789 obf: bootstrap._ckp
            field_1964: { method_924: (arg0: unknown) => unknown };

            // 789 obf: bootstrap.ifbuttonx
            ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

            // 789 obf: bootstrap._oee
            method_3507: () => number;

            // 789 obf: bootstrap._ckb
            method_1784: () => { method_1712: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_6283 = arg0;
        field_6284 = field_6283.field_1523;
        field_6285 = arg1;
        field_6286 = field_6283.interfaceManager;
        field_6287 = field_6283.field_3250;
        field_6288 = field_6283.field_1964;
        method_4873 = InterfaceCore.method_3625;
        method_4874 = InterfaceCore.method_3627;
        method_4875 = InterfaceCore.method_3629;
    }
}

// 789 obf: bootstrap.xo.B
const method_4876 = (
    arg0: {
        // 789 obf: bootstrap._hkk
        method_2621: (arg0: number, arg1: number) => void;

        // 789 obf: bootstrap._hkl
        method_2622: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.field_2154 -= 2;
    const var1 = arg2.field_2153[arg2.field_2154];
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    const var3 = field_6284.method_1493(Js5ConfigGroup_.field_491.field_480, var1);
    if (var3 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2393: () => unknown }).method_2393()) {
        arg0.method_2621(var1, var2);
    } else {
        arg0.method_2622(var1);
    }
};

// 789 obf: bootstrap.ww._qqe._bbn
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4874)(arg0, method_4876);

// 789 obf: bootstrap.ww._qjl._bbn
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4873)(arg0, method_4876);

// 789 obf: bootstrap.ww._qju._bbn
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4873)(arg0, method_4876);

// 789 obf: bootstrap.xo.aV
const method_4877 = (
    arg0: {
        // 789 obf: bootstrap._hkk
        method_2621: (arg0: unknown, arg1: unknown) => void;

        // 789 obf: bootstrap._hkl
        method_2622: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2155[--arg2.field_2156];
    const var3 = field_6284.method_1493(Js5ConfigGroup_.field_491.field_480, var1);
    if (var3 === null) {
        arg2.field_2154++;
        arg2.field_2156++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2392: () => unknown }).method_2392()) {
        arg0.method_2621(var1, var2);
    } else {
        arg0.method_2622(var1);
    }
};

// 789 obf: bootstrap.ww._qqg._bbn
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4874)(arg0, method_4877);

// 789 obf: bootstrap.ww._qjm._bbn
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4873)(arg0, method_4877);

// 789 obf: bootstrap.xo.P
const method_4878 = (
    arg0: { method_2139: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2154 -= 3;
    const var1 = arg2.field_2153[arg2.field_2154];
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    const var3 = arg2.field_2153[arg2.field_2154 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2139(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2109(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqk._bbn
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4874)(arg0, method_4878);

// 789 obf: bootstrap.ww._qjq._bbn
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4873)(arg0, method_4878);

// 789 obf: bootstrap.xo.ai
const method_4879 = (
    arg0: { method_3092: () => unknown; method_2137: (arg0: unknown) => void; getStaticID: () => number; method_1713: () => unknown },
    arg1: InterfaceDefinition,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    if (arg0.method_3092() !== var1) {
        arg0.method_2137(var1);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2109(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.xo.ao
const method_4880 = (
    arg0: {
        method_1072: () => number;
        method_3092: () => unknown;
        method_2137: (arg0: unknown) => void;
        getStaticID: () => number;
        method_1713: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    if (arg0.method_1072() !== ComponentType.field_2247) {
        return;
    }
    method_4879(arg0, arg1, arg2);
};

// 789 obf: bootstrap.ww._qqj._bbn
ClientScriptOpCode.field_2043.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4874)(arg0, method_4880);

// 789 obf: bootstrap.ww._qjp._bbn
ClientScriptOpCode.field_2026.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4873)(arg0, method_4880);

// 789 obf: bootstrap.xo.I
const method_4881 = (
    arg0: {
        method_1072: () => unknown;
        method_3092: () => unknown;
        method_2137: (arg0: unknown) => void;
        getStaticID: () => number;
        method_1713: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    if (arg0.method_1072() !== (ComponentType as typeof ComponentType & { field_1607: unknown }).field_1607) {
        return;
    }
    method_4879(arg0, arg1, arg2);
};

// 789 obf: bootstrap.ww._qqi._bbn
ClientScriptOpCode.field_2042.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4874)(arg0, method_4881);

// 789 obf: bootstrap.ww._qjo._bbn
ClientScriptOpCode.field_2025.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4873)(arg0, method_4881);

// 789 obf: bootstrap.xo.R
const method_4882 = (
    arg0: { method_2138: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2154 -= 3;
    const var1 = arg2.field_2153[arg2.field_2154];
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    const var3 = arg2.field_2153[arg2.field_2154 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2138(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2107(false, arg0.method_1713(), var1);
    }
};

// 789 obf: bootstrap.ww._qql._bbn
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4874)(arg0, method_4882);

// 789 obf: bootstrap.ww._qjs._bbn
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4873)(arg0, method_4882);

// 789 obf: bootstrap.xo.t
const method_4883 = (
    arg0: { method_2660: (arg0: boolean) => void; getStaticID: () => number; method_1713: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2660(arg2.field_2153[--arg2.field_2154] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2106(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqn._bbn
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4874)(arg0, method_4883);

// 789 obf: bootstrap.ww._qjt._bbn
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4873)(arg0, method_4883);

// 789 obf: bootstrap.ww._rkq._bbn
ClientScriptOpCode._cc_param.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2902: () => unknown }).method_2902();
    const var3 = arg0.field_2153[--arg0.field_2154];
    const var4 = field_6284.method_1493(Js5ConfigGroup_.field_491.field_480, var3);
    if (var4 === null) {
        arg0.field_2154++;
        return true;
    }
    if ((var4 as typeof var4 & { method_2391: () => unknown }).method_2391()) {
        arg0.field_2155[arg0.field_2156++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_2392: () => unknown }).method_2392()
        );
    } else {
        arg0.field_2153[arg0.field_2154++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_2393: () => unknown }).method_2393()
        );
    }
};

// 789 obf: bootstrap.xo.bn
const method_4884 = (
    arg0: {
        method_2128: (arg0: number) => void;
        method_2130: (arg0: number) => void;
        method_2127: (arg0: number) => void;
        method_2129: (arg0: number) => void;
        method_1072: () => number;
        getStaticID: () => number;
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 4;
    arg0.method_2128(arg2.field_2153[arg2.field_2154]);
    arg0.method_2130(arg2.field_2153[arg2.field_2154 + 1]);
    let var1 = arg2.field_2153[arg2.field_2154 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_2153[arg2.field_2154 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_2127(var1);
    arg0.method_2129(var2);
    field_6286.method_3533(arg0, arg1);
    if (arg0.method_1072() === ComponentType.field_2245) {
        field_6286.method_3532(arg0, arg1, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2103(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qoe._bbn
ClientScriptOpCode.field_2039.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4874)(arg0, method_4884);

// 789 obf: bootstrap.ww._qhv._bbn
ClientScriptOpCode.field_2022.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4873)(arg0, method_4884);

// 789 obf: bootstrap.xo.aq
const method_4885 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.getCurrentX();
};

// 789 obf: bootstrap.ww._rln._bbn
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4874)(arg0, method_4885);

// 789 obf: bootstrap.ww._rjl._bbn
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4873)(arg0, method_4885);

// 789 obf: bootstrap.xo.an
const method_4886 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.getCurrentY();
};

// 789 obf: bootstrap.ww._rlo._bbn
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4874)(arg0, method_4886);

// 789 obf: bootstrap.ww._rjm._bbn
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4873)(arg0, method_4886);

// 789 obf: bootstrap.xo.aL
const method_4887 = (
    arg0: {
        method_2572: (arg0: number) => void;
        method_2573: (arg0: number) => void;
        method_1072: () => number;
        method_3423: (arg0: number) => void;
        method_3425: (arg0: number) => void;
        method_2569: (arg0: number) => void;
        method_2571: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 4;
    arg0.method_2572(arg2.field_2153[arg2.field_2154]);
    arg0.method_2573(arg2.field_2153[arg2.field_2154 + 1]);
    if (arg0.method_1072() === ComponentType.field_2249) {
        arg0.method_3423(0);
        arg0.method_3425(0);
    }
    let var1 = arg2.field_2153[arg2.field_2154 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_2153[arg2.field_2154 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_2569(var1);
    arg0.method_2571(var2);
    field_6286.method_3533(arg0, arg1);
    if (arg0.method_1072() === ComponentType.field_2245) {
        field_6286.method_3532(arg0, arg1, false);
    }
};

// 789 obf: bootstrap.ww._qog._bbn
ClientScriptOpCode.field_2040.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4874)(arg0, method_4887);

// 789 obf: bootstrap.ww._qhw._bbn
ClientScriptOpCode.field_2023.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4873)(arg0, method_4887);

// 789 obf: bootstrap.xo.g
const method_4888 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.getCurrentWidth();
};

// 789 obf: bootstrap.ww._rlp._bbn
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4874)(arg0, method_4888);

// 789 obf: bootstrap.ww._rjn._bbn
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4873)(arg0, method_4888);

// 789 obf: bootstrap.xo.be
const method_4889 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.getCurrentHeight();
};

// 789 obf: bootstrap.ww._rlr._bbn
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4874)(arg0, method_4889);

// 789 obf: bootstrap.ww._rjo._bbn
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4873)(arg0, method_4889);

// 789 obf: bootstrap.xo.bk
const method_4890 = (
    arg0: { method_2114: (arg0: boolean) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154] === 1;
    arg0.method_2114(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2095(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qoi._bbn
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4874)(arg0, method_4890);

// 789 obf: bootstrap.ww._qhx._bbn
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4873)(arg0, method_4890);

// 789 obf: bootstrap.xo.bC
const method_4891 = (arg0: { method_2578: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2578() ? 1 : 0;
};

// 789 obf: bootstrap.ww._rls._bbn
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4874)(arg0, method_4891);

// 789 obf: bootstrap.ww._rjp._bbn
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4873)(arg0, method_4891);

// 789 obf: bootstrap.xo.aQ
const method_4892 = (
    arg0: { method_2113: (arg0: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_2113(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2094(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qoo._bbn
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4874)(arg0, method_4892);

// 789 obf: bootstrap.ww._qic._bbn
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4873)(arg0, method_4892);

// 789 obf: bootstrap.xo.af
const method_4893 = (arg0: { method_2588: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2588(255 - arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qos._bbn
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4874)(arg0, method_4893);

// 789 obf: bootstrap.ww._qie._bbn
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4873)(arg0, method_4893);

// 789 obf: bootstrap.xo.bh
const method_4894 = (arg0: { method_2587: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2153[arg2.field_2154++] = 255 - arg0.method_2587();
};

// 789 obf: bootstrap.ww._rml._bbn
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4874)(arg0, method_4894);

// 789 obf: bootstrap.ww._rki._bbn
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4873)(arg0, method_4894);

// 789 obf: bootstrap.xo.Y
const method_4895 = (arg0: { method_2595: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_2156--;
        return;
    }
    arg0.method_2595(var1, arg2.field_2155[--arg2.field_2156]);
};

// 789 obf: bootstrap.ww._qro._bbn
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4895) => boolean) & typeof method_4874)(arg0, method_4895);

// 789 obf: bootstrap.ww._qku._bbn
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4895) => boolean) & typeof method_4873)(arg0, method_4895);

// 789 obf: bootstrap.ww._rnl._bbn
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: number[];
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vey
        field_2155: string[];
        // 789 obf: bootstrap._tf
        field_2156: number;
    }
) => {
    const var1 = method_4875(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2153[--arg0.field_2154] - 1;
    let var3 = (var1 as typeof var1 & { method_2594: (arg0: number) => unknown }).method_2594(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2155[arg0.field_2156++] = var3 as string;
};

// 789 obf: bootstrap.ww._rlh._bbn
ClientScriptOpCode._cc_getop.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.field_2153[--arg0.field_2154] - 1;
    let var3 = (var1 as { method_2902: () => { method_2594: (arg0: number) => unknown } }).method_2902().method_2594(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2155[arg0.field_2156++] = var3 as string;
};

// 789 obf: bootstrap.xo.a6
const method_4896 = (arg0: { method_2593: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2593(arg2.field_2155[--arg2.field_2156]);
};

// 789 obf: bootstrap.ww._qrw._bbn
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4874)(arg0, method_4896);

// 789 obf: bootstrap.ww._qle._bbn
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4873)(arg0, method_4896);

// 789 obf: bootstrap.xo.C
const method_4897 = (arg0: { method_2592: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_2592() === null) {
        arg2.field_2155[arg2.field_2156++] = '';
    } else {
        arg2.field_2155[arg2.field_2156++] = arg0.method_2592() as string;
    }
};

// 789 obf: bootstrap.ww._rnm._bbn
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4874)(arg0, method_4897);

// 789 obf: bootstrap.ww._rli._bbn
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4873)(arg0, method_4897);

// 789 obf: bootstrap.xo.bt
const method_4898 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties | undefined;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_2590();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_2591(var1);
        } else {
            return;
        }
    }
    const var2 = var1.method_2448();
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

// 789 obf: bootstrap.xo.ap
const method_4899 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties | undefined;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    const var1 = arg2.field_2153[arg2.field_2154] - 1;
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('677 ' + var1);
    }
    method_4898(arg0, var1, var2, arg2);
};

// 789 obf: bootstrap.ww._qsj._bbn
ClientScriptOpCode.field_2048.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4899) => boolean) & typeof method_4874)(arg0, method_4899);

// 789 obf: bootstrap.ww._qlq._bbn
ClientScriptOpCode.field_2031.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4899) => boolean) & typeof method_4873)(arg0, method_4899);

// 789 obf: bootstrap.xo.a3
const method_4900 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties | undefined;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2153[--arg2.field_2154];
    method_4898(arg0, var1, var2, arg2);
};

// 789 obf: bootstrap.ww._qsl._bbn
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4874)(arg0, method_4900);

// 789 obf: bootstrap.ww._qlr._bbn
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4873)(arg0, method_4900);

// 789 obf: bootstrap.xo.aw
const method_4901 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => unknown;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_2590();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_2591(var1 as ServerKeyProperties);
        } else {
            return;
        }
    }
    const var2 = (var1 as { method_2440: () => unknown }).method_2440();
    const var3 = (var1 as { method_2442: () => unknown }).method_2442();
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

// 789 obf: bootstrap.xo.ag
const method_4902 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => unknown;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_2153[--arg3.field_2154] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('678 ');
    }
    method_4901(arg0, var1, arg1, arg2, arg3);
};

// 789 obf: bootstrap.ww._qsn._bbn
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = [arg0.field_2153[arg0.field_2154]];
    const var2 = [arg0.field_2153[arg0.field_2154 + 1]];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    method_4902(
        var4 as {
            // 789 obf: bootstrap._hij
            method_2590: () => unknown;

            // 789 obf: bootstrap._hil
            method_2591: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 789 obf: bootstrap.ww._qlt._bbn
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2902: () => unknown }).method_2902();
    arg0.field_2154 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_2153[arg0.field_2154 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_2153[arg0.field_2154 + var5];
            var4[var5 / 2] = arg0.field_2153[arg0.field_2154 + var5 + 1];
        }
    }
    (method_4902 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_4902)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 789 obf: bootstrap.xo.q
const method_4903 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties | undefined;

        // 789 obf: bootstrap._hil
        method_2591: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_2153[arg2.field_2154]];
    const var3 = [arg2.field_2153[arg2.field_2154 + 1]];
    method_4901(arg0, var1, var2, var3, arg2);
};

// 789 obf: bootstrap.ww._qlv._bbn
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4873)(arg0, method_4903);

// 789 obf: bootstrap.ww._qso._bbn
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4874)(arg0, method_4903);

// 789 obf: bootstrap.xo.aj
const method_4904 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
): void => {
    const var1 = arg0.method_2590();
    if (var1 === undefined) {
        throw new Error('679 ');
    }
    const var2 = var1.method_2444();
    var2[arg1] = arg2;
};

// 789 obf: bootstrap.xo.H
const method_4905 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    const var1 = arg2.field_2153[arg2.field_2154] - 1;
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('680 ');
    }
    method_4904(arg0, var1, var2, arg2);
};

// 789 obf: bootstrap.ww._qsq._bbn
ClientScriptOpCode.field_2049.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4874)(arg0, method_4905);

// 789 obf: bootstrap.ww._qlx._bbn
ClientScriptOpCode.field_2032.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4873)(arg0, method_4905);

// 789 obf: bootstrap.xo.bl
const method_4906 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2153[--arg2.field_2154];
    method_4904(arg0, var1, var2, arg2);
};

// 789 obf: bootstrap.ww._qlz._bbn
ClientScriptOpCode.field_2033.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4873)(arg0, method_4906);

// 789 obf: bootstrap.ww._qsr._bbn
ClientScriptOpCode.field_2050.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4874)(arg0, method_4906);

// 789 obf: bootstrap.xo.O
const method_4907 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_2590();
    if (var1 === undefined) {
        throw new Error('681 ');
    }
    let var2 = var1.method_2446();
    if (var2 === null) {
        var2 = new Int32Array(var1.method_2440().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.method_2447(var2);
};

// 789 obf: bootstrap.xo.aN
const method_4908 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 1;
    const var1 = arg2.field_2153[arg2.field_2154] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('682 ');
    }
    method_4907(arg0, var1, arg2);
};

// 789 obf: bootstrap.ww._qss._bbn
ClientScriptOpCode.field_2051.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4874)(arg0, method_4908);

// 789 obf: bootstrap.ww._qma._bbn
ClientScriptOpCode.field_2034.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4873)(arg0, method_4908);

// 789 obf: bootstrap.xo.a4
const method_4909 = (
    arg0: {
        // 789 obf: bootstrap._hij
        method_2590: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_4907(arg0, var1, arg2);
};

// 789 obf: bootstrap.ww._qmb._bbn
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4873)(arg0, method_4909);

// 789 obf: bootstrap.ww._qsu._bbn
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4874)(arg0, method_4909);

// 789 obf: bootstrap.xo.x
const method_4910 = (arg0: { method_2596: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2596();
};

// 789 obf: bootstrap.ww._qsa._bbn
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4874)(arg0, method_4910);

// 789 obf: bootstrap.ww._qli._bbn
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4873)(arg0, method_4910);

// 789 obf: bootstrap.xo.ae
const method_4911 = (arg0: { method_2586: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2586(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qol._bbn
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4911) => boolean) & typeof method_4874)(arg0, method_4911);

// 789 obf: bootstrap.ww._qia._bbn
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4911) => boolean) & typeof method_4873)(arg0, method_4911);

// 789 obf: bootstrap.xo.aO
const method_4912 = (arg0: { method_2600: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_2600(var2 - 1, var1);
    }
};

// 789 obf: bootstrap.ww._qse._bbn
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4874)(arg0, method_4912);

// 789 obf: bootstrap.ww._qll._bbn
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4873)(arg0, method_4912);

// 789 obf: bootstrap.xo.j
const method_4913 = (arg0: { method_2598: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2598(arg2.field_2155[--arg2.field_2156]);
};

// 789 obf: bootstrap.ww._qsg._bbn
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4874)(arg0, method_4913);

// 789 obf: bootstrap.ww._qlm._bbn
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4873)(arg0, method_4913);

// 789 obf: bootstrap.xo.az
const method_4914 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: ClientScriptState
) => {
    arg4.field_2154 -= 2;
    const var1 = arg4.field_2153[arg4.field_2154];
    const var2 = arg4.field_2153[arg4.field_2154 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2104(false, arg0.method_1713());
        field_6287.method_2101(false, arg0.method_1713());
        field_6287.method_2102(false, arg0.method_1713());
    }
    if (var1 === -1) {
        if (arg0.method_1072() === ComponentType.field_2249) {
            arg0.method_2117(ComponentModelType.field_2249);
            arg0.method_2116(-1);
        }
        arg0.method_2131(-1);
        return;
    }
    const var3 = field_6284.method_1493(Js5ConfigGroup_.field_490.field_480, var1);
    if (var3 === null) {
        arg4.field_2154 += 2;
        return true;
    }
    arg0.method_2131(var1);
    arg0.method_2132(var2);
    if (arg0.method_1072() === ComponentType.field_2249) {
        arg0.method_3079(arg2);
        arg0.method_3420((var3 as typeof var3 & { method_3105: () => unknown }).method_3105());
        arg0.method_3440((var3 as typeof var3 & { method_3106: () => unknown }).method_3106());
        arg0.method_2122((var3 as typeof var3 & { method_3104: () => unknown }).method_3104());
        if (arg0.method_2124() > 0) {
            arg0.method_2122((arg0.method_2125() * 32) / arg0.method_2124());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2122((arg0.method_2125() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_1072() === ComponentType.field_2248) {
        arg0.method_3079(arg2);
        arg0.method_3076(arg3);
    }
};

// 789 obf: bootstrap.xo.c
const method_4915 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, false, ObjCountMode.field_3358, arg2);
};

// 789 obf: bootstrap.ww._qqq._bbn
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4874)(arg0, method_4915);

// 789 obf: bootstrap.ww._qjx._bbn
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4873)(arg0, method_4915);

// 789 obf: bootstrap.xo.aT
const method_4916 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, false, ObjCountMode.field_3356, arg2);
};

// 789 obf: bootstrap.ww._qqy._bbn
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4874)(arg0, method_4916);

// 789 obf: bootstrap.ww._qke._bbn
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4873)(arg0, method_4916);

// 789 obf: bootstrap.xo.z
const method_4917 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, false, ObjCountMode.field_3357, arg2);
};

// 789 obf: bootstrap.ww._qrl._bbn
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4917) => boolean) & typeof method_4874)(arg0, method_4917);

// 789 obf: bootstrap.ww._qks._bbn
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4917) => boolean) & typeof method_4873)(arg0, method_4917);

// 789 obf: bootstrap.xo.aG
const method_4918 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, true, ObjCountMode.field_3358, arg2);
};

// 789 obf: bootstrap.ww._qrf._bbn
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4874)(arg0, method_4918);

// 789 obf: bootstrap.ww._qkm._bbn
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4873)(arg0, method_4918);

// 789 obf: bootstrap.xo.U
const method_4919 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, true, ObjCountMode.field_3356, arg2);
};

// 789 obf: bootstrap.ww._qrg._bbn
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4874)(arg0, method_4919);

// 789 obf: bootstrap.ww._qko._bbn
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4873)(arg0, method_4919);

// 789 obf: bootstrap.xo.k
const method_4920 = (
    arg0: {
        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;

        // 789 obf: bootstrap._bfh
        method_1072: () => number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._jvk
        method_2131: (arg0: number) => void;

        // 789 obf: bootstrap._jvn
        method_2132: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._uss
        method_3420: (arg0: unknown) => void;

        // 789 obf: bootstrap._uun
        method_3440: (arg0: unknown) => void;

        // 789 obf: bootstrap._usw
        method_2122: (arg0: unknown) => void;

        // 789 obf: bootstrap._utc
        method_2124: () => number;

        // 789 obf: bootstrap._usv
        method_2125: () => number;

        // 789 obf: bootstrap._hgn
        getDataWidth: () => number;

        // 789 obf: bootstrap._jvp
        method_3076: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4914(arg0, arg1, true, ObjCountMode.field_3357, arg2);
};

// 789 obf: bootstrap.ww._qrm._bbn
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4874)(arg0, method_4920);

// 789 obf: bootstrap.ww._qkt._bbn
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4873)(arg0, method_4920);

// 789 obf: bootstrap.xo.N
const method_4921 = (arg0: { method_2604: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_2154 -= 2;
    const var1 = arg2.field_2153[arg2.field_2154];
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_2604(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_6285.method_3115(var1, var2);
        if (var3 === null) {
            arg2.field_2154 += 2;
            return true;
        } else {
            arg0.method_2604(var3);
        }
    } else {
        const var4: unknown = field_6285.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_2154 += 2;
            return true;
        } else {
            arg0.method_2604(var4);
        }
    }
};

// 789 obf: bootstrap.ww._qrp._bbn
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4921) => boolean) & typeof method_4874)(arg0, method_4921);

// 789 obf: bootstrap.ww._qkw._bbn
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4921) => boolean) & typeof method_4873)(arg0, method_4921);

// 789 obf: bootstrap.xo.bw
const method_4922 = (arg0: { method_2610: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    if (var1 !== DragRenderBehaviour.field_3008 && var1 !== DragRenderBehaviour.field_3009 && var1 !== DragRenderBehaviour.field_3010 && var1 !== DragRenderBehaviour.field_3011) {
        return;
    }
    arg0.method_2610(var1);
};

// 789 obf: bootstrap.ww._qrq._bbn
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4874)(arg0, method_4922);

// 789 obf: bootstrap.ww._qky._bbn
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4873)(arg0, method_4922);

// 789 obf: bootstrap.xo.X
const method_4923 = (arg0: { method_2606: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2606(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qrs._bbn
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4874)(arg0, method_4923);

// 789 obf: bootstrap.ww._qla._bbn
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4873)(arg0, method_4923);

// 789 obf: bootstrap.xo.aH
const method_4924 = (arg0: { method_2608: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2608(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qru._bbn
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4874)(arg0, method_4924);

// 789 obf: bootstrap.ww._qlc._bbn
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4873)(arg0, method_4924);

// 789 obf: bootstrap.xo.D
const method_4925 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2154 -= 2;
    const var1 = arg2.field_2153[arg2.field_2154];
    const var2 = arg2.field_2153[arg2.field_2154 + 1];
    field_6286.method_3538(arg0, var1, var2, arg1);
};

// 789 obf: bootstrap.ww._qvx._bbn
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4874)(arg0, method_4925);

// 789 obf: bootstrap.ww._qvy._bbn
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4873)(arg0, method_4925);

// 789 obf: bootstrap.xo.a5
const method_4926 = (
    arg0: { method_2584: (arg0: number) => void; method_2582: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_2584(arg2.field_2153[--arg2.field_2154]);
    arg0.method_2582(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qsc._bbn
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4874)(arg0, method_4926);

// 789 obf: bootstrap.ww._qlk._bbn
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4873)(arg0, method_4926);

// 789 obf: bootstrap.xo.n
const method_4927 = (arg0: { method_2602: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2602(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qsh._bbn
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4874)(arg0, method_4927);

// 789 obf: bootstrap.ww._qlo._bbn
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4873)(arg0, method_4927);

// 789 obf: bootstrap.ww._rnk._bbn
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = method_4875(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2153[arg0.field_2154++] = field_6286.method_2589(var1).method_2555() as number;
    }
};

// 789 obf: bootstrap.ww._rlf._bbn
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._tv
        dotCommand: unknown;
        // 789 obf: bootstrap._dyj
        dotActiveComponent: unknown;
        // 789 obf: bootstrap._dyk
        activeComponent: unknown;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2153[arg0.field_2154++] = field_6286
        .method_2589((var1 as { method_2902: () => unknown }).method_2902())
        .method_2555() as number;
};

// 789 obf: bootstrap.xo.aA
const method_4928 = (arg0: { method_2612: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2612(arg2.field_2155[--arg2.field_2156]);
};

// 789 obf: bootstrap.ww._qry._bbn
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4874)(arg0, method_4928);

// 789 obf: bootstrap.ww._qlg._bbn
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4873)(arg0, method_4928);

// 789 obf: bootstrap.xo.aF
const method_4929 = (
    arg0: { method_2632: (arg0: number) => void; method_2633: (arg0: number) => void; method_1072: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    arg0.method_2632(arg2.field_2153[arg2.field_2154]);
    arg0.method_2633(arg2.field_2153[arg2.field_2154 + 1]);
    if (arg0.method_1072() === ComponentType.field_2245) {
        field_6286.method_3532(arg0, false);
    }
};

// 789 obf: bootstrap.ww._qpv._bbn
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4874)(arg0, method_4929);

// 789 obf: bootstrap.ww._qjf._bbn
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4873)(arg0, method_4929);

// 789 obf: bootstrap.xo.bb
const method_4930 = (
    arg0: { method_2631: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2631();
};

// 789 obf: bootstrap.ww._rmc._bbn
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4874)(arg0, method_4930);

// 789 obf: bootstrap.ww._rkc._bbn
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4873)(arg0, method_4930);

// 789 obf: bootstrap.xo.aP
const method_4931 = (
    arg0: { method_2133: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2133();
};

// 789 obf: bootstrap.ww._rme._bbn
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4874)(arg0, method_4931);

// 789 obf: bootstrap.ww._rkd._bbn
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4873)(arg0, method_4931);

// 789 obf: bootstrap.xo.bm
const method_4932 = (
    arg0: {
        method_2630: (arg0: number) => void;
        method_2625: () => number;
        method_2631: () => number;
        getCurrentWidth: () => number;
        method_2135: (arg0: number) => void;
        method_2134: () => number;
        method_2133: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    arg0.method_2630(arg2.field_2153[arg2.field_2154]);
    if (arg0.method_2625() > arg0.method_2631() - arg0.getCurrentWidth()) {
        arg0.method_2630(arg0.method_2631() - arg0.getCurrentWidth());
    }
    if (arg0.method_2625() < 0) {
        arg0.method_2630(0);
    }
    arg0.method_2135(arg2.field_2153[arg2.field_2154 + 1]);
    if (arg0.method_2134() > arg0.method_2133() - arg0.getCurrentHeight()) {
        arg0.method_2135(arg0.method_2133() - arg0.getCurrentHeight());
    }
    if (arg0.method_2134() < 0) {
        arg0.method_2135(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2099(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qom._bbn
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4932) => boolean) & typeof method_4874)(arg0, method_4932);

// 789 obf: bootstrap.ww._qib._bbn
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4932) => boolean) & typeof method_4873)(arg0, method_4932);

// 789 obf: bootstrap.xo.br
const method_4933 = (
    arg0: { method_628: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_628();
};

// 789 obf: bootstrap.ww._rlw._bbn
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4933) => boolean) & typeof method_4874)(arg0, method_4933);

// 789 obf: bootstrap.ww._rju._bbn
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4933) => boolean) & typeof method_4873)(arg0, method_4933);

// 789 obf: bootstrap.xo.W
const method_4934 = (
    arg0: { method_2625: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2625();
};

// 789 obf: bootstrap.ww._rly._bbn
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4934) => boolean) & typeof method_4874)(arg0, method_4934);

// 789 obf: bootstrap.ww._rjw._bbn
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4934) => boolean) & typeof method_4873)(arg0, method_4934);

// 789 obf: bootstrap.xo.V
const method_4935 = (
    arg0: { method_2134: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2134();
};

// 789 obf: bootstrap.ww._rlz._bbn
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4935) => boolean) & typeof method_4874)(arg0, method_4935);

// 789 obf: bootstrap.ww._rjy._bbn
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4935) => boolean) & typeof method_4873)(arg0, method_4935);

// 789 obf: bootstrap.ww._sll._bbn
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = field_6286.method_3507() as number;
};

// 789 obf: bootstrap.ww._rhj._bbn
ClientScriptOpCode.field_2075.execute = (arg0?: ClientScriptState): void => {};

// 789 obf: bootstrap.ww._rhl._bbn
ClientScriptOpCode.field_2076.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 1, '');
};

// 789 obf: bootstrap.ww._rhn._bbn
ClientScriptOpCode.field_2077.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 2, '');
};

// 789 obf: bootstrap.ww._rhp._bbn
ClientScriptOpCode.field_2078.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 3, '');
};

// 789 obf: bootstrap.ww._rhr._bbn
ClientScriptOpCode.field_2079.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 4, '');
};

// 789 obf: bootstrap.ww._rhs._bbn
ClientScriptOpCode.field_2080.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 5, '');
};

// 789 obf: bootstrap.ww._rhu._bbn
ClientScriptOpCode.field_2081.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 6, '');
};

// 789 obf: bootstrap.ww._rhv._bbn
ClientScriptOpCode.field_2082.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 7, '');
};

// 789 obf: bootstrap.ww._rhx._bbn
ClientScriptOpCode.field_2083.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 8, '');
};

// 789 obf: bootstrap.ww._rhy._bbn
ClientScriptOpCode.field_2084.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 9, '');
};

// 789 obf: bootstrap.ww._rhz._bbn
ClientScriptOpCode.field_2085.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6283.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 10, '');
};

// 789 obf: bootstrap.ww._sls._bbn
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6285.method_1789(var1, false);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var2 as typeof var2 & { method_3111: () => { length: number } }).method_3111().length;
};

// 789 obf: bootstrap.ww._slu._bbn
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6285.method_1789(var1, false);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3111: () => { method_461: () => unknown }[] }).method_3111()[var2].method_461();
    if (var4 === undefined) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = var4 as string;
    }
};

// 789 obf: bootstrap.ww._slw._bbn
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 2;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = field_6285.method_1789(var1, false);
    if (var3 === null) {
        arg0.field_2154 += 2;
        return true;
    }
    arg0.field_2153[arg0.field_2154++] = (var3 as typeof var3 & { method_3111: () => { method_2565: () => number }[] })
        .method_3111()
        [var2].method_2565();
};

// 789 obf: bootstrap.ww._sln._bbn
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_6286.method_3508() as { length: number }).length;
    if (field_6286.method_3507() !== -1) {
        var1++;
    }
    arg0.field_2153[arg0.field_2154++] = var1;
};

// 789 obf: bootstrap.ww._slp._bbn
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_2153[--arg0.field_2154];
    if (field_6286.method_3507() !== -1) {
        if (var2 === 0) {
            arg0.field_2153[arg0.field_2154++] = field_6283.method_3507();
            return;
        }
        var2--;
    }
    const var3 = field_6286.method_3508();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_2153[arg0.field_2154++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 789 obf: bootstrap.ww._slq._bbn
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2153[--arg0.field_2154];
    const var2 = field_6285.method_1789(var1, false);
    if (var2 === null) {
        arg0.field_2154++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_461: () => unknown } })
        .getBaseComponent(0)
        .method_461();
    if (var3 === undefined) {
        arg0.field_2155[arg0.field_2156++] = '';
    } else {
        arg0.field_2155[arg0.field_2156++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 789 obf: bootstrap.ww._ria._bbn
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_2154 -= 3;
    const var1 = arg0.field_2153[arg0.field_2154];
    const var2 = arg0.field_2153[arg0.field_2154 + 1];
    const var3 = arg0.field_2153[arg0.field_2154 + 2];
    const var4 = field_6285.method_2902((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2154 += 3;
        return true;
    }
    field_6286.method_3188();
    field_6286.method_3189(var4);
};

// 789 obf: bootstrap.xo.v
const method_4936 = (
    arg0: { method_2115: (arg0: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_2115(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2096(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qov._bbn
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4936) => boolean) & typeof method_4874)(arg0, method_4936);

// 789 obf: bootstrap.ww._qih._bbn
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4936) => boolean) & typeof method_4873)(arg0, method_4936);

// 789 obf: bootstrap.xo.a7
const method_4937 = (
    arg0: { method_1871: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_1871();
};

// 789 obf: bootstrap.ww._rmr._bbn
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4937) => boolean) & typeof method_4874)(arg0, method_4937);

// 789 obf: bootstrap.ww._rko._bbn
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4937) => boolean) & typeof method_4873)(arg0, method_4937);

// 789 obf: bootstrap.xo.aU
const method_4938 = (arg0: { method_3068: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_3068(var1);
};

// 789 obf: bootstrap.ww._qpr._bbn
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4938) => boolean) & typeof method_4874)(arg0, method_4938);

// 789 obf: bootstrap.ww._qjb._bbn
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4938) => boolean) & typeof method_4873)(arg0, method_4938);

// 789 obf: bootstrap.xo.bq
const method_4939 = (arg0: { method_3062: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3062(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qow._bbn
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4939) => boolean) & typeof method_4874)(arg0, method_4939);

// 789 obf: bootstrap.ww._qij._bbn
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4939) => boolean) & typeof method_4873)(arg0, method_4939);

// 789 obf: bootstrap.xo.aJ
const method_4940 = (
    arg0: { method_3061: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_3061();
};

// 789 obf: bootstrap.ww._rmt._bbn
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4940) => boolean) & typeof method_4874)(arg0, method_4940);

// 789 obf: bootstrap.ww._rks._bbn
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4940) => boolean) & typeof method_4873)(arg0, method_4940);

// 789 obf: bootstrap.xo.m
const method_4941 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_2117(ComponentModelType.field_2249);
    arg0.method_2116(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qoz._bbn
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4941) => boolean) & typeof method_4874)(arg0, method_4941);

// 789 obf: bootstrap.ww._qil._bbn
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4941) => boolean) & typeof method_4873)(arg0, method_4941);

// 789 obf: bootstrap.xo.av
const method_4942 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_402() === 1 ? arg0.method_3418() : -1;
};

// 789 obf: bootstrap.ww._rmv._bbn
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4942) => boolean) & typeof method_4874)(arg0, method_4942);

// 789 obf: bootstrap.ww._rku._bbn
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4942) => boolean) & typeof method_4873)(arg0, method_4942);

// 789 obf: bootstrap.xo.aa
const method_4943 = (
    arg0: {
        // 789 obf: bootstrap._mke
        method_3457: () => number;
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_3457();
};

// 789 obf: bootstrap.ww._rmw._bbn
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4943) => boolean) & typeof method_4874)(arg0, method_4943);

// 789 obf: bootstrap.ww._rkw._bbn
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4943) => boolean) & typeof method_4873)(arg0, method_4943);

// 789 obf: bootstrap.xo.L
const method_4944 = (
    arg0: { method_3094: () => unknown; method_3095: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
) => {
    const var1 = arg0.method_3094();
    const var2 = arg0.method_3095();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_2153[arg2.field_2154++] = var1;
    arg2.field_2153[arg2.field_2154++] = var2;
};

// 789 obf: bootstrap.ww._rkx._bbn
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4944) => boolean) & typeof method_4873)(arg0, method_4944);

// 789 obf: bootstrap.ww._rmx._bbn
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4944) => boolean) & typeof method_4874)(arg0, method_4944);

// 789 obf: bootstrap.xo.K
const method_4945 = (arg0: { method_3070: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3070(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qps._bbn
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4945) => boolean) & typeof method_4874)(arg0, method_4945);

// 789 obf: bootstrap.ww._qjc._bbn
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4945) => boolean) & typeof method_4873)(arg0, method_4945);

// 789 obf: bootstrap.xo.bc
const method_4946 = (arg0: { method_3072: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3072(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qpu._bbn
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4946) => boolean) & typeof method_4874)(arg0, method_4946);

// 789 obf: bootstrap.ww._qjd._bbn
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4946) => boolean) & typeof method_4873)(arg0, method_4946);

// 789 obf: bootstrap.xo.a0
const method_4947 = (arg0: { method_3064: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3064(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qoy._bbn
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4947) => boolean) & typeof method_4874)(arg0, method_4947);

// 789 obf: bootstrap.ww._qik._bbn
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4947) => boolean) & typeof method_4873)(arg0, method_4947);

// 789 obf: bootstrap.xo.J
const method_4948 = (
    arg0: { method_2141: (arg0: boolean) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2141(arg2.field_2153[--arg2.field_2154] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2110(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpo._bbn
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4948) => boolean) & typeof method_4874)(arg0, method_4948);

// 789 obf: bootstrap.ww._qix._bbn
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4948) => boolean) & typeof method_4873)(arg0, method_4948);

// 789 obf: bootstrap.xo.aY
const method_4949 = (arg0: { method_3065: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3065(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qpq._bbn
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4949) => boolean) & typeof method_4874)(arg0, method_4949);

// 789 obf: bootstrap.ww._qiz._bbn
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4949) => boolean) & typeof method_4873)(arg0, method_4949);

// 789 obf: bootstrap.xo.al
const method_4950 = (arg0: { method_3073: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3073(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qpw._bbn
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4950) => boolean) & typeof method_4874)(arg0, method_4950);

// 789 obf: bootstrap.ww._qjg._bbn
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4950) => boolean) & typeof method_4873)(arg0, method_4950);

// 789 obf: bootstrap.xo.ac
const method_4951 = (
    arg0: { method_2142: (arg0: boolean) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2142(arg2.field_2153[--arg2.field_2154] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2111(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqo._bbn
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4951) => boolean) & typeof method_4874)(arg0, method_4951);

// 789 obf: bootstrap.ww._qjw._bbn
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4951) => boolean) & typeof method_4873)(arg0, method_4951);

// 789 obf: bootstrap.xo.bz
const method_4952 = (
    arg0: { method_2112: (arg0: unknown) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2155[--arg2.field_2156];
    arg0.method_2112(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2093(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpi._bbn
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4952) => boolean) & typeof method_4874)(arg0, method_4952);

// 789 obf: bootstrap.ww._qir._bbn
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4952) => boolean) & typeof method_4873)(arg0, method_4952);

// 789 obf: bootstrap.xo.r
const method_4953 = (
    arg0: { method_2624: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._vey
        field_2155: unknown[];
        // 789 obf: bootstrap._tf
        field_2156: number;
    }
): void => {
    arg2.field_2155[arg2.field_2156++] = arg0.method_2624();
};

// 789 obf: bootstrap.ww._rma._bbn
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4953) => boolean) & typeof method_4874)(arg0, method_4953);

// 789 obf: bootstrap.ww._rka._bbn
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4953) => boolean) & typeof method_4873)(arg0, method_4953);

// 789 obf: bootstrap.xo.a1
const method_4954 = (
    arg0: { method_2136: (arg0: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2136(arg2.field_2153[--arg2.field_2154]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2105(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpj._bbn
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4954) => boolean) & typeof method_4874)(arg0, method_4954);

// 789 obf: bootstrap.ww._qit._bbn
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4954) => boolean) & typeof method_4873)(arg0, method_4954);

// 789 obf: bootstrap.xo.aE
const method_4955 = (
    arg0: {
        // 789 obf: bootstrap._mke
        method_3457: () => number;
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_3457();
};

// 789 obf: bootstrap.ww._rmy._bbn
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4955) => boolean) & typeof method_4874)(arg0, method_4955);

// 789 obf: bootstrap.ww._rkz._bbn
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4955) => boolean) & typeof method_4873)(arg0, method_4955);

// 789 obf: bootstrap.xo.aS
const method_4956 = (
    arg0: { method_3462: (arg0: number) => void; method_3464: (arg0: number) => void; method_3460: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 3;
    arg0.method_3462(arg2.field_2153[arg2.field_2154]);
    arg0.method_3464(arg2.field_2153[arg2.field_2154 + 1]);
    arg0.method_3460(arg2.field_2153[arg2.field_2154 + 2]);
};

// 789 obf: bootstrap.ww._qpl._bbn
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4956) => boolean) & typeof method_4874)(arg0, method_4956);

// 789 obf: bootstrap.ww._qiu._bbn
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4956) => boolean) & typeof method_4873)(arg0, method_4956);

// 789 obf: bootstrap.xo.A
const method_4957 = (arg0: { method_3466: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3466(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qpm._bbn
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4957) => boolean) & typeof method_4874)(arg0, method_4957);

// 789 obf: bootstrap.ww._qiw._bbn
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4957) => boolean) & typeof method_4873)(arg0, method_4957);

// 789 obf: bootstrap.xo.ad
const method_4958 = (
    arg0: { method_3457: () => number; method_2624: () => string; getCurrentWidth: () => number; method_3459: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154];
    const var3 = arg0.method_3457();
    const var4 = field_6288.method_924(var3);
    if (var4 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_833 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_855: { method_824: () => unknown; method_249: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_833
    )(
        arg0.method_2624(),
        arg0.getCurrentWidth(),
        arg0.method_3459(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_1498 as {
                field_1499: unknown;
                field_1500: unknown;
                field_1501: unknown;
                field_1502: unknown;
                field_1503: unknown;
                field_1504: unknown;
                otherLevel: unknown;
                method_373: unknown;
                field_1505: unknown;
                field_1506: unknown;
                field_1507: unknown;
                field_1508: unknown;
            } & { modicon: { field_855: { method_824: () => unknown; method_249: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2153[arg2.field_2154++] = var5;
};

// 789 obf: bootstrap.ww._rnn._bbn
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean) & typeof method_4874)(arg0, method_4958);

// 789 obf: bootstrap.ww._rlj._bbn
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean) & typeof method_4873)(arg0, method_4958);

// 789 obf: bootstrap.xo.bA
const method_4959 = (
    arg0: { method_3457: () => number; method_2624: () => string; getCurrentWidth: () => number; method_3459: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg0.method_3457();
    const var3 = field_6288.method_924(var2);
    if (var3 === null) {
        arg2.field_2154++;
        return true;
    }
    const var4 = (
        FontRenderer.method_832 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_813: () => { method_814: () => unknown; method_819: () => unknown } },
            arg4: number,
            arg5: { field_855: { method_824: () => unknown; method_249: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_832
    )(
        arg0.method_2624(),
        arg0.getCurrentWidth(),
        arg0.method_3459(),
        var3 as { method_813: () => { method_814: () => unknown; method_819: () => unknown } },
        var1,
        (
            HardCodedSprites.field_1498 as {
                field_1499: unknown;
                field_1500: unknown;
                field_1501: unknown;
                field_1502: unknown;
                field_1503: unknown;
                field_1504: unknown;
                otherLevel: unknown;
                method_373: unknown;
                field_1505: unknown;
                field_1506: unknown;
                field_1507: unknown;
                field_1508: unknown;
            } & { modicon: { field_855: { method_824: () => unknown; method_249: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2153[arg2.field_2154++] = var4![0];
    arg2.field_2153[arg2.field_2154++] = var4![1];
};

// 789 obf: bootstrap.ww._rno._bbn
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean) & typeof method_4874)(arg0, method_4959);

// 789 obf: bootstrap.ww._rll._bbn
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean) & typeof method_4873)(arg0, method_4959);

// 789 obf: bootstrap.xo.at
const method_4960 = (arg0: { method_3413: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3413(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qoq._bbn
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4960) => boolean) & typeof method_4874)(arg0, method_4960);

// 789 obf: bootstrap.ww._qid._bbn
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4960) => boolean) & typeof method_4873)(arg0, method_4960);

// 789 obf: bootstrap.xo.aD
const method_4961 = (arg0: { method_3456: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_3456(var1 === 1);
};

// 789 obf: bootstrap.ww._qpz._bbn
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4961) => boolean) & typeof method_4874)(arg0, method_4961);

// 789 obf: bootstrap.ww._qji._bbn
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4961) => boolean) & typeof method_4873)(arg0, method_4961);

// 789 obf: bootstrap.xo.aR
const method_4962 = (arg0: { method_3454: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3454(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qou._bbn
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4962) => boolean) & typeof method_4874)(arg0, method_4962);

// 789 obf: bootstrap.ww._qig._bbn
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4962) => boolean) & typeof method_4873)(arg0, method_4962);

// 789 obf: bootstrap.xo.T
const method_4963 = (arg0: { method_3468: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3468(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qqc._bbn
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean) & typeof method_4874)(arg0, method_4963);

// 789 obf: bootstrap.ww._qjk._bbn
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean) & typeof method_4873)(arg0, method_4963);

// 789 obf: bootstrap.xo.bo
const method_4964 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_1072: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_2153[arg2.field_2154]);
    arg0.setsetAspectRatioHeight(arg2.field_2153[arg2.field_2154 + 1]);
    field_6286.method_3533(arg0, arg1);
    if (arg0.method_1072() === ComponentType.field_2245) {
        field_6286.method_3532(arg0, arg1, false);
    }
};

// 789 obf: bootstrap.ww._qok._bbn
ClientScriptOpCode.field_2041.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean) & typeof method_4874)(arg0, method_4964);

// 789 obf: bootstrap.ww._qhy._bbn
ClientScriptOpCode.field_2024.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean) & typeof method_4873)(arg0, method_4964);

// 789 obf: bootstrap.xo.ax
const method_4965 = (arg0: { method_3421: () => unknown[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2154 -= 2;
    const var1 = arg0.method_3421();
    var1[0] = arg2.field_2153[arg2.field_2154];
    var1[1] = arg2.field_2153[arg2.field_2154 + 1];
};

// 789 obf: bootstrap.ww._qqb._bbn
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4965) => boolean) & typeof method_4874)(arg0, method_4965);

// 789 obf: bootstrap.ww._qjj._bbn
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4965) => boolean) & typeof method_4873)(arg0, method_4965);

// 789 obf: bootstrap.xo.a9
const method_4966 = (arg0: { method_3427: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3427(arg2.field_2153[--arg2.field_2154] === 1);
};

// 789 obf: bootstrap.ww._qpe._bbn
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4966) => boolean) & typeof method_4874)(arg0, method_4966);

// 789 obf: bootstrap.ww._qip._bbn
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4966) => boolean) & typeof method_4873)(arg0, method_4966);

// 789 obf: bootstrap.xo.E
const method_4967 = (
    arg0: {
        method_3430: (arg0: number) => void;
        method_3432: (arg0: number) => void;
        method_3434: (arg0: number) => void;
        method_3436: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 4;
    arg0.method_3430(arg2.field_2153[arg2.field_2154]);
    arg0.method_3432(arg2.field_2153[arg2.field_2154 + 1]);
    arg0.method_3434(arg2.field_2153[arg2.field_2154 + 2]);
    arg0.method_3436(arg2.field_2153[arg2.field_2154 + 3]);
};

// 789 obf: bootstrap.ww._qpg._bbn
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4967) => boolean) & typeof method_4874)(arg0, method_4967);

// 789 obf: bootstrap.ww._qiq._bbn
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4967) => boolean) & typeof method_4873)(arg0, method_4967);

// 789 obf: bootstrap.xo.a
const method_4968 = (
    arg0: { method_2122: (arg0: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2122(arg2.field_2153[--arg2.field_2154]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2101(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpx._bbn
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4968) => boolean) & typeof method_4874)(arg0, method_4968);

// 789 obf: bootstrap.ww._qjh._bbn
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4968) => boolean) & typeof method_4873)(arg0, method_4968);

// 789 obf: bootstrap.xo.Z
const method_4969 = (
    arg0: { method_2120: (arg0: number) => void; getStaticID: () => number; method_1713: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    arg0.method_2120(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2100(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpd._bbn
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean) & typeof method_4874)(arg0, method_4969);

// 789 obf: bootstrap.ww._qio._bbn
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean) & typeof method_4873)(arg0, method_4969);

// 789 obf: bootstrap.xo.au
const method_4970 = (
    arg0: {
        method_3081: (arg0: unknown) => void;
        method_3086: (arg0: number) => void;
        method_3088: (arg0: number) => void;
        method_3090: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 4;
    arg0.method_3081(arg2.field_2153[arg2.field_2154]);
    arg0.method_3086(arg2.field_2153[arg2.field_2154 + 1]);
    arg0.method_3088(arg2.field_2153[arg2.field_2154 + 2]);
    arg0.method_3090(arg2.field_2153[arg2.field_2154 + 3]);
};

// 789 obf: bootstrap.ww._qqz._bbn
ClientScriptOpCode.field_2044.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean) & typeof method_4874)(arg0, method_4970);

// 789 obf: bootstrap.ww._qkg._bbn
ClientScriptOpCode.field_2027.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean) & typeof method_4873)(arg0, method_4970);

// 789 obf: bootstrap.xo.o
const method_4971 = (
    arg0: { getSkyBoxZAngle: (arg0: unknown) => void; method_3085: (arg0: unknown) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 2;
    arg0.getSkyBoxZAngle(arg2.field_2153[arg2.field_2154]);
    arg0.method_3085(arg2.field_2153[arg2.field_2154 + 1]);
};

// 789 obf: bootstrap.ww._qrb._bbn
ClientScriptOpCode.field_2045.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4971) => boolean) & typeof method_4874)(arg0, method_4971);

// 789 obf: bootstrap.ww._qki._bbn
ClientScriptOpCode.field_2028.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4971) => boolean) & typeof method_4873)(arg0, method_4971);

// 789 obf: bootstrap.xo.y
const method_4972 = (
    arg0: {
        // 789 obf: bootstrap._hsi
        field_3883: number;
        // 789 obf: bootstrap._hsj
        field_3884: number;

        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._jvs
        method_3079: (arg0: boolean) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 4;
    arg0.field_3883 = arg2.field_2153[arg2.field_2154];
    arg0.field_3884 = arg2.field_2153[arg2.field_2154 + 1];
    if (arg2.field_2153[arg2.field_2154 + 2] === 1) {
        arg0.method_2117(9);
    } else {
        arg0.method_2117(ComponentModelType.field_3558);
    }
    const var1 = arg2.field_2153[arg2.field_2154 + 3] === 1;
    arg0.method_3079(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qri._bbn
ClientScriptOpCode.field_2047.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4972) => boolean) & typeof method_4874)(arg0, method_4972);

// 789 obf: bootstrap.ww._qkp._bbn
ClientScriptOpCode.field_2030.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4972) => boolean) & typeof method_4873)(arg0, method_4972);

// 789 obf: bootstrap.xo.ay
const method_4973 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: unknown) => void;

        // 789 obf: bootstrap._usp
        method_2118: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2117(ComponentModelType.field_3555);
    const var1 = field_6283.method_1784();
    if (var1 !== undefined) {
        arg0.method_2116(var1.method_1712());
    } else {
        arg0.method_2116(0);
    }
    arg0.method_2118(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qrj._bbn
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4973) => boolean) & typeof method_4874)(arg0, method_4973);

// 789 obf: bootstrap.ww._qkr._bbn
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4973) => boolean) & typeof method_4873)(arg0, method_4973);

// 789 obf: bootstrap.ww._rrj._bbn
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg0.field_2153[arg0.field_2154++] = field_6283.method_1784().method_1712() as number;
};

// 789 obf: bootstrap.xo.S
const method_4974 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: unknown) => void;

        // 789 obf: bootstrap._usp
        method_2118: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2117(ComponentModelType.field_3554);
    const var1 = field_6283.method_1784();
    if (var1 !== undefined) {
        arg0.method_2116(var1.method_1712());
    } else {
        arg0.method_2116(0);
    }
    arg0.method_2118(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqu._bbn
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4974) => boolean) & typeof method_4874)(arg0, method_4974);

// 789 obf: bootstrap.ww._qjz._bbn
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4974) => boolean) & typeof method_4873)(arg0, method_4974);

// 789 obf: bootstrap.xo.aC
const method_4975 = (
    arg0: {
        method_2126: () => unknown[];
        method_2121: () => unknown[];
        method_2122: (arg0: number) => void;
        getStaticID: () => number;
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2154 -= 6;
    const var1 = arg0.method_2126();
    var1[0] = arg2.field_2153[arg2.field_2154];
    var1[1] = arg2.field_2153[arg2.field_2154 + 1];
    const var2 = arg0.method_2121();
    var2[0] = arg2.field_2153[arg2.field_2154 + 2];
    var2[1] = arg2.field_2153[arg2.field_2154 + 3];
    var2[2] = arg2.field_2153[arg2.field_2154 + 4];
    arg0.method_2122(arg2.field_2153[arg2.field_2154 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2101(false, arg0.method_1713());
        field_6287.method_2102(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qpb._bbn
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4975) => boolean) & typeof method_4874)(arg0, method_4975);

// 789 obf: bootstrap.ww._qim._bbn
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4975) => boolean) & typeof method_4873)(arg0, method_4975);

// 789 obf: bootstrap.xo.G
const method_4976 = (
    arg0: { method_2125: () => unknown },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    arg2.field_2153[arg2.field_2154++] = arg0.method_2125();
};

// 789 obf: bootstrap.ww._rmg._bbn
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4976) => boolean) & typeof method_4874)(arg0, method_4976);

// 789 obf: bootstrap.ww._rke._bbn
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4976) => boolean) & typeof method_4873)(arg0, method_4976);

// 789 obf: bootstrap.xo.aB
const method_4977 = (
    arg0: {
        // 789 obf: bootstrap._ust
        method_2121: () => unknown[];
    },
    arg1: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2121();
    arg1.field_2153[arg1.field_2154++] = var1[arg2];
};

// 789 obf: bootstrap.xo.h
const method_4978 = (
    arg0: {
        // 789 obf: bootstrap._ust
        method_2121: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    method_4977(arg0, arg2, 0);
};

// 789 obf: bootstrap.ww._rmh._bbn
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4978) => boolean) & typeof method_4874)(arg0, method_4978);

// 789 obf: bootstrap.ww._rkf._bbn
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4978) => boolean) & typeof method_4873)(arg0, method_4978);

// 789 obf: bootstrap.xo.f
const method_4979 = (
    arg0: {
        // 789 obf: bootstrap._ust
        method_2121: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    method_4977(arg0, arg2, 1);
};

// 789 obf: bootstrap.ww._rmk._bbn
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4979) => boolean) & typeof method_4874)(arg0, method_4979);

// 789 obf: bootstrap.ww._rkh._bbn
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4979) => boolean) & typeof method_4873)(arg0, method_4979);

// 789 obf: bootstrap.xo.d
const method_4980 = (
    arg0: {
        // 789 obf: bootstrap._ust
        method_2121: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    method_4977(arg0, arg2, 2);
};

// 789 obf: bootstrap.ww._rmi._bbn
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4980) => boolean) & typeof method_4874)(arg0, method_4980);

// 789 obf: bootstrap.ww._rkg._bbn
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4980) => boolean) & typeof method_4873)(arg0, method_4980);

// 789 obf: bootstrap.xo.M
const method_4981 = (
    arg0: {
        // 789 obf: bootstrap._uum
        method_2126: () => unknown[];
    },
    arg1: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2126();
    arg1.field_2153[arg1.field_2154++] = var1[arg2];
};

// 789 obf: bootstrap.xo.ar
const method_4982 = (
    arg0: {
        // 789 obf: bootstrap._uum
        method_2126: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    method_4981(arg0, arg2, 0);
};

// 789 obf: bootstrap.ww._rmn._bbn
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4982) => boolean) & typeof method_4874)(arg0, method_4982);

// 789 obf: bootstrap.ww._rkk._bbn
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4982) => boolean) & typeof method_4873)(arg0, method_4982);

// 789 obf: bootstrap.xo.ah
const method_4983 = (
    arg0: {
        // 789 obf: bootstrap._uum
        method_2126: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._td
        field_2154: number;
        // 789 obf: bootstrap._vew
        field_2153: unknown[];
    }
): void => {
    method_4981(arg0, arg2, 1);
};

// 789 obf: bootstrap.ww._rmp._bbn
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4983) => boolean) & typeof method_4874)(arg0, method_4983);

// 789 obf: bootstrap.ww._rkm._bbn
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4983) => boolean) & typeof method_4873)(arg0, method_4983);

// 789 obf: bootstrap.xo.a2
const method_4984 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154] - 1;
    if (arg0.method_402() !== ComponentModelType.field_3556) {
        throw new Error('683 ');
    }
    const var3 = field_6284.method_1493(Js5ConfigGroup_.field_489.field_480, arg0.method_3418());
    if (var3 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    let var4 = arg0.method_3438();
    if (var4 === undefined) {
        var4 = (
            class_87 as ((arg0: unknown) => {
                method_2285: () => unknown;
                method_3634: (arg0: unknown) => void;
                method_2286: () => undefined;
                method_3390: () => undefined;
                method_3391: () => undefined;
                method_3392: () => undefined;
                method_1589: () => undefined;
                method_1590: () => undefined;
            }) &
                typeof class_87
        )({
            field_1745: var3,
            field_3882: true
        });
        arg0.method_2119(var4);
    }
    (var4 as { method_3634: (arg0: number) => void }).method_3634((class_87.method_3632() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_3393: () => { length: number } }).method_3393().length) {
        throw new Error('684 ' + var2);
    }
    (var4 as { method_2286: () => number[] }).method_2286()[var2] = var1;
};

// 789 obf: bootstrap.ww._quw._bbn
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4984) => boolean) & typeof method_4874)(arg0, method_4984);

// 789 obf: bootstrap.ww._quy._bbn
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4984) => boolean) & typeof method_4873)(arg0, method_4984);

// 789 obf: bootstrap.xo.F
const method_4985 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154] - 1;
    if (arg0.method_402() !== ComponentModelType.field_3553) {
        throw new Error('685 ');
    }
    const var3 = field_6284.method_1493(Js5ConfigGroup_.field_489.field_480, arg0.method_3418());
    if (var3 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    let var4 = arg0.method_3438();
    if (var4 === undefined) {
        var4 = (
            class_87 as ((arg0: unknown) => {
                method_2285: () => unknown;
                method_3634: (arg0: unknown) => void;
                method_2286: () => undefined;
                method_3390: () => undefined;
                method_3391: () => undefined;
                method_3392: () => undefined;
                method_1589: () => undefined;
                method_1590: () => undefined;
            }) &
                typeof class_87
        )({
            field_1745: var3,
            field_3882: false
        });
        arg0.method_2119(var4);
    }
    (var4 as { method_3634: (arg0: number) => void }).method_3634((class_87.method_3633() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_3631: () => { length: number } }).method_3631().length) {
        throw new Error('686 ' + var2);
    }
    (var4 as { method_2286: () => number[] }).method_2286()[var2] = var1;
};

// 789 obf: bootstrap.ww._qva._bbn
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4985) => boolean) & typeof method_4874)(arg0, method_4985);

// 789 obf: bootstrap.ww._qvc._bbn
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4985) => boolean) & typeof method_4873)(arg0, method_4985);

// 789 obf: bootstrap.xo.aW
const method_4986 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154] - 1;
    let var3 = var2;
    const var4 = arg0.method_402();
    if (var4 !== ComponentModelType.field_3556 && var4 !== ComponentModelType.field_3553) {
        throw new Error('687 ');
    }
    const var5 = field_6284.method_1493(Js5ConfigGroup_.field_489.field_480, arg0.method_3418());
    if (var5 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    let var6 = arg0.method_3438();
    if (var6 === undefined) {
        var6 = (
            class_87 as ((arg0: unknown) => {
                method_2285: () => unknown;
                method_3634: (arg0: unknown) => void;
                method_2286: () => undefined;
                method_3390: () => undefined;
                method_3391: () => undefined;
                method_3392: () => undefined;
                method_1589: () => undefined;
                method_1590: () => undefined;
            }) &
                typeof class_87
        )({
            field_1745: var5,
            field_3882: var4 === ComponentModelType.field_3556
        });
        arg0.method_2119(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3556) {
        var7 = class_87.method_3632();
    } else {
        var7 = class_87.method_3633();
    }
    (var6 as { method_3634: (arg0: number) => void }).method_3634((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_3635: () => unknown }).method_3635();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('688 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1589: () => unknown }).method_1589();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('689 ' + (var2 + 1));
    }
    (var6 as { method_1589: () => number[] }).method_1589()[var3] = var1;
};

// 789 obf: bootstrap.ww._qve._bbn
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4986) => boolean) & typeof method_4874)(arg0, method_4986);

// 789 obf: bootstrap.ww._qvf._bbn
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4986) => boolean) & typeof method_4873)(arg0, method_4986);

// 789 obf: bootstrap.xo.aZ
const method_4987 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2153[--arg2.field_2154];
    const var2 = arg2.field_2153[--arg2.field_2154] - 1;
    let var3 = var2;
    const var4 = arg0.method_402();
    if (var4 !== ComponentModelType.field_3556 && var4 !== ComponentModelType.field_3553) {
        throw new Error('690 ');
    }
    const var5 = field_6284.method_1493(Js5ConfigGroup_.field_489.field_480, arg0.method_3418());
    if (var5 === null) {
        arg2.field_2154 += 2;
        return true;
    }
    let var6 = arg0.method_3438();
    if (var6 === undefined) {
        var6 = (
            class_87 as ((arg0: unknown) => {
                method_2285: () => unknown;
                method_3634: (arg0: unknown) => void;
                method_2286: () => undefined;
                method_3390: () => undefined;
                method_3391: () => undefined;
                method_3392: () => undefined;
                method_1589: () => undefined;
                method_1590: () => undefined;
            }) &
                typeof class_87
        )({
            field_1745: var5,
            field_3882: var4 === ComponentModelType.field_3556
        });
        arg0.method_2119(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3556) {
        var7 = class_87.method_3632();
    } else {
        var7 = class_87.method_3633();
    }
    (var6 as { method_3634: (arg0: number) => void }).method_3634((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_3636: () => unknown }).method_3636();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('691 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1590: () => unknown }).method_1590();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('692 ' + (var2 + 1));
    }
    (var6 as { method_1590: () => number[] }).method_1590()[var3] = var1;
};

// 789 obf: bootstrap.ww._qvg._bbn
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4987) => boolean) & typeof method_4874)(arg0, method_4987);

// 789 obf: bootstrap.ww._qvh._bbn
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4987) => boolean) & typeof method_4873)(arg0, method_4987);

// 789 obf: bootstrap.xo.ab
const method_4988 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._uuh
        method_2119: (arg0: undefined) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2117(ComponentModelType.field_3553);
    arg0.method_2119(undefined);
    arg0.method_2116(arg2.field_2153[--arg2.field_2154]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqs._bbn
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4988) => boolean) & typeof method_4874)(arg0, method_4988);

// 789 obf: bootstrap.ww._qjy._bbn
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4988) => boolean) & typeof method_4873)(arg0, method_4988);

// 789 obf: bootstrap.xo.u
const method_4989 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._uuh
        method_2119: (arg0: undefined) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2117(ComponentModelType.field_3556);
    arg0.method_2119(undefined);
    arg0.method_2116(arg2.field_2153[--arg2.field_2154]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqv._bbn
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4989) => boolean) & typeof method_4874)(arg0, method_4989);

// 789 obf: bootstrap.ww._qka._bbn
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4989) => boolean) & typeof method_4873)(arg0, method_4989);

// 789 obf: bootstrap.xo.aI
const method_4990 = (
    arg0: {
        // 789 obf: bootstrap._usk
        method_2117: (arg0: number) => void;

        // 789 obf: bootstrap._usm
        method_2116: (arg0: number) => void;

        // 789 obf: bootstrap._hfl
        getStaticID: () => number;

        // 789 obf: bootstrap._hfk
        method_1713: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2117(ComponentModelType.field_3555);
    arg0.method_2116(arg2.field_2153[--arg2.field_2154]);
    if (arg0.getStaticID() === -1 && !arg1.method_3417()) {
        field_6287.method_2098(false, arg0.method_1713());
    }
};

// 789 obf: bootstrap.ww._qqx._bbn
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4990) => boolean) & typeof method_4874)(arg0, method_4990);

// 789 obf: bootstrap.ww._qkc._bbn
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4990) => boolean) & typeof method_4873)(arg0, method_4990);

// 789 obf: bootstrap.xo.aX
const method_4991 = (arg0: { method_2580: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2580(arg2.field_2153[--arg2.field_2154]);
};

// 789 obf: bootstrap.ww._qsw._bbn
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4991) => boolean) & typeof method_4874)(arg0, method_4991);

// 789 obf: bootstrap.ww._qmc._bbn
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4991) => boolean) & typeof method_4873)(arg0, method_4991);

// 789 obf: bootstrap.ww._spz._bbn
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6283.interfaceManager.method_3041();
    arg0.field_2153[arg0.field_2154++] = var1 === undefined ? -1 : var1.method_1713();
};

// 789 obf: bootstrap.ww._sqa._bbn
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_6283.interfaceManager.method_3510(arg0.field_2153[--arg0.field_2154] === 1);
};
