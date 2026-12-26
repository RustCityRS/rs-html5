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
import { class_25 } from '../../../unidentified/class_25';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 822 obf: bootstrap.bey.aH
let field_6680: {
    // 822 obf: bootstrap._ir
    field_1488: typeof ConfigProvider;
    // 822 obf: bootstrap._coy
    interfaceManager: {
        method_3284: () => { method_1738: () => number };
        method_3323: (arg0: boolean) => void;
        method_3356: (
            arg0:
                | {
                      method_2799: (arg0: number) => void;
                      method_2800: (arg0: number) => void;
                      method_2792: (arg0: number) => void;
                      method_2794: (arg0: number) => void;
                      method_24: () => number;
                      getStaticID: () => number;
                      method_1738: () => number;
                  }
                | {
                      method_2801: (arg0: number) => void;
                      method_2802: (arg0: number) => void;
                      method_24: () => number;
                      method_2877: (arg0: number) => void;
                      method_2879: (arg0: number) => void;
                      method_2796: (arg0: number) => void;
                      method_2798: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_24: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3355: (
            arg0:
                | {
                      method_2799: (arg0: number) => void;
                      method_2800: (arg0: number) => void;
                      method_2792: (arg0: number) => void;
                      method_2794: (arg0: number) => void;
                      method_24: () => number;
                      getStaticID: () => number;
                      method_1738: () => number;
                  }
                | {
                      method_2801: (arg0: number) => void;
                      method_2802: (arg0: number) => void;
                      method_24: () => number;
                      method_2877: (arg0: number) => void;
                      method_2879: (arg0: number) => void;
                      method_2796: (arg0: number) => void;
                      method_2798: (arg0: number) => void;
                  }
                | { method_3048: (arg0: number) => void; method_3050: (arg0: number) => void; method_24: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_24: () => number;
                  },
            arg1: boolean
        ) => void;
        method_3365: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
        method_2819: (arg0: unknown) => { method_2672: () => unknown };
        method_3317: () => number;
        method_3319: () => unknown;
        method_3359: () => void;
        method_3358: (arg0: unknown) => void;
    };
    // 822 obf: bootstrap._cmv
    field_3261: {
        method_3399: (arg0: boolean, arg1: unknown) => void;
        method_3400: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_3929: (arg0: boolean, arg1: unknown) => void;
        method_3387: (arg0: boolean, arg1: unknown) => void;
        method_3390: (arg0: boolean, arg1: unknown) => void;
        method_3398: (arg0: boolean, arg1: unknown) => void;
        method_3394: (arg0: boolean, arg1: unknown) => void;
        method_3395: (arg0: boolean, arg1: unknown) => void;
        method_3396: (arg0: boolean, arg1: unknown) => void;
        method_3388: (arg0: boolean, arg1: unknown) => void;
        method_3391: (arg0: boolean, arg1: unknown) => void;
        method_3392: (arg0: boolean, arg1: unknown) => void;
        method_3402: (arg0: boolean, arg1: unknown) => void;
        method_3401: (arg0: boolean, arg1: unknown) => void;
        method_3389: (arg0: boolean, arg1: unknown) => void;
        method_3397: (arg0: boolean, arg1: unknown) => void;
        method_3393: (arg0: boolean, arg1: unknown) => void;
    };
    // 822 obf: bootstrap._ckz
    field_2579: { method_783: (arg0: unknown) => unknown };

    // 822 obf: bootstrap.ifbuttonx
    ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

    // 822 obf: bootstrap._olm
    method_3317: () => number;

    // 822 obf: bootstrap._cke
    method_1809: () => { method_1737: () => unknown };
};
// 822 obf: bootstrap.bey.ad
let field_6681: typeof field_6680.field_1488;
// 822 obf: bootstrap.bey.a8
let field_6682: InterfaceList;
// 822 obf: bootstrap.bey.a2
let field_6683: {
    // 822 obf: bootstrap._ooj
    method_3356: (
        arg0:
            | {
                  method_2799: (arg0: number) => void;
                  method_2800: (arg0: number) => void;
                  method_2792: (arg0: number) => void;
                  method_2794: (arg0: number) => void;
                  method_24: () => number;
                  getStaticID: () => number;
                  method_1738: () => number;
              }
            | {
                  method_2801: (arg0: number) => void;
                  method_2802: (arg0: number) => void;
                  method_24: () => number;
                  method_2877: (arg0: number) => void;
                  method_2879: (arg0: number) => void;
                  method_2796: (arg0: number) => void;
                  method_2798: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_24: () => number;
              },
        arg1: unknown
    ) => void;

    // 822 obf: bootstrap._ooh
    method_3355: (
        arg0:
            | {
                  method_2799: (arg0: number) => void;
                  method_2800: (arg0: number) => void;
                  method_2792: (arg0: number) => void;
                  method_2794: (arg0: number) => void;
                  method_24: () => number;
                  getStaticID: () => number;
                  method_1738: () => number;
              }
            | {
                  method_2801: (arg0: number) => void;
                  method_2802: (arg0: number) => void;
                  method_24: () => number;
                  method_2877: (arg0: number) => void;
                  method_2879: (arg0: number) => void;
                  method_2796: (arg0: number) => void;
                  method_2798: (arg0: number) => void;
              }
            | { method_3048: (arg0: number) => void; method_3050: (arg0: number) => void; method_24: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_24: () => number;
              },
        arg1: boolean
    ) => void;

    // 822 obf: bootstrap._opd
    method_3365: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;

    // 822 obf: bootstrap._hly
    method_2819: (arg0: unknown) => { method_2672: () => unknown };

    // 822 obf: bootstrap._olm
    method_3317: () => number;

    // 822 obf: bootstrap._olo
    method_3319: () => unknown;

    // 822 obf: bootstrap._oon
    method_3359: () => void;

    // 822 obf: bootstrap._ool
    method_3358: (arg0: unknown) => void;
};
// 822 obf: bootstrap.bey.m
let field_6684: {
    // 822 obf: bootstrap._liy
    method_3399: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._liw
    method_3400: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 822 obf: bootstrap._liu
    method_3929: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._liq
    method_3387: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lid
    method_3390: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lib
    method_3398: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lis
    method_3394: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lim
    method_3395: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lio
    method_3396: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lii
    method_3388: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lie
    method_3391: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lig
    method_3392: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._liz
    method_3402: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._ljb
    method_3401: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lia
    method_3389: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lit
    method_3397: (arg0: boolean, arg1: unknown) => void;

    // 822 obf: bootstrap._lik
    method_3393: (arg0: boolean, arg1: unknown) => void;
};
// 822 obf: bootstrap.bey.ac
let field_6685: {
    // 822 obf: bootstrap._zi
    method_783: (arg0: unknown) => unknown;
};
// 822 obf: bootstrap.bey.a4
let field_6686 = new Float32Array(3);
// 822 obf: bootstrap.bey.S
let method_5102: typeof InterfaceCore.method_3670;
// 822 obf: bootstrap.bey.R
let method_5103: typeof InterfaceCore.method_3672;
// 822 obf: bootstrap.bey.O
let method_5104: (
    arg0:
        | { field_2679: number[]; field_2680: number; field_2681: string[]; field_2682: number }
        | { field_2679: unknown[]; field_2680: number }
) => unknown;

// 822 obf: bootstrap.bey.bD
// 822 obf: bootstrap.bey
export class InterfaceComponents {
    private constructor() {}

    // 822 obf: bootstrap.bey._bg
    static method_1(
        arg0: {
            // 822 obf: bootstrap._ir
            field_1488: typeof ConfigProvider;
            // 822 obf: bootstrap._coy
            interfaceManager: {
                method_3284: () => { method_1738: () => number };
                method_3323: (arg0: boolean) => void;
                method_3356: (
                    arg0:
                        | {
                              method_2799: (arg0: number) => void;
                              method_2800: (arg0: number) => void;
                              method_2792: (arg0: number) => void;
                              method_2794: (arg0: number) => void;
                              method_24: () => number;
                              getStaticID: () => number;
                              method_1738: () => number;
                          }
                        | {
                              method_2801: (arg0: number) => void;
                              method_2802: (arg0: number) => void;
                              method_24: () => number;
                              method_2877: (arg0: number) => void;
                              method_2879: (arg0: number) => void;
                              method_2796: (arg0: number) => void;
                              method_2798: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_24: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3355: (
                    arg0:
                        | {
                              method_2799: (arg0: number) => void;
                              method_2800: (arg0: number) => void;
                              method_2792: (arg0: number) => void;
                              method_2794: (arg0: number) => void;
                              method_24: () => number;
                              getStaticID: () => number;
                              method_1738: () => number;
                          }
                        | {
                              method_2801: (arg0: number) => void;
                              method_2802: (arg0: number) => void;
                              method_24: () => number;
                              method_2877: (arg0: number) => void;
                              method_2879: (arg0: number) => void;
                              method_2796: (arg0: number) => void;
                              method_2798: (arg0: number) => void;
                          }
                        | { method_3048: (arg0: number) => void; method_3050: (arg0: number) => void; method_24: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_24: () => number;
                          },
                    arg1: boolean
                ) => void;
                method_3365: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
                method_2819: (arg0: unknown) => { method_2672: () => unknown };
                method_3317: () => number;
                method_3319: () => unknown;
                method_3359: () => void;
                method_3358: (arg0: unknown) => void;
            };
            // 822 obf: bootstrap._cmv
            field_3261: {
                method_3399: (arg0: boolean, arg1: unknown) => void;
                method_3400: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_3929: (arg0: boolean, arg1: unknown) => void;
                method_3387: (arg0: boolean, arg1: unknown) => void;
                method_3390: (arg0: boolean, arg1: unknown) => void;
                method_3398: (arg0: boolean, arg1: unknown) => void;
                method_3394: (arg0: boolean, arg1: unknown) => void;
                method_3395: (arg0: boolean, arg1: unknown) => void;
                method_3396: (arg0: boolean, arg1: unknown) => void;
                method_3388: (arg0: boolean, arg1: unknown) => void;
                method_3391: (arg0: boolean, arg1: unknown) => void;
                method_3392: (arg0: boolean, arg1: unknown) => void;
                method_3402: (arg0: boolean, arg1: unknown) => void;
                method_3401: (arg0: boolean, arg1: unknown) => void;
                method_3389: (arg0: boolean, arg1: unknown) => void;
                method_3397: (arg0: boolean, arg1: unknown) => void;
                method_3393: (arg0: boolean, arg1: unknown) => void;
            };
            // 822 obf: bootstrap._ckz
            field_2579: { method_783: (arg0: unknown) => unknown };

            // 822 obf: bootstrap.ifbuttonx
            ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

            // 822 obf: bootstrap._olm
            method_3317: () => number;

            // 822 obf: bootstrap._cke
            method_1809: () => { method_1737: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_6680 = arg0;
        field_6681 = field_6680.field_1488;
        field_6682 = arg1;
        field_6683 = field_6680.interfaceManager;
        field_6684 = field_6680.field_3261;
        field_6685 = field_6680.field_2579;
        method_5102 = InterfaceCore.method_3670;
        method_5103 = InterfaceCore.method_3672;
        method_5104 = InterfaceCore.method_3674;
    }
}

// 822 obf: bootstrap.bey.z
const method_5105 = (
    arg0: {
        // 822 obf: bootstrap._hny
        method_2852: (arg0: number, arg1: number) => void;

        // 822 obf: bootstrap._hnz
        method_2853: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.field_2680 -= 2;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    const var3 = field_6681.method_1505(Js5ConfigGroup_.field_625.field_614, var1);
    if (var3 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2463: () => unknown }).method_2463()) {
        arg0.method_2852(var1, var2);
    } else {
        arg0.method_2853(var1);
    }
};

// 822 obf: bootstrap.wt._rah._bcg
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5105) => boolean) & typeof method_5103)(arg0, method_5105);

// 822 obf: bootstrap.wt._qtk._bcg
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5105) => boolean) & typeof method_5102)(arg0, method_5105);

// 822 obf: bootstrap.wt._qts._bcg
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5105) => boolean) & typeof method_5102)(arg0, method_5105);

// 822 obf: bootstrap.bey.aT
const method_5106 = (
    arg0: {
        // 822 obf: bootstrap._hny
        method_2852: (arg0: unknown, arg1: unknown) => void;

        // 822 obf: bootstrap._hnz
        method_2853: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2681[--arg2.field_2682];
    const var3 = field_6681.method_1505(Js5ConfigGroup_.field_625.field_614, var1);
    if (var3 === null) {
        arg2.field_2680++;
        arg2.field_2682++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2462: () => unknown }).method_2462()) {
        arg0.method_2852(var1, var2);
    } else {
        arg0.method_2853(var1);
    }
};

// 822 obf: bootstrap.wt._rai._bcg
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5106) => boolean) & typeof method_5103)(arg0, method_5106);

// 822 obf: bootstrap.wt._qtl._bcg
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5106) => boolean) & typeof method_5102)(arg0, method_5106);

// 822 obf: bootstrap.bey.M
const method_5107 = (
    arg0: { method_2883: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2680 -= 3;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    const var3 = arg2.field_2679[arg2.field_2680 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2883(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3399(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rak._bcg
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5107) => boolean) & typeof method_5103)(arg0, method_5107);

// 822 obf: bootstrap.wt._qtn._bcg
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5107) => boolean) & typeof method_5102)(arg0, method_5107);

// 822 obf: bootstrap.bey.N
const method_5108 = (
    arg0: { method_2884: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_2680 -= 3;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    const var3 = arg2.field_2679[arg2.field_2680 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2884(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3400(false, arg0.method_1738(), var1);
    }
};

// 822 obf: bootstrap.wt._ram._bcg
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5108) => boolean) & typeof method_5103)(arg0, method_5108);

// 822 obf: bootstrap.wt._qtp._bcg
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5108) => boolean) & typeof method_5102)(arg0, method_5108);

// 822 obf: bootstrap.bey.r
const method_5109 = (
    arg0: { method_3856: (arg0: boolean) => void; getStaticID: () => number; method_1738: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3856(arg2.field_2679[--arg2.field_2680] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3929(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._ran._bcg
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5109) => boolean) & typeof method_5103)(arg0, method_5109);

// 822 obf: bootstrap.wt._qtq._bcg
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5109) => boolean) & typeof method_5102)(arg0, method_5109);

// 822 obf: bootstrap.wt._rvd._bcg
ClientScriptOpCode._cc_param.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_3218: () => unknown }).method_3218();
    const var3 = arg0.field_2679[--arg0.field_2680];
    const var4 = field_6681.method_1505(Js5ConfigGroup_.field_625.field_614, var3);
    if (var4 === null) {
        arg0.field_2680++;
        return true;
    }
    if ((var4 as typeof var4 & { method_2461: () => unknown }).method_2461()) {
        arg0.field_2681[arg0.field_2682++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_2462: () => unknown }).method_2462()
        );
    } else {
        arg0.field_2679[arg0.field_2680++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_2463: () => unknown }).method_2463()
        );
    }
};

// 822 obf: bootstrap.bey.bp
const method_5110 = (
    arg0: {
        method_2799: (arg0: number) => void;
        method_2800: (arg0: number) => void;
        method_2792: (arg0: number) => void;
        method_2794: (arg0: number) => void;
        method_24: () => number;
        getStaticID: () => number;
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 4;
    arg0.method_2799(arg2.field_2679[arg2.field_2680]);
    arg0.method_2800(arg2.field_2679[arg2.field_2680 + 1]);
    let var1 = arg2.field_2679[arg2.field_2680 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_2679[arg2.field_2680 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_2792(var1);
    arg0.method_2794(var2);
    field_6683.method_3356(arg0, arg1);
    if (arg0.method_24() === ComponentType.field_3122) {
        field_6683.method_3355(arg0, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3387(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qyf._bcg
ClientScriptOpCode._if_setposition.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5110) => boolean) & typeof method_5103)(arg0, method_5110);

// 822 obf: bootstrap.wt._qrj._bcg
ClientScriptOpCode._cc_setposition.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5110) => boolean) & typeof method_5102)(arg0, method_5110);

// 822 obf: bootstrap.bey.an
const method_5111 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.getCurrentX();
};

// 822 obf: bootstrap.wt._rvz._bcg
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean) & typeof method_5103)(arg0, method_5111);

// 822 obf: bootstrap.wt._rtv._bcg
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5111) => boolean) & typeof method_5102)(arg0, method_5111);

// 822 obf: bootstrap.bey.al
const method_5112 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.getCurrentY();
};

// 822 obf: bootstrap.wt._rwb._bcg
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5112) => boolean) & typeof method_5103)(arg0, method_5112);

// 822 obf: bootstrap.wt._rtx._bcg
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5112) => boolean) & typeof method_5102)(arg0, method_5112);

// 822 obf: bootstrap.bey.aI
const method_5113 = (
    arg0: {
        method_2801: (arg0: number) => void;
        method_2802: (arg0: number) => void;
        method_24: () => number;
        method_2877: (arg0: number) => void;
        method_2879: (arg0: number) => void;
        method_2796: (arg0: number) => void;
        method_2798: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 4;
    arg0.method_2801(arg2.field_2679[arg2.field_2680]);
    arg0.method_2802(arg2.field_2679[arg2.field_2680 + 1]);
    if (arg0.method_24() === ComponentType.field_2921) {
        arg0.method_2877(0);
        arg0.method_2879(0);
    }
    let var1 = arg2.field_2679[arg2.field_2680 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_2679[arg2.field_2680 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_2796(var1);
    arg0.method_2798(var2);
    field_6683.method_3356(arg0, arg1);
    if (arg0.method_24() === ComponentType.field_3122) {
        field_6683.method_3355(arg0, false);
    }
};

// 822 obf: bootstrap.wt._qyh._bcg
ClientScriptOpCode._if_setsize.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5113) => boolean) & typeof method_5103)(arg0, method_5113);

// 822 obf: bootstrap.wt._qrl._bcg
ClientScriptOpCode._cc_setsize.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5113) => boolean) & typeof method_5102)(arg0, method_5113);

// 822 obf: bootstrap.bey.e
const method_5114 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.getCurrentWidth();
};

// 822 obf: bootstrap.wt._rwc._bcg
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5114) => boolean) & typeof method_5103)(arg0, method_5114);

// 822 obf: bootstrap.wt._rtz._bcg
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5114) => boolean) & typeof method_5102)(arg0, method_5114);

// 822 obf: bootstrap.bey.bh
const method_5115 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.getCurrentHeight();
};

// 822 obf: bootstrap.wt._rwd._bcg
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5115) => boolean) & typeof method_5103)(arg0, method_5115);

// 822 obf: bootstrap.wt._rub._bcg
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5115) => boolean) & typeof method_5102)(arg0, method_5115);

// 822 obf: bootstrap.bey.bl
const method_5116 = (
    arg0: { method_2807: (arg0: boolean) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680] === 1;
    arg0.method_2807(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3390(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qyj._bcg
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5116) => boolean) & typeof method_5103)(arg0, method_5116);

// 822 obf: bootstrap.wt._qrn._bcg
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5116) => boolean) & typeof method_5102)(arg0, method_5116);

// 822 obf: bootstrap.bey.bE
const method_5117 = (arg0: { method_1966: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_1966() ? 1 : 0;
};

// 822 obf: bootstrap.wt._rwe._bcg
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5117) => boolean) & typeof method_5103)(arg0, method_5117);

// 822 obf: bootstrap.wt._rud._bcg
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5117) => boolean) & typeof method_5102)(arg0, method_5117);

// 822 obf: bootstrap.bey.aO
const method_5118 = (
    arg0: { method_2816: (arg0: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2816(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3398(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qyp._bcg
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5118) => boolean) & typeof method_5103)(arg0, method_5118);

// 822 obf: bootstrap.wt._qrt._bcg
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5118) => boolean) & typeof method_5102)(arg0, method_5118);

// 822 obf: bootstrap.bey.ag
const method_5119 = (arg0: { method_2818: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2818(255 - arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._qys._bcg
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5119) => boolean) & typeof method_5103)(arg0, method_5119);

// 822 obf: bootstrap.wt._qrx._bcg
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5119) => boolean) & typeof method_5102)(arg0, method_5119);

// 822 obf: bootstrap.bey.bj
const method_5120 = (arg0: { method_2817: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2679[arg2.field_2680++] = 255 - arg0.method_2817();
};

// 822 obf: bootstrap.wt._rwx._bcg
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5120) => boolean) & typeof method_5103)(arg0, method_5120);

// 822 obf: bootstrap.wt._rux._bcg
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5120) => boolean) & typeof method_5102)(arg0, method_5120);

// 822 obf: bootstrap.bey.X
const method_5121 = (arg0: { method_2825: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_2682--;
        return;
    }
    arg0.method_2825(var1, arg2.field_2681[--arg2.field_2682]);
};

// 822 obf: bootstrap.wt._rbp._bcg
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5121) => boolean) & typeof method_5103)(arg0, method_5121);

// 822 obf: bootstrap.wt._quy._bcg
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5121) => boolean) & typeof method_5102)(arg0, method_5121);

// 822 obf: bootstrap.wt._rxv._bcg
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: number[];
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vuf
        field_2681: string[];
        // 822 obf: bootstrap._tj
        field_2682: number;
    }
) => {
    const var1 = method_5104(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_2679[--arg0.field_2680] - 1;
    let var3 = (var1 as typeof var1 & { method_2824: (arg0: number) => unknown }).method_2824(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2681[arg0.field_2682++] = var3 as string;
};

// 822 obf: bootstrap.wt._rvt._bcg
ClientScriptOpCode._cc_getop.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.field_2679[--arg0.field_2680] - 1;
    let var3 = (var1 as { method_3218: () => { method_2824: (arg0: number) => unknown } }).method_3218().method_2824(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_2681[arg0.field_2682++] = var3 as string;
};

// 822 obf: bootstrap.bey.a7
const method_5122 = (arg0: { method_2823: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2823(arg2.field_2681[--arg2.field_2682]);
};

// 822 obf: bootstrap.wt._rbx._bcg
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5122) => boolean) & typeof method_5103)(arg0, method_5122);

// 822 obf: bootstrap.wt._qvf._bcg
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5122) => boolean) & typeof method_5102)(arg0, method_5122);

// 822 obf: bootstrap.bey.A
const method_5123 = (arg0: { method_2822: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_2822() === null) {
        arg2.field_2681[arg2.field_2682++] = '';
    } else {
        arg2.field_2681[arg2.field_2682++] = arg0.method_2822() as string;
    }
};

// 822 obf: bootstrap.wt._rxx._bcg
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5123) => boolean) & typeof method_5103)(arg0, method_5123);

// 822 obf: bootstrap.wt._rvv._bcg
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5123) => boolean) & typeof method_5102)(arg0, method_5123);

// 822 obf: bootstrap.bey.bz
const method_5124 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties | undefined;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_2820();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_2821(var1);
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

// 822 obf: bootstrap.bey.am
const method_5125 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties | undefined;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    const var1 = arg2.field_2679[arg2.field_2680] - 1;
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('985 ' + var1);
    }
    method_5124(arg0, var1, var2, arg2);
};

// 822 obf: bootstrap.wt._rch._bcg
ClientScriptOpCode.field_2600.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5125) => boolean) & typeof method_5103)(arg0, method_5125);

// 822 obf: bootstrap.wt._qvo._bcg
ClientScriptOpCode.field_2588.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5125) => boolean) & typeof method_5102)(arg0, method_5125);

// 822 obf: bootstrap.bey.a3
const method_5126 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties | undefined;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2679[--arg2.field_2680];
    method_5124(arg0, var1, var2, arg2);
};

// 822 obf: bootstrap.wt._rcj._bcg
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5126) => boolean) & typeof method_5103)(arg0, method_5126);

// 822 obf: bootstrap.wt._qvq._bcg
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5126) => boolean) & typeof method_5102)(arg0, method_5126);

// 822 obf: bootstrap.bey.at
const method_5127 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => unknown;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_2820();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_2821(var1 as ServerKeyProperties);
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

// 822 obf: bootstrap.bey.ah
const method_5128 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => unknown;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_2679[--arg3.field_2680] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('986 ');
    }
    method_5127(arg0, var1, arg1, arg2, arg3);
};

// 822 obf: bootstrap.wt._rcl._bcg
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = [arg0.field_2679[arg0.field_2680]];
    const var2 = [arg0.field_2679[arg0.field_2680 + 1]];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    method_5128(
        var4 as {
            // 822 obf: bootstrap._hmc
            method_2820: () => unknown;

            // 822 obf: bootstrap._hme
            method_2821: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 822 obf: bootstrap.wt._qvs._bcg
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_3218: () => unknown }).method_3218();
    arg0.field_2680 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_2679[arg0.field_2680 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_2679[arg0.field_2680 + var5];
            var4[var5 / 2] = arg0.field_2679[arg0.field_2680 + var5 + 1];
        }
    }
    (method_5128 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_5128)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 822 obf: bootstrap.bey.o
const method_5129 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties | undefined;

        // 822 obf: bootstrap._hme
        method_2821: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_2679[arg2.field_2680]];
    const var3 = [arg2.field_2679[arg2.field_2680 + 1]];
    method_5127(arg0, var1, var2, var3, arg2);
};

// 822 obf: bootstrap.wt._qvt._bcg
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5129) => boolean) & typeof method_5102)(arg0, method_5129);

// 822 obf: bootstrap.wt._rcm._bcg
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5129) => boolean) & typeof method_5103)(arg0, method_5129);

// 822 obf: bootstrap.bey.aj
const method_5130 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4?: unknown
): void => {
    const var1 = arg0.method_2820();
    if (var1 === undefined) {
        throw new Error('987 ');
    }
    const var2 = var1.getOpKeyRate();
    const var3 = var1.getOpKeyDelay();
    var2[arg1] = arg2;
    var3[arg1] = arg3;
};

// 822 obf: bootstrap.bey.F
const method_5131 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 3;
    const var1 = arg2.field_2679[arg2.field_2680] - 1;
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    const var3 = arg2.field_2679[arg2.field_2680 + 2];
    if (var1 < 0 || var1 > 9) {
        throw new Error('988 ');
    }
    method_5130(arg0, var1, var2, var3, arg2);
};

// 822 obf: bootstrap.wt._rco._bcg
ClientScriptOpCode.field_2601.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean) & typeof method_5103)(arg0, method_5131);

// 822 obf: bootstrap.wt._qvv._bcg
ClientScriptOpCode.field_2589.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5131) => boolean) & typeof method_5102)(arg0, method_5131);

// 822 obf: bootstrap.bey.bm
const method_5132 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_2679[--arg2.field_2680];
    const var3 = arg2.field_2679[--arg2.field_2680];
    method_5130(arg0, var1, var2, var3, arg2);
};

// 822 obf: bootstrap.wt._qvx._bcg
ClientScriptOpCode._cc_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5132) => boolean) & typeof method_5102)(arg0, method_5132);

// 822 obf: bootstrap.wt._rcp._bcg
ClientScriptOpCode._if_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5132) => boolean) & typeof method_5103)(arg0, method_5132);

// 822 obf: bootstrap.bey.L
const method_5133 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_2820();
    if (var1 === undefined) {
        throw new Error('989 ');
    }
    let var2 = var1.getOpKeyRepeatCycle();
    if (var2 === null) {
        var2 = new Int32Array(var1.getOpKey().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.setOpKeyRepeatCycle(var2);
};

// 822 obf: bootstrap.bey.aK
const method_5134 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 1;
    const var1 = arg2.field_2679[arg2.field_2680] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('990 ');
    }
    method_5133(arg0, var1, arg2);
};

// 822 obf: bootstrap.wt._rcq._bcg
ClientScriptOpCode.field_2602.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5134) => boolean) & typeof method_5103)(arg0, method_5134);

// 822 obf: bootstrap.wt._qvz._bcg
ClientScriptOpCode.field_2590.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5134) => boolean) & typeof method_5102)(arg0, method_5134);

// 822 obf: bootstrap.bey.a5
const method_5135 = (
    arg0: {
        // 822 obf: bootstrap._hmc
        method_2820: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_5133(arg0, var1, arg2);
};

// 822 obf: bootstrap.wt._qwa._bcg
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5135) => boolean) & typeof method_5102)(arg0, method_5135);

// 822 obf: bootstrap.wt._rcs._bcg
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5135) => boolean) & typeof method_5103)(arg0, method_5135);

// 822 obf: bootstrap.bey.u
const method_5136 = (arg0: { method_2826: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2826();
};

// 822 obf: bootstrap.wt._rca._bcg
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5136) => boolean) & typeof method_5103)(arg0, method_5136);

// 822 obf: bootstrap.wt._qvh._bcg
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5136) => boolean) & typeof method_5102)(arg0, method_5136);

// 822 obf: bootstrap.bey.af
const method_5137 = (arg0: { method_2815: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2815(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qym._bcg
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5137) => boolean) & typeof method_5103)(arg0, method_5137);

// 822 obf: bootstrap.wt._qrq._bcg
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5137) => boolean) & typeof method_5102)(arg0, method_5137);

// 822 obf: bootstrap.bey.aM
const method_5138 = (arg0: { method_2830: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_2830(var2 - 1, var1);
    }
};

// 822 obf: bootstrap.wt._rcd._bcg
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5138) => boolean) & typeof method_5103)(arg0, method_5138);

// 822 obf: bootstrap.wt._qvj._bcg
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5138) => boolean) & typeof method_5102)(arg0, method_5138);

// 822 obf: bootstrap.bey.h
const method_5139 = (arg0: { method_2828: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2828(arg2.field_2681[--arg2.field_2682]);
};

// 822 obf: bootstrap.wt._rcf._bcg
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5139) => boolean) & typeof method_5103)(arg0, method_5139);

// 822 obf: bootstrap.wt._qvk._bcg
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5139) => boolean) & typeof method_5102)(arg0, method_5139);

// 822 obf: bootstrap.bey.aw
const method_5140 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: ClientScriptState
) => {
    arg4.field_2680 -= 2;
    const var1 = arg4.field_2679[arg4.field_2680];
    const var2 = arg4.field_2679[arg4.field_2680 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3394(false, arg0.method_1738());
        field_6684.method_3395(false, arg0.method_1738());
        field_6684.method_3396(false, arg0.method_1738());
    }
    if (var1 === -1) {
        if (arg0.method_24() === ComponentType.field_2921) {
            arg0.method_2865(ComponentModelType.field_2921);
            arg0.method_2866(-1);
        }
        arg0.method_2896(-1);
        return;
    }
    const var3 = field_6681.method_1505(Js5ConfigGroup_.field_624.field_614, var1);
    if (var3 === null) {
        arg4.field_2680 += 2;
        return true;
    }
    arg0.method_2896(var1);
    arg0.method_2898(var2);
    if (arg0.method_24() === ComponentType.field_2921) {
        arg0.method_2900(arg2);
        arg0.method_2870((var3 as typeof var3 & { method_3196: () => unknown }).method_3196());
        arg0.method_2904((var3 as typeof var3 & { method_3197: () => unknown }).method_3197());
        arg0.method_2873((var3 as typeof var3 & { method_3195: () => unknown }).method_3195());
        if (arg0.method_2876() > 0) {
            arg0.method_2873((arg0.method_2872() * 32) / arg0.method_2876());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2873((arg0.method_2872() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_24() === ComponentType.field_3125) {
        arg0.method_2900(arg2);
        arg0.method_3164(arg3);
    }
};

// 822 obf: bootstrap.bey.b
const method_5141 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, false, ObjCountMode.field_3423, arg2);
};

// 822 obf: bootstrap.wt._rar._bcg
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5141) => boolean) & typeof method_5103)(arg0, method_5141);

// 822 obf: bootstrap.wt._qtw._bcg
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5141) => boolean) & typeof method_5102)(arg0, method_5141);

// 822 obf: bootstrap.bey.aR
const method_5142 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, false, ObjCountMode.field_3421, arg2);
};

// 822 obf: bootstrap.wt._rax._bcg
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5142) => boolean) & typeof method_5103)(arg0, method_5142);

// 822 obf: bootstrap.wt._que._bcg
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5142) => boolean) & typeof method_5102)(arg0, method_5142);

// 822 obf: bootstrap.bey.x
const method_5143 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, false, ObjCountMode.field_3422, arg2);
};

// 822 obf: bootstrap.wt._rbm._bcg
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean) & typeof method_5103)(arg0, method_5143);

// 822 obf: bootstrap.wt._quv._bcg
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5143) => boolean) & typeof method_5102)(arg0, method_5143);

// 822 obf: bootstrap.bey.aD
const method_5144 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, true, ObjCountMode.field_3423, arg2);
};

// 822 obf: bootstrap.wt._rbi._bcg
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean) & typeof method_5103)(arg0, method_5144);

// 822 obf: bootstrap.wt._qup._bcg
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5144) => boolean) & typeof method_5102)(arg0, method_5144);

// 822 obf: bootstrap.bey.T
const method_5145 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, true, ObjCountMode.field_3421, arg2);
};

// 822 obf: bootstrap.wt._rbj._bcg
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5145) => boolean) & typeof method_5103)(arg0, method_5145);

// 822 obf: bootstrap.wt._quq._bcg
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5145) => boolean) & typeof method_5102)(arg0, method_5145);

// 822 obf: bootstrap.bey.i
const method_5146 = (
    arg0: {
        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;

        // 822 obf: bootstrap._xr
        method_24: () => number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._jzu
        method_2896: (arg0: number) => void;

        // 822 obf: bootstrap._jzy
        method_2898: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._vie
        method_2870: (arg0: unknown) => void;

        // 822 obf: bootstrap._vjt
        method_2904: (arg0: unknown) => void;

        // 822 obf: bootstrap._vii
        method_2873: (arg0: unknown) => void;

        // 822 obf: bootstrap._vim
        method_2876: () => number;

        // 822 obf: bootstrap._vig
        method_2872: () => number;

        // 822 obf: bootstrap._hki
        getDataWidth: () => number;

        // 822 obf: bootstrap._jzz
        method_3164: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5140(arg0, arg1, true, ObjCountMode.field_3422, arg2);
};

// 822 obf: bootstrap.wt._rbn._bcg
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5146) => boolean) & typeof method_5103)(arg0, method_5146);

// 822 obf: bootstrap.wt._qux._bcg
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5146) => boolean) & typeof method_5102)(arg0, method_5146);

// 822 obf: bootstrap.bey.K
const method_5147 = (arg0: { method_2834: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_2680 -= 2;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_2834(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_6682.method_3219(var1, var2);
        if (var3 === null) {
            arg2.field_2680 += 2;
            return true;
        } else {
            arg0.method_2834(var3);
        }
    } else {
        const var4: unknown = field_6682.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_2680 += 2;
            return true;
        } else {
            arg0.method_2834(var4);
        }
    }
};

// 822 obf: bootstrap.wt._rbr._bcg
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5147) => boolean) & typeof method_5103)(arg0, method_5147);

// 822 obf: bootstrap.wt._quz._bcg
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5147) => boolean) & typeof method_5102)(arg0, method_5147);

// 822 obf: bootstrap.bey.bA
const method_5148 = (arg0: { method_2840: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    if (var1 !== DragRenderBehaviour.field_3118 && var1 !== DragRenderBehaviour.field_3119 && var1 !== DragRenderBehaviour.field_3120 && var1 !== DragRenderBehaviour.field_3121) {
        return;
    }
    arg0.method_2840(var1);
};

// 822 obf: bootstrap.wt._rbs._bcg
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5148) => boolean) & typeof method_5103)(arg0, method_5148);

// 822 obf: bootstrap.wt._qva._bcg
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5148) => boolean) & typeof method_5102)(arg0, method_5148);

// 822 obf: bootstrap.bey.W
const method_5149 = (arg0: { method_2836: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2836(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._rbu._bcg
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5149) => boolean) & typeof method_5103)(arg0, method_5149);

// 822 obf: bootstrap.wt._qvc._bcg
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5149) => boolean) & typeof method_5102)(arg0, method_5149);

// 822 obf: bootstrap.bey.aE
const method_5150 = (arg0: { method_2838: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2838(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._rbv._bcg
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5150) => boolean) & typeof method_5103)(arg0, method_5150);

// 822 obf: bootstrap.wt._qvd._bcg
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5150) => boolean) & typeof method_5102)(arg0, method_5150);

// 822 obf: bootstrap.bey.B
const method_5151 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2680 -= 2;
    const var1 = arg2.field_2679[arg2.field_2680];
    const var2 = arg2.field_2679[arg2.field_2680 + 1];
    field_6683.method_3365(arg0, var1, var2, arg1);
};

// 822 obf: bootstrap.wt._rga._bcg
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5151) => boolean) & typeof method_5103)(arg0, method_5151);

// 822 obf: bootstrap.wt._rgc._bcg
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5151) => boolean) & typeof method_5102)(arg0, method_5151);

// 822 obf: bootstrap.bey.a6
const method_5152 = (
    arg0: { method_2813: (arg0: number) => void; method_2811: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_2813(arg2.field_2679[--arg2.field_2680]);
    arg0.method_2811(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._rcb._bcg
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5152) => boolean) & typeof method_5103)(arg0, method_5152);

// 822 obf: bootstrap.wt._qvi._bcg
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5152) => boolean) & typeof method_5102)(arg0, method_5152);

// 822 obf: bootstrap.bey.k
const method_5153 = (arg0: { method_2832: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2832(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._rcg._bcg
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5153) => boolean) & typeof method_5103)(arg0, method_5153);

// 822 obf: bootstrap.wt._qvm._bcg
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5153) => boolean) & typeof method_5102)(arg0, method_5153);

// 822 obf: bootstrap.wt._rxu._bcg
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = method_5104(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_2679[arg0.field_2680++] = field_6683.method_2819(var1).method_2672() as number;
    }
};

// 822 obf: bootstrap.wt._rvr._bcg
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._ud
        dotCommand: unknown;
        // 822 obf: bootstrap._ean
        dotActiveComponent: unknown;
        // 822 obf: bootstrap._eap
        activeComponent: unknown;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_2679[arg0.field_2680++] = field_6683
        .method_2819((var1 as { method_3218: () => unknown }).method_3218())
        .method_2672() as number;
};

// 822 obf: bootstrap.bey.ax
const method_5154 = (arg0: { method_2842: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2842(arg2.field_2681[--arg2.field_2682]);
};

// 822 obf: bootstrap.wt._rbz._bcg
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5154) => boolean) & typeof method_5103)(arg0, method_5154);

// 822 obf: bootstrap.wt._qvg._bcg
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5154) => boolean) & typeof method_5102)(arg0, method_5154);

// 822 obf: bootstrap.bey.aC
const method_5155 = (
    arg0: { method_3048: (arg0: number) => void; method_3050: (arg0: number) => void; method_24: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    arg0.method_3048(arg2.field_2679[arg2.field_2680]);
    arg0.method_3050(arg2.field_2679[arg2.field_2680 + 1]);
    if (arg0.method_24() === ComponentType.field_3122) {
        field_6683.method_3355(arg0, false);
    }
};

// 822 obf: bootstrap.wt._qzy._bcg
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5155) => boolean) & typeof method_5103)(arg0, method_5155);

// 822 obf: bootstrap.wt._qtc._bcg
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5155) => boolean) & typeof method_5102)(arg0, method_5155);

// 822 obf: bootstrap.bey.bc
const method_5156 = (
    arg0: { method_3047: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_3047();
};

// 822 obf: bootstrap.wt._rwo._bcg
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5156) => boolean) & typeof method_5103)(arg0, method_5156);

// 822 obf: bootstrap.wt._ruo._bcg
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5156) => boolean) & typeof method_5102)(arg0, method_5156);

// 822 obf: bootstrap.bey.aN
const method_5157 = (
    arg0: { method_3049: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_3049();
};

// 822 obf: bootstrap.wt._rwq._bcg
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5157) => boolean) & typeof method_5103)(arg0, method_5157);

// 822 obf: bootstrap.wt._rup._bcg
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5157) => boolean) & typeof method_5102)(arg0, method_5157);

// 822 obf: bootstrap.bey.bn
const method_5158 = (
    arg0: {
        method_3045: (arg0: number) => void;
        method_2859: () => number;
        method_3047: () => number;
        getCurrentWidth: () => number;
        method_3046: (arg0: number) => void;
        method_2860: () => number;
        method_3049: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    arg0.method_3045(arg2.field_2679[arg2.field_2680]);
    if (arg0.method_2859() > arg0.method_3047() - arg0.getCurrentWidth()) {
        arg0.method_3045(arg0.method_3047() - arg0.getCurrentWidth());
    }
    if (arg0.method_2859() < 0) {
        arg0.method_3045(0);
    }
    arg0.method_3046(arg2.field_2679[arg2.field_2680 + 1]);
    if (arg0.method_2860() > arg0.method_3049() - arg0.getCurrentHeight()) {
        arg0.method_3046(arg0.method_3049() - arg0.getCurrentHeight());
    }
    if (arg0.method_2860() < 0) {
        arg0.method_3046(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3388(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qyo._bcg
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5158) => boolean) & typeof method_5103)(arg0, method_5158);

// 822 obf: bootstrap.wt._qrs._bcg
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5158) => boolean) & typeof method_5102)(arg0, method_5158);

// 822 obf: bootstrap.bey.bx
const method_5159 = (
    arg0: { method_519: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_519();
};

// 822 obf: bootstrap.wt._rwj._bcg
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5159) => boolean) & typeof method_5103)(arg0, method_5159);

// 822 obf: bootstrap.wt._rui._bcg
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5159) => boolean) & typeof method_5102)(arg0, method_5159);

// 822 obf: bootstrap.bey.V
const method_5160 = (
    arg0: { method_2859: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_2859();
};

// 822 obf: bootstrap.wt._rwk._bcg
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5160) => boolean) & typeof method_5103)(arg0, method_5160);

// 822 obf: bootstrap.wt._ruk._bcg
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5160) => boolean) & typeof method_5102)(arg0, method_5160);

// 822 obf: bootstrap.bey.U
const method_5161 = (
    arg0: { method_2860: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_2860();
};

// 822 obf: bootstrap.wt._rwl._bcg
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5161) => boolean) & typeof method_5103)(arg0, method_5161);

// 822 obf: bootstrap.wt._rul._bcg
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5161) => boolean) & typeof method_5102)(arg0, method_5161);

// 822 obf: bootstrap.wt._svb._bcg
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = field_6683.method_3317();
};

// 822 obf: bootstrap.wt._rry._bcg
ClientScriptOpCode.field_2615.execute = (arg0?: ClientScriptState): void => {};

// 822 obf: bootstrap.wt._rsa._bcg
ClientScriptOpCode.field_2616.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 1, '');
};

// 822 obf: bootstrap.wt._rsc._bcg
ClientScriptOpCode.field_2617.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 2, '');
};

// 822 obf: bootstrap.wt._rse._bcg
ClientScriptOpCode.field_2618.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 3, '');
};

// 822 obf: bootstrap.wt._rsf._bcg
ClientScriptOpCode.field_2619.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 4, '');
};

// 822 obf: bootstrap.wt._rsh._bcg
ClientScriptOpCode.field_2620.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 5, '');
};

// 822 obf: bootstrap.wt._rsi._bcg
ClientScriptOpCode.field_2621.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 6, '');
};

// 822 obf: bootstrap.wt._rsj._bcg
ClientScriptOpCode.field_2622.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 7, '');
};

// 822 obf: bootstrap.wt._rsk._bcg
ClientScriptOpCode.field_2623.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 8, '');
};

// 822 obf: bootstrap.wt._rsm._bcg
ClientScriptOpCode.field_2624.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 9, '');
};

// 822 obf: bootstrap.wt._rso._bcg
ClientScriptOpCode.field_2625.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6680.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 10, '');
};

// 822 obf: bootstrap.wt._svh._bcg
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6682.method_1814(var1, false);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var2 as typeof var2 & { method_3145: () => { length: number } }).method_3145().length;
};

// 822 obf: bootstrap.wt._svj._bcg
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6682.method_1814(var1, false);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_3145: () => { method_214: () => unknown }[] }).method_3145()[var2].method_214();
    if (var4 === undefined) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = var4 as string;
    }
};

// 822 obf: bootstrap.wt._svl._bcg
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 2;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = field_6682.method_1814(var1, false);
    if (var3 === null) {
        arg0.field_2680 += 2;
        return true;
    }
    arg0.field_2679[arg0.field_2680++] = (var3 as typeof var3 & { method_3145: () => { method_2790: () => number }[] })
        .method_3145()
        [var2].method_2790();
};

// 822 obf: bootstrap.wt._svd._bcg
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_6683.method_3319() as { length: number }).length;
    if (field_6683.method_3317() !== -1) {
        var1++;
    }
    arg0.field_2679[arg0.field_2680++] = var1;
};

// 822 obf: bootstrap.wt._sve._bcg
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_2679[--arg0.field_2680];
    if (field_6683.method_3317() !== -1) {
        if (var2 === 0) {
            arg0.field_2679[arg0.field_2680++] = field_6680.method_3317();
            return;
        }
        var2--;
    }
    const var3 = field_6683.method_3319();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_2679[arg0.field_2680++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 822 obf: bootstrap.wt._svg._bcg
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_2679[--arg0.field_2680];
    const var2 = field_6682.method_1814(var1, false);
    if (var2 === null) {
        arg0.field_2680++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_214: () => unknown } })
        .getBaseComponent(0)
        .method_214();
    if (var3 === undefined) {
        arg0.field_2681[arg0.field_2682++] = '';
    } else {
        arg0.field_2681[arg0.field_2682++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 822 obf: bootstrap.wt._rsq._bcg
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_2680 -= 3;
    const var1 = arg0.field_2679[arg0.field_2680];
    const var2 = arg0.field_2679[arg0.field_2680 + 1];
    const var3 = arg0.field_2679[arg0.field_2680 + 2];
    const var4 = field_6682.method_3218((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_2680 += 3;
        return true;
    }
    field_6683.method_3359();
    field_6683.method_3358(var4);
};

// 822 obf: bootstrap.bey.t
const method_5162 = (
    arg0: { method_2858: (arg0: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2858(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3391(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qyv._bcg
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5162) => boolean) & typeof method_5103)(arg0, method_5162);

// 822 obf: bootstrap.wt._qsb._bcg
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5162) => boolean) & typeof method_5102)(arg0, method_5162);

// 822 obf: bootstrap.bey.a9
const method_5163 = (
    arg0: { method_2458: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_2458();
};

// 822 obf: bootstrap.wt._rxa._bcg
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5163) => boolean) & typeof method_5103)(arg0, method_5163);

// 822 obf: bootstrap.wt._rvc._bcg
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5163) => boolean) & typeof method_5102)(arg0, method_5163);

// 822 obf: bootstrap.bey.aS
const method_5164 = (arg0: { method_3156: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_3156(var1);
};

// 822 obf: bootstrap.wt._qzu._bcg
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5164) => boolean) & typeof method_5103)(arg0, method_5164);

// 822 obf: bootstrap.wt._qsy._bcg
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5164) => boolean) & typeof method_5102)(arg0, method_5164);

// 822 obf: bootstrap.bey.bt
const method_5165 = (arg0: { method_3150: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3150(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._qyx._bcg
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5165) => boolean) & typeof method_5103)(arg0, method_5165);

// 822 obf: bootstrap.wt._qsc._bcg
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5165) => boolean) & typeof method_5102)(arg0, method_5165);

// 822 obf: bootstrap.bey.aG
const method_5166 = (
    arg0: { method_3149: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_3149();
};

// 822 obf: bootstrap.wt._rxc._bcg
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5166) => boolean) & typeof method_5103)(arg0, method_5166);

// 822 obf: bootstrap.wt._rvf._bcg
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5166) => boolean) & typeof method_5102)(arg0, method_5166);

// 822 obf: bootstrap.bey.j
const method_5167 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2865(ComponentModelType.field_2921);
    arg0.method_2866(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qza._bcg
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5167) => boolean) & typeof method_5103)(arg0, method_5167);

// 822 obf: bootstrap.wt._qsf._bcg
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5167) => boolean) & typeof method_5102)(arg0, method_5167);

// 822 obf: bootstrap.bey.ar
const method_5168 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_912() === 1 ? arg0.method_2867() : -1;
};

// 822 obf: bootstrap.wt._rxe._bcg
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5168) => boolean) & typeof method_5103)(arg0, method_5168);

// 822 obf: bootstrap.wt._rvh._bcg
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5168) => boolean) & typeof method_5102)(arg0, method_5168);

// 822 obf: bootstrap.bey.Z
const method_5169 = (
    arg0: {
        // 822 obf: bootstrap._mpd
        method_3199: () => number;
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_3199();
};

// 822 obf: bootstrap.wt._rxg._bcg
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5169) => boolean) & typeof method_5103)(arg0, method_5169);

// 822 obf: bootstrap.wt._rvj._bcg
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5169) => boolean) & typeof method_5102)(arg0, method_5169);

// 822 obf: bootstrap.bey.I
const method_5170 = (
    arg0: { method_3182: () => unknown; method_3183: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
) => {
    const var1 = arg0.method_3182();
    const var2 = arg0.method_3183();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_2679[arg2.field_2680++] = var1;
    arg2.field_2679[arg2.field_2680++] = var2;
};

// 822 obf: bootstrap.wt._rvk._bcg
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5170) => boolean) & typeof method_5102)(arg0, method_5170);

// 822 obf: bootstrap.wt._rxi._bcg
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5170) => boolean) & typeof method_5103)(arg0, method_5170);

// 822 obf: bootstrap.bey.H
const method_5171 = (arg0: { method_3158: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3158(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qzv._bcg
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5171) => boolean) & typeof method_5103)(arg0, method_5171);

// 822 obf: bootstrap.wt._qta._bcg
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5171) => boolean) & typeof method_5102)(arg0, method_5171);

// 822 obf: bootstrap.bey.bf
const method_5172 = (arg0: { method_3160: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3160(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qzw._bcg
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5172) => boolean) & typeof method_5103)(arg0, method_5172);

// 822 obf: bootstrap.wt._qtb._bcg
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5172) => boolean) & typeof method_5102)(arg0, method_5172);

// 822 obf: bootstrap.bey.aY
const method_5173 = (arg0: { method_3152: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3152(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qyz._bcg
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5173) => boolean) & typeof method_5103)(arg0, method_5173);

// 822 obf: bootstrap.wt._qsd._bcg
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5173) => boolean) & typeof method_5102)(arg0, method_5173);

// 822 obf: bootstrap.bey.G
const method_5174 = (
    arg0: { method_3213: (arg0: boolean) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3213(arg2.field_2679[--arg2.field_2680] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3402(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qzr._bcg
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5174) => boolean) & typeof method_5103)(arg0, method_5174);

// 822 obf: bootstrap.wt._qsv._bcg
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5174) => boolean) & typeof method_5102)(arg0, method_5174);

// 822 obf: bootstrap.bey.aW
const method_5175 = (arg0: { method_3153: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3153(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._qzs._bcg
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5175) => boolean) & typeof method_5103)(arg0, method_5175);

// 822 obf: bootstrap.wt._qsx._bcg
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5175) => boolean) & typeof method_5102)(arg0, method_5175);

// 822 obf: bootstrap.bey.ak
const method_5176 = (arg0: { method_3161: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3161(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._raa._bcg
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5176) => boolean) & typeof method_5103)(arg0, method_5176);

// 822 obf: bootstrap.wt._qtd._bcg
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5176) => boolean) & typeof method_5102)(arg0, method_5176);

// 822 obf: bootstrap.bey.ab
const method_5177 = (
    arg0: { method_3163: (arg0: boolean) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3163(arg2.field_2679[--arg2.field_2680] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3401(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rap._bcg
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5177) => boolean) & typeof method_5103)(arg0, method_5177);

// 822 obf: bootstrap.wt._qtu._bcg
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5177) => boolean) & typeof method_5102)(arg0, method_5177);

// 822 obf: bootstrap.bey.bB
const method_5178 = (
    arg0: { method_2855: (arg0: unknown) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2681[--arg2.field_2682];
    arg0.method_2855(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3389(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qzk._bcg
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5178) => boolean) & typeof method_5103)(arg0, method_5178);

// 822 obf: bootstrap.wt._qsp._bcg
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5178) => boolean) & typeof method_5102)(arg0, method_5178);

// 822 obf: bootstrap.bey.q
const method_5179 = (
    arg0: { method_2856: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._vuf
        field_2681: unknown[];
        // 822 obf: bootstrap._tj
        field_2682: number;
    }
): void => {
    arg2.field_2681[arg2.field_2682++] = arg0.method_2856();
};

// 822 obf: bootstrap.wt._rwn._bcg
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5179) => boolean) & typeof method_5103)(arg0, method_5179);

// 822 obf: bootstrap.wt._rum._bcg
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5179) => boolean) & typeof method_5102)(arg0, method_5179);

// 822 obf: bootstrap.bey.a0
const method_5180 = (
    arg0: { method_3200: (arg0: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3200(arg2.field_2679[--arg2.field_2680]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3397(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qzm._bcg
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5180) => boolean) & typeof method_5103)(arg0, method_5180);

// 822 obf: bootstrap.wt._qsr._bcg
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5180) => boolean) & typeof method_5102)(arg0, method_5180);

// 822 obf: bootstrap.bey.aB
const method_5181 = (
    arg0: {
        // 822 obf: bootstrap._mpd
        method_3199: () => number;
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_3199();
};

// 822 obf: bootstrap.wt._rxj._bcg
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5181) => boolean) & typeof method_5103)(arg0, method_5181);

// 822 obf: bootstrap.wt._rvm._bcg
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5181) => boolean) & typeof method_5102)(arg0, method_5181);

// 822 obf: bootstrap.bey.aQ
const method_5182 = (
    arg0: { method_3206: (arg0: number) => void; method_3208: (arg0: number) => void; method_3204: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 3;
    arg0.method_3206(arg2.field_2679[arg2.field_2680]);
    arg0.method_3208(arg2.field_2679[arg2.field_2680 + 1]);
    arg0.method_3204(arg2.field_2679[arg2.field_2680 + 2]);
};

// 822 obf: bootstrap.wt._qzo._bcg
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5182) => boolean) & typeof method_5103)(arg0, method_5182);

// 822 obf: bootstrap.wt._qss._bcg
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5182) => boolean) & typeof method_5102)(arg0, method_5182);

// 822 obf: bootstrap.bey.y
const method_5183 = (arg0: { method_3210: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3210(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qzp._bcg
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5183) => boolean) & typeof method_5103)(arg0, method_5183);

// 822 obf: bootstrap.wt._qsu._bcg
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5183) => boolean) & typeof method_5102)(arg0, method_5183);

// 822 obf: bootstrap.bey.ae
const method_5184 = (
    arg0: { method_3199: () => number; method_2856: () => string; getCurrentWidth: () => number; method_3203: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680];
    const var3 = arg0.method_3199();
    const var4 = field_6685.method_783(var3);
    if (var4 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_782 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_837: { method_569: () => unknown; method_554: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_782
    )(
        arg0.method_2856(),
        arg0.getCurrentWidth(),
        arg0.method_3203(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_1746 as {
                field_1747: unknown;
                field_1748: unknown;
                field_1749: unknown;
                field_1750: unknown;
                field_1751: unknown;
                field_1752: unknown;
                otherLevel: unknown;
                method_229: unknown;
                field_1753: unknown;
                field_1754: unknown;
                field_1755: unknown;
                field_1756: unknown;
            } & { modicon: { field_837: { method_569: () => unknown; method_554: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2679[arg2.field_2680++] = var5;
};

// 822 obf: bootstrap.wt._rxz._bcg
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5184) => boolean) & typeof method_5103)(arg0, method_5184);

// 822 obf: bootstrap.wt._rvx._bcg
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5184) => boolean) & typeof method_5102)(arg0, method_5184);

// 822 obf: bootstrap.bey.bC
const method_5185 = (
    arg0: { method_3199: () => number; method_2856: () => string; getCurrentWidth: () => number; method_3203: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg0.method_3199();
    const var3 = field_6685.method_783(var2);
    if (var3 === null) {
        arg2.field_2680++;
        return true;
    }
    const var4 = (
        FontRenderer.method_781 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_763: () => { method_764: () => unknown; method_769: () => unknown } },
            arg4: number,
            arg5: { field_837: { method_569: () => unknown; method_554: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_781
    )(
        arg0.method_2856(),
        arg0.getCurrentWidth(),
        arg0.method_3203(),
        var3 as { method_763: () => { method_764: () => unknown; method_769: () => unknown } },
        var1,
        (
            HardCodedSprites.field_1746 as {
                field_1747: unknown;
                field_1748: unknown;
                field_1749: unknown;
                field_1750: unknown;
                field_1751: unknown;
                field_1752: unknown;
                otherLevel: unknown;
                method_229: unknown;
                field_1753: unknown;
                field_1754: unknown;
                field_1755: unknown;
                field_1756: unknown;
            } & { modicon: { field_837: { method_569: () => unknown; method_554: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_2679[arg2.field_2680++] = var4![0];
    arg2.field_2679[arg2.field_2680++] = var4![1];
};

// 822 obf: bootstrap.wt._rya._bcg
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5185) => boolean) & typeof method_5103)(arg0, method_5185);

// 822 obf: bootstrap.wt._rvy._bcg
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5185) => boolean) & typeof method_5102)(arg0, method_5185);

// 822 obf: bootstrap.bey.ap
const method_5186 = (arg0: { method_3143: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3143(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qyr._bcg
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5186) => boolean) & typeof method_5103)(arg0, method_5186);

// 822 obf: bootstrap.wt._qrv._bcg
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5186) => boolean) & typeof method_5102)(arg0, method_5186);

// 822 obf: bootstrap.bey.aA
const method_5187 = (arg0: { method_2933: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2933(var1 === 1);
};

// 822 obf: bootstrap.wt._rac._bcg
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5187) => boolean) & typeof method_5103)(arg0, method_5187);

// 822 obf: bootstrap.wt._qtg._bcg
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5187) => boolean) & typeof method_5102)(arg0, method_5187);

// 822 obf: bootstrap.bey.aP
const method_5188 = (arg0: { method_2931: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2931(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._qyt._bcg
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5188) => boolean) & typeof method_5103)(arg0, method_5188);

// 822 obf: bootstrap.wt._qrz._bcg
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5188) => boolean) & typeof method_5102)(arg0, method_5188);

// 822 obf: bootstrap.bey.Q
const method_5189 = (arg0: { method_3212: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3212(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._raf._bcg
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5189) => boolean) & typeof method_5103)(arg0, method_5189);

// 822 obf: bootstrap.wt._qtj._bcg
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5189) => boolean) & typeof method_5102)(arg0, method_5189);

// 822 obf: bootstrap.bey.br
const method_5190 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_24: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_2679[arg2.field_2680]);
    arg0.setsetAspectRatioHeight(arg2.field_2679[arg2.field_2680 + 1]);
    field_6683.method_3356(arg0, arg1);
    if (arg0.method_24() === ComponentType.field_3122) {
        field_6683.method_3355(arg0, false);
    }
};

// 822 obf: bootstrap.wt._qyk._bcg
ClientScriptOpCode._if_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5190) => boolean) & typeof method_5103)(arg0, method_5190);

// 822 obf: bootstrap.wt._qrp._bcg
ClientScriptOpCode._cc_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5190) => boolean) & typeof method_5102)(arg0, method_5190);

// 822 obf: bootstrap.bey.au
const method_5191 = (arg0: { method_2874: () => unknown[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2680 -= 2;
    const var1 = arg0.method_2874();
    var1[0] = arg2.field_2679[arg2.field_2680];
    var1[1] = arg2.field_2679[arg2.field_2680 + 1];
};

// 822 obf: bootstrap.wt._rae._bcg
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5191) => boolean) & typeof method_5103)(arg0, method_5191);

// 822 obf: bootstrap.wt._qth._bcg
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5191) => boolean) & typeof method_5102)(arg0, method_5191);

// 822 obf: bootstrap.bey.bb
const method_5192 = (arg0: { method_2881: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2881(arg2.field_2679[--arg2.field_2680] === 1);
};

// 822 obf: bootstrap.wt._qzf._bcg
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5192) => boolean) & typeof method_5103)(arg0, method_5192);

// 822 obf: bootstrap.wt._qsk._bcg
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5192) => boolean) & typeof method_5102)(arg0, method_5192);

// 822 obf: bootstrap.bey.C
const method_5193 = (
    arg0: {
        method_2886: (arg0: number) => void;
        method_2888: (arg0: number) => void;
        method_2890: (arg0: number) => void;
        method_2892: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 4;
    arg0.method_2886(arg2.field_2679[arg2.field_2680]);
    arg0.method_2888(arg2.field_2679[arg2.field_2680 + 1]);
    arg0.method_2890(arg2.field_2679[arg2.field_2680 + 2]);
    arg0.method_2892(arg2.field_2679[arg2.field_2680 + 3]);
};

// 822 obf: bootstrap.wt._qzg._bcg
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5193) => boolean) & typeof method_5103)(arg0, method_5193);

// 822 obf: bootstrap.wt._qsm._bcg
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5193) => boolean) & typeof method_5102)(arg0, method_5193);

// 822 obf: bootstrap.bey.a
const method_5194 = (
    arg0: { method_2873: (arg0: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2873(arg2.field_2679[--arg2.field_2680]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3395(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rab._bcg
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5194) => boolean) & typeof method_5103)(arg0, method_5194);

// 822 obf: bootstrap.wt._qtf._bcg
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5194) => boolean) & typeof method_5102)(arg0, method_5194);

// 822 obf: bootstrap.bey.Y
const method_5195 = (
    arg0: { method_2901: (arg0: number) => void; getStaticID: () => number; method_1738: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    arg0.method_2901(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3393(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qze._bcg
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5195) => boolean) & typeof method_5103)(arg0, method_5195);

// 822 obf: bootstrap.wt._qsi._bcg
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5195) => boolean) & typeof method_5102)(arg0, method_5195);

// 822 obf: bootstrap.bey.aq
const method_5196 = (
    arg0: {
        method_2235: (arg0: unknown) => void;
        method_3171: (arg0: number) => void;
        method_3173: (arg0: number) => void;
        method_3175: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 4;
    arg0.method_2235(arg2.field_2679[arg2.field_2680]);
    arg0.method_3171(arg2.field_2679[arg2.field_2680 + 1]);
    arg0.method_3173(arg2.field_2679[arg2.field_2680 + 2]);
    arg0.method_3175(arg2.field_2679[arg2.field_2680 + 3]);
};

// 822 obf: bootstrap.wt._ray._bcg
ClientScriptOpCode.field_2597.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5196) => boolean) & typeof method_5103)(arg0, method_5196);

// 822 obf: bootstrap.wt._quf._bcg
ClientScriptOpCode.field_2585.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5196) => boolean) & typeof method_5102)(arg0, method_5196);

// 822 obf: bootstrap.bey.n
const method_5197 = (
    arg0: { getSkyBoxZAngle: (arg0: unknown) => void; method_3170: (arg0: unknown) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 2;
    arg0.getSkyBoxZAngle(arg2.field_2679[arg2.field_2680]);
    arg0.method_3170(arg2.field_2679[arg2.field_2680 + 1]);
};

// 822 obf: bootstrap.wt._rba._bcg
ClientScriptOpCode.field_2598.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5197) => boolean) & typeof method_5103)(arg0, method_5197);

// 822 obf: bootstrap.wt._quh._bcg
ClientScriptOpCode.field_2586.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5197) => boolean) & typeof method_5102)(arg0, method_5197);

// 822 obf: bootstrap.bey.v
const method_5198 = (
    arg0: {
        // 822 obf: bootstrap._hwr
        field_4090: number;
        // 822 obf: bootstrap._hwt
        field_4091: number;

        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._kae
        method_2900: (arg0: boolean) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 4;
    arg0.field_4090 = arg2.field_2679[arg2.field_2680];
    arg0.field_4091 = arg2.field_2679[arg2.field_2680 + 1];
    if (arg2.field_2679[arg2.field_2680 + 2] === 1) {
        arg0.method_2865(9);
    } else {
        arg0.method_2865(ComponentModelType.field_2927);
    }
    const var1 = arg2.field_2679[arg2.field_2680 + 3] === 1;
    arg0.method_2900(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rbk._bcg
ClientScriptOpCode.field_2599.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5198) => boolean) & typeof method_5103)(arg0, method_5198);

// 822 obf: bootstrap.wt._qus._bcg
ClientScriptOpCode.field_2587.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5198) => boolean) & typeof method_5102)(arg0, method_5198);

// 822 obf: bootstrap.bey.av
const method_5199 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: unknown) => void;

        // 822 obf: bootstrap._vhz
        method_2868: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2865(ComponentModelType.field_2924);
    const var1 = field_6680.method_1809();
    if (var1 !== undefined) {
        arg0.method_2866(var1.method_1737());
    } else {
        arg0.method_2866(0);
    }
    arg0.method_2868(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rbl._bcg
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5199) => boolean) & typeof method_5103)(arg0, method_5199);

// 822 obf: bootstrap.wt._qut._bcg
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5199) => boolean) & typeof method_5102)(arg0, method_5199);

// 822 obf: bootstrap.wt._sbt._bcg
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg0.field_2679[arg0.field_2680++] = field_6680.method_1809().method_1737() as number;
};

// 822 obf: bootstrap.bey.P
const method_5200 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: unknown) => void;

        // 822 obf: bootstrap._vhz
        method_2868: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2865(ComponentModelType.field_2923);
    const var1 = field_6680.method_1809();
    if (var1 !== undefined) {
        arg0.method_2866(var1.method_1737());
    } else {
        arg0.method_2866(0);
    }
    arg0.method_2868(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rat._bcg
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5200) => boolean) & typeof method_5103)(arg0, method_5200);

// 822 obf: bootstrap.wt._qtz._bcg
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5200) => boolean) & typeof method_5102)(arg0, method_5200);

// 822 obf: bootstrap.bey.az
const method_5201 = (
    arg0: {
        method_2903: () => unknown[];
        method_2871: () => unknown[];
        method_2873: (arg0: number) => void;
        getStaticID: () => number;
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_2680 -= 6;
    const var1 = arg0.method_2903();
    var1[0] = arg2.field_2679[arg2.field_2680];
    var1[1] = arg2.field_2679[arg2.field_2680 + 1];
    const var2 = arg0.method_2871();
    var2[0] = arg2.field_2679[arg2.field_2680 + 2];
    var2[1] = arg2.field_2679[arg2.field_2680 + 3];
    var2[2] = arg2.field_2679[arg2.field_2680 + 4];
    arg0.method_2873(arg2.field_2679[arg2.field_2680 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3395(false, arg0.method_1738());
        field_6684.method_3396(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._qzc._bcg
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5201) => boolean) & typeof method_5103)(arg0, method_5201);

// 822 obf: bootstrap.wt._qsh._bcg
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5201) => boolean) & typeof method_5102)(arg0, method_5201);

// 822 obf: bootstrap.bey.E
const method_5202 = (
    arg0: { method_2872: () => unknown },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    arg2.field_2679[arg2.field_2680++] = arg0.method_2872();
};

// 822 obf: bootstrap.wt._rwr._bcg
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5202) => boolean) & typeof method_5103)(arg0, method_5202);

// 822 obf: bootstrap.wt._rur._bcg
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5202) => boolean) & typeof method_5102)(arg0, method_5202);

// 822 obf: bootstrap.bey.ay
const method_5203 = (
    arg0: {
        // 822 obf: bootstrap._vif
        method_2871: () => unknown[];
    },
    arg1: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2871();
    arg1.field_2679[arg1.field_2680++] = var1[arg2];
};

// 822 obf: bootstrap.bey.g
const method_5204 = (
    arg0: {
        // 822 obf: bootstrap._vif
        method_2871: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    method_5203(arg0, arg2, 0);
};

// 822 obf: bootstrap.wt._rwt._bcg
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5204) => boolean) & typeof method_5103)(arg0, method_5204);

// 822 obf: bootstrap.wt._rus._bcg
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5204) => boolean) & typeof method_5102)(arg0, method_5204);

// 822 obf: bootstrap.bey.d
const method_5205 = (
    arg0: {
        // 822 obf: bootstrap._vif
        method_2871: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    method_5203(arg0, arg2, 1);
};

// 822 obf: bootstrap.wt._rww._bcg
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5205) => boolean) & typeof method_5103)(arg0, method_5205);

// 822 obf: bootstrap.wt._ruv._bcg
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5205) => boolean) & typeof method_5102)(arg0, method_5205);

// 822 obf: bootstrap.bey.c
const method_5206 = (
    arg0: {
        // 822 obf: bootstrap._vif
        method_2871: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    method_5203(arg0, arg2, 2);
};

// 822 obf: bootstrap.wt._rwu._bcg
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5206) => boolean) & typeof method_5103)(arg0, method_5206);

// 822 obf: bootstrap.wt._rut._bcg
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5206) => boolean) & typeof method_5102)(arg0, method_5206);

// 822 obf: bootstrap.bey.J
const method_5207 = (
    arg0: {
        // 822 obf: bootstrap._vjs
        method_2903: () => unknown[];
    },
    arg1: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2903();
    arg1.field_2679[arg1.field_2680++] = var1[arg2];
};

// 822 obf: bootstrap.bey.ao
const method_5208 = (
    arg0: {
        // 822 obf: bootstrap._vjs
        method_2903: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    method_5207(arg0, arg2, 0);
};

// 822 obf: bootstrap.wt._rwy._bcg
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5208) => boolean) & typeof method_5103)(arg0, method_5208);

// 822 obf: bootstrap.wt._ruy._bcg
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5208) => boolean) & typeof method_5102)(arg0, method_5208);

// 822 obf: bootstrap.bey.ai
const method_5209 = (
    arg0: {
        // 822 obf: bootstrap._vjs
        method_2903: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._ti
        field_2680: number;
        // 822 obf: bootstrap._vue
        field_2679: unknown[];
    }
): void => {
    method_5207(arg0, arg2, 1);
};

// 822 obf: bootstrap.wt._rwz._bcg
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5209) => boolean) & typeof method_5103)(arg0, method_5209);

// 822 obf: bootstrap.wt._rva._bcg
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5209) => boolean) & typeof method_5102)(arg0, method_5209);

// 822 obf: bootstrap.bey.a1
const method_5210 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680] - 1;
    if (arg0.method_912() !== ComponentModelType.field_2925) {
        throw new Error('991 ');
    }
    const var3 = field_6681.method_1505(Js5ConfigGroup_.field_623.field_614, arg0.method_2867());
    if (var3 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    let var4 = arg0.method_2894();
    if (var4 === undefined) {
        var4 = (
            class_25 as ((arg0: unknown) => {
                method_2412: () => unknown;
                method_3453: (arg0: unknown) => void;
                method_2010: () => undefined;
                method_2405: () => undefined;
                method_2406: () => undefined;
                method_2407: () => undefined;
                method_1833: () => undefined;
                method_1109: () => undefined;
            }) &
                typeof class_25
        )({
            field_1691: var3,
            field_3525: true
        });
        arg0.method_2895(var4);
    }
    (var4 as { method_3453: (arg0: number) => void }).method_3453((class_25.method_3451() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2408: () => { length: number } }).method_2408().length) {
        throw new Error('992 ' + var2);
    }
    (var4 as { method_2010: () => number[] }).method_2010()[var2] = var1;
};

// 822 obf: bootstrap.wt._rfb._bcg
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5210) => boolean) & typeof method_5103)(arg0, method_5210);

// 822 obf: bootstrap.wt._rfd._bcg
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5210) => boolean) & typeof method_5102)(arg0, method_5210);

// 822 obf: bootstrap.bey.D
const method_5211 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680] - 1;
    if (arg0.method_912() !== ComponentModelType.field_2922) {
        throw new Error('993 ');
    }
    const var3 = field_6681.method_1505(Js5ConfigGroup_.field_623.field_614, arg0.method_2867());
    if (var3 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    let var4 = arg0.method_2894();
    if (var4 === undefined) {
        var4 = (
            class_25 as ((arg0: unknown) => {
                method_2412: () => unknown;
                method_3453: (arg0: unknown) => void;
                method_2010: () => undefined;
                method_2405: () => undefined;
                method_2406: () => undefined;
                method_2407: () => undefined;
                method_1833: () => undefined;
                method_1109: () => undefined;
            }) &
                typeof class_25
        )({
            field_1691: var3,
            field_3525: false
        });
        arg0.method_2895(var4);
    }
    (var4 as { method_3453: (arg0: number) => void }).method_3453((class_25.method_3452() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2428: () => { length: number } }).method_2428().length) {
        throw new Error('994 ' + var2);
    }
    (var4 as { method_2010: () => number[] }).method_2010()[var2] = var1;
};

// 822 obf: bootstrap.wt._rfe._bcg
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5211) => boolean) & typeof method_5103)(arg0, method_5211);

// 822 obf: bootstrap.wt._rff._bcg
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5211) => boolean) & typeof method_5102)(arg0, method_5211);

// 822 obf: bootstrap.bey.aU
const method_5212 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680] - 1;
    let var3 = var2;
    const var4 = arg0.method_912();
    if (var4 !== ComponentModelType.field_2925 && var4 !== ComponentModelType.field_2922) {
        throw new Error('995 ');
    }
    const var5 = field_6681.method_1505(Js5ConfigGroup_.field_623.field_614, arg0.method_2867());
    if (var5 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    let var6 = arg0.method_2894();
    if (var6 === undefined) {
        var6 = (
            class_25 as ((arg0: unknown) => {
                method_2412: () => unknown;
                method_3453: (arg0: unknown) => void;
                method_2010: () => undefined;
                method_2405: () => undefined;
                method_2406: () => undefined;
                method_2407: () => undefined;
                method_1833: () => undefined;
                method_1109: () => undefined;
            }) &
                typeof class_25
        )({
            field_1691: var5,
            field_3525: var4 === ComponentModelType.field_2925
        });
        arg0.method_2895(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_2925) {
        var7 = class_25.method_3451();
    } else {
        var7 = class_25.method_3452();
    }
    (var6 as { method_3453: (arg0: number) => void }).method_3453((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2431: () => unknown }).method_2431();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('996 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1833: () => unknown }).method_1833();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('997 ' + (var2 + 1));
    }
    (var6 as { method_1833: () => number[] }).method_1833()[var3] = var1;
};

// 822 obf: bootstrap.wt._rfi._bcg
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5212) => boolean) & typeof method_5103)(arg0, method_5212);

// 822 obf: bootstrap.wt._rfj._bcg
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5212) => boolean) & typeof method_5102)(arg0, method_5212);

// 822 obf: bootstrap.bey.aX
const method_5213 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_2679[--arg2.field_2680];
    const var2 = arg2.field_2679[--arg2.field_2680] - 1;
    let var3 = var2;
    const var4 = arg0.method_912();
    if (var4 !== ComponentModelType.field_2925 && var4 !== ComponentModelType.field_2922) {
        throw new Error('998 ');
    }
    const var5 = field_6681.method_1505(Js5ConfigGroup_.field_623.field_614, arg0.method_2867());
    if (var5 === null) {
        arg2.field_2680 += 2;
        return true;
    }
    let var6 = arg0.method_2894();
    if (var6 === undefined) {
        var6 = (
            class_25 as ((arg0: unknown) => {
                method_2412: () => unknown;
                method_3453: (arg0: unknown) => void;
                method_2010: () => undefined;
                method_2405: () => undefined;
                method_2406: () => undefined;
                method_2407: () => undefined;
                method_1833: () => undefined;
                method_1109: () => undefined;
            }) &
                typeof class_25
        )({
            field_1691: var5,
            field_3525: var4 === ComponentModelType.field_2925
        });
        arg0.method_2895(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_2925) {
        var7 = class_25.method_3451();
    } else {
        var7 = class_25.method_3452();
    }
    (var6 as { method_3453: (arg0: number) => void }).method_3453((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2432: () => unknown }).method_2432();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('999 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1109: () => unknown }).method_1109();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1000 ' + (var2 + 1));
    }
    (var6 as { method_1109: () => number[] }).method_1109()[var3] = var1;
};

// 822 obf: bootstrap.wt._rfk._bcg
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5213) => boolean) & typeof method_5103)(arg0, method_5213);

// 822 obf: bootstrap.wt._rfm._bcg
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5213) => boolean) & typeof method_5102)(arg0, method_5213);

// 822 obf: bootstrap.bey.aa
const method_5214 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vjp
        method_2895: (arg0: undefined) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2865(ComponentModelType.field_2922);
    arg0.method_2895(undefined);
    arg0.method_2866(arg2.field_2679[--arg2.field_2680]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._ras._bcg
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5214) => boolean) & typeof method_5103)(arg0, method_5214);

// 822 obf: bootstrap.wt._qtx._bcg
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5214) => boolean) & typeof method_5102)(arg0, method_5214);

// 822 obf: bootstrap.bey.s
const method_5215 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vjp
        method_2895: (arg0: undefined) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2865(ComponentModelType.field_2925);
    arg0.method_2895(undefined);
    arg0.method_2866(arg2.field_2679[--arg2.field_2680]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rau._bcg
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5215) => boolean) & typeof method_5103)(arg0, method_5215);

// 822 obf: bootstrap.wt._qub._bcg
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5215) => boolean) & typeof method_5102)(arg0, method_5215);

// 822 obf: bootstrap.bey.aF
const method_5216 = (
    arg0: {
        // 822 obf: bootstrap._vhv
        method_2865: (arg0: number) => void;

        // 822 obf: bootstrap._vhw
        method_2866: (arg0: number) => void;

        // 822 obf: bootstrap._hjl
        getStaticID: () => number;

        // 822 obf: bootstrap._hjj
        method_1738: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2865(ComponentModelType.field_2924);
    arg0.method_2866(arg2.field_2679[--arg2.field_2680]);
    if (arg0.getStaticID() === -1 && !arg1.method_3148()) {
        field_6684.method_3392(false, arg0.method_1738());
    }
};

// 822 obf: bootstrap.wt._rav._bcg
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5216) => boolean) & typeof method_5103)(arg0, method_5216);

// 822 obf: bootstrap.wt._quc._bcg
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5216) => boolean) & typeof method_5102)(arg0, method_5216);

// 822 obf: bootstrap.bey.aV
const method_5217 = (arg0: { method_2809: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2809(arg2.field_2679[--arg2.field_2680]);
};

// 822 obf: bootstrap.wt._rcu._bcg
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5217) => boolean) & typeof method_5103)(arg0, method_5217);

// 822 obf: bootstrap.wt._qwb._bcg
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5217) => boolean) & typeof method_5102)(arg0, method_5217);

// 822 obf: bootstrap.bey.aZ
const method_5218 = (arg0: ClientModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_2680 -= 10;
    field_6686[0] = arg2.field_2679[arg2.field_2680 + 6];
    field_6686[1] = -arg2.field_2679[arg2.field_2680 + 7];
    field_6686[2] = arg2.field_2679[arg2.field_2680 + 8];
    (field_6686 as Float32Array<ArrayBuffer> | number[]) = (
        vec3.normalize as ((arg0: typeof field_6686) => number[]) & typeof vec3.normalize
    )(field_6686);
    (
        arg0.method_2923 as ((
            arg0: typeof field_6680,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number[],
            arg5: typeof field_6686,
            arg6: number
        ) => void) &
            typeof arg0.method_2923
    )(
        field_6680,
        arg2.field_2679[arg2.field_2680] / 256,
        arg2.field_2679[arg2.field_2680 + 1] / 256,
        arg2.field_2679[arg2.field_2680 + 2] / 256,
        [
            Math.max(Math.min(arg2.field_2679[arg2.field_2680 + 3] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2679[arg2.field_2680 + 4] / 255, 1), 0),
            Math.max(Math.min(arg2.field_2679[arg2.field_2680 + 5] / 255, 1), 0)
        ],
        field_6686,
        arg2.field_2679[arg2.field_2680 + 9]
    );
};

// 822 obf: bootstrap.wt._qzh._bcg
ClientScriptOpCode._if_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5218) => boolean) & typeof method_5103)(arg0, method_5218);

// 822 obf: bootstrap.wt._qsn._bcg
ClientScriptOpCode._cc_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5218) => boolean) & typeof method_5102)(arg0, method_5218);

// 822 obf: bootstrap.bey.aL
const method_5219 = (arg0: ClientModel, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2924();
};

// 822 obf: bootstrap.wt._qzj._bcg
ClientScriptOpCode._if_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5103 as ((arg0_2: typeof arg0, arg1: typeof method_5219) => boolean) & typeof method_5103)(arg0, method_5219);

// 822 obf: bootstrap.wt._qso._bcg
ClientScriptOpCode._cc_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5102 as ((arg0_2: typeof arg0, arg1: typeof method_5219) => boolean) & typeof method_5102)(arg0, method_5219);

// 822 obf: bootstrap.wt._szj._bcg
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_6680.interfaceManager.method_3284();
    arg0.field_2679[arg0.field_2680++] = var1 === undefined ? -1 : var1.method_1738();
};

// 822 obf: bootstrap.wt._szk._bcg
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_6680.interfaceManager.method_3323(arg0.field_2679[--arg0.field_2680] === 1);
};
