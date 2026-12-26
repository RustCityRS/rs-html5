import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { ParamType } from '../../../game/runetek5/config/paramtype/ParamType';
import type { ConfigProvider } from '../../config/ConfigProvider';
import type { ClientModel } from '../../interface/components/ClientModel';
import { Js5ConfigGroup_ } from '../../../game/runetek5/config/Js5ConfigGroup';
import { ComponentModelType } from '../../../game/runetek5/config/iftype/ComponentModelType';
import { ComponentType } from '../../../game/runetek5/config/iftype/ComponentType';
import { DragRenderBehaviour } from '../../../game/runetek5/config/iftype/DragRenderBehaviour';
import { ObjCountMode } from '../../../game/runetek5/config/iftype/ObjCountMode';
import { ServerKeyProperties } from '../../../game/runetek5/config/iftype/componentproperties/ServerKeyProperties';
import { IfModel } from '../../../game/runetek5/config/iftype/components/IfModel';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { class_36 } from '../../../unidentified/class_36';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 854 obf: bootstrap.vb.ax
let field_6209: {
    // 854 obf: bootstrap._iv
    field_1662: typeof ConfigProvider;
    // 854 obf: bootstrap._cpi
    interfaceManager: {
        method_2430: () => { method_2624: () => number };
        method_3151: (arg0: boolean) => void;
        method_3152: (
            arg0:
                | {
                      method_2636: (arg0: number) => void;
                      method_2637: (arg0: number) => void;
                      method_2629: (arg0: number) => void;
                      method_2631: (arg0: number) => void;
                      method_353: () => number;
                      getStaticID: () => number;
                      method_2624: () => number;
                  }
                | {
                      method_2638: (arg0: number) => void;
                      method_2639: (arg0: number) => void;
                      method_353: () => number;
                      method_3113: (arg0: number) => void;
                      method_3115: (arg0: number) => void;
                      method_2633: (arg0: number) => void;
                      method_2635: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_353: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3153: (
            arg0:
                | {
                      method_2636: (arg0: number) => void;
                      method_2637: (arg0: number) => void;
                      method_2629: (arg0: number) => void;
                      method_2631: (arg0: number) => void;
                      method_353: () => number;
                      getStaticID: () => number;
                      method_2624: () => number;
                  }
                | {
                      method_2638: (arg0: number) => void;
                      method_2639: (arg0: number) => void;
                      method_353: () => number;
                      method_3113: (arg0: number) => void;
                      method_3115: (arg0: number) => void;
                      method_2633: (arg0: number) => void;
                      method_2635: (arg0: number) => void;
                  }
                | { method_2703: (arg0: number) => void; method_2705: (arg0: number) => void; method_353: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_353: () => number;
                  },
            arg1: boolean
        ) => void;
        method_3154: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
        method_2655: (arg0: unknown) => { method_2615: () => unknown };
        method_3155: () => number;
        method_3156: () => unknown;
        method_2780: () => void;
        method_3157: (arg0: unknown) => void;
    };
    // 854 obf: bootstrap._cnm
    field_3216: {
        method_3158: (arg0: boolean, arg1: unknown) => void;
        method_3159: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_3160: (arg0: boolean, arg1: unknown) => void;
        method_3161: (arg0: boolean, arg1: unknown) => void;
        method_3162: (arg0: boolean, arg1: unknown) => void;
        method_3163: (arg0: boolean, arg1: unknown) => void;
        method_3164: (arg0: boolean, arg1: unknown) => void;
        method_3165: (arg0: boolean, arg1: unknown) => void;
        method_3166: (arg0: boolean, arg1: unknown) => void;
        method_3167: (arg0: boolean, arg1: unknown) => void;
        method_3168: (arg0: boolean, arg1: unknown) => void;
        method_3169: (arg0: boolean, arg1: unknown) => void;
        method_3170: (arg0: boolean, arg1: unknown) => void;
        method_3171: (arg0: boolean, arg1: unknown) => void;
        method_3172: (arg0: boolean, arg1: unknown) => void;
        method_3173: (arg0: boolean, arg1: unknown) => void;
        method_3174: (arg0: boolean, arg1: unknown) => void;
    };
    // 854 obf: bootstrap._clm
    field_2343: { method_1336: (arg0: unknown) => unknown };

    // 854 obf: bootstrap._ovx
    method_3175: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

    // 854 obf: bootstrap._orv
    method_3155: () => number;

    // 854 obf: bootstrap._ckq
    method_2311: () => { method_2312: () => unknown };
};
// 854 obf: bootstrap.vb.T
let field_6210: typeof field_6209.field_1662;
// 854 obf: bootstrap.vb.a0
let field_6211: InterfaceList;
// 854 obf: bootstrap.vb.aL
let field_6212: {
    // 854 obf: bootstrap._ovf
    method_3152: (
        arg0:
            | {
                  method_2636: (arg0: number) => void;
                  method_2637: (arg0: number) => void;
                  method_2629: (arg0: number) => void;
                  method_2631: (arg0: number) => void;
                  method_353: () => number;
                  getStaticID: () => number;
                  method_2624: () => number;
              }
            | {
                  method_2638: (arg0: number) => void;
                  method_2639: (arg0: number) => void;
                  method_353: () => number;
                  method_3113: (arg0: number) => void;
                  method_3115: (arg0: number) => void;
                  method_2633: (arg0: number) => void;
                  method_2635: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_353: () => number;
              },
        arg1: unknown
    ) => void;

    // 854 obf: bootstrap._ove
    method_3153: (
        arg0:
            | {
                  method_2636: (arg0: number) => void;
                  method_2637: (arg0: number) => void;
                  method_2629: (arg0: number) => void;
                  method_2631: (arg0: number) => void;
                  method_353: () => number;
                  getStaticID: () => number;
                  method_2624: () => number;
              }
            | {
                  method_2638: (arg0: number) => void;
                  method_2639: (arg0: number) => void;
                  method_353: () => number;
                  method_3113: (arg0: number) => void;
                  method_3115: (arg0: number) => void;
                  method_2633: (arg0: number) => void;
                  method_2635: (arg0: number) => void;
              }
            | { method_2703: (arg0: number) => void; method_2705: (arg0: number) => void; method_353: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_353: () => number;
              },
        arg1: boolean
    ) => void;

    // 854 obf: bootstrap._ovy
    method_3154: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;

    // 854 obf: bootstrap._hmf
    method_2655: (arg0: unknown) => { method_2615: () => unknown };

    // 854 obf: bootstrap._orv
    method_3155: () => number;

    // 854 obf: bootstrap._ory
    method_3156: () => unknown;

    // 854 obf: bootstrap._ovj
    method_2780: () => void;

    // 854 obf: bootstrap._ovi
    method_3157: (arg0: unknown) => void;
};
// 854 obf: bootstrap.vb.bz
let field_6213: {
    // 854 obf: bootstrap._lns
    method_3158: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnq
    method_3159: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 854 obf: bootstrap._lnp
    method_3160: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnk
    method_3161: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnb
    method_3162: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lna
    method_3163: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnm
    method_3164: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lni
    method_3165: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnj
    method_3166: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lng
    method_3167: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnc
    method_3168: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnf
    method_3169: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnt
    method_3170: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnu
    method_3171: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lmy
    method_3172: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnn
    method_3173: (arg0: boolean, arg1: unknown) => void;

    // 854 obf: bootstrap._lnh
    method_3174: (arg0: boolean, arg1: unknown) => void;
};
// 854 obf: bootstrap.vb.K
let field_6214: {
    // 854 obf: bootstrap._zs
    method_1336: (arg0: unknown) => unknown;
};
// 854 obf: bootstrap.vb.aX
let field_6215 = new Float32Array(3);
// 854 obf: bootstrap.vb.br
let method_4873: typeof InterfaceCore.method_2742;
// 854 obf: bootstrap.vb.bo
let method_4874: typeof InterfaceCore.method_2744;
// 854 obf: bootstrap.vb.bk
let method_4875: (
    arg0:
        | { field_2643: number[]; field_2644: number; field_2645: string[]; field_2646: number }
        | { field_2643: unknown[]; field_2644: number }
) => unknown;

// 854 obf: bootstrap.vb.bC
// 854 obf: bootstrap.vb
export class InterfaceComponents {
    private constructor() {}

    // 854 obf: bootstrap.vb._bg
    static method_1(
        arg0: {
            // 854 obf: bootstrap._iv
            field_1662: typeof ConfigProvider;
            // 854 obf: bootstrap._cpi
            interfaceManager: {
                method_2430: () => { method_2624: () => number };
                method_3151: (arg0: boolean) => void;
                method_3152: (
                    arg0:
                        | {
                              method_2636: (arg0: number) => void;
                              method_2637: (arg0: number) => void;
                              method_2629: (arg0: number) => void;
                              method_2631: (arg0: number) => void;
                              method_353: () => number;
                              getStaticID: () => number;
                              method_2624: () => number;
                          }
                        | {
                              method_2638: (arg0: number) => void;
                              method_2639: (arg0: number) => void;
                              method_353: () => number;
                              method_3113: (arg0: number) => void;
                              method_3115: (arg0: number) => void;
                              method_2633: (arg0: number) => void;
                              method_2635: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_353: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3153: (
                    arg0:
                        | {
                              method_2636: (arg0: number) => void;
                              method_2637: (arg0: number) => void;
                              method_2629: (arg0: number) => void;
                              method_2631: (arg0: number) => void;
                              method_353: () => number;
                              getStaticID: () => number;
                              method_2624: () => number;
                          }
                        | {
                              method_2638: (arg0: number) => void;
                              method_2639: (arg0: number) => void;
                              method_353: () => number;
                              method_3113: (arg0: number) => void;
                              method_3115: (arg0: number) => void;
                              method_2633: (arg0: number) => void;
                              method_2635: (arg0: number) => void;
                          }
                        | { method_2703: (arg0: number) => void; method_2705: (arg0: number) => void; method_353: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_353: () => number;
                          },
                    arg1: boolean
                ) => void;
                method_3154: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
                method_2655: (arg0: unknown) => { method_2615: () => unknown };
                method_3155: () => number;
                method_3156: () => unknown;
                method_2780: () => void;
                method_3157: (arg0: unknown) => void;
            };
            // 854 obf: bootstrap._cnm
            field_3216: {
                method_3158: (arg0: boolean, arg1: unknown) => void;
                method_3159: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_3160: (arg0: boolean, arg1: unknown) => void;
                method_3161: (arg0: boolean, arg1: unknown) => void;
                method_3162: (arg0: boolean, arg1: unknown) => void;
                method_3163: (arg0: boolean, arg1: unknown) => void;
                method_3164: (arg0: boolean, arg1: unknown) => void;
                method_3165: (arg0: boolean, arg1: unknown) => void;
                method_3166: (arg0: boolean, arg1: unknown) => void;
                method_3167: (arg0: boolean, arg1: unknown) => void;
                method_3168: (arg0: boolean, arg1: unknown) => void;
                method_3169: (arg0: boolean, arg1: unknown) => void;
                method_3170: (arg0: boolean, arg1: unknown) => void;
                method_3171: (arg0: boolean, arg1: unknown) => void;
                method_3172: (arg0: boolean, arg1: unknown) => void;
                method_3173: (arg0: boolean, arg1: unknown) => void;
                method_3174: (arg0: boolean, arg1: unknown) => void;
            };
            // 854 obf: bootstrap._clm
            field_2343: { method_1336: (arg0: unknown) => unknown };

            // 854 obf: bootstrap._ovx
            method_3175: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

            // 854 obf: bootstrap._orv
            method_3155: () => number;

            // 854 obf: bootstrap._ckq
            method_2311: () => { method_2312: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_6209 = arg0;
        field_6210 = field_6209.field_1662;
        field_6211 = arg1;
        field_6212 = field_6209.interfaceManager;
        field_6213 = field_6209.field_3216;
        field_6214 = field_6209.field_2343;
        method_4873 = InterfaceCore.method_2742;
        method_4874 = InterfaceCore.method_2744;
        method_4875 = InterfaceCore.method_2746;
    }
}

// 854 obf: bootstrap.vb.v
const method_4876 = (
    arg0: {
        // 854 obf: bootstrap._hog
        method_2688: (arg0: number, arg1: number) => void;

        // 854 obf: bootstrap._hoh
        method_2689: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.field_2644 -= 2;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    const var3 = field_6210.method_1522(Js5ConfigGroup_.field_598.field_587, var1);
    if (var3 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2237: () => unknown }).method_2237()) {
        arg0.method_2688(var1, var2);
    } else {
        arg0.method_2689(var1);
    }
};

// 854 obf: bootstrap.zv._rkg._bcb
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4874)(arg0, method_4876);

// 854 obf: bootstrap.zv._rdb._bcb
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4873)(arg0, method_4876);

// 854 obf: bootstrap.zv._rdi._bcb
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4876) => boolean) & typeof method_4873)(arg0, method_4876);

// 854 obf: bootstrap.vb.aN
const method_4877 = (
    arg0: {
        // 854 obf: bootstrap._hog
        method_2688: (arg0: unknown, arg1: unknown) => void;

        // 854 obf: bootstrap._hoh
        method_2689: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2645[--arg2.field_2646];
    const var3 = field_6210.method_1522(Js5ConfigGroup_.field_598.field_587, var1);
    if (var3 === null) {
        arg2.field_2644++;
        arg2.field_2646++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_3177: () => unknown }).method_3177()) {
        arg0.method_2688(var1, var2);
    } else {
        arg0.method_2689(var1);
    }
};

// 854 obf: bootstrap.zv._rkh._bcb
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4874)(arg0, method_4877);

// 854 obf: bootstrap.zv._rdc._bcb
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4877) => boolean) & typeof method_4873)(arg0, method_4877);

// 854 obf: bootstrap.vb.J
const method_4878 = (
    arg0: { method_3119: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2644 -= 3;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    const var3 = arg2.field_2643[arg2.field_2644 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_3119(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3158(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkj._bcb
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4874)(arg0, method_4878);

// 854 obf: bootstrap.zv._rdd._bcb
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4878) => boolean) & typeof method_4873)(arg0, method_4878);

// 854 obf: bootstrap.vb.L
const method_4879 = (
    arg0: { method_3120: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2644 -= 3;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    const var3 = arg2.field_2643[arg2.field_2644 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_3120(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3159(false, arg0.method_2624(), var1);
    }
};

// 854 obf: bootstrap.zv._rkk._bcb
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4879) => boolean) & typeof method_4874)(arg0, method_4879);

// 854 obf: bootstrap.zv._rdf._bcb
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4879) => boolean) & typeof method_4873)(arg0, method_4879);

// 854 obf: bootstrap.vb.o
const method_4880 = (
    arg0: { method_3178: (arg0: boolean) => void; getStaticID: () => number; method_2624: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3178(arg2.field_2643[--arg2.field_2644] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3160(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkl._bcb
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4874)(arg0, method_4880);

// 854 obf: bootstrap.zv._rdh._bcb
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4880) => boolean) & typeof method_4873)(arg0, method_4880);

// 854 obf: bootstrap.zv._sff._bcb
ClientScriptOpCode._cc_param.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2520: () => unknown }).method_2520();
    const var3 = arg0.field_2643[--arg0.field_2644];
    const var4 = field_6210.method_1522(Js5ConfigGroup_.field_598.field_587, var3);
    if (var4 === null) {
        arg0.field_2644++;
        return true;
    }
    if ((var4 as typeof var4 & { method_3179: () => unknown }).method_3179()) {
        arg0.field_2645[arg0.field_2646++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_3177: () => unknown }).method_3177()
        );
    } else {
        arg0.field_2643[arg0.field_2644++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_2237: () => unknown }).method_2237()
        );
    }
};

// 854 obf: bootstrap.vb.bf
const method_4881 = (
    arg0: {
        method_2636: (arg0: number) => void;
        method_2637: (arg0: number) => void;
        method_2629: (arg0: number) => void;
        method_2631: (arg0: number) => void;
        method_353: () => number;
        getStaticID: () => number;
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 4;
    arg0.method_2636(arg2.field_2643[arg2.field_2644]);
    arg0.method_2637(arg2.field_2643[arg2.field_2644 + 1]);
    let var1 = arg2.field_2643[arg2.field_2644 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_2643[arg2.field_2644 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_2629(var1);
    arg0.method_2631(var2);
    field_6212.method_3152(arg0, arg1);
    if (arg0.method_353() === ComponentType.field_3217) {
        field_6212.method_3153(arg0, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3161(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._ric._bcb
ClientScriptOpCode._if_setposition.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4874)(arg0, method_4881);

// 854 obf: bootstrap.zv._raw._bcb
ClientScriptOpCode._cc_setposition.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4881) => boolean) & typeof method_4873)(arg0, method_4881);

// 854 obf: bootstrap.vb.ah
const method_4882 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.getCurrentX();
};

// 854 obf: bootstrap.zv._sfy._bcb
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4874)(arg0, method_4882);

// 854 obf: bootstrap.zv._sdy._bcb
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4882) => boolean) & typeof method_4873)(arg0, method_4882);

// 854 obf: bootstrap.vb.af
const method_4883 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.getCurrentY();
};

// 854 obf: bootstrap.zv._sfz._bcb
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4874)(arg0, method_4883);

// 854 obf: bootstrap.zv._sea._bcb
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4883) => boolean) & typeof method_4873)(arg0, method_4883);

// 854 obf: bootstrap.vb.aB
const method_4884 = (
    arg0: {
        method_2638: (arg0: number) => void;
        method_2639: (arg0: number) => void;
        method_353: () => number;
        method_3113: (arg0: number) => void;
        method_3115: (arg0: number) => void;
        method_2633: (arg0: number) => void;
        method_2635: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 4;
    arg0.method_2638(arg2.field_2643[arg2.field_2644]);
    arg0.method_2639(arg2.field_2643[arg2.field_2644 + 1]);
    if (arg0.method_353() === ComponentType.field_1895) {
        arg0.method_3113(0);
        arg0.method_3115(0);
    }
    let var1 = arg2.field_2643[arg2.field_2644 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_2643[arg2.field_2644 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_2633(var1);
    arg0.method_2635(var2);
    field_6212.method_3152(arg0, arg1);
    if (arg0.method_353() === ComponentType.field_3217) {
        field_6212.method_3153(arg0, false);
    }
};

// 854 obf: bootstrap.zv._rid._bcb
ClientScriptOpCode._if_setsize.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4874)(arg0, method_4884);

// 854 obf: bootstrap.zv._ray._bcb
ClientScriptOpCode._cc_setsize.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4884) => boolean) & typeof method_4873)(arg0, method_4884);

// 854 obf: bootstrap.vb.e
const method_4885 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.getCurrentWidth();
};

// 854 obf: bootstrap.zv._sgb._bcb
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4874)(arg0, method_4885);

// 854 obf: bootstrap.zv._seb._bcb
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4885) => boolean) & typeof method_4873)(arg0, method_4885);

// 854 obf: bootstrap.vb.a6
const method_4886 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.getCurrentHeight();
};

// 854 obf: bootstrap.zv._sgc._bcb
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4874)(arg0, method_4886);

// 854 obf: bootstrap.zv._sed._bcb
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4886) => boolean) & typeof method_4873)(arg0, method_4886);

// 854 obf: bootstrap.vb.a8
const method_4887 = (
    arg0: { method_2644: (arg0: boolean) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644] === 1;
    arg0.method_2644(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3162(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rif._bcb
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4874)(arg0, method_4887);

// 854 obf: bootstrap.zv._raz._bcb
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4887) => boolean) & typeof method_4873)(arg0, method_4887);

// 854 obf: bootstrap.vb.bD
const method_4888 = (arg0: { method_1551: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_1551() ? 1 : 0;
};

// 854 obf: bootstrap.zv._sge._bcb
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4874)(arg0, method_4888);

// 854 obf: bootstrap.zv._sef._bcb
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4888) => boolean) & typeof method_4873)(arg0, method_4888);

// 854 obf: bootstrap.vb.aH
const method_4889 = (
    arg0: { method_1509: (arg0: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_1509(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3163(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._ril._bcb
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4874)(arg0, method_4889);

// 854 obf: bootstrap.zv._rbg._bcb
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4889) => boolean) & typeof method_4873)(arg0, method_4889);

// 854 obf: bootstrap.vb.aa
const method_4890 = (arg0: { method_2654: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2654(255 - arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rip._bcb
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4874)(arg0, method_4890);

// 854 obf: bootstrap.zv._rbj._bcb
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4890) => boolean) & typeof method_4873)(arg0, method_4890);

// 854 obf: bootstrap.vb.a7
const method_4891 = (arg0: { method_2653: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2643[arg2.field_2644++] = 255 - arg0.method_2653();
};

// 854 obf: bootstrap.zv._shb._bcb
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4874)(arg0, method_4891);

// 854 obf: bootstrap.zv._sfb._bcb
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4891) => boolean) & typeof method_4873)(arg0, method_4891);

// 854 obf: bootstrap.vb.S
const method_4892 = (arg0: { method_2661: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_2646--;
        return;
    }
    arg0.method_2661(var1, arg2.field_2645[--arg2.field_2646]);
};

// 854 obf: bootstrap.zv._rlo._bcb
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4874)(arg0, method_4892);

// 854 obf: bootstrap.zv._reg._bcb
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4892) => boolean) & typeof method_4873)(arg0, method_4892);

// 854 obf: bootstrap.zv._shx._bcb
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: number[];
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whs
        field_2645: string[];
        // 854 obf: bootstrap._tq
        field_2646: number;
    }
) => {
    const var1 = method_4875(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2643[--arg0.field_2644] - 1;
    let var3 = (var1 as typeof var1 & { method_2660: (arg0: number) => unknown }).method_2660(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2645[arg0.field_2646++] = var3 as string;
};

// 854 obf: bootstrap.zv._sfu._bcb
ClientScriptOpCode._cc_getop.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.field_2643[--arg0.field_2644] - 1;
    let var3 = (var1 as { method_2520: () => { method_2660: (arg0: number) => unknown } }).method_2520().method_2660(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2645[arg0.field_2646++] = var3 as string;
};

// 854 obf: bootstrap.vb.a1
const method_4893 = (arg0: { method_2659: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2659(arg2.field_2645[--arg2.field_2646]);
};

// 854 obf: bootstrap.zv._rlw._bcb
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4874)(arg0, method_4893);

// 854 obf: bootstrap.zv._ren._bcb
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4893) => boolean) & typeof method_4873)(arg0, method_4893);

// 854 obf: bootstrap.vb.x
const method_4894 = (arg0: { method_2658: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_2658() === null) {
        arg2.field_2645[arg2.field_2646++] = '';
    } else {
        arg2.field_2645[arg2.field_2646++] = arg0.method_2658() as string;
    }
};

// 854 obf: bootstrap.zv._shy._bcb
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4874)(arg0, method_4894);

// 854 obf: bootstrap.zv._sfv._bcb
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4894) => boolean) & typeof method_4873)(arg0, method_4894);

// 854 obf: bootstrap.vb.bq
const method_4895 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties | undefined;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_2656();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_2657(var1);
        } else {
            return;
        }
    }
    const var2 = var1.getOpKeyChar();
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

// 854 obf: bootstrap.vb.ag
const method_4896 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties | undefined;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    const var1 = arg2.field_2643[arg2.field_2644] - 1;
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1248 ' + (var1 + 1));
    }
    method_4895(arg0, var1, var2, arg2);
};

// 854 obf: bootstrap.zv._rme._bcb
ClientScriptOpCode._if_setopchar.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4874)(arg0, method_4896);

// 854 obf: bootstrap.zv._rfa._bcb
ClientScriptOpCode._cc_setopchar.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4896) => boolean) & typeof method_4873)(arg0, method_4896);

// 854 obf: bootstrap.vb.aW
const method_4897 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties | undefined;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2643[--arg2.field_2644];
    method_4895(arg0, var1, var2, arg2);
};

// 854 obf: bootstrap.zv._rmf._bcb
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4874)(arg0, method_4897);

// 854 obf: bootstrap.zv._rfc._bcb
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4897) => boolean) & typeof method_4873)(arg0, method_4897);

// 854 obf: bootstrap.vb.al
const method_4898 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => unknown;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_2656();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_2657(var1 as ServerKeyProperties);
        } else {
            return;
        }
    }
    const var2 = (var1 as { getOpKey: () => unknown }).getOpKey();
    const var3 = (var1 as { getOpKeyModifiers: () => unknown }).getOpKeyModifiers();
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

// 854 obf: bootstrap.vb.ab
const method_4899 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => unknown;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_2643[--arg3.field_2644] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1249 ' + (var1 + 1));
    }
    method_4898(arg0, var1, arg1, arg2, arg3);
};

// 854 obf: bootstrap.zv._rmh._bcb
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = [arg0.field_2643[arg0.field_2644]];
    const var2 = [arg0.field_2643[arg0.field_2644 + 1]];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = field_6211.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    method_4899(
        var4 as {
            // 854 obf: bootstrap._hmh
            method_2656: () => unknown;

            // 854 obf: bootstrap._hmj
            method_2657: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 854 obf: bootstrap.zv._rfd._bcb
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2520: () => unknown }).method_2520();
    arg0.field_2644 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_2643[arg0.field_2644 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_2643[arg0.field_2644 + var5];
            var4[var5 / 2] = arg0.field_2643[arg0.field_2644 + var5 + 1];
        }
    }
    (method_4899 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_4899)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 854 obf: bootstrap.vb.m
const method_4900 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties | undefined;

        // 854 obf: bootstrap._hmj
        method_2657: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_2643[arg2.field_2644]];
    const var3 = [arg2.field_2643[arg2.field_2644 + 1]];
    method_4898(arg0, var1, var2, var3, arg2);
};

// 854 obf: bootstrap.zv._rff._bcb
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4873)(arg0, method_4900);

// 854 obf: bootstrap.zv._rmj._bcb
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4900) => boolean) & typeof method_4874)(arg0, method_4900);

// 854 obf: bootstrap.vb.ad
const method_4901 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4?: unknown
): void => {
    const var1 = arg0.method_2656();
    if (var1 === undefined) {
        throw new Error('1250 ');
    }
    const var2 = var1.getOpKeyRate();
    const var3 = var1.getOpKeyDelay();
    var2[arg1] = arg2;
    var3[arg1] = arg3;
};

// 854 obf: bootstrap.vb.C
const method_4902 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 3;
    const var1 = arg2.field_2643[arg2.field_2644] - 1;
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    const var3 = arg2.field_2643[arg2.field_2644 + 2];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1251 ' + (var1 + 1));
    }
    method_4901(arg0, var1, var2, var3, arg2);
};

// 854 obf: bootstrap.zv._rmk._bcb
ClientScriptOpCode._if_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4902) => boolean) & typeof method_4874)(arg0, method_4902);

// 854 obf: bootstrap.zv._rfh._bcb
ClientScriptOpCode._cc_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4902) => boolean) & typeof method_4873)(arg0, method_4902);

// 854 obf: bootstrap.vb.a9
const method_4903 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2643[--arg2.field_2644];
    const var3 = arg2.field_2643[--arg2.field_2644];
    method_4901(arg0, var1, var2, var3, arg2);
};

// 854 obf: bootstrap.zv._rfj._bcb
ClientScriptOpCode._cc_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4873)(arg0, method_4903);

// 854 obf: bootstrap.zv._rml._bcb
ClientScriptOpCode._if_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4903) => boolean) & typeof method_4874)(arg0, method_4903);

// 854 obf: bootstrap.vb.I
const method_4904 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_2656();
    if (var1 === undefined) {
        throw new Error('1252 ');
    }
    let var2 = var1.getOpKeyRepeatCycle();
    if (var2 === null) {
        var2 = new Int32Array(var1.getOpKey().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.setOpKeyRepeatCycle(var2);
};

// 854 obf: bootstrap.vb.aD
const method_4905 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 1;
    const var1 = arg2.field_2643[arg2.field_2644] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1253 ' + (var1 + 1));
    }
    method_4904(arg0, var1, arg2);
};

// 854 obf: bootstrap.zv._rmn._bcb
ClientScriptOpCode._if_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4874)(arg0, method_4905);

// 854 obf: bootstrap.zv._rfl._bcb
ClientScriptOpCode._cc_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4905) => boolean) & typeof method_4873)(arg0, method_4905);

// 854 obf: bootstrap.vb.aY
const method_4906 = (
    arg0: {
        // 854 obf: bootstrap._hmh
        method_2656: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_4904(arg0, var1, arg2);
};

// 854 obf: bootstrap.zv._rfm._bcb
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4873)(arg0, method_4906);

// 854 obf: bootstrap.zv._rmp._bcb
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4906) => boolean) & typeof method_4874)(arg0, method_4906);

// 854 obf: bootstrap.vb.s
const method_4907 = (arg0: { method_2662: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2662();
};

// 854 obf: bootstrap.zv._rly._bcb
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4907) => boolean) & typeof method_4874)(arg0, method_4907);

// 854 obf: bootstrap.zv._rep._bcb
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4907) => boolean) & typeof method_4873)(arg0, method_4907);

// 854 obf: bootstrap.vb.Z
const method_4908 = (arg0: { method_2652: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2652(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rih._bcb
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4874)(arg0, method_4908);

// 854 obf: bootstrap.zv._rbc._bcb
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4908) => boolean) & typeof method_4873)(arg0, method_4908);

// 854 obf: bootstrap.vb.aF
const method_4909 = (arg0: { method_2666: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_2666(var2 - 1, var1);
    }
};

// 854 obf: bootstrap.zv._rma._bcb
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4874)(arg0, method_4909);

// 854 obf: bootstrap.zv._rew._bcb
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4909) => boolean) & typeof method_4873)(arg0, method_4909);

// 854 obf: bootstrap.vb.h
const method_4910 = (arg0: { method_2664: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2664(arg2.field_2645[--arg2.field_2646]);
};

// 854 obf: bootstrap.zv._rmb._bcb
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4874)(arg0, method_4910);

// 854 obf: bootstrap.zv._rex._bcb
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4910) => boolean) & typeof method_4873)(arg0, method_4910);

// 854 obf: bootstrap.vb.ao
const method_4911 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    arg4.field_2644 -= 2;
    const var1 = arg4.field_2643[arg4.field_2644];
    const var2 = arg4.field_2643[arg4.field_2644 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3164(false, arg0.method_2624());
        field_6213.method_3165(false, arg0.method_2624());
        field_6213.method_3166(false, arg0.method_2624());
    }
    if (var1 === -1) {
        if (arg0.method_353() === ComponentType.field_1895) {
            arg0.method_3101(ComponentModelType.field_1895);
            arg0.method_3102(-1);
        }
        arg0.method_3032(-1);
        return;
    }
    const var3 = field_6210.method_1522(Js5ConfigGroup_.field_597.field_587, var1);
    if (var3 === null) {
        arg4.field_2644 += 2;
        return true;
    }
    arg0.method_3032(var1);
    arg0.method_3034(var2);
    if (arg0.method_353() === ComponentType.field_1895) {
        arg0.method_3038(arg2);
        arg0.method_3106((var3 as typeof var3 & { method_3070: () => unknown }).method_3070());
        arg0.method_3135((var3 as typeof var3 & { method_3071: () => unknown }).method_3071());
        arg0.method_3109((var3 as typeof var3 & { method_3069: () => unknown }).method_3069());
        if (arg0.method_3112() > 0) {
            arg0.method_3109((arg0.method_3108() * 32) / arg0.method_3112());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_3109((arg0.method_3108() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_353() === ComponentType.field_3220) {
        arg0.method_3038(arg2);
        arg0.method_3035(arg3);
    }
};

// 854 obf: bootstrap.vb.b
const method_4912 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, false, ObjCountMode.field_3444, arg2);
};

// 854 obf: bootstrap.zv._rkp._bcb
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4874)(arg0, method_4912);

// 854 obf: bootstrap.zv._rdm._bcb
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4912) => boolean) & typeof method_4873)(arg0, method_4912);

// 854 obf: bootstrap.vb.aK
const method_4913 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, false, ObjCountMode.field_3442, arg2);
};

// 854 obf: bootstrap.zv._rkx._bcb
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4874)(arg0, method_4913);

// 854 obf: bootstrap.zv._rds._bcb
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4913) => boolean) & typeof method_4873)(arg0, method_4913);

// 854 obf: bootstrap.vb.t
const method_4914 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, false, ObjCountMode.field_3443, arg2);
};

// 854 obf: bootstrap.zv._rll._bcb
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4914) => boolean) & typeof method_4874)(arg0, method_4914);

// 854 obf: bootstrap.zv._red._bcb
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4914) => boolean) & typeof method_4873)(arg0, method_4914);

// 854 obf: bootstrap.vb.aw
const method_4915 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, true, ObjCountMode.field_3444, arg2);
};

// 854 obf: bootstrap.zv._rlh._bcb
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4874)(arg0, method_4915);

// 854 obf: bootstrap.zv._rea._bcb
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4915) => boolean) & typeof method_4873)(arg0, method_4915);

// 854 obf: bootstrap.vb.O
const method_4916 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, true, ObjCountMode.field_3442, arg2);
};

// 854 obf: bootstrap.zv._rli._bcb
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4874)(arg0, method_4916);

// 854 obf: bootstrap.zv._reb._bcb
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4916) => boolean) & typeof method_4873)(arg0, method_4916);

// 854 obf: bootstrap.vb.i
const method_4917 = (
    arg0: {
        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;

        // 854 obf: bootstrap._ye
        method_353: () => number;

        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._kdg
        method_3032: (arg0: number) => void;

        // 854 obf: bootstrap._kdk
        method_3034: (arg0: number) => void;

        // 854 obf: bootstrap._kdr
        method_3038: (arg0: boolean) => void;

        // 854 obf: bootstrap._vve
        method_3106: (arg0: unknown) => void;

        // 854 obf: bootstrap._vxb
        method_3135: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvj
        method_3109: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvo
        method_3112: () => number;

        // 854 obf: bootstrap._vvh
        method_3108: () => number;

        // 854 obf: bootstrap._hks
        getDataWidth: () => number;

        // 854 obf: bootstrap._kdm
        method_3035: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: number[];
    }
) => {
    return method_4911(arg0, arg1, true, ObjCountMode.field_3443, arg2);
};

// 854 obf: bootstrap.zv._rlm._bcb
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4917) => boolean) & typeof method_4874)(arg0, method_4917);

// 854 obf: bootstrap.zv._ree._bcb
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4917) => boolean) & typeof method_4873)(arg0, method_4917);

// 854 obf: bootstrap.vb.H
const method_4918 = (arg0: { method_2670: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_2644 -= 2;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_2670(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_6211.method_3150(var1, var2);
        if (var3 === null) {
            arg2.field_2644 += 2;
            return true;
        } else {
            arg0.method_2670(var3);
        }
    } else {
        const var4: unknown = field_6211.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_2644 += 2;
            return true;
        } else {
            arg0.method_2670(var4);
        }
    }
};

// 854 obf: bootstrap.zv._rlq._bcb
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4874)(arg0, method_4918);

// 854 obf: bootstrap.zv._reh._bcb
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4918) => boolean) & typeof method_4873)(arg0, method_4918);

// 854 obf: bootstrap.vb.bu
const method_4919 = (arg0: { method_2676: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    if (var1 !== DragRenderBehaviour.field_3234 && var1 !== DragRenderBehaviour.field_3235 && var1 !== DragRenderBehaviour.field_3236 && var1 !== DragRenderBehaviour.field_3237) {
        return;
    }
    arg0.method_2676(var1);
};

// 854 obf: bootstrap.zv._rls._bcb
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4874)(arg0, method_4919);

// 854 obf: bootstrap.zv._rei._bcb
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4919) => boolean) & typeof method_4873)(arg0, method_4919);

// 854 obf: bootstrap.vb.R
const method_4920 = (arg0: { method_2672: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2672(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rlu._bcb
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4874)(arg0, method_4920);

// 854 obf: bootstrap.zv._rek._bcb
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4920) => boolean) & typeof method_4873)(arg0, method_4920);

// 854 obf: bootstrap.vb.ay
const method_4921 = (arg0: { method_2674: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2674(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rlv._bcb
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4921) => boolean) & typeof method_4874)(arg0, method_4921);

// 854 obf: bootstrap.zv._rel._bcb
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4921) => boolean) & typeof method_4873)(arg0, method_4921);

// 854 obf: bootstrap.vb.y
const method_4922 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2644 -= 2;
    const var1 = arg2.field_2643[arg2.field_2644];
    const var2 = arg2.field_2643[arg2.field_2644 + 1];
    field_6212.method_3154(arg0, var1, var2, arg1);
};

// 854 obf: bootstrap.zv._rqk._bcb
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4874)(arg0, method_4922);

// 854 obf: bootstrap.zv._rqm._bcb
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4922) => boolean) & typeof method_4873)(arg0, method_4922);

// 854 obf: bootstrap.vb.aZ
const method_4923 = (
    arg0: { method_2650: (arg0: number) => void; method_2648: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_2650(arg2.field_2643[--arg2.field_2644]);
    arg0.method_2648(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rlz._bcb
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4874)(arg0, method_4923);

// 854 obf: bootstrap.zv._reu._bcb
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4923) => boolean) & typeof method_4873)(arg0, method_4923);

// 854 obf: bootstrap.vb.k
const method_4924 = (arg0: { method_2668: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2668(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rmc._bcb
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4874)(arg0, method_4924);

// 854 obf: bootstrap.zv._rey._bcb
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4924) => boolean) & typeof method_4873)(arg0, method_4924);

// 854 obf: bootstrap.zv._shw._bcb
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = method_4875(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2643[arg0.field_2644++] = field_6212.method_2655(var1).method_2615() as number;
    }
};

// 854 obf: bootstrap.zv._sfs._bcb
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2643[arg0.field_2644++] = field_6212
        .method_2655((var1 as { method_2520: () => unknown }).method_2520())
        .method_2615() as number;
};

// 854 obf: bootstrap.vb.ap
const method_4925 = (arg0: { method_2678: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2678(arg2.field_2645[--arg2.field_2646]);
};

// 854 obf: bootstrap.zv._rlx._bcb
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4874)(arg0, method_4925);

// 854 obf: bootstrap.zv._reo._bcb
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4925) => boolean) & typeof method_4873)(arg0, method_4925);

// 854 obf: bootstrap.vb.av
const method_4926 = (
    arg0: { method_2703: (arg0: number) => void; method_2705: (arg0: number) => void; method_353: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    arg0.method_2703(arg2.field_2643[arg2.field_2644]);
    arg0.method_2705(arg2.field_2643[arg2.field_2644 + 1]);
    if (arg0.method_353() === ComponentType.field_3217) {
        field_6212.method_3153(arg0, false);
    }
};

// 854 obf: bootstrap.zv._rjw._bcb
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4874)(arg0, method_4926);

// 854 obf: bootstrap.zv._rcr._bcb
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4926) => boolean) & typeof method_4873)(arg0, method_4926);

// 854 obf: bootstrap.vb.a4
const method_4927 = (
    arg0: { method_2702: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_2702();
};

// 854 obf: bootstrap.zv._sgq._bcb
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4874)(arg0, method_4927);

// 854 obf: bootstrap.zv._ses._bcb
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4927) => boolean) & typeof method_4873)(arg0, method_4927);

// 854 obf: bootstrap.vb.aG
const method_4928 = (
    arg0: { method_2704: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_2704();
};

// 854 obf: bootstrap.zv._sgs._bcb
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4874)(arg0, method_4928);

// 854 obf: bootstrap.zv._seu._bcb
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4928) => boolean) & typeof method_4873)(arg0, method_4928);

// 854 obf: bootstrap.vb.bb
const method_4929 = (
    arg0: {
        method_2700: (arg0: number) => void;
        method_2695: () => number;
        method_2702: () => number;
        getCurrentWidth: () => number;
        method_2701: (arg0: number) => void;
        method_2696: () => number;
        method_2704: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    arg0.method_2700(arg2.field_2643[arg2.field_2644]);
    if (arg0.method_2695() > arg0.method_2702() - arg0.getCurrentWidth()) {
        arg0.method_2700(arg0.method_2702() - arg0.getCurrentWidth());
    }
    if (arg0.method_2695() < 0) {
        arg0.method_2700(0);
    }
    arg0.method_2701(arg2.field_2643[arg2.field_2644 + 1]);
    if (arg0.method_2696() > arg0.method_2704() - arg0.getCurrentHeight()) {
        arg0.method_2701(arg0.method_2704() - arg0.getCurrentHeight());
    }
    if (arg0.method_2696() < 0) {
        arg0.method_2701(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3167(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rij._bcb
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4874)(arg0, method_4929);

// 854 obf: bootstrap.zv._rbe._bcb
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4929) => boolean) & typeof method_4873)(arg0, method_4929);

// 854 obf: bootstrap.vb.bm
const method_4930 = (
    arg0: { method_594: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_594();
};

// 854 obf: bootstrap.zv._sgk._bcb
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4874)(arg0, method_4930);

// 854 obf: bootstrap.zv._sej._bcb
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4930) => boolean) & typeof method_4873)(arg0, method_4930);

// 854 obf: bootstrap.vb.Q
const method_4931 = (
    arg0: { method_2695: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_2695();
};

// 854 obf: bootstrap.zv._sgm._bcb
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4874)(arg0, method_4931);

// 854 obf: bootstrap.zv._sel._bcb
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4931) => boolean) & typeof method_4873)(arg0, method_4931);

// 854 obf: bootstrap.vb.P
const method_4932 = (
    arg0: { method_2696: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_2696();
};

// 854 obf: bootstrap.zv._sgn._bcb
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4932) => boolean) & typeof method_4874)(arg0, method_4932);

// 854 obf: bootstrap.zv._sen._bcb
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4932) => boolean) & typeof method_4873)(arg0, method_4932);

// 854 obf: bootstrap.zv._tfx._bcb
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = field_6212.method_3155();
};

// 854 obf: bootstrap.zv._scf._bcb
ClientScriptOpCode._if_debug_button1.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 1, '');
};

// 854 obf: bootstrap.zv._scg._bcb
ClientScriptOpCode._if_debug_button2.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 2, '');
};

// 854 obf: bootstrap.zv._sch._bcb
ClientScriptOpCode._if_debug_button3.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 3, '');
};

// 854 obf: bootstrap.zv._sci._bcb
ClientScriptOpCode._if_debug_button4.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 4, '');
};

// 854 obf: bootstrap.zv._sck._bcb
ClientScriptOpCode._if_debug_button5.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 5, '');
};

// 854 obf: bootstrap.zv._scm._bcb
ClientScriptOpCode._if_debug_button6.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 6, '');
};

// 854 obf: bootstrap.zv._scn._bcb
ClientScriptOpCode._if_debug_button7.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 7, '');
};

// 854 obf: bootstrap.zv._scp._bcb
ClientScriptOpCode._if_debug_button8.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 8, '');
};

// 854 obf: bootstrap.zv._scr._bcb
ClientScriptOpCode._if_debug_button9.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 9, '');
};

// 854 obf: bootstrap.zv._sct._bcb
ClientScriptOpCode._if_debug_button10.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2520(var1, var2);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    field_6209.method_3175(var3, var1, var2, 10, '');
};

// 854 obf: bootstrap.zv._tgc._bcb
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6211.method_2733(var1, false);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var2 as typeof var2 & { method_2739: () => { length: number } }).method_2739().length;
};

// 854 obf: bootstrap.zv._tgd._bcb
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2733(var1, false);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2739: () => { method_241: () => unknown }[] }).method_2739()[var2].method_241();
    if (var4 === undefined) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = var4 as string;
    }
};

// 854 obf: bootstrap.zv._tge._bcb
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 2;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = field_6211.method_2733(var1, false);
    if (var3 === null) {
        arg0.field_2644 += 2;
        return true;
    }
    arg0.field_2643[arg0.field_2644++] = (var3 as typeof var3 & { method_2739: () => { method_2627: () => number }[] })
        .method_2739()
        [var2].method_2627();
};

// 854 obf: bootstrap.zv._tfz._bcb
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_6212.method_3156() as { length: number }).length;
    if (field_6212.method_3155() !== -1) {
        var1++;
    }
    arg0.field_2643[arg0.field_2644++] = var1;
};

// 854 obf: bootstrap.zv._tga._bcb
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_2643[--arg0.field_2644];
    if (field_6212.method_3155() !== -1) {
        if (var2 === 0) {
            arg0.field_2643[arg0.field_2644++] = field_6209.method_3155();
            return;
        }
        var2--;
    }
    const var3 = field_6212.method_3156();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_2643[arg0.field_2644++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 854 obf: bootstrap.zv._tgb._bcb
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2643[--arg0.field_2644];
    const var2 = field_6211.method_2733(var1, false);
    if (var2 === null) {
        arg0.field_2644++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_241: () => unknown } })
        .getBaseComponent(0)
        .method_241();
    if (var3 === undefined) {
        arg0.field_2645[arg0.field_2646++] = '';
    } else {
        arg0.field_2645[arg0.field_2646++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 854 obf: bootstrap.zv._scu._bcb
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = field_6211.method_2520((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    field_6212.method_2780();
    field_6212.method_3157(var4);
};

// 854 obf: bootstrap.vb.r
const method_4933 = (
    arg0: { method_2694: (arg0: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_2694(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3168(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rit._bcb
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4933) => boolean) & typeof method_4874)(arg0, method_4933);

// 854 obf: bootstrap.zv._rbn._bcb
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4933) => boolean) & typeof method_4873)(arg0, method_4933);

// 854 obf: bootstrap.vb.a2
const method_4934 = (
    arg0: { method_2441: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_2441();
};

// 854 obf: bootstrap.zv._shf._bcb
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4934) => boolean) & typeof method_4874)(arg0, method_4934);

// 854 obf: bootstrap.zv._sfe._bcb
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4934) => boolean) & typeof method_4873)(arg0, method_4934);

// 854 obf: bootstrap.vb.aM
const method_4935 = (arg0: { method_3024: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_3024(var1);
};

// 854 obf: bootstrap.zv._rjq._bcb
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4935) => boolean) & typeof method_4874)(arg0, method_4935);

// 854 obf: bootstrap.zv._rcm._bcb
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4935) => boolean) & typeof method_4873)(arg0, method_4935);

// 854 obf: bootstrap.vb.bl
const method_4936 = (arg0: { method_3018: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3018(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._riu._bcb
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4936) => boolean) & typeof method_4874)(arg0, method_4936);

// 854 obf: bootstrap.zv._rbp._bcb
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4936) => boolean) & typeof method_4873)(arg0, method_4936);

// 854 obf: bootstrap.vb.aA
const method_4937 = (
    arg0: { method_3017: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_3017();
};

// 854 obf: bootstrap.zv._shh._bcb
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4937) => boolean) & typeof method_4874)(arg0, method_4937);

// 854 obf: bootstrap.zv._sfh._bcb
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4937) => boolean) & typeof method_4873)(arg0, method_4937);

// 854 obf: bootstrap.vb.j
const method_4938 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_3101(ComponentModelType.field_1895);
    arg0.method_3102(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rix._bcb
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4938) => boolean) & typeof method_4874)(arg0, method_4938);

// 854 obf: bootstrap.zv._rbs._bcb
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4938) => boolean) & typeof method_4873)(arg0, method_4938);

// 854 obf: bootstrap.vb.ak
const method_4939 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_870() === 1 ? arg0.method_3103() : -1;
};

// 854 obf: bootstrap.zv._shi._bcb
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4939) => boolean) & typeof method_4874)(arg0, method_4939);

// 854 obf: bootstrap.zv._sfi._bcb
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4939) => boolean) & typeof method_4873)(arg0, method_4939);

// 854 obf: bootstrap.vb.V
const method_4940 = (
    arg0: {
        // 854 obf: bootstrap._mud
        method_3082: () => number;
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_3082();
};

// 854 obf: bootstrap.zv._shk._bcb
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4940) => boolean) & typeof method_4874)(arg0, method_4940);

// 854 obf: bootstrap.zv._sfk._bcb
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4940) => boolean) & typeof method_4873)(arg0, method_4940);

// 854 obf: bootstrap.vb.F
const method_4941 = (
    arg0: { method_3055: () => unknown; method_3056: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
) => {
    const var1 = arg0.method_3055();
    const var2 = arg0.method_3056();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_2643[arg2.field_2644++] = var1;
    arg2.field_2643[arg2.field_2644++] = var2;
};

// 854 obf: bootstrap.zv._sfl._bcb
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4941) => boolean) & typeof method_4873)(arg0, method_4941);

// 854 obf: bootstrap.zv._shl._bcb
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4941) => boolean) & typeof method_4874)(arg0, method_4941);

// 854 obf: bootstrap.vb.E
const method_4942 = (arg0: { method_3026: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3026(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rjs._bcb
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4942) => boolean) & typeof method_4874)(arg0, method_4942);

// 854 obf: bootstrap.zv._rco._bcb
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4942) => boolean) & typeof method_4873)(arg0, method_4942);

// 854 obf: bootstrap.vb.a5
const method_4943 = (arg0: { method_3028: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3028(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rju._bcb
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4943) => boolean) & typeof method_4874)(arg0, method_4943);

// 854 obf: bootstrap.zv._rcq._bcb
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4943) => boolean) & typeof method_4873)(arg0, method_4943);

// 854 obf: bootstrap.vb.aS
const method_4944 = (arg0: { method_3020: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3020(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._riw._bcb
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4944) => boolean) & typeof method_4874)(arg0, method_4944);

// 854 obf: bootstrap.zv._rbq._bcb
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4944) => boolean) & typeof method_4873)(arg0, method_4944);

// 854 obf: bootstrap.vb.D
const method_4945 = (
    arg0: { method_3096: (arg0: boolean) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3096(arg2.field_2643[--arg2.field_2644] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3170(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rjo._bcb
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4945) => boolean) & typeof method_4874)(arg0, method_4945);

// 854 obf: bootstrap.zv._rck._bcb
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4945) => boolean) & typeof method_4873)(arg0, method_4945);

// 854 obf: bootstrap.vb.aQ
const method_4946 = (arg0: { method_3021: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3021(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rjp._bcb
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4946) => boolean) & typeof method_4874)(arg0, method_4946);

// 854 obf: bootstrap.zv._rcl._bcb
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4946) => boolean) & typeof method_4873)(arg0, method_4946);

// 854 obf: bootstrap.vb.ae
const method_4947 = (arg0: { method_3029: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3029(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rjy._bcb
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4947) => boolean) & typeof method_4874)(arg0, method_4947);

// 854 obf: bootstrap.zv._rcs._bcb
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4947) => boolean) & typeof method_4873)(arg0, method_4947);

// 854 obf: bootstrap.vb.X
const method_4948 = (
    arg0: { method_3031: (arg0: boolean) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3031(arg2.field_2643[--arg2.field_2644] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3171(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkn._bcb
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4948) => boolean) & typeof method_4874)(arg0, method_4948);

// 854 obf: bootstrap.zv._rdk._bcb
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4948) => boolean) & typeof method_4873)(arg0, method_4948);

// 854 obf: bootstrap.vb.bA
const method_4949 = (
    arg0: { method_2691: (arg0: unknown) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2645[--arg2.field_2646];
    arg0.method_2691(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3172(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rji._bcb
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4949) => boolean) & typeof method_4874)(arg0, method_4949);

// 854 obf: bootstrap.zv._rce._bcb
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4949) => boolean) & typeof method_4873)(arg0, method_4949);

// 854 obf: bootstrap.vb.n
const method_4950 = (
    arg0: { method_2692: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._whs
        field_2645: unknown[];
        // 854 obf: bootstrap._tq
        field_2646: number;
    }
): void => {
    arg2.field_2645[arg2.field_2646++] = arg0.method_2692();
};

// 854 obf: bootstrap.zv._sgo._bcb
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4950) => boolean) & typeof method_4874)(arg0, method_4950);

// 854 obf: bootstrap.zv._seo._bcb
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4950) => boolean) & typeof method_4873)(arg0, method_4950);

// 854 obf: bootstrap.vb.aU
const method_4951 = (
    arg0: { method_3083: (arg0: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3083(arg2.field_2643[--arg2.field_2644]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3173(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rjj._bcb
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4951) => boolean) & typeof method_4874)(arg0, method_4951);

// 854 obf: bootstrap.zv._rcf._bcb
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4951) => boolean) & typeof method_4873)(arg0, method_4951);

// 854 obf: bootstrap.vb.au
const method_4952 = (
    arg0: {
        // 854 obf: bootstrap._mud
        method_3082: () => number;
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_3082();
};

// 854 obf: bootstrap.zv._shn._bcb
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4952) => boolean) & typeof method_4874)(arg0, method_4952);

// 854 obf: bootstrap.zv._sfm._bcb
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4952) => boolean) & typeof method_4873)(arg0, method_4952);

// 854 obf: bootstrap.vb.aJ
const method_4953 = (
    arg0: { method_3089: (arg0: number) => void; method_3091: (arg0: number) => void; method_3087: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 3;
    arg0.method_3089(arg2.field_2643[arg2.field_2644]);
    arg0.method_3091(arg2.field_2643[arg2.field_2644 + 1]);
    arg0.method_3087(arg2.field_2643[arg2.field_2644 + 2]);
};

// 854 obf: bootstrap.zv._rjl._bcb
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4953) => boolean) & typeof method_4874)(arg0, method_4953);

// 854 obf: bootstrap.zv._rch._bcb
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4953) => boolean) & typeof method_4873)(arg0, method_4953);

// 854 obf: bootstrap.vb.u
const method_4954 = (arg0: { method_3093: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3093(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rjm._bcb
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4954) => boolean) & typeof method_4874)(arg0, method_4954);

// 854 obf: bootstrap.zv._rci._bcb
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4954) => boolean) & typeof method_4873)(arg0, method_4954);

// 854 obf: bootstrap.vb.Y
const method_4955 = (
    arg0: { method_3082: () => number; method_2692: () => string; getCurrentWidth: () => number; method_3086: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644];
    const var3 = arg0.method_3082();
    const var4 = field_6214.method_1336(var3);
    if (var4 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_1335 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_1378: { method_586: () => unknown; method_571: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_1335
    )(
        arg0.method_2692(),
        arg0.getCurrentWidth(),
        arg0.method_3086(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_2330 as {
                field_2331: { field_587: number };
                field_2332: { field_587: number };
                field_2333: { field_587: number };
                field_2334: { field_587: number };
                field_2335: { field_587: number };
                field_2336: { field_587: number };
                otherLevel: { field_587: number };
                method_26: { field_587: number };
                field_2337: { field_587: number };
                field_2338: { field_587: number };
                field_2339: { field_587: number };
                field_2340: { field_587: number };
            } & { modicon: { field_1378: { method_586: () => unknown; method_571: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2643[arg2.field_2644++] = var5;
};

// 854 obf: bootstrap.zv._sia._bcb
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4955) => boolean) & typeof method_4874)(arg0, method_4955);

// 854 obf: bootstrap.zv._sfw._bcb
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4955) => boolean) & typeof method_4873)(arg0, method_4955);

// 854 obf: bootstrap.vb.bB
const method_4956 = (
    arg0: { method_3082: () => number; method_2692: () => string; getCurrentWidth: () => number; method_3086: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg0.method_3082();
    const var3 = field_6214.method_1336(var2);
    if (var3 === null) {
        arg2.field_2644++;
        return true;
    }
    const var4 = (
        FontRenderer.method_1334 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_1320: () => { method_99: () => unknown; method_98: () => unknown } },
            arg4: number,
            arg5: { field_1378: { method_586: () => unknown; method_571: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_1334
    )(
        arg0.method_2692(),
        arg0.getCurrentWidth(),
        arg0.method_3086(),
        var3 as { method_1320: () => { method_99: () => unknown; method_98: () => unknown } },
        var1,
        (
            HardCodedSprites.field_2330 as {
                field_2331: { field_587: number };
                field_2332: { field_587: number };
                field_2333: { field_587: number };
                field_2334: { field_587: number };
                field_2335: { field_587: number };
                field_2336: { field_587: number };
                otherLevel: { field_587: number };
                method_26: { field_587: number };
                field_2337: { field_587: number };
                field_2338: { field_587: number };
                field_2339: { field_587: number };
                field_2340: { field_587: number };
            } & { modicon: { field_1378: { method_586: () => unknown; method_571: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2643[arg2.field_2644++] = var4![0];
    arg2.field_2643[arg2.field_2644++] = var4![1];
};

// 854 obf: bootstrap.zv._sic._bcb
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4956) => boolean) & typeof method_4874)(arg0, method_4956);

// 854 obf: bootstrap.zv._sfx._bcb
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4956) => boolean) & typeof method_4873)(arg0, method_4956);

// 854 obf: bootstrap.vb.aj
const method_4957 = (arg0: { method_3073: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3073(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rin._bcb
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4957) => boolean) & typeof method_4874)(arg0, method_4957);

// 854 obf: bootstrap.zv._rbh._bcb
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4957) => boolean) & typeof method_4873)(arg0, method_4957);

// 854 obf: bootstrap.vb.at
const method_4958 = (arg0: { method_3081: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_3081(var1 === 1);
};

// 854 obf: bootstrap.zv._rkc._bcb
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean) & typeof method_4874)(arg0, method_4958);

// 854 obf: bootstrap.zv._rcw._bcb
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4958) => boolean) & typeof method_4873)(arg0, method_4958);

// 854 obf: bootstrap.vb.aI
const method_4959 = (arg0: { method_3079: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3079(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rir._bcb
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean) & typeof method_4874)(arg0, method_4959);

// 854 obf: bootstrap.zv._rbl._bcb
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4959) => boolean) & typeof method_4873)(arg0, method_4959);

// 854 obf: bootstrap.vb.N
const method_4960 = (arg0: { method_3095: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3095(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rkf._bcb
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4960) => boolean) & typeof method_4874)(arg0, method_4960);

// 854 obf: bootstrap.zv._rcz._bcb
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4960) => boolean) & typeof method_4873)(arg0, method_4960);

// 854 obf: bootstrap.vb.bi
const method_4961 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_353: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_2643[arg2.field_2644]);
    arg0.setsetAspectRatioHeight(arg2.field_2643[arg2.field_2644 + 1]);
    field_6212.method_3152(arg0, arg1);
    if (arg0.method_353() === ComponentType.field_3217) {
        field_6212.method_3153(arg0, false);
    }
};

// 854 obf: bootstrap.zv._rig._bcb
ClientScriptOpCode._if_setaspect.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4961) => boolean) & typeof method_4874)(arg0, method_4961);

// 854 obf: bootstrap.zv._rbb._bcb
ClientScriptOpCode._cc_setaspect.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4961) => boolean) & typeof method_4873)(arg0, method_4961);

// 854 obf: bootstrap.vb.am
const method_4962 = (arg0: { method_3110: () => unknown[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2644 -= 2;
    const var1 = arg0.method_3110();
    var1[0] = arg2.field_2643[arg2.field_2644];
    var1[1] = arg2.field_2643[arg2.field_2644 + 1];
};

// 854 obf: bootstrap.zv._rkd._bcb
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4962) => boolean) & typeof method_4874)(arg0, method_4962);

// 854 obf: bootstrap.zv._rcx._bcb
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4962) => boolean) & typeof method_4873)(arg0, method_4962);

// 854 obf: bootstrap.vb.a3
const method_4963 = (arg0: { method_3117: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3117(arg2.field_2643[--arg2.field_2644] === 1);
};

// 854 obf: bootstrap.zv._rjb._bcb
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean) & typeof method_4874)(arg0, method_4963);

// 854 obf: bootstrap.zv._rbx._bcb
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4963) => boolean) & typeof method_4873)(arg0, method_4963);

// 854 obf: bootstrap.vb.z
const method_4964 = (
    arg0: {
        method_3122: (arg0: number) => void;
        method_3124: (arg0: number) => void;
        method_3126: (arg0: number) => void;
        method_3128: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 4;
    arg0.method_3122(arg2.field_2643[arg2.field_2644]);
    arg0.method_3124(arg2.field_2643[arg2.field_2644 + 1]);
    arg0.method_3126(arg2.field_2643[arg2.field_2644 + 2]);
    arg0.method_3128(arg2.field_2643[arg2.field_2644 + 3]);
};

// 854 obf: bootstrap.zv._rjd._bcb
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean) & typeof method_4874)(arg0, method_4964);

// 854 obf: bootstrap.zv._rby._bcb
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4964) => boolean) & typeof method_4873)(arg0, method_4964);

// 854 obf: bootstrap.vb.a
const method_4965 = (
    arg0: { method_3109: (arg0: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3109(arg2.field_2643[--arg2.field_2644]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3165(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rka._bcb
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4965) => boolean) & typeof method_4874)(arg0, method_4965);

// 854 obf: bootstrap.zv._rcu._bcb
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4965) => boolean) & typeof method_4873)(arg0, method_4965);

// 854 obf: bootstrap.vb.U
const method_4966 = (
    arg0: { method_3132: (arg0: number) => void; getStaticID: () => number; method_2624: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    arg0.method_3132(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3174(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._riz._bcb
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4966) => boolean) & typeof method_4874)(arg0, method_4966);

// 854 obf: bootstrap.zv._rbw._bcb
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4966) => boolean) & typeof method_4873)(arg0, method_4966);

// 854 obf: bootstrap.vb.an
const method_4967 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvb
        method_3104: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_3101(ComponentModelType.field_1898);
    const var1 = field_6209.method_2311();
    if (var1 !== undefined) {
        arg0.method_3102(var1.method_2312());
    } else {
        arg0.method_3102(0);
    }
    arg0.method_3104(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rlk._bcb
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4967) => boolean) & typeof method_4874)(arg0, method_4967);

// 854 obf: bootstrap.zv._rec._bcb
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4967) => boolean) & typeof method_4873)(arg0, method_4967);

// 854 obf: bootstrap.zv._slx._bcb
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg0.field_2643[arg0.field_2644++] = field_6209.method_2311().method_2312() as number;
};

// 854 obf: bootstrap.vb.M
const method_4968 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: unknown) => void;

        // 854 obf: bootstrap._vvb
        method_3104: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_3101(ComponentModelType.field_1897);
    const var1 = field_6209.method_2311();
    if (var1 !== undefined) {
        arg0.method_3102(var1.method_2312());
    } else {
        arg0.method_3102(0);
    }
    arg0.method_3104(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkt._bcb
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4968) => boolean) & typeof method_4874)(arg0, method_4968);

// 854 obf: bootstrap.zv._rdo._bcb
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4968) => boolean) & typeof method_4873)(arg0, method_4968);

// 854 obf: bootstrap.vb.ar
const method_4969 = (
    arg0: {
        method_3134: () => unknown[];
        method_3107: () => unknown[];
        method_3109: (arg0: number) => void;
        getStaticID: () => number;
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2644 -= 6;
    const var1 = arg0.method_3134();
    var1[0] = arg2.field_2643[arg2.field_2644];
    var1[1] = arg2.field_2643[arg2.field_2644 + 1];
    const var2 = arg0.method_3107();
    var2[0] = arg2.field_2643[arg2.field_2644 + 2];
    var2[1] = arg2.field_2643[arg2.field_2644 + 3];
    var2[2] = arg2.field_2643[arg2.field_2644 + 4];
    arg0.method_3109(arg2.field_2643[arg2.field_2644 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3165(false, arg0.method_2624());
        field_6213.method_3166(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._riy._bcb
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean) & typeof method_4874)(arg0, method_4969);

// 854 obf: bootstrap.zv._rbu._bcb
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4969) => boolean) & typeof method_4873)(arg0, method_4969);

// 854 obf: bootstrap.vb.B
const method_4970 = (
    arg0: { method_3108: () => unknown },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    arg2.field_2643[arg2.field_2644++] = arg0.method_3108();
};

// 854 obf: bootstrap.zv._sgu._bcb
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean) & typeof method_4874)(arg0, method_4970);

// 854 obf: bootstrap.zv._sev._bcb
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4970) => boolean) & typeof method_4873)(arg0, method_4970);

// 854 obf: bootstrap.vb.aq
const method_4971 = (
    arg0: {
        // 854 obf: bootstrap._vvf
        method_3107: () => unknown[];
    },
    arg1: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_3107();
    arg1.field_2643[arg1.field_2644++] = var1[arg2];
};

// 854 obf: bootstrap.vb.g
const method_4972 = (
    arg0: {
        // 854 obf: bootstrap._vvf
        method_3107: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    method_4971(arg0, arg2, 0);
};

// 854 obf: bootstrap.zv._sgw._bcb
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4972) => boolean) & typeof method_4874)(arg0, method_4972);

// 854 obf: bootstrap.zv._sex._bcb
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4972) => boolean) & typeof method_4873)(arg0, method_4972);

// 854 obf: bootstrap.vb.d
const method_4973 = (
    arg0: {
        // 854 obf: bootstrap._vvf
        method_3107: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    method_4971(arg0, arg2, 1);
};

// 854 obf: bootstrap.zv._sha._bcb
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4973) => boolean) & typeof method_4874)(arg0, method_4973);

// 854 obf: bootstrap.zv._sfa._bcb
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4973) => boolean) & typeof method_4873)(arg0, method_4973);

// 854 obf: bootstrap.vb.c
const method_4974 = (
    arg0: {
        // 854 obf: bootstrap._vvf
        method_3107: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    method_4971(arg0, arg2, 2);
};

// 854 obf: bootstrap.zv._sgy._bcb
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4974) => boolean) & typeof method_4874)(arg0, method_4974);

// 854 obf: bootstrap.zv._sez._bcb
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4974) => boolean) & typeof method_4873)(arg0, method_4974);

// 854 obf: bootstrap.vb.G
const method_4975 = (
    arg0: {
        // 854 obf: bootstrap._vwz
        method_3134: () => unknown[];
    },
    arg1: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_3134();
    arg1.field_2643[arg1.field_2644++] = var1[arg2];
};

// 854 obf: bootstrap.vb.ai
const method_4976 = (
    arg0: {
        // 854 obf: bootstrap._vwz
        method_3134: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    method_4975(arg0, arg2, 0);
};

// 854 obf: bootstrap.zv._shc._bcb
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4976) => boolean) & typeof method_4874)(arg0, method_4976);

// 854 obf: bootstrap.zv._sfc._bcb
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4976) => boolean) & typeof method_4873)(arg0, method_4976);

// 854 obf: bootstrap.vb.ac
const method_4977 = (
    arg0: {
        // 854 obf: bootstrap._vwz
        method_3134: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._tp
        field_2644: number;
        // 854 obf: bootstrap._whq
        field_2643: unknown[];
    }
): void => {
    method_4975(arg0, arg2, 1);
};

// 854 obf: bootstrap.zv._she._bcb
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4977) => boolean) & typeof method_4874)(arg0, method_4977);

// 854 obf: bootstrap.zv._sfd._bcb
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4977) => boolean) & typeof method_4873)(arg0, method_4977);

// 854 obf: bootstrap.vb.aV
const method_4978 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644] - 1;
    if (arg0.method_870() !== ComponentModelType.field_1899) {
        throw new Error('1254 ');
    }
    const var3 = field_6210.method_1522(Js5ConfigGroup_.field_596.field_587, arg0.method_3103());
    if (var3 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    let var4 = arg0.method_3130();
    if (var4 === undefined) {
        var4 = (
            class_36 as ((arg0: unknown) => {
                method_2016: () => unknown;
                method_3077: (arg0: unknown) => void;
                method_1680: () => undefined;
                method_2005: () => undefined;
                method_2006: () => undefined;
                method_2007: () => undefined;
                method_2008: () => undefined;
                method_2009: () => undefined;
            }) &
                typeof class_36
        )({
            field_2009: var3,
            field_3474: true
        });
        arg0.method_3131(var4);
    }
    (var4 as { method_3077: (arg0: number) => void }).method_3077((class_36.method_3075() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2010: () => { length: number } }).method_2010().length) {
        throw new Error('1255 ' + var2);
    }
    (var4 as { method_1680: () => number[] }).method_1680()[var2] = var1;
};

// 854 obf: bootstrap.zv._rpm._bcb
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4978) => boolean) & typeof method_4874)(arg0, method_4978);

// 854 obf: bootstrap.zv._rpn._bcb
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4978) => boolean) & typeof method_4873)(arg0, method_4978);

// 854 obf: bootstrap.vb.A
const method_4979 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644] - 1;
    if (arg0.method_870() !== ComponentModelType.field_1896) {
        throw new Error('1256 ');
    }
    const var3 = field_6210.method_1522(Js5ConfigGroup_.field_596.field_587, arg0.method_3103());
    if (var3 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    let var4 = arg0.method_3130();
    if (var4 === undefined) {
        var4 = (
            class_36 as ((arg0: unknown) => {
                method_2016: () => unknown;
                method_3077: (arg0: unknown) => void;
                method_1680: () => undefined;
                method_2005: () => undefined;
                method_2006: () => undefined;
                method_2007: () => undefined;
                method_2008: () => undefined;
                method_2009: () => undefined;
            }) &
                typeof class_36
        )({
            field_2009: var3,
            field_3474: false
        });
        arg0.method_3131(var4);
    }
    (var4 as { method_3077: (arg0: number) => void }).method_3077((class_36.method_3076() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2035: () => { length: number } }).method_2035().length) {
        throw new Error('1257 ' + var2);
    }
    (var4 as { method_1680: () => number[] }).method_1680()[var2] = var1;
};

// 854 obf: bootstrap.zv._rpp._bcb
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4979) => boolean) & typeof method_4874)(arg0, method_4979);

// 854 obf: bootstrap.zv._rpq._bcb
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4979) => boolean) & typeof method_4873)(arg0, method_4979);

// 854 obf: bootstrap.vb.aO
const method_4980 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644] - 1;
    let var3 = var2;
    const var4 = arg0.method_870();
    if (var4 !== ComponentModelType.field_1899 && var4 !== ComponentModelType.field_1896) {
        throw new Error('1258 ');
    }
    const var5 = field_6210.method_1522(Js5ConfigGroup_.field_596.field_587, arg0.method_3103());
    if (var5 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    let var6 = arg0.method_3130();
    if (var6 === undefined) {
        var6 = (
            class_36 as ((arg0: unknown) => {
                method_2016: () => unknown;
                method_3077: (arg0: unknown) => void;
                method_1680: () => undefined;
                method_2005: () => undefined;
                method_2006: () => undefined;
                method_2007: () => undefined;
                method_2008: () => undefined;
                method_2009: () => undefined;
            }) &
                typeof class_36
        )({
            field_2009: var5,
            field_3474: var4 === ComponentModelType.field_1899
        });
        arg0.method_3131(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_1899) {
        var7 = class_36.method_3075();
    } else {
        var7 = class_36.method_3076();
    }
    (var6 as { method_3077: (arg0: number) => void }).method_3077((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2038: () => unknown }).method_2038();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1259 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_2008: () => unknown }).method_2008();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1260 ' + (var2 + 1));
    }
    (var6 as { method_2008: () => number[] }).method_2008()[var3] = var1;
};

// 854 obf: bootstrap.zv._rps._bcb
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4980) => boolean) & typeof method_4874)(arg0, method_4980);

// 854 obf: bootstrap.zv._rpu._bcb
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4980) => boolean) & typeof method_4873)(arg0, method_4980);

// 854 obf: bootstrap.vb.aR
const method_4981 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2643[--arg2.field_2644];
    const var2 = arg2.field_2643[--arg2.field_2644] - 1;
    let var3 = var2;
    const var4 = arg0.method_870();
    if (var4 !== ComponentModelType.field_1899 && var4 !== ComponentModelType.field_1896) {
        throw new Error('1261 ');
    }
    const var5 = field_6210.method_1522(Js5ConfigGroup_.field_596.field_587, arg0.method_3103());
    if (var5 === null) {
        arg2.field_2644 += 2;
        return true;
    }
    let var6 = arg0.method_3130();
    if (var6 === undefined) {
        var6 = (
            class_36 as ((arg0: unknown) => {
                method_2016: () => unknown;
                method_3077: (arg0: unknown) => void;
                method_1680: () => undefined;
                method_2005: () => undefined;
                method_2006: () => undefined;
                method_2007: () => undefined;
                method_2008: () => undefined;
                method_2009: () => undefined;
            }) &
                typeof class_36
        )({
            field_2009: var5,
            field_3474: var4 === ComponentModelType.field_1899
        });
        arg0.method_3131(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_1899) {
        var7 = class_36.method_3075();
    } else {
        var7 = class_36.method_3076();
    }
    (var6 as { method_3077: (arg0: number) => void }).method_3077((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2039: () => unknown }).method_2039();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1262 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_2009: () => unknown }).method_2009();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1263 ' + (var2 + 1));
    }
    (var6 as { method_2009: () => number[] }).method_2009()[var3] = var1;
};

// 854 obf: bootstrap.zv._rpw._bcb
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4981) => boolean) & typeof method_4874)(arg0, method_4981);

// 854 obf: bootstrap.zv._rpy._bcb
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4981) => boolean) & typeof method_4873)(arg0, method_4981);

// 854 obf: bootstrap.vb.W
const method_4982 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vwv
        method_3131: (arg0: undefined) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3101(ComponentModelType.field_1896);
    arg0.method_3131(undefined);
    arg0.method_3102(arg2.field_2643[--arg2.field_2644]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkr._bcb
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4982) => boolean) & typeof method_4874)(arg0, method_4982);

// 854 obf: bootstrap.zv._rdn._bcb
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4982) => boolean) & typeof method_4873)(arg0, method_4982);

// 854 obf: bootstrap.vb.q
const method_4983 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vwv
        method_3131: (arg0: undefined) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3101(ComponentModelType.field_1899);
    arg0.method_3131(undefined);
    arg0.method_3102(arg2.field_2643[--arg2.field_2644]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rku._bcb
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4983) => boolean) & typeof method_4874)(arg0, method_4983);

// 854 obf: bootstrap.zv._rdp._bcb
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4983) => boolean) & typeof method_4873)(arg0, method_4983);

// 854 obf: bootstrap.vb.az
const method_4984 = (
    arg0: {
        // 854 obf: bootstrap._vuw
        method_3101: (arg0: number) => void;

        // 854 obf: bootstrap._vuy
        method_3102: (arg0: number) => void;

        // 854 obf: bootstrap._hjp
        getStaticID: () => number;

        // 854 obf: bootstrap._hjo
        method_2624: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3101(ComponentModelType.field_1898);
    arg0.method_3102(arg2.field_2643[--arg2.field_2644]);
    if (arg0.getStaticID() === -1 && !arg1.method_3176()) {
        field_6213.method_3169(false, arg0.method_2624());
    }
};

// 854 obf: bootstrap.zv._rkv._bcb
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4984) => boolean) & typeof method_4874)(arg0, method_4984);

// 854 obf: bootstrap.zv._rdr._bcb
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4984) => boolean) & typeof method_4873)(arg0, method_4984);

// 854 obf: bootstrap.vb.aP
const method_4985 = (arg0: { method_2646: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2646(arg2.field_2643[--arg2.field_2644]);
};

// 854 obf: bootstrap.zv._rmq._bcb
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4985) => boolean) & typeof method_4874)(arg0, method_4985);

// 854 obf: bootstrap.zv._rfn._bcb
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4985) => boolean) & typeof method_4873)(arg0, method_4985);

// 854 obf: bootstrap.vb.aT
const method_4986 = (arg0: ClientModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2644 -= 10;
    field_6215[0] = arg2.field_2643[arg2.field_2644 + 6];
    field_6215[1] = -arg2.field_2643[arg2.field_2644 + 7];
    field_6215[2] = arg2.field_2643[arg2.field_2644 + 8];
    (field_6215 as Float32Array<ArrayBuffer> | number[]) = (
        vec3.normalize as ((arg0: typeof field_6215) => number[]) & typeof vec3.normalize
    )(field_6215);
    (
        arg0.method_3180 as ((
            arg0: typeof field_6209,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number[],
            arg5: typeof field_6215,
            arg6: number
        ) => void) &
            typeof arg0.method_3180
    )(
        field_6209,
        arg2.field_2643[arg2.field_2644] / 256,
        arg2.field_2643[arg2.field_2644 + 1] / 256,
        arg2.field_2643[arg2.field_2644 + 2] / 256,
        [
            Math.max(Math.min(arg2.field_2643[arg2.field_2644 + 3] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2643[arg2.field_2644 + 4] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2643[arg2.field_2644 + 5] / 255, 1), 0)
        ],
        field_6215,
        arg2.field_2643[arg2.field_2644 + 9]
    );
};

// 854 obf: bootstrap.zv._rjf._bcb
ClientScriptOpCode._if_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4986) => boolean) & typeof method_4874)(arg0, method_4986);

// 854 obf: bootstrap.zv._rca._bcb
ClientScriptOpCode._cc_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4986) => boolean) & typeof method_4873)(arg0, method_4986);

// 854 obf: bootstrap.vb.aE
const method_4987 = (arg0: ClientModel, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_3181();
};

// 854 obf: bootstrap.zv._rjh._bcb
ClientScriptOpCode._if_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_4874 as ((arg0_2: typeof arg0, arg1: typeof method_4987) => boolean) & typeof method_4874)(arg0, method_4987);

// 854 obf: bootstrap.zv._rcc._bcb
ClientScriptOpCode._cc_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_4873 as ((arg0_2: typeof arg0, arg1: typeof method_4987) => boolean) & typeof method_4873)(arg0, method_4987);

// 854 obf: bootstrap.zv._tkc._bcb
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6209.interfaceManager.method_2430();
    arg0.field_2643[arg0.field_2644++] = var1 === undefined ? -1 : var1.method_2624();
};

// 854 obf: bootstrap.zv._tkd._bcb
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_6209.interfaceManager.method_3151(arg0.field_2643[--arg0.field_2644] === 1);
};

// 854 obf: bootstrap.vb.bd
const method_4988 = (
    arg0: number,
    arg1: {
        // 854 obf: bootstrap._hjm
        getInterfaceID: () => unknown;

        // 854 obf: bootstrap._hjp
        getStaticID: () => unknown;
    },
    arg2?: ClientScriptState
): void => {
    if (arg0 < 1 || arg0 > 10) {
        throw new Error('1264 ' + arg0);
    }
    field_6209.method_3175(arg1, arg1.getInterfaceID(), arg1.getStaticID(), arg0, '');
};

// 854 obf: bootstrap.zv._scx._bcb
ClientScriptOpCode._cc_triggerop.execute = (
    arg0: ClientScriptState & {
        // 854 obf: bootstrap._uk
        dotCommand: unknown;
        // 854 obf: bootstrap._iez
        dotActiveComponent: unknown;
        // 854 obf: bootstrap._ifa
        activeComponent: unknown;

        // 854 obf: bootstrap._hjm
        getInterfaceID: () => unknown;

        // 854 obf: bootstrap._hjp
        getStaticID: () => unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_2520: () => unknown }).method_2520();
    return (method_4988 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof method_4988)(var2, arg0);
};

// 854 obf: bootstrap.zv._scv._bcb
ClientScriptOpCode._if_triggerop.execute = (arg0: ClientScriptState) => {
    arg0.field_2644 -= 3;
    const var1 = arg0.field_2643[arg0.field_2644];
    const var2 = arg0.field_2643[arg0.field_2644 + 1];
    const var3 = arg0.field_2643[arg0.field_2644 + 2];
    const var4 = field_6211.method_2520(var1, var2);
    if (var4 === null) {
        arg0.field_2644 += 3;
        return true;
    }
    return method_4988(
        var3,
        var4 as {
            // 854 obf: bootstrap._hjm
            getInterfaceID: () => unknown;

            // 854 obf: bootstrap._hjp
            getStaticID: () => unknown;
        },
        arg0
    );
};
