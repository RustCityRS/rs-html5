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
import { class_97 } from '../../../unidentified/class_97';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 855 obf: bootstrap.buu.aB
let field_6525: {
    // 855 obf: bootstrap._il
    field_1634: typeof ConfigProvider;
    // 855 obf: bootstrap._coj
    interfaceManager: {
        method_2381: () => { method_1293: () => number };
        method_3315: (arg0: boolean) => void;
        method_3339: (
            arg0:
                | {
                      method_2120: (arg0: number) => void;
                      method_2121: (arg0: number) => void;
                      method_2113: (arg0: number) => void;
                      method_2115: (arg0: number) => void;
                      method_1145: () => number;
                      getStaticID: () => number;
                      method_1293: () => number;
                  }
                | {
                      method_2122: (arg0: number) => void;
                      method_2123: (arg0: number) => void;
                      method_1145: () => number;
                      method_2860: (arg0: number) => void;
                      method_2862: (arg0: number) => void;
                      method_2117: (arg0: number) => void;
                      method_2119: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1145: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3338: (
            arg0:
                | {
                      method_2120: (arg0: number) => void;
                      method_2121: (arg0: number) => void;
                      method_2113: (arg0: number) => void;
                      method_2115: (arg0: number) => void;
                      method_1145: () => number;
                      getStaticID: () => number;
                      method_1293: () => number;
                  }
                | {
                      method_2122: (arg0: number) => void;
                      method_2123: (arg0: number) => void;
                      method_1145: () => number;
                      method_2860: (arg0: number) => void;
                      method_2862: (arg0: number) => void;
                      method_2117: (arg0: number) => void;
                      method_2119: (arg0: number) => void;
                  }
                | { method_2828: (arg0: number) => void; method_2830: (arg0: number) => void; method_1145: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1145: () => number;
                  },
            arg1: boolean
        ) => void;
        method_3345: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
        method_1292: (arg0: unknown) => { method_2101: () => unknown };
        method_3309: () => number;
        method_3311: () => unknown;
        method_1249: () => void;
        method_1250: (arg0: unknown) => void;
    };
    // 855 obf: bootstrap._cmp
    field_1581: {
        method_3604: (arg0: boolean, arg1: unknown) => void;
        method_3605: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_3759: (arg0: boolean, arg1: unknown) => void;
        method_3592: (arg0: boolean, arg1: unknown) => void;
        method_3595: (arg0: boolean, arg1: unknown) => void;
        method_3603: (arg0: boolean, arg1: unknown) => void;
        method_3599: (arg0: boolean, arg1: unknown) => void;
        method_3600: (arg0: boolean, arg1: unknown) => void;
        method_3601: (arg0: boolean, arg1: unknown) => void;
        method_3593: (arg0: boolean, arg1: unknown) => void;
        method_3596: (arg0: boolean, arg1: unknown) => void;
        method_3597: (arg0: boolean, arg1: unknown) => void;
        method_3607: (arg0: boolean, arg1: unknown) => void;
        method_3606: (arg0: boolean, arg1: unknown) => void;
        method_3594: (arg0: boolean, arg1: unknown) => void;
        method_3602: (arg0: boolean, arg1: unknown) => void;
        method_3598: (arg0: boolean, arg1: unknown) => void;
    };
    // 855 obf: bootstrap._cku
    field_1601: { method_1200: (arg0: unknown) => unknown };

    // 855 obf: bootstrap._oxc
    method_1254: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

    // 855 obf: bootstrap._otc
    method_3309: () => number;

    // 855 obf: bootstrap._cka
    method_1149: () => { method_1153: () => unknown };
};
// 855 obf: bootstrap.buu.aa
let field_6526: typeof field_6525.field_1634;
// 855 obf: bootstrap.buu.a5
let field_6527: InterfaceList;
// 855 obf: bootstrap.buu.a2
let field_6528: {
    // 855 obf: bootstrap._owh
    method_3339: (
        arg0:
            | {
                  method_2120: (arg0: number) => void;
                  method_2121: (arg0: number) => void;
                  method_2113: (arg0: number) => void;
                  method_2115: (arg0: number) => void;
                  method_1145: () => number;
                  getStaticID: () => number;
                  method_1293: () => number;
              }
            | {
                  method_2122: (arg0: number) => void;
                  method_2123: (arg0: number) => void;
                  method_1145: () => number;
                  method_2860: (arg0: number) => void;
                  method_2862: (arg0: number) => void;
                  method_2117: (arg0: number) => void;
                  method_2119: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1145: () => number;
              },
        arg1: unknown
    ) => void;

    // 855 obf: bootstrap._owg
    method_3338: (
        arg0:
            | {
                  method_2120: (arg0: number) => void;
                  method_2121: (arg0: number) => void;
                  method_2113: (arg0: number) => void;
                  method_2115: (arg0: number) => void;
                  method_1145: () => number;
                  getStaticID: () => number;
                  method_1293: () => number;
              }
            | {
                  method_2122: (arg0: number) => void;
                  method_2123: (arg0: number) => void;
                  method_1145: () => number;
                  method_2860: (arg0: number) => void;
                  method_2862: (arg0: number) => void;
                  method_2117: (arg0: number) => void;
                  method_2119: (arg0: number) => void;
              }
            | { method_2828: (arg0: number) => void; method_2830: (arg0: number) => void; method_1145: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1145: () => number;
              },
        arg1: boolean
    ) => void;

    // 855 obf: bootstrap._oxe
    method_3345: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;

    // 855 obf: bootstrap._hmr
    method_1292: (arg0: unknown) => { method_2101: () => unknown };

    // 855 obf: bootstrap._otc
    method_3309: () => number;

    // 855 obf: bootstrap._otf
    method_3311: () => unknown;

    // 855 obf: bootstrap._owm
    method_1249: () => void;

    // 855 obf: bootstrap._owk
    method_1250: (arg0: unknown) => void;
};
// 855 obf: bootstrap.buu.m
let field_6529: {
    // 855 obf: bootstrap._lob
    method_3604: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._loa
    method_3605: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 855 obf: bootstrap._lnz
    method_3759: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnv
    method_3592: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnh
    method_3595: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lng
    method_3603: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnw
    method_3599: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnr
    method_3600: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnt
    method_3601: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnn
    method_3593: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lni
    method_3596: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnl
    method_3597: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lof
    method_3607: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._loh
    method_3606: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lne
    method_3594: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lny
    method_3602: (arg0: boolean, arg1: unknown) => void;

    // 855 obf: bootstrap._lnp
    method_3598: (arg0: boolean, arg1: unknown) => void;
};
// 855 obf: bootstrap.buu.X
let field_6530: {
    // 855 obf: bootstrap._zk
    method_1200: (arg0: unknown) => unknown;
};
// 855 obf: bootstrap.buu.aX
let field_6531 = new Float32Array(3);
// 855 obf: bootstrap.buu.bB
let method_5090: typeof InterfaceCore.method_3665;
// 855 obf: bootstrap.buu.bu
let method_5091: typeof InterfaceCore.method_3667;
// 855 obf: bootstrap.buu.bo
let method_5092: (
    arg0:
        | { field_2758: number[]; field_2759: number; field_2760: string[]; field_2761: number }
        | { field_2758: unknown[]; field_2759: number }
) => unknown;

// 855 obf: bootstrap.buu.bG
// 855 obf: bootstrap.buu
export class InterfaceComponents {
    private constructor() {}

    // 855 obf: bootstrap.buu._bg
    static method_1(
        arg0: {
            // 855 obf: bootstrap._il
            field_1634: typeof ConfigProvider;
            // 855 obf: bootstrap._coj
            interfaceManager: {
                method_2381: () => { method_1293: () => number };
                method_3315: (arg0: boolean) => void;
                method_3339: (
                    arg0:
                        | {
                              method_2120: (arg0: number) => void;
                              method_2121: (arg0: number) => void;
                              method_2113: (arg0: number) => void;
                              method_2115: (arg0: number) => void;
                              method_1145: () => number;
                              getStaticID: () => number;
                              method_1293: () => number;
                          }
                        | {
                              method_2122: (arg0: number) => void;
                              method_2123: (arg0: number) => void;
                              method_1145: () => number;
                              method_2860: (arg0: number) => void;
                              method_2862: (arg0: number) => void;
                              method_2117: (arg0: number) => void;
                              method_2119: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1145: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3338: (
                    arg0:
                        | {
                              method_2120: (arg0: number) => void;
                              method_2121: (arg0: number) => void;
                              method_2113: (arg0: number) => void;
                              method_2115: (arg0: number) => void;
                              method_1145: () => number;
                              getStaticID: () => number;
                              method_1293: () => number;
                          }
                        | {
                              method_2122: (arg0: number) => void;
                              method_2123: (arg0: number) => void;
                              method_1145: () => number;
                              method_2860: (arg0: number) => void;
                              method_2862: (arg0: number) => void;
                              method_2117: (arg0: number) => void;
                              method_2119: (arg0: number) => void;
                          }
                        | { method_2828: (arg0: number) => void; method_2830: (arg0: number) => void; method_1145: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1145: () => number;
                          },
                    arg1: boolean
                ) => void;
                method_3345: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
                method_1292: (arg0: unknown) => { method_2101: () => unknown };
                method_3309: () => number;
                method_3311: () => unknown;
                method_1249: () => void;
                method_1250: (arg0: unknown) => void;
            };
            // 855 obf: bootstrap._cmp
            field_1581: {
                method_3604: (arg0: boolean, arg1: unknown) => void;
                method_3605: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_3759: (arg0: boolean, arg1: unknown) => void;
                method_3592: (arg0: boolean, arg1: unknown) => void;
                method_3595: (arg0: boolean, arg1: unknown) => void;
                method_3603: (arg0: boolean, arg1: unknown) => void;
                method_3599: (arg0: boolean, arg1: unknown) => void;
                method_3600: (arg0: boolean, arg1: unknown) => void;
                method_3601: (arg0: boolean, arg1: unknown) => void;
                method_3593: (arg0: boolean, arg1: unknown) => void;
                method_3596: (arg0: boolean, arg1: unknown) => void;
                method_3597: (arg0: boolean, arg1: unknown) => void;
                method_3607: (arg0: boolean, arg1: unknown) => void;
                method_3606: (arg0: boolean, arg1: unknown) => void;
                method_3594: (arg0: boolean, arg1: unknown) => void;
                method_3602: (arg0: boolean, arg1: unknown) => void;
                method_3598: (arg0: boolean, arg1: unknown) => void;
            };
            // 855 obf: bootstrap._cku
            field_1601: { method_1200: (arg0: unknown) => unknown };

            // 855 obf: bootstrap._oxc
            method_1254: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

            // 855 obf: bootstrap._otc
            method_3309: () => number;

            // 855 obf: bootstrap._cka
            method_1149: () => { method_1153: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_6525 = arg0;
        field_6526 = field_6525.field_1634;
        field_6527 = arg1;
        field_6528 = field_6525.interfaceManager;
        field_6529 = field_6525.field_1581;
        field_6530 = field_6525.field_1601;
        method_5090 = InterfaceCore.method_3665;
        method_5091 = InterfaceCore.method_3667;
        method_5092 = InterfaceCore.method_3669;
    }
}

// 855 obf: bootstrap.buu.x
const method_5093 = (
    arg0: {
        // 855 obf: bootstrap._hos
        method_2167: (arg0: number, arg1: number) => void;

        // 855 obf: bootstrap._hot
        method_2168: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.field_2759 -= 2;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    const var3 = field_6526.method_1317(Js5ConfigGroup_.field_341.field_330, var1);
    if (var3 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_1386: () => unknown }).method_1386()) {
        arg0.method_2167(var1, var2);
    } else {
        arg0.method_2168(var1);
    }
};

// 855 obf: bootstrap.cbk._rkb._bbz
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5093) => boolean) & typeof method_5091)(arg0, method_5093);

// 855 obf: bootstrap.cbk._rcq._bbz
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5093) => boolean) & typeof method_5090)(arg0, method_5093);

// 855 obf: bootstrap.cbk._rcz._bbz
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5093) => boolean) & typeof method_5090)(arg0, method_5093);

// 855 obf: bootstrap.buu.aN
const method_5094 = (
    arg0: {
        // 855 obf: bootstrap._hos
        method_2167: (arg0: unknown, arg1: unknown) => void;

        // 855 obf: bootstrap._hot
        method_2168: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2760[--arg2.field_2761];
    const var3 = field_6526.method_1317(Js5ConfigGroup_.field_341.field_330, var1);
    if (var3 === null) {
        arg2.field_2759++;
        arg2.field_2761++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_3486: () => unknown }).method_3486()) {
        arg0.method_2167(var1, var2);
    } else {
        arg0.method_2168(var1);
    }
};

// 855 obf: bootstrap.cbk._rkd._bbz
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5094) => boolean) & typeof method_5091)(arg0, method_5094);

// 855 obf: bootstrap.cbk._rcs._bbz
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5094) => boolean) & typeof method_5090)(arg0, method_5094);

// 855 obf: bootstrap.buu.K
const method_5095 = (
    arg0: { method_2866: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2759 -= 3;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    const var3 = arg2.field_2758[arg2.field_2759 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2866(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3604(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rkf._bbz
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5095) => boolean) & typeof method_5091)(arg0, method_5095);

// 855 obf: bootstrap.cbk._rcu._bbz
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5095) => boolean) & typeof method_5090)(arg0, method_5095);

// 855 obf: bootstrap.buu.L
const method_5096 = (
    arg0: { method_2867: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2759 -= 3;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    const var3 = arg2.field_2758[arg2.field_2759 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2867(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3605(false, arg0.method_1293(), var1);
    }
};

// 855 obf: bootstrap.cbk._rkh._bbz
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5096) => boolean) & typeof method_5091)(arg0, method_5096);

// 855 obf: bootstrap.cbk._rcw._bbz
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5096) => boolean) & typeof method_5090)(arg0, method_5096);

// 855 obf: bootstrap.buu.q
const method_5097 = (
    arg0: { method_3760: (arg0: boolean) => void; getStaticID: () => number; method_1293: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3760(arg2.field_2758[--arg2.field_2759] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3759(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rki._bbz
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5097) => boolean) & typeof method_5091)(arg0, method_5097);

// 855 obf: bootstrap.cbk._rcx._bbz
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5097) => boolean) & typeof method_5090)(arg0, method_5097);

// 855 obf: bootstrap.cbk._sen._bbz
ClientScriptOpCode._cc_param.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1247: () => unknown }).method_1247();
    const var3 = arg0.field_2758[--arg0.field_2759];
    const var4 = field_6526.method_1317(Js5ConfigGroup_.field_341.field_330, var3);
    if (var4 === null) {
        arg0.field_2759++;
        return true;
    }
    if ((var4 as typeof var4 & { method_3485: () => unknown }).method_3485()) {
        arg0.field_2760[arg0.field_2761++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_3486: () => unknown }).method_3486()
        );
    } else {
        arg0.field_2758[arg0.field_2759++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_1386: () => unknown }).method_1386()
        );
    }
};

// 855 obf: bootstrap.buu.bm
const method_5098 = (
    arg0: {
        method_2120: (arg0: number) => void;
        method_2121: (arg0: number) => void;
        method_2113: (arg0: number) => void;
        method_2115: (arg0: number) => void;
        method_1145: () => number;
        getStaticID: () => number;
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 4;
    arg0.method_2120(arg2.field_2758[arg2.field_2759]);
    arg0.method_2121(arg2.field_2758[arg2.field_2759 + 1]);
    let var1 = arg2.field_2758[arg2.field_2759 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_2758[arg2.field_2759 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_2113(var1);
    arg0.method_2115(var2);
    field_6528.method_3339(arg0, arg1);
    if (arg0.method_1145() === ComponentType.field_1617) {
        field_6528.method_3338(arg0, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3592(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._ria._bbz
ClientScriptOpCode._if_setposition.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5098) => boolean) & typeof method_5091)(arg0, method_5098);

// 855 obf: bootstrap.cbk._ral._bbz
ClientScriptOpCode._cc_setposition.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5098) => boolean) & typeof method_5090)(arg0, method_5098);

// 855 obf: bootstrap.buu.ai
const method_5099 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.getCurrentX();
};

// 855 obf: bootstrap.cbk._sfn._bbz
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5099) => boolean) & typeof method_5091)(arg0, method_5099);

// 855 obf: bootstrap.cbk._sdi._bbz
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5099) => boolean) & typeof method_5090)(arg0, method_5099);

// 855 obf: bootstrap.buu.ag
const method_5100 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.getCurrentY();
};

// 855 obf: bootstrap.cbk._sfp._bbz
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5100) => boolean) & typeof method_5091)(arg0, method_5100);

// 855 obf: bootstrap.cbk._sdk._bbz
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5100) => boolean) & typeof method_5090)(arg0, method_5100);

// 855 obf: bootstrap.buu.aC
const method_5101 = (
    arg0: {
        method_2122: (arg0: number) => void;
        method_2123: (arg0: number) => void;
        method_1145: () => number;
        method_2860: (arg0: number) => void;
        method_2862: (arg0: number) => void;
        method_2117: (arg0: number) => void;
        method_2119: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 4;
    arg0.method_2122(arg2.field_2758[arg2.field_2759]);
    arg0.method_2123(arg2.field_2758[arg2.field_2759 + 1]);
    if (arg0.method_1145() === ComponentType.field_1621) {
        arg0.method_2860(0);
        arg0.method_2862(0);
    }
    let var1 = arg2.field_2758[arg2.field_2759 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_2758[arg2.field_2759 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_2117(var1);
    arg0.method_2119(var2);
    field_6528.method_3339(arg0, arg1);
    if (arg0.method_1145() === ComponentType.field_1617) {
        field_6528.method_3338(arg0, false);
    }
};

// 855 obf: bootstrap.cbk._ric._bbz
ClientScriptOpCode._if_setsize.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5101) => boolean) & typeof method_5091)(arg0, method_5101);

// 855 obf: bootstrap.cbk._ran._bbz
ClientScriptOpCode._cc_setsize.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5101) => boolean) & typeof method_5090)(arg0, method_5101);

// 855 obf: bootstrap.buu.e
const method_5102 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.getCurrentWidth();
};

// 855 obf: bootstrap.cbk._sfq._bbz
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5102) => boolean) & typeof method_5091)(arg0, method_5102);

// 855 obf: bootstrap.cbk._sdm._bbz
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5102) => boolean) & typeof method_5090)(arg0, method_5102);

// 855 obf: bootstrap.buu.a7
const method_5103 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.getCurrentHeight();
};

// 855 obf: bootstrap.cbk._sfr._bbz
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5103) => boolean) & typeof method_5091)(arg0, method_5103);

// 855 obf: bootstrap.cbk._sdn._bbz
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5103) => boolean) & typeof method_5090)(arg0, method_5103);

// 855 obf: bootstrap.buu.a9
const method_5104 = (
    arg0: { method_2128: (arg0: boolean) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759] === 1;
    arg0.method_2128(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3595(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rid._bbz
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5104) => boolean) & typeof method_5091)(arg0, method_5104);

// 855 obf: bootstrap.cbk._rao._bbz
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5104) => boolean) & typeof method_5090)(arg0, method_5104);

// 855 obf: bootstrap.buu.bH
const method_5105 = (arg0: { method_1855: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_1855() ? 1 : 0;
};

// 855 obf: bootstrap.cbk._sfs._bbz
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5105) => boolean) & typeof method_5091)(arg0, method_5105);

// 855 obf: bootstrap.cbk._sdp._bbz
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5105) => boolean) & typeof method_5090)(arg0, method_5105);

// 855 obf: bootstrap.buu.aI
const method_5106 = (
    arg0: { method_2137: (arg0: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2137(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3603(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rik._bbz
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5106) => boolean) & typeof method_5091)(arg0, method_5106);

// 855 obf: bootstrap.cbk._rau._bbz
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5106) => boolean) & typeof method_5090)(arg0, method_5106);

// 855 obf: bootstrap.buu.ab
const method_5107 = (arg0: { method_2139: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2139(255 - arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rim._bbz
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5107) => boolean) & typeof method_5091)(arg0, method_5107);

// 855 obf: bootstrap.cbk._ray._bbz
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5107) => boolean) & typeof method_5090)(arg0, method_5107);

// 855 obf: bootstrap.buu.a8
const method_5108 = (arg0: { method_2138: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2758[arg2.field_2759++] = 255 - arg0.method_2138();
};

// 855 obf: bootstrap.cbk._sgn._bbz
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5108) => boolean) & typeof method_5091)(arg0, method_5108);

// 855 obf: bootstrap.cbk._sei._bbz
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5108) => boolean) & typeof method_5090)(arg0, method_5108);

// 855 obf: bootstrap.buu.S
const method_5109 = (arg0: { method_2143: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_2761--;
        return;
    }
    arg0.method_2143(var1, arg2.field_2760[--arg2.field_2761]);
};

// 855 obf: bootstrap.cbk._rlj._bbz
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5109) => boolean) & typeof method_5091)(arg0, method_5109);

// 855 obf: bootstrap.cbk._rdy._bbz
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5109) => boolean) & typeof method_5090)(arg0, method_5109);

// 855 obf: bootstrap.cbk._shk._bbz
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: number[];
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whf
        field_2760: string[];
        // 855 obf: bootstrap._tv
        field_2761: number;
    }
) => {
    const var1 = method_5092(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2758[--arg0.field_2759] - 1;
    let var3 = (var1 as typeof var1 & { method_1296: (arg0: number) => unknown }).method_1296(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2760[arg0.field_2761++] = var3 as string;
};

// 855 obf: bootstrap.cbk._sff._bbz
ClientScriptOpCode._cc_getop.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.field_2758[--arg0.field_2759] - 1;
    let var3 = (var1 as { method_1247: () => { method_1296: (arg0: number) => unknown } }).method_1247().method_1296(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2760[arg0.field_2761++] = var3 as string;
};

// 855 obf: bootstrap.buu.a0
const method_5110 = (arg0: { method_2142: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2142(arg2.field_2760[--arg2.field_2761]);
};

// 855 obf: bootstrap.cbk._rlp._bbz
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5110) => boolean) & typeof method_5091)(arg0, method_5110);

// 855 obf: bootstrap.cbk._reg._bbz
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5110) => boolean) & typeof method_5090)(arg0, method_5110);

// 855 obf: bootstrap.buu.y
const method_5111 = (arg0: { method_1248: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_1248() === null) {
        arg2.field_2760[arg2.field_2761++] = '';
    } else {
        arg2.field_2760[arg2.field_2761++] = arg0.method_1248() as string;
    }
};

// 855 obf: bootstrap.cbk._shm._bbz
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean) & typeof method_5091)(arg0, method_5111);

// 855 obf: bootstrap.cbk._sfh._bbz
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean) & typeof method_5090)(arg0, method_5111);

// 855 obf: bootstrap.buu.bC
const method_5112 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties | undefined;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_2140();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_2141(var1);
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

// 855 obf: bootstrap.buu.ah
const method_5113 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties | undefined;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    const var1 = arg2.field_2758[arg2.field_2759] - 1;
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1039 ' + (var1 + 1));
    }
    method_5112(arg0, var1, var2, arg2);
};

// 855 obf: bootstrap.cbk._rly._bbz
ClientScriptOpCode._if_setopchar.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5113) => boolean) & typeof method_5091)(arg0, method_5113);

// 855 obf: bootstrap.cbk._reu._bbz
ClientScriptOpCode._cc_setopchar.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5113) => boolean) & typeof method_5090)(arg0, method_5113);

// 855 obf: bootstrap.buu.aW
const method_5114 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties | undefined;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2758[--arg2.field_2759];
    method_5112(arg0, var1, var2, arg2);
};

// 855 obf: bootstrap.cbk._rlz._bbz
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5114) => boolean) & typeof method_5091)(arg0, method_5114);

// 855 obf: bootstrap.cbk._rew._bbz
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5114) => boolean) & typeof method_5090)(arg0, method_5114);

// 855 obf: bootstrap.buu.am
const method_5115 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => unknown;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_2140();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_2141(var1 as ServerKeyProperties);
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

// 855 obf: bootstrap.buu.ac
const method_5116 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => unknown;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_2758[--arg3.field_2759] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1040 ' + (var1 + 1));
    }
    method_5115(arg0, var1, arg1, arg2, arg3);
};

// 855 obf: bootstrap.cbk._rmb._bbz
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = [arg0.field_2758[arg0.field_2759]];
    const var2 = [arg0.field_2758[arg0.field_2759 + 1]];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = field_6527.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    method_5116(
        var4 as {
            // 855 obf: bootstrap._hmu
            method_2140: () => unknown;

            // 855 obf: bootstrap._hmv
            method_2141: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 855 obf: bootstrap.cbk._rex._bbz
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1247: () => unknown }).method_1247();
    arg0.field_2759 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_2758[arg0.field_2759 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_2758[arg0.field_2759 + var5];
            var4[var5 / 2] = arg0.field_2758[arg0.field_2759 + var5 + 1];
        }
    }
    (method_5116 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_5116)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 855 obf: bootstrap.buu.n
const method_5117 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties | undefined;

        // 855 obf: bootstrap._hmv
        method_2141: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_2758[arg2.field_2759]];
    const var3 = [arg2.field_2758[arg2.field_2759 + 1]];
    method_5115(arg0, var1, var2, var3, arg2);
};

// 855 obf: bootstrap.cbk._rez._bbz
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5117) => boolean) & typeof method_5090)(arg0, method_5117);

// 855 obf: bootstrap.cbk._rmc._bbz
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5117) => boolean) & typeof method_5091)(arg0, method_5117);

// 855 obf: bootstrap.buu.ae
const method_5118 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4?: unknown
): void => {
    const var1 = arg0.method_2140();
    if (var1 === undefined) {
        throw new Error('1041 ');
    }
    const var2 = var1.getOpKeyRate();
    const var3 = var1.getOpKeyDelay();
    var2[arg1] = arg2;
    var3[arg1] = arg3;
};

// 855 obf: bootstrap.buu.D
const method_5119 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 3;
    const var1 = arg2.field_2758[arg2.field_2759] - 1;
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    const var3 = arg2.field_2758[arg2.field_2759 + 2];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1042 ' + (var1 + 1));
    }
    method_5118(arg0, var1, var2, var3, arg2);
};

// 855 obf: bootstrap.cbk._rme._bbz
ClientScriptOpCode._if_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5119) => boolean) & typeof method_5091)(arg0, method_5119);

// 855 obf: bootstrap.cbk._rfb._bbz
ClientScriptOpCode._cc_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5119) => boolean) & typeof method_5090)(arg0, method_5119);

// 855 obf: bootstrap.buu.bb
const method_5120 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2758[--arg2.field_2759];
    const var3 = arg2.field_2758[--arg2.field_2759];
    method_5118(arg0, var1, var2, var3, arg2);
};

// 855 obf: bootstrap.cbk._rfc._bbz
ClientScriptOpCode._cc_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5120) => boolean) & typeof method_5090)(arg0, method_5120);

// 855 obf: bootstrap.cbk._rmg._bbz
ClientScriptOpCode._if_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5120) => boolean) & typeof method_5091)(arg0, method_5120);

// 855 obf: bootstrap.buu.J
const method_5121 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_2140();
    if (var1 === undefined) {
        throw new Error('1043 ');
    }
    let var2 = var1.getOpKeyRepeatCycle();
    if (var2 === null) {
        var2 = new Int32Array(var1.getOpKey().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.setOpKeyRepeatCycle(var2);
};

// 855 obf: bootstrap.buu.aE
const method_5122 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 1;
    const var1 = arg2.field_2758[arg2.field_2759] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1044 ' + (var1 + 1));
    }
    method_5121(arg0, var1, arg2);
};

// 855 obf: bootstrap.cbk._rmi._bbz
ClientScriptOpCode._if_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5122) => boolean) & typeof method_5091)(arg0, method_5122);

// 855 obf: bootstrap.cbk._rfe._bbz
ClientScriptOpCode._cc_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5122) => boolean) & typeof method_5090)(arg0, method_5122);

// 855 obf: bootstrap.buu.aY
const method_5123 = (
    arg0: {
        // 855 obf: bootstrap._hmu
        method_2140: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_5121(arg0, var1, arg2);
};

// 855 obf: bootstrap.cbk._rfi._bbz
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5123) => boolean) & typeof method_5090)(arg0, method_5123);

// 855 obf: bootstrap.cbk._rmk._bbz
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5123) => boolean) & typeof method_5091)(arg0, method_5123);

// 855 obf: bootstrap.buu.t
const method_5124 = (arg0: { method_2144: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2144();
};

// 855 obf: bootstrap.cbk._rls._bbz
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5124) => boolean) & typeof method_5091)(arg0, method_5124);

// 855 obf: bootstrap.cbk._rek._bbz
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5124) => boolean) & typeof method_5090)(arg0, method_5124);

// 855 obf: bootstrap.buu.Z
const method_5125 = (arg0: { method_2136: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2136(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._rih._bbz
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5125) => boolean) & typeof method_5091)(arg0, method_5125);

// 855 obf: bootstrap.cbk._rar._bbz
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5125) => boolean) & typeof method_5090)(arg0, method_5125);

// 855 obf: bootstrap.buu.aG
const method_5126 = (arg0: { method_2147: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_2147(var2 - 1, var1);
    }
};

// 855 obf: bootstrap.cbk._rlu._bbz
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5126) => boolean) & typeof method_5091)(arg0, method_5126);

// 855 obf: bootstrap.cbk._reo._bbz
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5126) => boolean) & typeof method_5090)(arg0, method_5126);

// 855 obf: bootstrap.buu.h
const method_5127 = (arg0: { method_2145: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2145(arg2.field_2760[--arg2.field_2761]);
};

// 855 obf: bootstrap.cbk._rlw._bbz
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5127) => boolean) & typeof method_5091)(arg0, method_5127);

// 855 obf: bootstrap.cbk._rep._bbz
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5127) => boolean) & typeof method_5090)(arg0, method_5127);

// 855 obf: bootstrap.buu.ap
const method_5128 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    arg4.field_2759 -= 2;
    const var1 = arg4.field_2758[arg4.field_2759];
    const var2 = arg4.field_2758[arg4.field_2759 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3599(false, arg0.method_1293());
        field_6529.method_3600(false, arg0.method_1293());
        field_6529.method_3601(false, arg0.method_1293());
    }
    if (var1 === -1) {
        if (arg0.method_1145() === ComponentType.field_1621) {
            arg0.method_2848(ComponentModelType.field_1621);
            arg0.method_2849(-1);
        }
        arg0.method_2240(-1);
        return;
    }
    const var3 = field_6526.method_1317(Js5ConfigGroup_.field_340.field_330, var1);
    if (var3 === null) {
        arg4.field_2759 += 2;
        return true;
    }
    arg0.method_2240(var1);
    arg0.method_2242(var2);
    if (arg0.method_1145() === ComponentType.field_1621) {
        arg0.method_2246(arg2);
        arg0.method_2853((var3 as typeof var3 & { method_2283: () => unknown }).method_2283());
        arg0.method_2882((var3 as typeof var3 & { method_2284: () => unknown }).method_2284());
        arg0.method_2856((var3 as typeof var3 & { method_2282: () => unknown }).method_2282());
        if (arg0.method_2859() > 0) {
            arg0.method_2856((arg0.method_2855() * 32) / arg0.method_2859());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2856((arg0.method_2855() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_1145() === ComponentType.field_1620) {
        arg0.method_2246(arg2);
        arg0.method_2243(arg3);
    }
};

// 855 obf: bootstrap.buu.b
const method_5129 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, false, ObjCountMode.field_2336, arg2);
};

// 855 obf: bootstrap.cbk._rkl._bbz
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5129) => boolean) & typeof method_5091)(arg0, method_5129);

// 855 obf: bootstrap.cbk._rdd._bbz
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5129) => boolean) & typeof method_5090)(arg0, method_5129);

// 855 obf: bootstrap.buu.aL
const method_5130 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, false, ObjCountMode.field_2334, arg2);
};

// 855 obf: bootstrap.cbk._rks._bbz
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5130) => boolean) & typeof method_5091)(arg0, method_5130);

// 855 obf: bootstrap.cbk._rdj._bbz
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5130) => boolean) & typeof method_5090)(arg0, method_5130);

// 855 obf: bootstrap.buu.u
const method_5131 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, false, ObjCountMode.field_2335, arg2);
};

// 855 obf: bootstrap.cbk._rlf._bbz
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean) & typeof method_5091)(arg0, method_5131);

// 855 obf: bootstrap.cbk._rdv._bbz
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean) & typeof method_5090)(arg0, method_5131);

// 855 obf: bootstrap.buu.ax
const method_5132 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, true, ObjCountMode.field_2336, arg2);
};

// 855 obf: bootstrap.cbk._rla._bbz
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5132) => boolean) & typeof method_5091)(arg0, method_5132);

// 855 obf: bootstrap.cbk._rdq._bbz
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5132) => boolean) & typeof method_5090)(arg0, method_5132);

// 855 obf: bootstrap.buu.O
const method_5133 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, true, ObjCountMode.field_2334, arg2);
};

// 855 obf: bootstrap.cbk._rlc._bbz
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5133) => boolean) & typeof method_5091)(arg0, method_5133);

// 855 obf: bootstrap.cbk._rdr._bbz
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5133) => boolean) & typeof method_5090)(arg0, method_5133);

// 855 obf: bootstrap.buu.i
const method_5134 = (
    arg0: {
        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;

        // 855 obf: bootstrap._xs
        method_1145: () => number;

        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._kdo
        method_2240: (arg0: number) => void;

        // 855 obf: bootstrap._kdr
        method_2242: (arg0: number) => void;

        // 855 obf: bootstrap._kdy
        method_2246: (arg0: boolean) => void;

        // 855 obf: bootstrap._vuo
        method_2853: (arg0: unknown) => void;

        // 855 obf: bootstrap._vwe
        method_2882: (arg0: unknown) => void;

        // 855 obf: bootstrap._vus
        method_2856: (arg0: unknown) => void;

        // 855 obf: bootstrap._vux
        method_2859: () => number;

        // 855 obf: bootstrap._vuq
        method_2855: () => number;

        // 855 obf: bootstrap._hle
        getDataWidth: () => number;

        // 855 obf: bootstrap._kdt
        method_2243: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: number[];
    }
) => {
    return method_5128(arg0, arg1, true, ObjCountMode.field_2335, arg2);
};

// 855 obf: bootstrap.cbk._rlh._bbz
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5134) => boolean) & typeof method_5091)(arg0, method_5134);

// 855 obf: bootstrap.cbk._rdx._bbz
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5134) => boolean) & typeof method_5090)(arg0, method_5134);

// 855 obf: bootstrap.buu.I
const method_5135 = (arg0: { method_2150: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_2759 -= 2;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_2150(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_6527.method_2781(var1, var2);
        if (var3 === null) {
            arg2.field_2759 += 2;
            return true;
        } else {
            arg0.method_2150(var3);
        }
    } else {
        const var4: unknown = field_6527.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_2759 += 2;
            return true;
        } else {
            arg0.method_2150(var4);
        }
    }
};

// 855 obf: bootstrap.cbk._rlk._bbz
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5135) => boolean) & typeof method_5091)(arg0, method_5135);

// 855 obf: bootstrap.cbk._rdz._bbz
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5135) => boolean) & typeof method_5090)(arg0, method_5135);

// 855 obf: bootstrap.buu.bD
const method_5136 = (arg0: { method_2156: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    if (var1 !== DragRenderBehaviour.field_2365 && var1 !== DragRenderBehaviour.field_2366 && var1 !== DragRenderBehaviour.field_2367 && var1 !== DragRenderBehaviour.field_2368) {
        return;
    }
    arg0.method_2156(var1);
};

// 855 obf: bootstrap.cbk._rll._bbz
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5136) => boolean) & typeof method_5091)(arg0, method_5136);

// 855 obf: bootstrap.cbk._reb._bbz
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5136) => boolean) & typeof method_5090)(arg0, method_5136);

// 855 obf: bootstrap.buu.R
const method_5137 = (arg0: { method_2152: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2152(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rlm._bbz
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5137) => boolean) & typeof method_5091)(arg0, method_5137);

// 855 obf: bootstrap.cbk._red._bbz
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5137) => boolean) & typeof method_5090)(arg0, method_5137);

// 855 obf: bootstrap.buu.ay
const method_5138 = (arg0: { method_2154: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2154(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rlo._bbz
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5138) => boolean) & typeof method_5091)(arg0, method_5138);

// 855 obf: bootstrap.cbk._ree._bbz
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5138) => boolean) & typeof method_5090)(arg0, method_5138);

// 855 obf: bootstrap.buu.z
const method_5139 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2759 -= 2;
    const var1 = arg2.field_2758[arg2.field_2759];
    const var2 = arg2.field_2758[arg2.field_2759 + 1];
    field_6528.method_3345(arg0, var1, var2, arg1);
};

// 855 obf: bootstrap.cbk._rpt._bbz
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5139) => boolean) & typeof method_5091)(arg0, method_5139);

// 855 obf: bootstrap.cbk._rpu._bbz
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5139) => boolean) & typeof method_5090)(arg0, method_5139);

// 855 obf: bootstrap.buu.aZ
const method_5140 = (
    arg0: { method_2134: (arg0: number) => void; method_2132: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_2134(arg2.field_2758[--arg2.field_2759]);
    arg0.method_2132(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rlt._bbz
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5140) => boolean) & typeof method_5091)(arg0, method_5140);

// 855 obf: bootstrap.cbk._rem._bbz
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5140) => boolean) & typeof method_5090)(arg0, method_5140);

// 855 obf: bootstrap.buu.k
const method_5141 = (arg0: { method_2148: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2148(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rlx._bbz
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5141) => boolean) & typeof method_5091)(arg0, method_5141);

// 855 obf: bootstrap.cbk._rer._bbz
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5141) => boolean) & typeof method_5090)(arg0, method_5141);

// 855 obf: bootstrap.cbk._shj._bbz
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = method_5092(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2758[arg0.field_2759++] = field_6528.method_1292(var1).method_2101() as number;
    }
};

// 855 obf: bootstrap.cbk._sfd._bbz
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2758[arg0.field_2759++] = field_6528
        .method_1292((var1 as { method_1247: () => unknown }).method_1247())
        .method_2101() as number;
};

// 855 obf: bootstrap.buu.aq
const method_5142 = (arg0: { method_2158: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2158(arg2.field_2760[--arg2.field_2761]);
};

// 855 obf: bootstrap.cbk._rlr._bbz
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5142) => boolean) & typeof method_5091)(arg0, method_5142);

// 855 obf: bootstrap.cbk._rei._bbz
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5142) => boolean) & typeof method_5090)(arg0, method_5142);

// 855 obf: bootstrap.buu.aw
const method_5143 = (
    arg0: { method_2828: (arg0: number) => void; method_2830: (arg0: number) => void; method_1145: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    arg0.method_2828(arg2.field_2758[arg2.field_2759]);
    arg0.method_2830(arg2.field_2758[arg2.field_2759 + 1]);
    if (arg0.method_1145() === ComponentType.field_1617) {
        field_6528.method_3338(arg0, false);
    }
};

// 855 obf: bootstrap.cbk._rjs._bbz
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean) & typeof method_5091)(arg0, method_5143);

// 855 obf: bootstrap.cbk._rch._bbz
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean) & typeof method_5090)(arg0, method_5143);

// 855 obf: bootstrap.buu.a4
const method_5144 = (
    arg0: { method_2827: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2827();
};

// 855 obf: bootstrap.cbk._sge._bbz
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean) & typeof method_5091)(arg0, method_5144);

// 855 obf: bootstrap.cbk._sea._bbz
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean) & typeof method_5090)(arg0, method_5144);

// 855 obf: bootstrap.buu.aH
const method_5145 = (
    arg0: { method_2829: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2829();
};

// 855 obf: bootstrap.cbk._sgf._bbz
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5145) => boolean) & typeof method_5091)(arg0, method_5145);

// 855 obf: bootstrap.cbk._seb._bbz
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5145) => boolean) & typeof method_5090)(arg0, method_5145);

// 855 obf: bootstrap.buu.bf
const method_5146 = (
    arg0: {
        method_2825: (arg0: number) => void;
        method_2173: () => number;
        method_2827: () => number;
        getCurrentWidth: () => number;
        method_2826: (arg0: number) => void;
        method_2174: () => number;
        method_2829: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    arg0.method_2825(arg2.field_2758[arg2.field_2759]);
    if (arg0.method_2173() > arg0.method_2827() - arg0.getCurrentWidth()) {
        arg0.method_2825(arg0.method_2827() - arg0.getCurrentWidth());
    }
    if (arg0.method_2173() < 0) {
        arg0.method_2825(0);
    }
    arg0.method_2826(arg2.field_2758[arg2.field_2759 + 1]);
    if (arg0.method_2174() > arg0.method_2829() - arg0.getCurrentHeight()) {
        arg0.method_2826(arg0.method_2829() - arg0.getCurrentHeight());
    }
    if (arg0.method_2174() < 0) {
        arg0.method_2826(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3593(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rii._bbz
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5146) => boolean) & typeof method_5091)(arg0, method_5146);

// 855 obf: bootstrap.cbk._rat._bbz
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5146) => boolean) & typeof method_5090)(arg0, method_5146);

// 855 obf: bootstrap.buu.bA
const method_5147 = (
    arg0: { method_597: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_597();
};

// 855 obf: bootstrap.cbk._sfy._bbz
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5147) => boolean) & typeof method_5091)(arg0, method_5147);

// 855 obf: bootstrap.cbk._sdu._bbz
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5147) => boolean) & typeof method_5090)(arg0, method_5147);

// 855 obf: bootstrap.buu.Q
const method_5148 = (
    arg0: { method_2173: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2173();
};

// 855 obf: bootstrap.cbk._sga._bbz
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5148) => boolean) & typeof method_5091)(arg0, method_5148);

// 855 obf: bootstrap.cbk._sdw._bbz
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5148) => boolean) & typeof method_5090)(arg0, method_5148);

// 855 obf: bootstrap.buu.P
const method_5149 = (
    arg0: { method_2174: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2174();
};

// 855 obf: bootstrap.cbk._sgc._bbz
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5149) => boolean) & typeof method_5091)(arg0, method_5149);

// 855 obf: bootstrap.cbk._sdx._bbz
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5149) => boolean) & typeof method_5090)(arg0, method_5149);

// 855 obf: bootstrap.cbk._tfc._bbz
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = field_6528.method_3309();
};

// 855 obf: bootstrap.cbk._sbr._bbz
ClientScriptOpCode._if_debug_button1.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 1, '');
};

// 855 obf: bootstrap.cbk._sbs._bbz
ClientScriptOpCode._if_debug_button2.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 2, '');
};

// 855 obf: bootstrap.cbk._sbt._bbz
ClientScriptOpCode._if_debug_button3.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 3, '');
};

// 855 obf: bootstrap.cbk._sbu._bbz
ClientScriptOpCode._if_debug_button4.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 4, '');
};

// 855 obf: bootstrap.cbk._sbv._bbz
ClientScriptOpCode._if_debug_button5.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 5, '');
};

// 855 obf: bootstrap.cbk._sbx._bbz
ClientScriptOpCode._if_debug_button6.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 6, '');
};

// 855 obf: bootstrap.cbk._sbz._bbz
ClientScriptOpCode._if_debug_button7.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 7, '');
};

// 855 obf: bootstrap.cbk._scb._bbz
ClientScriptOpCode._if_debug_button8.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 8, '');
};

// 855 obf: bootstrap.cbk._scd._bbz
ClientScriptOpCode._if_debug_button9.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 9, '');
};

// 855 obf: bootstrap.cbk._scf._bbz
ClientScriptOpCode._if_debug_button10.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1247(var1, var2);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    field_6525.method_1254(var3, var1, var2, 10, '');
};

// 855 obf: bootstrap.cbk._tfk._bbz
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6527.method_1305(var1, false);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var2 as typeof var2 & { method_2777: () => { length: number } }).method_2777().length;
};

// 855 obf: bootstrap.cbk._tfm._bbz
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1305(var1, false);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2777: () => { method_357: () => unknown }[] }).method_2777()[var2].method_357();
    if (var4 === undefined) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = var4 as string;
    }
};

// 855 obf: bootstrap.cbk._tfo._bbz
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 2;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = field_6527.method_1305(var1, false);
    if (var3 === null) {
        arg0.field_2759 += 2;
        return true;
    }
    arg0.field_2758[arg0.field_2759++] = (var3 as typeof var3 & { method_2777: () => { method_2111: () => number }[] })
        .method_2777()
        [var2].method_2111();
};

// 855 obf: bootstrap.cbk._tfe._bbz
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_6528.method_3311() as { length: number }).length;
    if (field_6528.method_3309() !== -1) {
        var1++;
    }
    arg0.field_2758[arg0.field_2759++] = var1;
};

// 855 obf: bootstrap.cbk._tfg._bbz
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_2758[--arg0.field_2759];
    if (field_6528.method_3309() !== -1) {
        if (var2 === 0) {
            arg0.field_2758[arg0.field_2759++] = field_6525.method_3309();
            return;
        }
        var2--;
    }
    const var3 = field_6528.method_3311();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_2758[arg0.field_2759++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 855 obf: bootstrap.cbk._tfi._bbz
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2758[--arg0.field_2759];
    const var2 = field_6527.method_1305(var1, false);
    if (var2 === null) {
        arg0.field_2759++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_357: () => unknown } })
        .getBaseComponent(0)
        .method_357();
    if (var3 === undefined) {
        arg0.field_2760[arg0.field_2761++] = '';
    } else {
        arg0.field_2760[arg0.field_2761++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 855 obf: bootstrap.cbk._sch._bbz
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = field_6527.method_1247((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    field_6528.method_1249();
    field_6528.method_1250(var4);
};

// 855 obf: bootstrap.buu.s
const method_5150 = (
    arg0: { method_2172: (arg0: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2172(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3596(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._riq._bbz
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5150) => boolean) & typeof method_5091)(arg0, method_5150);

// 855 obf: bootstrap.cbk._rbc._bbz
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5150) => boolean) & typeof method_5090)(arg0, method_5150);

// 855 obf: bootstrap.buu.a1
const method_5151 = (
    arg0: { method_2224: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2224();
};

// 855 obf: bootstrap.cbk._sgt._bbz
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5151) => boolean) & typeof method_5091)(arg0, method_5151);

// 855 obf: bootstrap.cbk._sem._bbz
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5151) => boolean) & typeof method_5090)(arg0, method_5151);

// 855 obf: bootstrap.buu.aM
const method_5152 = (arg0: { method_2232: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2232(var1);
};

// 855 obf: bootstrap.cbk._rjn._bbz
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5152) => boolean) & typeof method_5091)(arg0, method_5152);

// 855 obf: bootstrap.cbk._rcc._bbz
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5152) => boolean) & typeof method_5090)(arg0, method_5152);

// 855 obf: bootstrap.buu.by
const method_5153 = (arg0: { method_2226: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2226(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rir._bbz
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5153) => boolean) & typeof method_5091)(arg0, method_5153);

// 855 obf: bootstrap.cbk._rbe._bbz
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5153) => boolean) & typeof method_5090)(arg0, method_5153);

// 855 obf: bootstrap.buu.aA
const method_5154 = (
    arg0: { method_2225: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2225();
};

// 855 obf: bootstrap.cbk._sgu._bbz
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5154) => boolean) & typeof method_5091)(arg0, method_5154);

// 855 obf: bootstrap.cbk._sep._bbz
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5154) => boolean) & typeof method_5090)(arg0, method_5154);

// 855 obf: bootstrap.buu.j
const method_5155 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2848(ComponentModelType.field_1621);
    arg0.method_2849(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rit._bbz
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5155) => boolean) & typeof method_5091)(arg0, method_5155);

// 855 obf: bootstrap.cbk._rbh._bbz
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5155) => boolean) & typeof method_5090)(arg0, method_5155);

// 855 obf: bootstrap.buu.al
const method_5156 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_743() === 1 ? arg0.method_2850() : -1;
};

// 855 obf: bootstrap.cbk._sgv._bbz
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5156) => boolean) & typeof method_5091)(arg0, method_5156);

// 855 obf: bootstrap.cbk._ser._bbz
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5156) => boolean) & typeof method_5090)(arg0, method_5156);

// 855 obf: bootstrap.buu.U
const method_5157 = (
    arg0: {
        // 855 obf: bootstrap._muc
        method_3214: () => number;
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_3214();
};

// 855 obf: bootstrap.cbk._sgw._bbz
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5157) => boolean) & typeof method_5091)(arg0, method_5157);

// 855 obf: bootstrap.cbk._seu._bbz
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5157) => boolean) & typeof method_5090)(arg0, method_5157);

// 855 obf: bootstrap.buu.G
const method_5158 = (
    arg0: { method_2264: () => unknown; method_2265: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
) => {
    const var1 = arg0.method_2264();
    const var2 = arg0.method_2265();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_2758[arg2.field_2759++] = var1;
    arg2.field_2758[arg2.field_2759++] = var2;
};

// 855 obf: bootstrap.cbk._sew._bbz
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5158) => boolean) & typeof method_5090)(arg0, method_5158);

// 855 obf: bootstrap.cbk._sgx._bbz
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5158) => boolean) & typeof method_5091)(arg0, method_5158);

// 855 obf: bootstrap.buu.F
const method_5159 = (arg0: { method_2234: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2234(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._rjo._bbz
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5159) => boolean) & typeof method_5091)(arg0, method_5159);

// 855 obf: bootstrap.cbk._rce._bbz
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5159) => boolean) & typeof method_5090)(arg0, method_5159);

// 855 obf: bootstrap.buu.a6
const method_5160 = (arg0: { method_2236: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2236(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._rjq._bbz
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5160) => boolean) & typeof method_5091)(arg0, method_5160);

// 855 obf: bootstrap.cbk._rcg._bbz
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5160) => boolean) & typeof method_5090)(arg0, method_5160);

// 855 obf: bootstrap.buu.aS
const method_5161 = (arg0: { method_2228: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2228(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._ris._bbz
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5161) => boolean) & typeof method_5091)(arg0, method_5161);

// 855 obf: bootstrap.cbk._rbf._bbz
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5161) => boolean) & typeof method_5090)(arg0, method_5161);

// 855 obf: bootstrap.buu.E
const method_5162 = (
    arg0: { method_3228: (arg0: boolean) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3228(arg2.field_2758[--arg2.field_2759] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3607(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rjl._bbz
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5162) => boolean) & typeof method_5091)(arg0, method_5162);

// 855 obf: bootstrap.cbk._rbz._bbz
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5162) => boolean) & typeof method_5090)(arg0, method_5162);

// 855 obf: bootstrap.buu.aQ
const method_5163 = (arg0: { method_2229: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2229(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rjm._bbz
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5163) => boolean) & typeof method_5091)(arg0, method_5163);

// 855 obf: bootstrap.cbk._rca._bbz
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5163) => boolean) & typeof method_5090)(arg0, method_5163);

// 855 obf: bootstrap.buu.af
const method_5164 = (arg0: { method_2237: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2237(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._rjt._bbz
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5164) => boolean) & typeof method_5091)(arg0, method_5164);

// 855 obf: bootstrap.cbk._rci._bbz
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5164) => boolean) & typeof method_5090)(arg0, method_5164);

// 855 obf: bootstrap.buu.W
const method_5165 = (
    arg0: { method_2239: (arg0: boolean) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2239(arg2.field_2758[--arg2.field_2759] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3606(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rkk._bbz
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5165) => boolean) & typeof method_5091)(arg0, method_5165);

// 855 obf: bootstrap.cbk._rdb._bbz
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5165) => boolean) & typeof method_5090)(arg0, method_5165);

// 855 obf: bootstrap.buu.bE
const method_5166 = (
    arg0: { method_2170: (arg0: unknown) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2760[--arg2.field_2761];
    arg0.method_2170(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3594(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rje._bbz
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5166) => boolean) & typeof method_5091)(arg0, method_5166);

// 855 obf: bootstrap.cbk._rbs._bbz
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5166) => boolean) & typeof method_5090)(arg0, method_5166);

// 855 obf: bootstrap.buu.o
const method_5167 = (
    arg0: { method_2171: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._whf
        field_2760: unknown[];
        // 855 obf: bootstrap._tv
        field_2761: number;
    }
): void => {
    arg2.field_2760[arg2.field_2761++] = arg0.method_2171();
};

// 855 obf: bootstrap.cbk._sgd._bbz
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5167) => boolean) & typeof method_5091)(arg0, method_5167);

// 855 obf: bootstrap.cbk._sdz._bbz
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5167) => boolean) & typeof method_5090)(arg0, method_5167);

// 855 obf: bootstrap.buu.aU
const method_5168 = (
    arg0: { method_3215: (arg0: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3215(arg2.field_2758[--arg2.field_2759]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3602(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rjg._bbz
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5168) => boolean) & typeof method_5091)(arg0, method_5168);

// 855 obf: bootstrap.cbk._rbu._bbz
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5168) => boolean) & typeof method_5090)(arg0, method_5168);

// 855 obf: bootstrap.buu.av
const method_5169 = (
    arg0: {
        // 855 obf: bootstrap._muc
        method_3214: () => number;
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_3214();
};

// 855 obf: bootstrap.cbk._sgz._bbz
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5169) => boolean) & typeof method_5091)(arg0, method_5169);

// 855 obf: bootstrap.cbk._sey._bbz
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5169) => boolean) & typeof method_5090)(arg0, method_5169);

// 855 obf: bootstrap.buu.aK
const method_5170 = (
    arg0: { method_3221: (arg0: number) => void; method_3223: (arg0: number) => void; method_3219: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 3;
    arg0.method_3221(arg2.field_2758[arg2.field_2759]);
    arg0.method_3223(arg2.field_2758[arg2.field_2759 + 1]);
    arg0.method_3219(arg2.field_2758[arg2.field_2759 + 2]);
};

// 855 obf: bootstrap.cbk._rji._bbz
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5170) => boolean) & typeof method_5091)(arg0, method_5170);

// 855 obf: bootstrap.cbk._rbw._bbz
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5170) => boolean) & typeof method_5090)(arg0, method_5170);

// 855 obf: bootstrap.buu.v
const method_5171 = (arg0: { method_3225: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3225(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._rjj._bbz
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5171) => boolean) & typeof method_5091)(arg0, method_5171);

// 855 obf: bootstrap.cbk._rby._bbz
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5171) => boolean) & typeof method_5090)(arg0, method_5171);

// 855 obf: bootstrap.buu.Y
const method_5172 = (
    arg0: { method_3214: () => number; method_2171: () => string; getCurrentWidth: () => number; method_3218: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759];
    const var3 = arg0.method_3214();
    const var4 = field_6530.method_1200(var3);
    if (var4 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_1197 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_1323: { method_491: () => unknown; method_204: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_1197
    )(
        arg0.method_2171(),
        arg0.getCurrentWidth(),
        arg0.method_3218(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_1324 as {
                field_1325: { field_330: number };
                field_1326: { field_330: number };
                field_1327: { field_330: number };
                field_1328: { field_330: number };
                field_1329: { field_330: number };
                field_1330: { field_330: number };
                otherLevel: { field_330: number };
                method_328: { field_330: number };
                field_1331: { field_330: number };
                field_1332: { field_330: number };
                field_1333: { field_330: number };
                field_1334: { field_330: number };
            } & { modicon: { field_1323: { method_491: () => unknown; method_204: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2758[arg2.field_2759++] = var5;
};

// 855 obf: bootstrap.cbk._sho._bbz
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5172) => boolean) & typeof method_5091)(arg0, method_5172);

// 855 obf: bootstrap.cbk._sfj._bbz
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5172) => boolean) & typeof method_5090)(arg0, method_5172);

// 855 obf: bootstrap.buu.bF
const method_5173 = (
    arg0: { method_3214: () => number; method_2171: () => string; getCurrentWidth: () => number; method_3218: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg0.method_3214();
    const var3 = field_6530.method_1200(var2);
    if (var3 === null) {
        arg2.field_2759++;
        return true;
    }
    const var4 = (
        FontRenderer.method_1196 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_1177: () => { method_1178: () => unknown; method_1183: () => unknown } },
            arg4: number,
            arg5: { field_1323: { method_491: () => unknown; method_204: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_1196
    )(
        arg0.method_2171(),
        arg0.getCurrentWidth(),
        arg0.method_3218(),
        var3 as { method_1177: () => { method_1178: () => unknown; method_1183: () => unknown } },
        var1,
        (
            HardCodedSprites.field_1324 as {
                field_1325: { field_330: number };
                field_1326: { field_330: number };
                field_1327: { field_330: number };
                field_1328: { field_330: number };
                field_1329: { field_330: number };
                field_1330: { field_330: number };
                otherLevel: { field_330: number };
                method_328: { field_330: number };
                field_1331: { field_330: number };
                field_1332: { field_330: number };
                field_1333: { field_330: number };
                field_1334: { field_330: number };
            } & { modicon: { field_1323: { method_491: () => unknown; method_204: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2758[arg2.field_2759++] = var4![0];
    arg2.field_2758[arg2.field_2759++] = var4![1];
};

// 855 obf: bootstrap.cbk._shq._bbz
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5173) => boolean) & typeof method_5091)(arg0, method_5173);

// 855 obf: bootstrap.cbk._sfl._bbz
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5173) => boolean) & typeof method_5090)(arg0, method_5173);

// 855 obf: bootstrap.buu.ak
const method_5174 = (arg0: { method_3246: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3246(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._ril._bbz
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5174) => boolean) & typeof method_5091)(arg0, method_5174);

// 855 obf: bootstrap.cbk._raw._bbz
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5174) => boolean) & typeof method_5090)(arg0, method_5174);

// 855 obf: bootstrap.buu.au
const method_5175 = (arg0: { method_3234: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_3234(var1 === 1);
};

// 855 obf: bootstrap.cbk._rjw._bbz
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5175) => boolean) & typeof method_5091)(arg0, method_5175);

// 855 obf: bootstrap.cbk._rcl._bbz
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5175) => boolean) & typeof method_5090)(arg0, method_5175);

// 855 obf: bootstrap.buu.aJ
const method_5176 = (arg0: { method_3232: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3232(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rio._bbz
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5176) => boolean) & typeof method_5091)(arg0, method_5176);

// 855 obf: bootstrap.cbk._rba._bbz
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5176) => boolean) & typeof method_5090)(arg0, method_5176);

// 855 obf: bootstrap.buu.N
const method_5177 = (arg0: { method_3227: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3227(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rka._bbz
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5177) => boolean) & typeof method_5091)(arg0, method_5177);

// 855 obf: bootstrap.cbk._rco._bbz
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5177) => boolean) & typeof method_5090)(arg0, method_5177);

// 855 obf: bootstrap.buu.br
const method_5178 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_1145: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_2758[arg2.field_2759]);
    arg0.setsetAspectRatioHeight(arg2.field_2758[arg2.field_2759 + 1]);
    field_6528.method_3339(arg0, arg1);
    if (arg0.method_1145() === ComponentType.field_1617) {
        field_6528.method_3338(arg0, false);
    }
};

// 855 obf: bootstrap.cbk._rif._bbz
ClientScriptOpCode._if_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5178) => boolean) & typeof method_5091)(arg0, method_5178);

// 855 obf: bootstrap.cbk._rap._bbz
ClientScriptOpCode._cc_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5178) => boolean) & typeof method_5090)(arg0, method_5178);

// 855 obf: bootstrap.buu.an
const method_5179 = (arg0: { method_2857: () => unknown[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2759 -= 2;
    const var1 = arg0.method_2857();
    var1[0] = arg2.field_2758[arg2.field_2759];
    var1[1] = arg2.field_2758[arg2.field_2759 + 1];
};

// 855 obf: bootstrap.cbk._rjy._bbz
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5179) => boolean) & typeof method_5091)(arg0, method_5179);

// 855 obf: bootstrap.cbk._rcm._bbz
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5179) => boolean) & typeof method_5090)(arg0, method_5179);

// 855 obf: bootstrap.buu.a3
const method_5180 = (arg0: { method_2864: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2864(arg2.field_2758[--arg2.field_2759] === 1);
};

// 855 obf: bootstrap.cbk._riy._bbz
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5180) => boolean) & typeof method_5091)(arg0, method_5180);

// 855 obf: bootstrap.cbk._rbm._bbz
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5180) => boolean) & typeof method_5090)(arg0, method_5180);

// 855 obf: bootstrap.buu.A
const method_5181 = (
    arg0: {
        method_2869: (arg0: number) => void;
        method_2871: (arg0: number) => void;
        method_2873: (arg0: number) => void;
        method_2875: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 4;
    arg0.method_2869(arg2.field_2758[arg2.field_2759]);
    arg0.method_2871(arg2.field_2758[arg2.field_2759 + 1]);
    arg0.method_2873(arg2.field_2758[arg2.field_2759 + 2]);
    arg0.method_2875(arg2.field_2758[arg2.field_2759 + 3]);
};

// 855 obf: bootstrap.cbk._riz._bbz
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5181) => boolean) & typeof method_5091)(arg0, method_5181);

// 855 obf: bootstrap.cbk._rbn._bbz
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5181) => boolean) & typeof method_5090)(arg0, method_5181);

// 855 obf: bootstrap.buu.a
const method_5182 = (
    arg0: { method_2856: (arg0: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2856(arg2.field_2758[--arg2.field_2759]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3600(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rju._bbz
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5182) => boolean) & typeof method_5091)(arg0, method_5182);

// 855 obf: bootstrap.cbk._rck._bbz
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5182) => boolean) & typeof method_5090)(arg0, method_5182);

// 855 obf: bootstrap.buu.T
const method_5183 = (
    arg0: { method_2879: (arg0: number) => void; getStaticID: () => number; method_1293: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    arg0.method_2879(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3598(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rix._bbz
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5183) => boolean) & typeof method_5091)(arg0, method_5183);

// 855 obf: bootstrap.cbk._rbl._bbz
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5183) => boolean) & typeof method_5090)(arg0, method_5183);

// 855 obf: bootstrap.buu.ao
const method_5184 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: unknown) => void;

        // 855 obf: bootstrap._vul
        method_2851: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2848(ComponentModelType.field_3093);
    const var1 = field_6525.method_1149();
    if (var1 !== undefined) {
        arg0.method_2849(var1.method_1153());
    } else {
        arg0.method_2849(0);
    }
    arg0.method_2851(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rle._bbz
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5184) => boolean) & typeof method_5091)(arg0, method_5184);

// 855 obf: bootstrap.cbk._rdt._bbz
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5184) => boolean) & typeof method_5090)(arg0, method_5184);

// 855 obf: bootstrap.cbk._sln._bbz
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg0.field_2758[arg0.field_2759++] = field_6525.method_1149().method_1153() as number;
};

// 855 obf: bootstrap.buu.M
const method_5185 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: unknown) => void;

        // 855 obf: bootstrap._vul
        method_2851: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2848(ComponentModelType.field_3092);
    const var1 = field_6525.method_1149();
    if (var1 !== undefined) {
        arg0.method_2849(var1.method_1153());
    } else {
        arg0.method_2849(0);
    }
    arg0.method_2851(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rko._bbz
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5185) => boolean) & typeof method_5091)(arg0, method_5185);

// 855 obf: bootstrap.cbk._rdf._bbz
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5185) => boolean) & typeof method_5090)(arg0, method_5185);

// 855 obf: bootstrap.buu.at
const method_5186 = (
    arg0: {
        method_2881: () => unknown[];
        method_2854: () => unknown[];
        method_2856: (arg0: number) => void;
        getStaticID: () => number;
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2759 -= 6;
    const var1 = arg0.method_2881();
    var1[0] = arg2.field_2758[arg2.field_2759];
    var1[1] = arg2.field_2758[arg2.field_2759 + 1];
    const var2 = arg0.method_2854();
    var2[0] = arg2.field_2758[arg2.field_2759 + 2];
    var2[1] = arg2.field_2758[arg2.field_2759 + 3];
    var2[2] = arg2.field_2758[arg2.field_2759 + 4];
    arg0.method_2856(arg2.field_2758[arg2.field_2759 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3600(false, arg0.method_1293());
        field_6529.method_3601(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._riv._bbz
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5186) => boolean) & typeof method_5091)(arg0, method_5186);

// 855 obf: bootstrap.cbk._rbj._bbz
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5186) => boolean) & typeof method_5090)(arg0, method_5186);

// 855 obf: bootstrap.buu.C
const method_5187 = (
    arg0: { method_2855: () => unknown },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    arg2.field_2758[arg2.field_2759++] = arg0.method_2855();
};

// 855 obf: bootstrap.cbk._sgh._bbz
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5187) => boolean) & typeof method_5091)(arg0, method_5187);

// 855 obf: bootstrap.cbk._sec._bbz
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5187) => boolean) & typeof method_5090)(arg0, method_5187);

// 855 obf: bootstrap.buu.ar
const method_5188 = (
    arg0: {
        // 855 obf: bootstrap._vup
        method_2854: () => unknown[];
    },
    arg1: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2854();
    arg1.field_2758[arg1.field_2759++] = var1[arg2];
};

// 855 obf: bootstrap.buu.g
const method_5189 = (
    arg0: {
        // 855 obf: bootstrap._vup
        method_2854: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    method_5188(arg0, arg2, 0);
};

// 855 obf: bootstrap.cbk._sgj._bbz
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5189) => boolean) & typeof method_5091)(arg0, method_5189);

// 855 obf: bootstrap.cbk._sed._bbz
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5189) => boolean) & typeof method_5090)(arg0, method_5189);

// 855 obf: bootstrap.buu.d
const method_5190 = (
    arg0: {
        // 855 obf: bootstrap._vup
        method_2854: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    method_5188(arg0, arg2, 1);
};

// 855 obf: bootstrap.cbk._sgl._bbz
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5190) => boolean) & typeof method_5091)(arg0, method_5190);

// 855 obf: bootstrap.cbk._seh._bbz
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5190) => boolean) & typeof method_5090)(arg0, method_5190);

// 855 obf: bootstrap.buu.c
const method_5191 = (
    arg0: {
        // 855 obf: bootstrap._vup
        method_2854: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    method_5188(arg0, arg2, 2);
};

// 855 obf: bootstrap.cbk._sgk._bbz
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5191) => boolean) & typeof method_5091)(arg0, method_5191);

// 855 obf: bootstrap.cbk._sef._bbz
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5191) => boolean) & typeof method_5090)(arg0, method_5191);

// 855 obf: bootstrap.buu.H
const method_5192 = (
    arg0: {
        // 855 obf: bootstrap._vwd
        method_2881: () => unknown[];
    },
    arg1: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2881();
    arg1.field_2758[arg1.field_2759++] = var1[arg2];
};

// 855 obf: bootstrap.buu.aj
const method_5193 = (
    arg0: {
        // 855 obf: bootstrap._vwd
        method_2881: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    method_5192(arg0, arg2, 0);
};

// 855 obf: bootstrap.cbk._sgp._bbz
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5193) => boolean) & typeof method_5091)(arg0, method_5193);

// 855 obf: bootstrap.cbk._sek._bbz
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5193) => boolean) & typeof method_5090)(arg0, method_5193);

// 855 obf: bootstrap.buu.ad
const method_5194 = (
    arg0: {
        // 855 obf: bootstrap._vwd
        method_2881: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._tu
        field_2759: number;
        // 855 obf: bootstrap._whe
        field_2758: unknown[];
    }
): void => {
    method_5192(arg0, arg2, 1);
};

// 855 obf: bootstrap.cbk._sgr._bbz
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5194) => boolean) & typeof method_5091)(arg0, method_5194);

// 855 obf: bootstrap.cbk._sel._bbz
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5194) => boolean) & typeof method_5090)(arg0, method_5194);

// 855 obf: bootstrap.buu.aV
const method_5195 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759] - 1;
    if (arg0.method_743() !== ComponentModelType.field_3094) {
        throw new Error('1045 ');
    }
    const var3 = field_6526.method_1317(Js5ConfigGroup_.field_339.field_330, arg0.method_2850());
    if (var3 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    let var4 = arg0.method_2877();
    if (var4 === undefined) {
        var4 = (
            class_97 as ((arg0: unknown) => {
                method_1245: () => unknown;
                method_3189: (arg0: unknown) => void;
                method_1874: () => undefined;
                method_3190: () => undefined;
                method_3191: () => undefined;
                method_3192: () => undefined;
                method_1967: () => undefined;
                method_1968: () => undefined;
            }) &
                typeof class_97
        )({
            field_3289: var3,
            field_3357: true
        });
        arg0.method_2878(var4);
    }
    (var4 as { method_3189: (arg0: number) => void }).method_3189((class_97.method_3187() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_3185: () => { length: number } }).method_3185().length) {
        throw new Error('1046 ' + var2);
    }
    (var4 as { method_1874: () => number[] }).method_1874()[var2] = var1;
};

// 855 obf: bootstrap.cbk._rov._bbz
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5195) => boolean) & typeof method_5091)(arg0, method_5195);

// 855 obf: bootstrap.cbk._rox._bbz
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5195) => boolean) & typeof method_5090)(arg0, method_5195);

// 855 obf: bootstrap.buu.B
const method_5196 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759] - 1;
    if (arg0.method_743() !== ComponentModelType.field_3091) {
        throw new Error('1047 ');
    }
    const var3 = field_6526.method_1317(Js5ConfigGroup_.field_339.field_330, arg0.method_2850());
    if (var3 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    let var4 = arg0.method_2877();
    if (var4 === undefined) {
        var4 = (
            class_97 as ((arg0: unknown) => {
                method_1245: () => unknown;
                method_3189: (arg0: unknown) => void;
                method_1874: () => undefined;
                method_3190: () => undefined;
                method_3191: () => undefined;
                method_3192: () => undefined;
                method_1967: () => undefined;
                method_1968: () => undefined;
            }) &
                typeof class_97
        )({
            field_3289: var3,
            field_3357: false
        });
        arg0.method_2878(var4);
    }
    (var4 as { method_3189: (arg0: number) => void }).method_3189((class_97.method_3188() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_3186: () => { length: number } }).method_3186().length) {
        throw new Error('1048 ' + var2);
    }
    (var4 as { method_1874: () => number[] }).method_1874()[var2] = var1;
};

// 855 obf: bootstrap.cbk._roy._bbz
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5196) => boolean) & typeof method_5091)(arg0, method_5196);

// 855 obf: bootstrap.cbk._roz._bbz
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5196) => boolean) & typeof method_5090)(arg0, method_5196);

// 855 obf: bootstrap.buu.aO
const method_5197 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759] - 1;
    let var3 = var2;
    const var4 = arg0.method_743();
    if (var4 !== ComponentModelType.field_3094 && var4 !== ComponentModelType.field_3091) {
        throw new Error('1049 ');
    }
    const var5 = field_6526.method_1317(Js5ConfigGroup_.field_339.field_330, arg0.method_2850());
    if (var5 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    let var6 = arg0.method_2877();
    if (var6 === undefined) {
        var6 = (
            class_97 as ((arg0: unknown) => {
                method_1245: () => unknown;
                method_3189: (arg0: unknown) => void;
                method_1874: () => undefined;
                method_3190: () => undefined;
                method_3191: () => undefined;
                method_3192: () => undefined;
                method_1967: () => undefined;
                method_1968: () => undefined;
            }) &
                typeof class_97
        )({
            field_3289: var5,
            field_3357: var4 === ComponentModelType.field_3094
        });
        arg0.method_2878(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3094) {
        var7 = class_97.method_3187();
    } else {
        var7 = class_97.method_3188();
    }
    (var6 as { method_3189: (arg0: number) => void }).method_3189((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_3379: () => unknown }).method_3379();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1050 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1967: () => unknown }).method_1967();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1051 ' + (var2 + 1));
    }
    (var6 as { method_1967: () => number[] }).method_1967()[var3] = var1;
};

// 855 obf: bootstrap.cbk._rpa._bbz
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5197) => boolean) & typeof method_5091)(arg0, method_5197);

// 855 obf: bootstrap.cbk._rpb._bbz
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5197) => boolean) & typeof method_5090)(arg0, method_5197);

// 855 obf: bootstrap.buu.aR
const method_5198 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2758[--arg2.field_2759];
    const var2 = arg2.field_2758[--arg2.field_2759] - 1;
    let var3 = var2;
    const var4 = arg0.method_743();
    if (var4 !== ComponentModelType.field_3094 && var4 !== ComponentModelType.field_3091) {
        throw new Error('1052 ');
    }
    const var5 = field_6526.method_1317(Js5ConfigGroup_.field_339.field_330, arg0.method_2850());
    if (var5 === null) {
        arg2.field_2759 += 2;
        return true;
    }
    let var6 = arg0.method_2877();
    if (var6 === undefined) {
        var6 = (
            class_97 as ((arg0: unknown) => {
                method_1245: () => unknown;
                method_3189: (arg0: unknown) => void;
                method_1874: () => undefined;
                method_3190: () => undefined;
                method_3191: () => undefined;
                method_3192: () => undefined;
                method_1967: () => undefined;
                method_1968: () => undefined;
            }) &
                typeof class_97
        )({
            field_3289: var5,
            field_3357: var4 === ComponentModelType.field_3094
        });
        arg0.method_2878(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3094) {
        var7 = class_97.method_3187();
    } else {
        var7 = class_97.method_3188();
    }
    (var6 as { method_3189: (arg0: number) => void }).method_3189((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_3380: () => unknown }).method_3380();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1053 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1968: () => unknown }).method_1968();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1054 ' + (var2 + 1));
    }
    (var6 as { method_1968: () => number[] }).method_1968()[var3] = var1;
};

// 855 obf: bootstrap.cbk._rpc._bbz
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5198) => boolean) & typeof method_5091)(arg0, method_5198);

// 855 obf: bootstrap.cbk._rpe._bbz
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5198) => boolean) & typeof method_5090)(arg0, method_5198);

// 855 obf: bootstrap.buu.V
const method_5199 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vvy
        method_2878: (arg0: undefined) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2848(ComponentModelType.field_3091);
    arg0.method_2878(undefined);
    arg0.method_2849(arg2.field_2758[--arg2.field_2759]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rkm._bbz
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5199) => boolean) & typeof method_5091)(arg0, method_5199);

// 855 obf: bootstrap.cbk._rde._bbz
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5199) => boolean) & typeof method_5090)(arg0, method_5199);

// 855 obf: bootstrap.buu.r
const method_5200 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vvy
        method_2878: (arg0: undefined) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2848(ComponentModelType.field_3094);
    arg0.method_2878(undefined);
    arg0.method_2849(arg2.field_2758[--arg2.field_2759]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rkp._bbz
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5200) => boolean) & typeof method_5091)(arg0, method_5200);

// 855 obf: bootstrap.cbk._rdg._bbz
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5200) => boolean) & typeof method_5090)(arg0, method_5200);

// 855 obf: bootstrap.buu.az
const method_5201 = (
    arg0: {
        // 855 obf: bootstrap._vug
        method_2848: (arg0: number) => void;

        // 855 obf: bootstrap._vui
        method_2849: (arg0: number) => void;

        // 855 obf: bootstrap._hke
        getStaticID: () => number;

        // 855 obf: bootstrap._hkc
        method_1293: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2848(ComponentModelType.field_3093);
    arg0.method_2849(arg2.field_2758[--arg2.field_2759]);
    if (arg0.getStaticID() === -1 && !arg1.method_3264()) {
        field_6529.method_3597(false, arg0.method_1293());
    }
};

// 855 obf: bootstrap.cbk._rkr._bbz
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5201) => boolean) & typeof method_5091)(arg0, method_5201);

// 855 obf: bootstrap.cbk._rdi._bbz
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5201) => boolean) & typeof method_5090)(arg0, method_5201);

// 855 obf: bootstrap.buu.aP
const method_5202 = (arg0: { method_2130: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2130(arg2.field_2758[--arg2.field_2759]);
};

// 855 obf: bootstrap.cbk._rml._bbz
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5202) => boolean) & typeof method_5091)(arg0, method_5202);

// 855 obf: bootstrap.cbk._rfj._bbz
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5202) => boolean) & typeof method_5090)(arg0, method_5202);

// 855 obf: bootstrap.buu.aT
const method_5203 = (arg0: ClientModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2759 -= 10;
    field_6531[0] = arg2.field_2758[arg2.field_2759 + 6];
    field_6531[1] = -arg2.field_2758[arg2.field_2759 + 7];
    field_6531[2] = arg2.field_2758[arg2.field_2759 + 8];
    (field_6531 as Float32Array<ArrayBuffer> | number[]) = (
        vec3.normalize as ((arg0: typeof field_6531) => number[]) & typeof vec3.normalize
    )(field_6531);
    (
        arg0.method_2900 as ((
            arg0: typeof field_6525,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number[],
            arg5: typeof field_6531,
            arg6: number
        ) => void) &
            typeof arg0.method_2900
    )(
        field_6525,
        arg2.field_2758[arg2.field_2759] / 256,
        arg2.field_2758[arg2.field_2759 + 1] / 256,
        arg2.field_2758[arg2.field_2759 + 2] / 256,
        [
            Math.max(Math.min(arg2.field_2758[arg2.field_2759 + 3] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2758[arg2.field_2759 + 4] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2758[arg2.field_2759 + 5] / 255, 1), 0)
        ],
        field_6531,
        arg2.field_2758[arg2.field_2759 + 9]
    );
};

// 855 obf: bootstrap.cbk._rja._bbz
ClientScriptOpCode._if_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5203) => boolean) & typeof method_5091)(arg0, method_5203);

// 855 obf: bootstrap.cbk._rbp._bbz
ClientScriptOpCode._cc_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5203) => boolean) & typeof method_5090)(arg0, method_5203);

// 855 obf: bootstrap.buu.aF
const method_5204 = (arg0: ClientModel, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2901();
};

// 855 obf: bootstrap.cbk._rjc._bbz
ClientScriptOpCode._if_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5091 as ((arg0_2: typeof arg0, arg1: typeof method_5204) => boolean) & typeof method_5091)(arg0, method_5204);

// 855 obf: bootstrap.cbk._rbq._bbz
ClientScriptOpCode._cc_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5090 as ((arg0_2: typeof arg0, arg1: typeof method_5204) => boolean) & typeof method_5090)(arg0, method_5204);

// 855 obf: bootstrap.cbk._tje._bbz
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6525.interfaceManager.method_2381();
    arg0.field_2758[arg0.field_2759++] = var1 === undefined ? -1 : var1.method_1293();
};

// 855 obf: bootstrap.cbk._tjg._bbz
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_6525.interfaceManager.method_3315(arg0.field_2758[--arg0.field_2759] === 1);
};

// 855 obf: bootstrap.buu.bl
const method_5205 = (
    arg0: number,
    arg1: {
        // 855 obf: bootstrap._hjz
        getInterfaceID: () => unknown;

        // 855 obf: bootstrap._hke
        getStaticID: () => unknown;
    },
    arg2?: ClientScriptState
): void => {
    if (arg0 < 1 || arg0 > 10) {
        throw new Error('1055 ' + arg0);
    }
    field_6525.method_1254(arg1, arg1.getInterfaceID(), arg1.getStaticID(), arg0, '');
};

// 855 obf: bootstrap.cbk._sck._bbz
ClientScriptOpCode._cc_triggerop.execute = (
    arg0: ClientScriptState & {
        // 855 obf: bootstrap._uj
        dotCommand: unknown;
        // 855 obf: bootstrap._iff
        dotActiveComponent: unknown;
        // 855 obf: bootstrap._ifg
        activeComponent: unknown;

        // 855 obf: bootstrap._hjz
        getInterfaceID: () => unknown;

        // 855 obf: bootstrap._hke
        getStaticID: () => unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1247: () => unknown }).method_1247();
    return (method_5205 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof method_5205)(var2, arg0);
};

// 855 obf: bootstrap.cbk._scj._bbz
ClientScriptOpCode._if_triggerop.execute = (arg0: ClientScriptState) => {
    arg0.field_2759 -= 3;
    const var1 = arg0.field_2758[arg0.field_2759];
    const var2 = arg0.field_2758[arg0.field_2759 + 1];
    const var3 = arg0.field_2758[arg0.field_2759 + 2];
    const var4 = field_6527.method_1247(var1, var2);
    if (var4 === null) {
        arg0.field_2759 += 3;
        return true;
    }
    return method_5205(
        var3,
        var4 as {
            // 855 obf: bootstrap._hjz
            getInterfaceID: () => unknown;

            // 855 obf: bootstrap._hke
            getStaticID: () => unknown;
        },
        arg0
    );
};
