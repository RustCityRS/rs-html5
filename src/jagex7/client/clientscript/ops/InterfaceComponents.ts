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
import { class_81 } from '../../../unidentified/class_81';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 831 obf: bootstrap.bkr.aE
let field_7101: {
    // 831 obf: bootstrap._il
    field_1946: typeof ConfigProvider;
    // 831 obf: bootstrap._cpq
    interfaceManager: {
        method_3067: () => { method_1735: () => number };
        method_3936: (arg0: boolean) => void;
        method_3951: (
            arg0:
                | {
                      method_2244: (arg0: number) => void;
                      method_2245: (arg0: number) => void;
                      method_2237: (arg0: number) => void;
                      method_2239: (arg0: number) => void;
                      method_1163: () => number;
                      getStaticID: () => number;
                      method_1735: () => number;
                  }
                | {
                      method_2246: (arg0: number) => void;
                      method_2247: (arg0: number) => void;
                      method_1163: () => number;
                      method_2894: (arg0: number) => void;
                      method_2896: (arg0: number) => void;
                      method_2241: (arg0: number) => void;
                      method_2243: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1163: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3950: (
            arg0:
                | {
                      method_2244: (arg0: number) => void;
                      method_2245: (arg0: number) => void;
                      method_2237: (arg0: number) => void;
                      method_2239: (arg0: number) => void;
                      method_1163: () => number;
                      getStaticID: () => number;
                      method_1735: () => number;
                  }
                | {
                      method_2246: (arg0: number) => void;
                      method_2247: (arg0: number) => void;
                      method_1163: () => number;
                      method_2894: (arg0: number) => void;
                      method_2896: (arg0: number) => void;
                      method_2241: (arg0: number) => void;
                      method_2243: (arg0: number) => void;
                  }
                | { method_2607: (arg0: number) => void; method_2609: (arg0: number) => void; method_1163: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_1163: () => number;
                  },
            arg1: boolean
        ) => void;
        method_3957: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
        method_2265: (arg0: unknown) => { method_2182: () => unknown };
        method_3932: () => number;
        method_3934: () => unknown;
        method_2360: () => void;
        method_2942: (arg0: unknown) => void;
    };
    // 831 obf: bootstrap._cnq
    field_287: {
        method_3916: (arg0: boolean, arg1: unknown) => void;
        method_3915: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_3914: (arg0: boolean, arg1: unknown) => void;
        method_3911: (arg0: boolean, arg1: unknown) => void;
        method_3904: (arg0: boolean, arg1: unknown) => void;
        method_3903: (arg0: boolean, arg1: unknown) => void;
        method_3912: (arg0: boolean, arg1: unknown) => void;
        method_3909: (arg0: boolean, arg1: unknown) => void;
        method_3910: (arg0: boolean, arg1: unknown) => void;
        method_3907: (arg0: boolean, arg1: unknown) => void;
        method_3905: (arg0: boolean, arg1: unknown) => void;
        method_3906: (arg0: boolean, arg1: unknown) => void;
        method_3917: (arg0: boolean, arg1: unknown) => void;
        method_3918: (arg0: boolean, arg1: unknown) => void;
        method_3902: (arg0: boolean, arg1: unknown) => void;
        method_3913: (arg0: boolean, arg1: unknown) => void;
        method_3908: (arg0: boolean, arg1: unknown) => void;
    };
    // 831 obf: bootstrap._cls
    field_2884: { method_1406: (arg0: unknown) => unknown };

    // 831 obf: bootstrap.ifbuttonx
    ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

    // 831 obf: bootstrap._osd
    method_3932: () => number;

    // 831 obf: bootstrap._clb
    method_1810: () => { method_1734: () => unknown };
};
// 831 obf: bootstrap.bkr.ac
let field_7102: typeof field_7101.field_1946;
// 831 obf: bootstrap.bkr.S
let field_7103: InterfaceList;
// 831 obf: bootstrap.bkr.aK
let field_7104: {
    // 831 obf: bootstrap._ovo
    method_3951: (
        arg0:
            | {
                  method_2244: (arg0: number) => void;
                  method_2245: (arg0: number) => void;
                  method_2237: (arg0: number) => void;
                  method_2239: (arg0: number) => void;
                  method_1163: () => number;
                  getStaticID: () => number;
                  method_1735: () => number;
              }
            | {
                  method_2246: (arg0: number) => void;
                  method_2247: (arg0: number) => void;
                  method_1163: () => number;
                  method_2894: (arg0: number) => void;
                  method_2896: (arg0: number) => void;
                  method_2241: (arg0: number) => void;
                  method_2243: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1163: () => number;
              },
        arg1: unknown
    ) => void;

    // 831 obf: bootstrap._ovm
    method_3950: (
        arg0:
            | {
                  method_2244: (arg0: number) => void;
                  method_2245: (arg0: number) => void;
                  method_2237: (arg0: number) => void;
                  method_2239: (arg0: number) => void;
                  method_1163: () => number;
                  getStaticID: () => number;
                  method_1735: () => number;
              }
            | {
                  method_2246: (arg0: number) => void;
                  method_2247: (arg0: number) => void;
                  method_1163: () => number;
                  method_2894: (arg0: number) => void;
                  method_2896: (arg0: number) => void;
                  method_2241: (arg0: number) => void;
                  method_2243: (arg0: number) => void;
              }
            | { method_2607: (arg0: number) => void; method_2609: (arg0: number) => void; method_1163: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_1163: () => number;
              },
        arg1: boolean
    ) => void;

    // 831 obf: bootstrap._owm
    method_3957: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;

    // 831 obf: bootstrap._hod
    method_2265: (arg0: unknown) => { method_2182: () => unknown };

    // 831 obf: bootstrap._osd
    method_3932: () => number;

    // 831 obf: bootstrap._osg
    method_3934: () => unknown;

    // 831 obf: bootstrap._ovu
    method_2360: () => void;

    // 831 obf: bootstrap._ovs
    method_2942: (arg0: unknown) => void;
};
// 831 obf: bootstrap.bkr.bB
let field_7105: {
    // 831 obf: bootstrap._lpc
    method_3916: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lpa
    method_3915: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 831 obf: bootstrap._loy
    method_3914: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lot
    method_3911: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._loh
    method_3904: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lof
    method_3903: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lov
    method_3912: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lop
    method_3909: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lor
    method_3910: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lon
    method_3907: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._loj
    method_3905: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lom
    method_3906: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lpd
    method_3917: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lpe
    method_3918: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._lob
    method_3902: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._low
    method_3913: (arg0: boolean, arg1: unknown) => void;

    // 831 obf: bootstrap._loo
    method_3908: (arg0: boolean, arg1: unknown) => void;
};
// 831 obf: bootstrap.bkr.L
let field_7106: {
    // 831 obf: bootstrap._baa
    method_1406: (arg0: unknown) => unknown;
};
// 831 obf: bootstrap.bkr.a4
let field_7107 = new Float32Array(3);
// 831 obf: bootstrap.bkr.aM
let method_5273: typeof InterfaceCore.method_2326;
// 831 obf: bootstrap.bkr.aL
let method_5274: typeof InterfaceCore.method_2328;
// 831 obf: bootstrap.bkr.aI
let method_5275: (
    arg0: { field_639: number[]; field_640: number; field_641: string[]; field_642: number } | { field_639: unknown[]; field_640: number }
) => unknown;

// 831 obf: bootstrap.bkr.bF
// 831 obf: bootstrap.bkr
export class InterfaceComponents {
    private constructor() {}

    // 831 obf: bootstrap.bkr._bg
    static method_21(
        arg0: {
            // 831 obf: bootstrap._il
            field_1946: typeof ConfigProvider;
            // 831 obf: bootstrap._cpq
            interfaceManager: {
                method_3067: () => { method_1735: () => number };
                method_3936: (arg0: boolean) => void;
                method_3951: (
                    arg0:
                        | {
                              method_2244: (arg0: number) => void;
                              method_2245: (arg0: number) => void;
                              method_2237: (arg0: number) => void;
                              method_2239: (arg0: number) => void;
                              method_1163: () => number;
                              getStaticID: () => number;
                              method_1735: () => number;
                          }
                        | {
                              method_2246: (arg0: number) => void;
                              method_2247: (arg0: number) => void;
                              method_1163: () => number;
                              method_2894: (arg0: number) => void;
                              method_2896: (arg0: number) => void;
                              method_2241: (arg0: number) => void;
                              method_2243: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1163: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3950: (
                    arg0:
                        | {
                              method_2244: (arg0: number) => void;
                              method_2245: (arg0: number) => void;
                              method_2237: (arg0: number) => void;
                              method_2239: (arg0: number) => void;
                              method_1163: () => number;
                              getStaticID: () => number;
                              method_1735: () => number;
                          }
                        | {
                              method_2246: (arg0: number) => void;
                              method_2247: (arg0: number) => void;
                              method_1163: () => number;
                              method_2894: (arg0: number) => void;
                              method_2896: (arg0: number) => void;
                              method_2241: (arg0: number) => void;
                              method_2243: (arg0: number) => void;
                          }
                        | { method_2607: (arg0: number) => void; method_2609: (arg0: number) => void; method_1163: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_1163: () => number;
                          },
                    arg1: boolean
                ) => void;
                method_3957: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
                method_2265: (arg0: unknown) => { method_2182: () => unknown };
                method_3932: () => number;
                method_3934: () => unknown;
                method_2360: () => void;
                method_2942: (arg0: unknown) => void;
            };
            // 831 obf: bootstrap._cnq
            field_287: {
                method_3916: (arg0: boolean, arg1: unknown) => void;
                method_3915: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_3914: (arg0: boolean, arg1: unknown) => void;
                method_3911: (arg0: boolean, arg1: unknown) => void;
                method_3904: (arg0: boolean, arg1: unknown) => void;
                method_3903: (arg0: boolean, arg1: unknown) => void;
                method_3912: (arg0: boolean, arg1: unknown) => void;
                method_3909: (arg0: boolean, arg1: unknown) => void;
                method_3910: (arg0: boolean, arg1: unknown) => void;
                method_3907: (arg0: boolean, arg1: unknown) => void;
                method_3905: (arg0: boolean, arg1: unknown) => void;
                method_3906: (arg0: boolean, arg1: unknown) => void;
                method_3917: (arg0: boolean, arg1: unknown) => void;
                method_3918: (arg0: boolean, arg1: unknown) => void;
                method_3902: (arg0: boolean, arg1: unknown) => void;
                method_3913: (arg0: boolean, arg1: unknown) => void;
                method_3908: (arg0: boolean, arg1: unknown) => void;
            };
            // 831 obf: bootstrap._cls
            field_2884: { method_1406: (arg0: unknown) => unknown };

            // 831 obf: bootstrap.ifbuttonx
            ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

            // 831 obf: bootstrap._osd
            method_3932: () => number;

            // 831 obf: bootstrap._clb
            method_1810: () => { method_1734: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_7101 = arg0;
        field_7102 = field_7101.field_1946;
        field_7103 = arg1;
        field_7104 = field_7101.interfaceManager;
        field_7105 = field_7101.field_287;
        field_7106 = field_7101.field_2884;
        method_5273 = InterfaceCore.method_2326;
        method_5274 = InterfaceCore.method_2328;
        method_5275 = InterfaceCore.method_2330;
    }
}

// 831 obf: bootstrap.bkr.y
const method_5276 = (
    arg0: {
        // 831 obf: bootstrap._hqa
        method_2298: (arg0: number, arg1: number) => void;

        // 831 obf: bootstrap._hqb
        method_2299: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.field_640 -= 2;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1];
    const var3 = field_7102.method_1483(Js5ConfigGroup_.field_1278.field_1267, var1);
    if (var3 === null) {
        arg2.field_640 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2707: () => unknown }).method_2707()) {
        arg0.method_2298(var1, var2);
    } else {
        arg0.method_2299(var1);
    }
};

// 831 obf: bootstrap.re._riu._bcq
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5276) => boolean) & typeof method_5274)(arg0, method_5276);

// 831 obf: bootstrap.re._rbg._bcq
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5276) => boolean) & typeof method_5273)(arg0, method_5276);

// 831 obf: bootstrap.re._rbm._bcq
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5276) => boolean) & typeof method_5273)(arg0, method_5276);

// 831 obf: bootstrap.bkr.aU
const method_5277 = (
    arg0: {
        // 831 obf: bootstrap._hqa
        method_2298: (arg0: unknown, arg1: unknown) => void;

        // 831 obf: bootstrap._hqb
        method_2299: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_641[--arg2.field_642];
    const var3 = field_7102.method_1483(Js5ConfigGroup_.field_1278.field_1267, var1);
    if (var3 === null) {
        arg2.field_640++;
        arg2.field_642++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2706: () => unknown }).method_2706()) {
        arg0.method_2298(var1, var2);
    } else {
        arg0.method_2299(var1);
    }
};

// 831 obf: bootstrap.re._riw._bcq
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5277) => boolean) & typeof method_5274)(arg0, method_5277);

// 831 obf: bootstrap.re._rbh._bcq
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5277) => boolean) & typeof method_5273)(arg0, method_5277);

// 831 obf: bootstrap.bkr.M
const method_5278 = (
    arg0: { method_2900: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_640 -= 3;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1];
    const var3 = arg2.field_639[arg2.field_640 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2900(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3916(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._riy._bcq
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5278) => boolean) & typeof method_5274)(arg0, method_5278);

// 831 obf: bootstrap.re._rbj._bcq
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5278) => boolean) & typeof method_5273)(arg0, method_5278);

// 831 obf: bootstrap.bkr.N
const method_5279 = (
    arg0: { method_2901: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_640 -= 3;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1];
    const var3 = arg2.field_639[arg2.field_640 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2901(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3915(false, arg0.method_1735(), var1);
    }
};

// 831 obf: bootstrap.re._rja._bcq
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5279) => boolean) & typeof method_5274)(arg0, method_5279);

// 831 obf: bootstrap.re._rbk._bcq
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5279) => boolean) & typeof method_5273)(arg0, method_5279);

// 831 obf: bootstrap.bkr.q
const method_5280 = (
    arg0: { method_2002: (arg0: boolean) => void; getStaticID: () => number; method_1735: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2002(arg2.field_639[--arg2.field_640] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3914(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rjc._bcq
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5280) => boolean) & typeof method_5274)(arg0, method_5280);

// 831 obf: bootstrap.re._rbl._bcq
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5280) => boolean) & typeof method_5273)(arg0, method_5280);

// 831 obf: bootstrap.re._sed._bcq
ClientScriptOpCode._cc_param.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1917: () => unknown }).method_1917();
    const var3 = arg0.field_639[--arg0.field_640];
    const var4 = field_7102.method_1483(Js5ConfigGroup_.field_1278.field_1267, var3);
    if (var4 === null) {
        arg0.field_640++;
        return true;
    }
    if ((var4 as typeof var4 & { method_2705: () => unknown }).method_2705()) {
        arg0.field_641[arg0.field_642++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_2706: () => unknown }).method_2706()
        );
    } else {
        arg0.field_639[arg0.field_640++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_2707: () => unknown }).method_2707()
        );
    }
};

// 831 obf: bootstrap.bkr.bp
const method_5281 = (
    arg0: {
        method_2244: (arg0: number) => void;
        method_2245: (arg0: number) => void;
        method_2237: (arg0: number) => void;
        method_2239: (arg0: number) => void;
        method_1163: () => number;
        getStaticID: () => number;
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 4;
    arg0.method_2244(arg2.field_639[arg2.field_640]);
    arg0.method_2245(arg2.field_639[arg2.field_640 + 1]);
    let var1 = arg2.field_639[arg2.field_640 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_639[arg2.field_640 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_2237(var1);
    arg0.method_2239(var2);
    field_7104.method_3951(arg0, arg1);
    if (arg0.method_1163() === ComponentType.field_2744) {
        field_7104.method_3950(arg0, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3911(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rgs._bcq
ClientScriptOpCode._if_setposition.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5281) => boolean) & typeof method_5274)(arg0, method_5281);

// 831 obf: bootstrap.re._qyz._bcq
ClientScriptOpCode._cc_setposition.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5281) => boolean) & typeof method_5273)(arg0, method_5281);

// 831 obf: bootstrap.bkr.ak
const method_5282 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.getCurrentX();
};

// 831 obf: bootstrap.re._sfb._bcq
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5282) => boolean) & typeof method_5274)(arg0, method_5282);

// 831 obf: bootstrap.re._scy._bcq
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5282) => boolean) & typeof method_5273)(arg0, method_5282);

// 831 obf: bootstrap.bkr.ai
const method_5283 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.getCurrentY();
};

// 831 obf: bootstrap.re._sfc._bcq
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5283) => boolean) & typeof method_5274)(arg0, method_5283);

// 831 obf: bootstrap.re._sda._bcq
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5283) => boolean) & typeof method_5273)(arg0, method_5283);

// 831 obf: bootstrap.bkr.aF
const method_5284 = (
    arg0: {
        method_2246: (arg0: number) => void;
        method_2247: (arg0: number) => void;
        method_1163: () => number;
        method_2894: (arg0: number) => void;
        method_2896: (arg0: number) => void;
        method_2241: (arg0: number) => void;
        method_2243: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 4;
    arg0.method_2246(arg2.field_639[arg2.field_640]);
    arg0.method_2247(arg2.field_639[arg2.field_640 + 1]);
    if (arg0.method_1163() === ComponentType.field_2023) {
        arg0.method_2894(0);
        arg0.method_2896(0);
    }
    let var1 = arg2.field_639[arg2.field_640 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_639[arg2.field_640 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_2241(var1);
    arg0.method_2243(var2);
    field_7104.method_3951(arg0, arg1);
    if (arg0.method_1163() === ComponentType.field_2744) {
        field_7104.method_3950(arg0, false);
    }
};

// 831 obf: bootstrap.re._rgt._bcq
ClientScriptOpCode._if_setsize.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5284) => boolean) & typeof method_5274)(arg0, method_5284);

// 831 obf: bootstrap.re._qzb._bcq
ClientScriptOpCode._cc_setsize.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5284) => boolean) & typeof method_5273)(arg0, method_5284);

// 831 obf: bootstrap.bkr.e
const method_5285 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.getCurrentWidth();
};

// 831 obf: bootstrap.re._sfd._bcq
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5285) => boolean) & typeof method_5274)(arg0, method_5285);

// 831 obf: bootstrap.re._sdc._bcq
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5285) => boolean) & typeof method_5273)(arg0, method_5285);

// 831 obf: bootstrap.bkr.bg
const method_5286 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.getCurrentHeight();
};

// 831 obf: bootstrap.re._sff._bcq
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5286) => boolean) & typeof method_5274)(arg0, method_5286);

// 831 obf: bootstrap.re._sdd._bcq
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5286) => boolean) & typeof method_5273)(arg0, method_5286);

// 831 obf: bootstrap.bkr.bl
const method_5287 = (
    arg0: { method_2253: (arg0: boolean) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640] === 1;
    arg0.method_2253(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3904(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rgv._bcq
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5287) => boolean) & typeof method_5274)(arg0, method_5287);

// 831 obf: bootstrap.re._qzd._bcq
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5287) => boolean) & typeof method_5273)(arg0, method_5287);

// 831 obf: bootstrap.bkr.bG
const method_5288 = (arg0: { method_2252: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2252() ? 1 : 0;
};

// 831 obf: bootstrap.re._sfh._bcq
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5288) => boolean) & typeof method_5274)(arg0, method_5288);

// 831 obf: bootstrap.re._sdf._bcq
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5288) => boolean) & typeof method_5273)(arg0, method_5288);

// 831 obf: bootstrap.bkr.aP
const method_5289 = (
    arg0: { method_2262: (arg0: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2262(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3903(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rhb._bcq
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5289) => boolean) & typeof method_5274)(arg0, method_5289);

// 831 obf: bootstrap.re._qzk._bcq
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5289) => boolean) & typeof method_5273)(arg0, method_5289);

// 831 obf: bootstrap.bkr.ad
const method_5290 = (arg0: { method_2264: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2264(255 - arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rhe._bcq
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5290) => boolean) & typeof method_5274)(arg0, method_5290);

// 831 obf: bootstrap.re._qzm._bcq
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5290) => boolean) & typeof method_5273)(arg0, method_5290);

// 831 obf: bootstrap.bkr.bj
const method_5291 = (arg0: { method_2263: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_639[arg2.field_640++] = 255 - arg0.method_2263();
};

// 831 obf: bootstrap.re._sfx._bcq
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5291) => boolean) & typeof method_5274)(arg0, method_5291);

// 831 obf: bootstrap.re._sdw._bcq
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5291) => boolean) & typeof method_5273)(arg0, method_5291);

// 831 obf: bootstrap.bkr.V
const method_5292 = (arg0: { method_2271: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_642--;
        return;
    }
    arg0.method_2271(var1, arg2.field_641[--arg2.field_642]);
};

// 831 obf: bootstrap.re._rkg._bcq
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5292) => boolean) & typeof method_5274)(arg0, method_5292);

// 831 obf: bootstrap.re._rcs._bcq
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5292) => boolean) & typeof method_5273)(arg0, method_5292);

// 831 obf: bootstrap.re._sgt._bcq
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: number[];
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._wei
        field_641: string[];
        // 831 obf: bootstrap._uh
        field_642: number;
    }
) => {
    const var1 = method_5275(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_639[--arg0.field_640] - 1;
    let var3 = (var1 as typeof var1 & { method_2270: (arg0: number) => unknown }).method_2270(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_641[arg0.field_642++] = var3 as string;
};

// 831 obf: bootstrap.re._sev._bcq
ClientScriptOpCode._cc_getop.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.field_639[--arg0.field_640] - 1;
    let var3 = (var1 as { method_1917: () => { method_2270: (arg0: number) => unknown } }).method_1917().method_2270(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_641[arg0.field_642++] = var3 as string;
};

// 831 obf: bootstrap.bkr.a7
const method_5293 = (arg0: { method_2269: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2269(arg2.field_641[--arg2.field_642]);
};

// 831 obf: bootstrap.re._rkm._bcq
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5293) => boolean) & typeof method_5274)(arg0, method_5293);

// 831 obf: bootstrap.re._rda._bcq
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5293) => boolean) & typeof method_5273)(arg0, method_5293);

// 831 obf: bootstrap.bkr.z
const method_5294 = (arg0: { method_2268: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_2268() === null) {
        arg2.field_641[arg2.field_642++] = '';
    } else {
        arg2.field_641[arg2.field_642++] = arg0.method_2268() as string;
    }
};

// 831 obf: bootstrap.re._sgu._bcq
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5294) => boolean) & typeof method_5274)(arg0, method_5294);

// 831 obf: bootstrap.re._sew._bcq
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5294) => boolean) & typeof method_5273)(arg0, method_5294);

// 831 obf: bootstrap.bkr.bA
const method_5295 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties | undefined;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_2266();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_2267(var1);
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

// 831 obf: bootstrap.bkr.aj
const method_5296 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties | undefined;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    const var1 = arg2.field_639[arg2.field_640] - 1;
    const var2 = arg2.field_639[arg2.field_640 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('248 ' + var1);
    }
    method_5295(arg0, var1, var2, arg2);
};

// 831 obf: bootstrap.re._rkw._bcq
ClientScriptOpCode.field_573.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5296) => boolean) & typeof method_5274)(arg0, method_5296);

// 831 obf: bootstrap.re._rdl._bcq
ClientScriptOpCode.field_567.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5296) => boolean) & typeof method_5273)(arg0, method_5296);

// 831 obf: bootstrap.bkr.a3
const method_5297 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties | undefined;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_639[--arg2.field_640];
    method_5295(arg0, var1, var2, arg2);
};

// 831 obf: bootstrap.re._rkx._bcq
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5297) => boolean) & typeof method_5274)(arg0, method_5297);

// 831 obf: bootstrap.re._rdm._bcq
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5297) => boolean) & typeof method_5273)(arg0, method_5297);

// 831 obf: bootstrap.bkr.ap
const method_5298 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => unknown;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_2266();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_2267(var1 as ServerKeyProperties);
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

// 831 obf: bootstrap.bkr.ae
const method_5299 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => unknown;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_639[--arg3.field_640] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('249 ');
    }
    method_5298(arg0, var1, arg1, arg2, arg3);
};

// 831 obf: bootstrap.re._rkz._bcq
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = [arg0.field_639[arg0.field_640]];
    const var2 = [arg0.field_639[arg0.field_640 + 1]];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    method_5299(
        var4 as {
            // 831 obf: bootstrap._hog
            method_2266: () => unknown;

            // 831 obf: bootstrap._hoi
            method_2267: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 831 obf: bootstrap.re._rdn._bcq
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = (var1 as { method_1917: () => unknown }).method_1917();
    arg0.field_640 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_639[arg0.field_640 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_639[arg0.field_640 + var5];
            var4[var5 / 2] = arg0.field_639[arg0.field_640 + var5 + 1];
        }
    }
    (method_5299 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_5299)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 831 obf: bootstrap.bkr.n
const method_5300 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties | undefined;

        // 831 obf: bootstrap._hoi
        method_2267: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_639[arg2.field_640]];
    const var3 = [arg2.field_639[arg2.field_640 + 1]];
    method_5298(arg0, var1, var2, var3, arg2);
};

// 831 obf: bootstrap.re._rdo._bcq
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5300) => boolean) & typeof method_5273)(arg0, method_5300);

// 831 obf: bootstrap.re._rlb._bcq
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5300) => boolean) & typeof method_5274)(arg0, method_5300);

// 831 obf: bootstrap.bkr.ag
const method_5301 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4?: unknown
): void => {
    const var1 = arg0.method_2266();
    if (var1 === undefined) {
        throw new Error('250 ');
    }
    const var2 = var1.getOpKeyRate();
    const var3 = var1.getOpKeyDelay();
    var2[arg1] = arg2;
    var3[arg1] = arg3;
};

// 831 obf: bootstrap.bkr.E
const method_5302 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 3;
    const var1 = arg2.field_639[arg2.field_640] - 1;
    const var2 = arg2.field_639[arg2.field_640 + 1];
    const var3 = arg2.field_639[arg2.field_640 + 2];
    if (var1 < 0 || var1 > 9) {
        throw new Error('251 ');
    }
    method_5301(arg0, var1, var2, var3, arg2);
};

// 831 obf: bootstrap.re._rld._bcq
ClientScriptOpCode.field_574.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5302) => boolean) & typeof method_5274)(arg0, method_5302);

// 831 obf: bootstrap.re._rdq._bcq
ClientScriptOpCode.field_568.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5302) => boolean) & typeof method_5273)(arg0, method_5302);

// 831 obf: bootstrap.bkr.bm
const method_5303 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_639[--arg2.field_640];
    const var3 = arg2.field_639[--arg2.field_640];
    method_5301(arg0, var1, var2, var3, arg2);
};

// 831 obf: bootstrap.re._rds._bcq
ClientScriptOpCode._cc_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5303) => boolean) & typeof method_5273)(arg0, method_5303);

// 831 obf: bootstrap.re._rle._bcq
ClientScriptOpCode._if_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5303) => boolean) & typeof method_5274)(arg0, method_5303);

// 831 obf: bootstrap.bkr.K
const method_5304 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_2266();
    if (var1 === undefined) {
        throw new Error('252 ');
    }
    let var2 = var1.getOpKeyRepeatCycle();
    if (var2 === null) {
        var2 = new Int32Array(var1.getOpKey().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.setOpKeyRepeatCycle(var2);
};

// 831 obf: bootstrap.bkr.aH
const method_5305 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 1;
    const var1 = arg2.field_639[arg2.field_640] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('253 ');
    }
    method_5304(arg0, var1, arg2);
};

// 831 obf: bootstrap.re._rlf._bcq
ClientScriptOpCode.field_575.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5305) => boolean) & typeof method_5274)(arg0, method_5305);

// 831 obf: bootstrap.re._rdu._bcq
ClientScriptOpCode.field_569.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5305) => boolean) & typeof method_5273)(arg0, method_5305);

// 831 obf: bootstrap.bkr.a5
const method_5306 = (
    arg0: {
        // 831 obf: bootstrap._hog
        method_2266: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_5304(arg0, var1, arg2);
};

// 831 obf: bootstrap.re._rdv._bcq
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5306) => boolean) & typeof method_5273)(arg0, method_5306);

// 831 obf: bootstrap.re._rlg._bcq
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5306) => boolean) & typeof method_5274)(arg0, method_5306);

// 831 obf: bootstrap.bkr.t
const method_5307 = (arg0: { method_2272: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2272();
};

// 831 obf: bootstrap.re._rko._bcq
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5307) => boolean) & typeof method_5274)(arg0, method_5307);

// 831 obf: bootstrap.re._rdd._bcq
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5307) => boolean) & typeof method_5273)(arg0, method_5307);

// 831 obf: bootstrap.bkr.ab
const method_5308 = (arg0: { method_2261: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2261(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rgy._bcq
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5308) => boolean) & typeof method_5274)(arg0, method_5308);

// 831 obf: bootstrap.re._qzg._bcq
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5308) => boolean) & typeof method_5273)(arg0, method_5308);

// 831 obf: bootstrap.bkr.aN
const method_5309 = (arg0: { method_2276: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_2276(var2 - 1, var1);
    }
};

// 831 obf: bootstrap.re._rkr._bcq
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5309) => boolean) & typeof method_5274)(arg0, method_5309);

// 831 obf: bootstrap.re._rdh._bcq
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5309) => boolean) & typeof method_5273)(arg0, method_5309);

// 831 obf: bootstrap.bkr.h
const method_5310 = (arg0: { method_2274: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2274(arg2.field_641[--arg2.field_642]);
};

// 831 obf: bootstrap.re._rkt._bcq
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5310) => boolean) & typeof method_5274)(arg0, method_5310);

// 831 obf: bootstrap.re._rdi._bcq
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5310) => boolean) & typeof method_5273)(arg0, method_5310);

// 831 obf: bootstrap.bkr.at
const method_5311 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: ClientScriptState
) => {
    arg4.field_640 -= 2;
    const var1 = arg4.field_639[arg4.field_640];
    const var2 = arg4.field_639[arg4.field_640 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3912(false, arg0.method_1735());
        field_7105.method_3909(false, arg0.method_1735());
        field_7105.method_3910(false, arg0.method_1735());
    }
    if (var1 === -1) {
        if (arg0.method_1163() === ComponentType.field_2023) {
            arg0.method_2882(ComponentModelType.field_2023);
            arg0.method_2883(-1);
        }
        arg0.method_2522(-1);
        return;
    }
    const var3 = field_7102.method_1483(Js5ConfigGroup_.field_1277.field_1267, var1);
    if (var3 === null) {
        arg4.field_640 += 2;
        return true;
    }
    arg0.method_2522(var1);
    arg0.method_2524(var2);
    if (arg0.method_1163() === ComponentType.field_2023) {
        arg0.method_2528(arg2);
        arg0.method_2887((var3 as typeof var3 & { method_2565: () => unknown }).method_2565());
        arg0.method_2916((var3 as typeof var3 & { method_2566: () => unknown }).method_2566());
        arg0.method_2890((var3 as typeof var3 & { method_2564: () => unknown }).method_2564());
        if (arg0.method_2893() > 0) {
            arg0.method_2890((arg0.method_2889() * 32) / arg0.method_2893());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2890((arg0.method_2889() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_1163() === ComponentType.field_2747) {
        arg0.method_2528(arg2);
        arg0.method_2525(arg3);
    }
};

// 831 obf: bootstrap.bkr.b
const method_5312 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, false, ObjCountMode.field_2991, arg2);
};

// 831 obf: bootstrap.re._rjf._bcq
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5312) => boolean) & typeof method_5274)(arg0, method_5312);

// 831 obf: bootstrap.re._rbp._bcq
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5312) => boolean) & typeof method_5273)(arg0, method_5312);

// 831 obf: bootstrap.bkr.aS
const method_5313 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, false, ObjCountMode.field_2989, arg2);
};

// 831 obf: bootstrap.re._rjm._bcq
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5313) => boolean) & typeof method_5274)(arg0, method_5313);

// 831 obf: bootstrap.re._rby._bcq
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5313) => boolean) & typeof method_5273)(arg0, method_5313);

// 831 obf: bootstrap.bkr.v
const method_5314 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, false, ObjCountMode.field_2990, arg2);
};

// 831 obf: bootstrap.re._rke._bcq
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5314) => boolean) & typeof method_5274)(arg0, method_5314);

// 831 obf: bootstrap.re._rcp._bcq
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5314) => boolean) & typeof method_5273)(arg0, method_5314);

// 831 obf: bootstrap.bkr.aA
const method_5315 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, true, ObjCountMode.field_2991, arg2);
};

// 831 obf: bootstrap.re._rjy._bcq
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5315) => boolean) & typeof method_5274)(arg0, method_5315);

// 831 obf: bootstrap.re._rcj._bcq
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5315) => boolean) & typeof method_5273)(arg0, method_5315);

// 831 obf: bootstrap.bkr.Q
const method_5316 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, true, ObjCountMode.field_2989, arg2);
};

// 831 obf: bootstrap.re._rka._bcq
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5316) => boolean) & typeof method_5274)(arg0, method_5316);

// 831 obf: bootstrap.re._rcl._bcq
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5316) => boolean) & typeof method_5273)(arg0, method_5316);

// 831 obf: bootstrap.bkr.i
const method_5317 = (
    arg0: {
        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;

        // 831 obf: bootstrap._yn
        method_1163: () => number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._kfu
        method_2522: (arg0: number) => void;

        // 831 obf: bootstrap._kfw
        method_2524: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._vsl
        method_2887: (arg0: unknown) => void;

        // 831 obf: bootstrap._vuc
        method_2916: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsq
        method_2890: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsu
        method_2893: () => number;

        // 831 obf: bootstrap._vsp
        method_2889: () => number;

        // 831 obf: bootstrap._hmm
        getDataWidth: () => number;

        // 831 obf: bootstrap._kfx
        method_2525: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_5311(arg0, arg1, true, ObjCountMode.field_2990, arg2);
};

// 831 obf: bootstrap.re._rkf._bcq
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5317) => boolean) & typeof method_5274)(arg0, method_5317);

// 831 obf: bootstrap.re._rcr._bcq
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5317) => boolean) & typeof method_5273)(arg0, method_5317);

// 831 obf: bootstrap.bkr.J
const method_5318 = (arg0: { method_2280: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_640 -= 2;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_2280(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_7103.method_3648(var1, var2);
        if (var3 === null) {
            arg2.field_640 += 2;
            return true;
        } else {
            arg0.method_2280(var3);
        }
    } else {
        const var4: unknown = field_7103.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_640 += 2;
            return true;
        } else {
            arg0.method_2280(var4);
        }
    }
};

// 831 obf: bootstrap.re._rkh._bcq
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5318) => boolean) & typeof method_5274)(arg0, method_5318);

// 831 obf: bootstrap.re._rcu._bcq
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5318) => boolean) & typeof method_5273)(arg0, method_5318);

// 831 obf: bootstrap.bkr.bC
const method_5319 = (arg0: { method_2286: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640];
    if (var1 !== DragRenderBehaviour.field_2750 && var1 !== DragRenderBehaviour.field_2751 && var1 !== DragRenderBehaviour.field_2752 && var1 !== DragRenderBehaviour.field_2753) {
        return;
    }
    arg0.method_2286(var1);
};

// 831 obf: bootstrap.re._rkj._bcq
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5319) => boolean) & typeof method_5274)(arg0, method_5319);

// 831 obf: bootstrap.re._rcw._bcq
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5319) => boolean) & typeof method_5273)(arg0, method_5319);

// 831 obf: bootstrap.bkr.U
const method_5320 = (arg0: { method_2282: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2282(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rkk._bcq
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5320) => boolean) & typeof method_5274)(arg0, method_5320);

// 831 obf: bootstrap.re._rcx._bcq
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5320) => boolean) & typeof method_5273)(arg0, method_5320);

// 831 obf: bootstrap.bkr.aB
const method_5321 = (arg0: { method_2284: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2284(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rkl._bcq
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5321) => boolean) & typeof method_5274)(arg0, method_5321);

// 831 obf: bootstrap.re._rcy._bcq
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5321) => boolean) & typeof method_5273)(arg0, method_5321);

// 831 obf: bootstrap.bkr.A
const method_5322 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_640 -= 2;
    const var1 = arg2.field_639[arg2.field_640];
    const var2 = arg2.field_639[arg2.field_640 + 1];
    field_7104.method_3957(arg0, var1, var2, arg1);
};

// 831 obf: bootstrap.re._rou._bcq
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5322) => boolean) & typeof method_5274)(arg0, method_5322);

// 831 obf: bootstrap.re._rox._bcq
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5322) => boolean) & typeof method_5273)(arg0, method_5322);

// 831 obf: bootstrap.bkr.a6
const method_5323 = (
    arg0: { method_2259: (arg0: number) => void; method_2257: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_2259(arg2.field_639[--arg2.field_640]);
    arg0.method_2257(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rkq._bcq
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5323) => boolean) & typeof method_5274)(arg0, method_5323);

// 831 obf: bootstrap.re._rdf._bcq
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5323) => boolean) & typeof method_5273)(arg0, method_5323);

// 831 obf: bootstrap.bkr.k
const method_5324 = (arg0: { method_2278: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2278(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rkv._bcq
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5324) => boolean) & typeof method_5274)(arg0, method_5324);

// 831 obf: bootstrap.re._rdk._bcq
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5324) => boolean) & typeof method_5273)(arg0, method_5324);

// 831 obf: bootstrap.re._sgr._bcq
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = method_5275(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_639[arg0.field_640++] = field_7104.method_2265(var1).method_2182() as number;
    }
};

// 831 obf: bootstrap.re._seu._bcq
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._uw
        dotCommand: unknown;
        // 831 obf: bootstrap._eau
        dotActiveComponent: unknown;
        // 831 obf: bootstrap._eav
        activeComponent: unknown;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.field_639[arg0.field_640++] = field_7104
        .method_2265((var1 as { method_1917: () => unknown }).method_1917())
        .method_2182() as number;
};

// 831 obf: bootstrap.bkr.au
const method_5325 = (arg0: { method_2288: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2288(arg2.field_641[--arg2.field_642]);
};

// 831 obf: bootstrap.re._rkn._bcq
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5325) => boolean) & typeof method_5274)(arg0, method_5325);

// 831 obf: bootstrap.re._rdb._bcq
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5325) => boolean) & typeof method_5273)(arg0, method_5325);

// 831 obf: bootstrap.bkr.az
const method_5326 = (
    arg0: { method_2607: (arg0: number) => void; method_2609: (arg0: number) => void; method_1163: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    arg0.method_2607(arg2.field_639[arg2.field_640]);
    arg0.method_2609(arg2.field_639[arg2.field_640 + 1]);
    if (arg0.method_1163() === ComponentType.field_2744) {
        field_7104.method_3950(arg0, false);
    }
};

// 831 obf: bootstrap.re._rim._bcq
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5326) => boolean) & typeof method_5274)(arg0, method_5326);

// 831 obf: bootstrap.re._raw._bcq
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5326) => boolean) & typeof method_5273)(arg0, method_5326);

// 831 obf: bootstrap.bkr.bb
const method_5327 = (
    arg0: { method_2606: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2606();
};

// 831 obf: bootstrap.re._sfp._bcq
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5327) => boolean) & typeof method_5274)(arg0, method_5327);

// 831 obf: bootstrap.re._sdn._bcq
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5327) => boolean) & typeof method_5273)(arg0, method_5327);

// 831 obf: bootstrap.bkr.aO
const method_5328 = (
    arg0: { method_2608: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2608();
};

// 831 obf: bootstrap.re._sfr._bcq
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5328) => boolean) & typeof method_5274)(arg0, method_5328);

// 831 obf: bootstrap.re._sdo._bcq
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5328) => boolean) & typeof method_5273)(arg0, method_5328);

// 831 obf: bootstrap.bkr.bn
const method_5329 = (
    arg0: {
        method_2604: (arg0: number) => void;
        method_2305: () => number;
        method_2606: () => number;
        getCurrentWidth: () => number;
        method_2605: (arg0: number) => void;
        method_2306: () => number;
        method_2608: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    arg0.method_2604(arg2.field_639[arg2.field_640]);
    if (arg0.method_2305() > arg0.method_2606() - arg0.getCurrentWidth()) {
        arg0.method_2604(arg0.method_2606() - arg0.getCurrentWidth());
    }
    if (arg0.method_2305() < 0) {
        arg0.method_2604(0);
    }
    arg0.method_2605(arg2.field_639[arg2.field_640 + 1]);
    if (arg0.method_2306() > arg0.method_2608() - arg0.getCurrentHeight()) {
        arg0.method_2605(arg0.method_2608() - arg0.getCurrentHeight());
    }
    if (arg0.method_2306() < 0) {
        arg0.method_2605(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3907(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rha._bcq
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5329) => boolean) & typeof method_5274)(arg0, method_5329);

// 831 obf: bootstrap.re._qzi._bcq
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5329) => boolean) & typeof method_5273)(arg0, method_5329);

// 831 obf: bootstrap.bkr.bu
const method_5330 = (
    arg0: { method_502: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_502();
};

// 831 obf: bootstrap.re._sfk._bcq
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5330) => boolean) & typeof method_5274)(arg0, method_5330);

// 831 obf: bootstrap.re._sdj._bcq
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5330) => boolean) & typeof method_5273)(arg0, method_5330);

// 831 obf: bootstrap.bkr.T
const method_5331 = (
    arg0: { method_2305: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2305();
};

// 831 obf: bootstrap.re._sfm._bcq
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5331) => boolean) & typeof method_5274)(arg0, method_5331);

// 831 obf: bootstrap.re._sdk._bcq
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5331) => boolean) & typeof method_5273)(arg0, method_5331);

// 831 obf: bootstrap.bkr.R
const method_5332 = (
    arg0: { method_2306: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2306();
};

// 831 obf: bootstrap.re._sfn._bcq
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5332) => boolean) & typeof method_5274)(arg0, method_5332);

// 831 obf: bootstrap.re._sdl._bcq
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5332) => boolean) & typeof method_5273)(arg0, method_5332);

// 831 obf: bootstrap.re._teq._bcq
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg0.field_639[arg0.field_640++] = field_7104.method_3932();
};

// 831 obf: bootstrap.re._sbb._bcq
ClientScriptOpCode.field_582.execute = (arg0?: ClientScriptState): void => {};

// 831 obf: bootstrap.re._sbc._bcq
ClientScriptOpCode.field_583.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 1, '');
};

// 831 obf: bootstrap.re._sbe._bcq
ClientScriptOpCode.field_584.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 2, '');
};

// 831 obf: bootstrap.re._sbg._bcq
ClientScriptOpCode.field_585.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 3, '');
};

// 831 obf: bootstrap.re._sbi._bcq
ClientScriptOpCode.field_586.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 4, '');
};

// 831 obf: bootstrap.re._sbk._bcq
ClientScriptOpCode.field_587.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 5, '');
};

// 831 obf: bootstrap.re._sbm._bcq
ClientScriptOpCode.field_588.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 6, '');
};

// 831 obf: bootstrap.re._sbo._bcq
ClientScriptOpCode.field_589.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 7, '');
};

// 831 obf: bootstrap.re._sbp._bcq
ClientScriptOpCode.field_590.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 8, '');
};

// 831 obf: bootstrap.re._sbq._bcq
ClientScriptOpCode.field_591.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 9, '');
};

// 831 obf: bootstrap.re._sbs._bcq
ClientScriptOpCode.field_592.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7101.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 10, '');
};

// 831 obf: bootstrap.re._tev._bcq
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7103.method_1815(var1, false);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var2 as typeof var2 & { method_2316: () => { length: number } }).method_2316().length;
};

// 831 obf: bootstrap.re._tex._bcq
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_7103.method_1815(var1, false);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2316: () => { method_347: () => unknown }[] }).method_2316()[var2].method_347();
    if (var4 === undefined) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = var4 as string;
    }
};

// 831 obf: bootstrap.re._tey._bcq
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 2;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = field_7103.method_1815(var1, false);
    if (var3 === null) {
        arg0.field_640 += 2;
        return true;
    }
    arg0.field_639[arg0.field_640++] = (var3 as typeof var3 & { method_2316: () => { method_2235: () => number }[] })
        .method_2316()
        [var2].method_2235();
};

// 831 obf: bootstrap.re._tes._bcq
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_7104.method_3934() as { length: number }).length;
    if (field_7104.method_3932() !== -1) {
        var1++;
    }
    arg0.field_639[arg0.field_640++] = var1;
};

// 831 obf: bootstrap.re._tet._bcq
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_639[--arg0.field_640];
    if (field_7104.method_3932() !== -1) {
        if (var2 === 0) {
            arg0.field_639[arg0.field_640++] = field_7101.method_3932();
            return;
        }
        var2--;
    }
    const var3 = field_7104.method_3934();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_639[arg0.field_640++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 831 obf: bootstrap.re._teu._bcq
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_639[--arg0.field_640];
    const var2 = field_7103.method_1815(var1, false);
    if (var2 === null) {
        arg0.field_640++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_347: () => unknown } })
        .getBaseComponent(0)
        .method_347();
    if (var3 === undefined) {
        arg0.field_641[arg0.field_642++] = '';
    } else {
        arg0.field_641[arg0.field_642++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 831 obf: bootstrap.re._sbu._bcq
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_640 -= 3;
    const var1 = arg0.field_639[arg0.field_640];
    const var2 = arg0.field_639[arg0.field_640 + 1];
    const var3 = arg0.field_639[arg0.field_640 + 2];
    const var4 = field_7103.method_1917((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_640 += 3;
        return true;
    }
    field_7104.method_2360();
    field_7104.method_2942(var4);
};

// 831 obf: bootstrap.bkr.s
const method_5333 = (
    arg0: { method_2304: (arg0: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2304(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3905(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rhi._bcq
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5333) => boolean) & typeof method_5274)(arg0, method_5333);

// 831 obf: bootstrap.re._qzq._bcq
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5333) => boolean) & typeof method_5273)(arg0, method_5333);

// 831 obf: bootstrap.bkr.a8
const method_5334 = (
    arg0: { method_2394: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2394();
};

// 831 obf: bootstrap.re._sgb._bcq
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5334) => boolean) & typeof method_5274)(arg0, method_5334);

// 831 obf: bootstrap.re._seb._bcq
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5334) => boolean) & typeof method_5273)(arg0, method_5334);

// 831 obf: bootstrap.bkr.aT
const method_5335 = (arg0: { method_2514: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2514(var1);
};

// 831 obf: bootstrap.re._rii._bcq
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5335) => boolean) & typeof method_5274)(arg0, method_5335);

// 831 obf: bootstrap.re._rar._bcq
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5335) => boolean) & typeof method_5273)(arg0, method_5335);

// 831 obf: bootstrap.bkr.bt
const method_5336 = (arg0: { method_2508: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2508(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rhj._bcq
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5336) => boolean) & typeof method_5274)(arg0, method_5336);

// 831 obf: bootstrap.re._qzs._bcq
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5336) => boolean) & typeof method_5273)(arg0, method_5336);

// 831 obf: bootstrap.bkr.aD
const method_5337 = (
    arg0: { method_2507: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2507();
};

// 831 obf: bootstrap.re._sgd._bcq
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5337) => boolean) & typeof method_5274)(arg0, method_5337);

// 831 obf: bootstrap.re._sef._bcq
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5337) => boolean) & typeof method_5273)(arg0, method_5337);

// 831 obf: bootstrap.bkr.j
const method_5338 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2882(ComponentModelType.field_2023);
    arg0.method_2883(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rhm._bcq
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5338) => boolean) & typeof method_5274)(arg0, method_5338);

// 831 obf: bootstrap.re._qzv._bcq
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5338) => boolean) & typeof method_5273)(arg0, method_5338);

// 831 obf: bootstrap.bkr.ao
const method_5339 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_323() === 1 ? arg0.method_2884() : -1;
};

// 831 obf: bootstrap.re._sge._bcq
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5339) => boolean) & typeof method_5274)(arg0, method_5339);

// 831 obf: bootstrap.re._seh._bcq
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5339) => boolean) & typeof method_5273)(arg0, method_5339);

// 831 obf: bootstrap.bkr.X
const method_5340 = (
    arg0: {
        // 831 obf: bootstrap._mvr
        method_3232: () => number;
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_3232();
};

// 831 obf: bootstrap.re._sgg._bcq
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5340) => boolean) & typeof method_5274)(arg0, method_5340);

// 831 obf: bootstrap.re._sej._bcq
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5340) => boolean) & typeof method_5273)(arg0, method_5340);

// 831 obf: bootstrap.bkr.H
const method_5341 = (
    arg0: { method_2546: () => unknown; method_2547: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
) => {
    const var1 = arg0.method_2546();
    const var2 = arg0.method_2547();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_639[arg2.field_640++] = var1;
    arg2.field_639[arg2.field_640++] = var2;
};

// 831 obf: bootstrap.re._sek._bcq
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5341) => boolean) & typeof method_5273)(arg0, method_5341);

// 831 obf: bootstrap.re._sgh._bcq
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5341) => boolean) & typeof method_5274)(arg0, method_5341);

// 831 obf: bootstrap.bkr.G
const method_5342 = (arg0: { method_2516: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2516(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rij._bcq
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5342) => boolean) & typeof method_5274)(arg0, method_5342);

// 831 obf: bootstrap.re._ras._bcq
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5342) => boolean) & typeof method_5273)(arg0, method_5342);

// 831 obf: bootstrap.bkr.bd
const method_5343 = (arg0: { method_2518: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2518(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._ril._bcq
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5343) => boolean) & typeof method_5274)(arg0, method_5343);

// 831 obf: bootstrap.re._rau._bcq
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5343) => boolean) & typeof method_5273)(arg0, method_5343);

// 831 obf: bootstrap.bkr.aZ
const method_5344 = (arg0: { method_2510: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2510(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rhl._bcq
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5344) => boolean) & typeof method_5274)(arg0, method_5344);

// 831 obf: bootstrap.re._qzu._bcq
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5344) => boolean) & typeof method_5273)(arg0, method_5344);

// 831 obf: bootstrap.bkr.F
const method_5345 = (
    arg0: { method_3246: (arg0: boolean) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3246(arg2.field_639[--arg2.field_640] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3917(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rie._bcq
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5345) => boolean) & typeof method_5274)(arg0, method_5345);

// 831 obf: bootstrap.re._rao._bcq
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5345) => boolean) & typeof method_5273)(arg0, method_5345);

// 831 obf: bootstrap.bkr.aX
const method_5346 = (arg0: { method_2511: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2511(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rig._bcq
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5346) => boolean) & typeof method_5274)(arg0, method_5346);

// 831 obf: bootstrap.re._raq._bcq
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5346) => boolean) & typeof method_5273)(arg0, method_5346);

// 831 obf: bootstrap.bkr.ah
const method_5347 = (arg0: { method_2519: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2519(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rin._bcq
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5347) => boolean) & typeof method_5274)(arg0, method_5347);

// 831 obf: bootstrap.re._ray._bcq
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5347) => boolean) & typeof method_5273)(arg0, method_5347);

// 831 obf: bootstrap.bkr.Z
const method_5348 = (
    arg0: { method_2521: (arg0: boolean) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2521(arg2.field_639[--arg2.field_640] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3918(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rjd._bcq
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5348) => boolean) & typeof method_5274)(arg0, method_5348);

// 831 obf: bootstrap.re._rbo._bcq
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5348) => boolean) & typeof method_5273)(arg0, method_5348);

// 831 obf: bootstrap.bkr.bD
const method_5349 = (
    arg0: { method_2301: (arg0: unknown) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_641[--arg2.field_642];
    arg0.method_2301(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3902(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rhz._bcq
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5349) => boolean) & typeof method_5274)(arg0, method_5349);

// 831 obf: bootstrap.re._rai._bcq
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5349) => boolean) & typeof method_5273)(arg0, method_5349);

// 831 obf: bootstrap.bkr.o
const method_5350 = (
    arg0: { method_2302: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._wei
        field_641: unknown[];
        // 831 obf: bootstrap._uh
        field_642: number;
    }
): void => {
    arg2.field_641[arg2.field_642++] = arg0.method_2302();
};

// 831 obf: bootstrap.re._sfo._bcq
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5350) => boolean) & typeof method_5274)(arg0, method_5350);

// 831 obf: bootstrap.re._sdm._bcq
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5350) => boolean) & typeof method_5273)(arg0, method_5350);

// 831 obf: bootstrap.bkr.a1
const method_5351 = (
    arg0: { method_3233: (arg0: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_3233(arg2.field_639[--arg2.field_640]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3913(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._ria._bcq
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5351) => boolean) & typeof method_5274)(arg0, method_5351);

// 831 obf: bootstrap.re._raj._bcq
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5351) => boolean) & typeof method_5273)(arg0, method_5351);

// 831 obf: bootstrap.bkr.ay
const method_5352 = (
    arg0: {
        // 831 obf: bootstrap._mvr
        method_3232: () => number;
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_3232();
};

// 831 obf: bootstrap.re._sgi._bcq
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5352) => boolean) & typeof method_5274)(arg0, method_5352);

// 831 obf: bootstrap.re._sem._bcq
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5352) => boolean) & typeof method_5273)(arg0, method_5352);

// 831 obf: bootstrap.bkr.aR
const method_5353 = (
    arg0: { method_3239: (arg0: number) => void; method_3241: (arg0: number) => void; method_3237: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 3;
    arg0.method_3239(arg2.field_639[arg2.field_640]);
    arg0.method_3241(arg2.field_639[arg2.field_640 + 1]);
    arg0.method_3237(arg2.field_639[arg2.field_640 + 2]);
};

// 831 obf: bootstrap.re._ric._bcq
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5353) => boolean) & typeof method_5274)(arg0, method_5353);

// 831 obf: bootstrap.re._rak._bcq
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5353) => boolean) & typeof method_5273)(arg0, method_5353);

// 831 obf: bootstrap.bkr.x
const method_5354 = (arg0: { method_3243: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3243(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rid._bcq
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5354) => boolean) & typeof method_5274)(arg0, method_5354);

// 831 obf: bootstrap.re._ram._bcq
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5354) => boolean) & typeof method_5273)(arg0, method_5354);

// 831 obf: bootstrap.bkr.aa
const method_5355 = (
    arg0: { method_3232: () => number; method_2302: () => string; getCurrentWidth: () => number; method_3236: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640];
    const var3 = arg0.method_3232();
    const var4 = field_7106.method_1406(var3);
    if (var4 === null) {
        arg2.field_640 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_1405 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_1838: { method_814: () => unknown; method_798: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_1405
    )(
        arg0.method_2302(),
        arg0.getCurrentWidth(),
        arg0.method_3236(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_2179 as {
                field_2180: unknown;
                field_2181: unknown;
                field_2182: unknown;
                field_2183: unknown;
                field_2184: unknown;
                field_2185: unknown;
                otherLevel: unknown;
                method_187: unknown;
                field_2186: unknown;
                field_2187: unknown;
                field_2188: unknown;
                field_2189: unknown;
            } & { modicon: { field_1838: { method_814: () => unknown; method_798: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_639[arg2.field_640++] = var5;
};

// 831 obf: bootstrap.re._sgw._bcq
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5355) => boolean) & typeof method_5274)(arg0, method_5355);

// 831 obf: bootstrap.re._sey._bcq
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5355) => boolean) & typeof method_5273)(arg0, method_5355);

// 831 obf: bootstrap.bkr.bE
const method_5356 = (
    arg0: { method_3232: () => number; method_2302: () => string; getCurrentWidth: () => number; method_3236: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg0.method_3232();
    const var3 = field_7106.method_1406(var2);
    if (var3 === null) {
        arg2.field_640++;
        return true;
    }
    const var4 = (
        FontRenderer.method_1404 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_1385: () => { method_1386: () => unknown; method_1391: () => unknown } },
            arg4: number,
            arg5: { field_1838: { method_814: () => unknown; method_798: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_1404
    )(
        arg0.method_2302(),
        arg0.getCurrentWidth(),
        arg0.method_3236(),
        var3 as { method_1385: () => { method_1386: () => unknown; method_1391: () => unknown } },
        var1,
        (
            HardCodedSprites.field_2179 as {
                field_2180: unknown;
                field_2181: unknown;
                field_2182: unknown;
                field_2183: unknown;
                field_2184: unknown;
                field_2185: unknown;
                otherLevel: unknown;
                method_187: unknown;
                field_2186: unknown;
                field_2187: unknown;
                field_2188: unknown;
                field_2189: unknown;
            } & { modicon: { field_1838: { method_814: () => unknown; method_798: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_639[arg2.field_640++] = var4![0];
    arg2.field_639[arg2.field_640++] = var4![1];
};

// 831 obf: bootstrap.re._sgx._bcq
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5356) => boolean) & typeof method_5274)(arg0, method_5356);

// 831 obf: bootstrap.re._sez._bcq
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5356) => boolean) & typeof method_5273)(arg0, method_5356);

// 831 obf: bootstrap.bkr.am
const method_5357 = (arg0: { method_3572: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3572(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rhc._bcq
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5357) => boolean) & typeof method_5274)(arg0, method_5357);

// 831 obf: bootstrap.re._qzl._bcq
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5357) => boolean) & typeof method_5273)(arg0, method_5357);

// 831 obf: bootstrap.bkr.ax
const method_5358 = (arg0: { method_2575: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2575(var1 === 1);
};

// 831 obf: bootstrap.re._rip._bcq
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5358) => boolean) & typeof method_5274)(arg0, method_5358);

// 831 obf: bootstrap.re._rbb._bcq
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5358) => boolean) & typeof method_5273)(arg0, method_5358);

// 831 obf: bootstrap.bkr.aQ
const method_5359 = (arg0: { method_2573: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2573(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rhg._bcq
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5359) => boolean) & typeof method_5274)(arg0, method_5359);

// 831 obf: bootstrap.re._qzo._bcq
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5359) => boolean) & typeof method_5273)(arg0, method_5359);

// 831 obf: bootstrap.bkr.P
const method_5360 = (arg0: { method_3245: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3245(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._ris._bcq
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5360) => boolean) & typeof method_5274)(arg0, method_5360);

// 831 obf: bootstrap.re._rbe._bcq
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5360) => boolean) & typeof method_5273)(arg0, method_5360);

// 831 obf: bootstrap.bkr.br
const method_5361 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_1163: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_639[arg2.field_640]);
    arg0.setsetAspectRatioHeight(arg2.field_639[arg2.field_640 + 1]);
    field_7104.method_3951(arg0, arg1);
    if (arg0.method_1163() === ComponentType.field_2744) {
        field_7104.method_3950(arg0, false);
    }
};

// 831 obf: bootstrap.re._rgw._bcq
ClientScriptOpCode._if_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5361) => boolean) & typeof method_5274)(arg0, method_5361);

// 831 obf: bootstrap.re._qzf._bcq
ClientScriptOpCode._cc_setaspect.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5361) => boolean) & typeof method_5273)(arg0, method_5361);

// 831 obf: bootstrap.bkr.aq
const method_5362 = (arg0: { method_2891: () => unknown[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_640 -= 2;
    const var1 = arg0.method_2891();
    var1[0] = arg2.field_639[arg2.field_640];
    var1[1] = arg2.field_639[arg2.field_640 + 1];
};

// 831 obf: bootstrap.re._riq._bcq
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5362) => boolean) & typeof method_5274)(arg0, method_5362);

// 831 obf: bootstrap.re._rbd._bcq
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5362) => boolean) & typeof method_5273)(arg0, method_5362);

// 831 obf: bootstrap.bkr.a9
const method_5363 = (arg0: { method_2898: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2898(arg2.field_639[--arg2.field_640] === 1);
};

// 831 obf: bootstrap.re._rhr._bcq
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5363) => boolean) & typeof method_5274)(arg0, method_5363);

// 831 obf: bootstrap.re._raa._bcq
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5363) => boolean) & typeof method_5273)(arg0, method_5363);

// 831 obf: bootstrap.bkr.B
const method_5364 = (
    arg0: {
        method_2903: (arg0: number) => void;
        method_2905: (arg0: number) => void;
        method_2907: (arg0: number) => void;
        method_2909: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 4;
    arg0.method_2903(arg2.field_639[arg2.field_640]);
    arg0.method_2905(arg2.field_639[arg2.field_640 + 1]);
    arg0.method_2907(arg2.field_639[arg2.field_640 + 2]);
    arg0.method_2909(arg2.field_639[arg2.field_640 + 3]);
};

// 831 obf: bootstrap.re._rht._bcq
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5364) => boolean) & typeof method_5274)(arg0, method_5364);

// 831 obf: bootstrap.re._rac._bcq
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5364) => boolean) & typeof method_5273)(arg0, method_5364);

// 831 obf: bootstrap.bkr.a
const method_5365 = (
    arg0: { method_2890: (arg0: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2890(arg2.field_639[--arg2.field_640]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3909(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rio._bcq
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5365) => boolean) & typeof method_5274)(arg0, method_5365);

// 831 obf: bootstrap.re._rba._bcq
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5365) => boolean) & typeof method_5273)(arg0, method_5365);

// 831 obf: bootstrap.bkr.W
const method_5366 = (
    arg0: { method_2913: (arg0: number) => void; getStaticID: () => number; method_1735: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_639[--arg2.field_640];
    arg0.method_2913(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3908(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rhq._bcq
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5366) => boolean) & typeof method_5274)(arg0, method_5366);

// 831 obf: bootstrap.re._qzz._bcq
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5366) => boolean) & typeof method_5273)(arg0, method_5366);

// 831 obf: bootstrap.bkr.an
const method_5367 = (
    arg0: {
        method_2530: (arg0: unknown) => void;
        method_2535: (arg0: number) => void;
        method_2537: (arg0: number) => void;
        method_2539: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 4;
    arg0.method_2530(arg2.field_639[arg2.field_640]);
    arg0.method_2535(arg2.field_639[arg2.field_640 + 1]);
    arg0.method_2537(arg2.field_639[arg2.field_640 + 2]);
    arg0.method_2539(arg2.field_639[arg2.field_640 + 3]);
};

// 831 obf: bootstrap.re._rjn._bcq
ClientScriptOpCode.field_570.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5367) => boolean) & typeof method_5274)(arg0, method_5367);

// 831 obf: bootstrap.re._rbz._bcq
ClientScriptOpCode.field_564.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5367) => boolean) & typeof method_5273)(arg0, method_5367);

// 831 obf: bootstrap.bkr.m
const method_5368 = (
    arg0: { getSkyBoxZAngle: (arg0: unknown) => void; method_2534: (arg0: unknown) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 2;
    arg0.getSkyBoxZAngle(arg2.field_639[arg2.field_640]);
    arg0.method_2534(arg2.field_639[arg2.field_640 + 1]);
};

// 831 obf: bootstrap.re._rjo._bcq
ClientScriptOpCode.field_571.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5368) => boolean) & typeof method_5274)(arg0, method_5368);

// 831 obf: bootstrap.re._rca._bcq
ClientScriptOpCode.field_565.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5368) => boolean) & typeof method_5273)(arg0, method_5368);

// 831 obf: bootstrap.bkr.u
const method_5369 = (
    arg0: {
        // 831 obf: bootstrap._icf
        field_4307: number;
        // 831 obf: bootstrap._icg
        field_4308: number;

        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._kgc
        method_2528: (arg0: boolean) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 4;
    arg0.field_4307 = arg2.field_639[arg2.field_640];
    arg0.field_4308 = arg2.field_639[arg2.field_640 + 1];
    if (arg2.field_639[arg2.field_640 + 2] === 1) {
        arg0.method_2882(9);
    } else {
        arg0.method_2882(ComponentModelType.field_3473);
    }
    const var1 = arg2.field_639[arg2.field_640 + 3] === 1;
    arg0.method_2528(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rkb._bcq
ClientScriptOpCode.field_572.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5369) => boolean) & typeof method_5274)(arg0, method_5369);

// 831 obf: bootstrap.re._rcn._bcq
ClientScriptOpCode.field_566.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5369) => boolean) & typeof method_5273)(arg0, method_5369);

// 831 obf: bootstrap.bkr.ar
const method_5370 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsi
        method_2885: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2882(ComponentModelType.field_3470);
    const var1 = field_7101.method_1810();
    if (var1 !== undefined) {
        arg0.method_2883(var1.method_1734());
    } else {
        arg0.method_2883(0);
    }
    arg0.method_2885(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rkc._bcq
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5370) => boolean) & typeof method_5274)(arg0, method_5370);

// 831 obf: bootstrap.re._rco._bcq
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5370) => boolean) & typeof method_5273)(arg0, method_5370);

// 831 obf: bootstrap.re._skp._bcq
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg0.field_639[arg0.field_640++] = field_7101.method_1810().method_1734() as number;
};

// 831 obf: bootstrap.bkr.O
const method_5371 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: unknown) => void;

        // 831 obf: bootstrap._vsi
        method_2885: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2882(ComponentModelType.field_3469);
    const var1 = field_7101.method_1810();
    if (var1 !== undefined) {
        arg0.method_2883(var1.method_1734());
    } else {
        arg0.method_2883(0);
    }
    arg0.method_2885(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rji._bcq
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5371) => boolean) & typeof method_5274)(arg0, method_5371);

// 831 obf: bootstrap.re._rbt._bcq
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5371) => boolean) & typeof method_5273)(arg0, method_5371);

// 831 obf: bootstrap.bkr.aw
const method_5372 = (
    arg0: {
        method_2915: () => unknown[];
        method_2888: () => unknown[];
        method_2890: (arg0: number) => void;
        getStaticID: () => number;
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_640 -= 6;
    const var1 = arg0.method_2915();
    var1[0] = arg2.field_639[arg2.field_640];
    var1[1] = arg2.field_639[arg2.field_640 + 1];
    const var2 = arg0.method_2888();
    var2[0] = arg2.field_639[arg2.field_640 + 2];
    var2[1] = arg2.field_639[arg2.field_640 + 3];
    var2[2] = arg2.field_639[arg2.field_640 + 4];
    arg0.method_2890(arg2.field_639[arg2.field_640 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3909(false, arg0.method_1735());
        field_7105.method_3910(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rho._bcq
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5372) => boolean) & typeof method_5274)(arg0, method_5372);

// 831 obf: bootstrap.re._qzx._bcq
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5372) => boolean) & typeof method_5273)(arg0, method_5372);

// 831 obf: bootstrap.bkr.D
const method_5373 = (
    arg0: { method_2889: () => unknown },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    arg2.field_639[arg2.field_640++] = arg0.method_2889();
};

// 831 obf: bootstrap.re._sfs._bcq
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5373) => boolean) & typeof method_5274)(arg0, method_5373);

// 831 obf: bootstrap.re._sdq._bcq
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5373) => boolean) & typeof method_5273)(arg0, method_5373);

// 831 obf: bootstrap.bkr.av
const method_5374 = (
    arg0: {
        // 831 obf: bootstrap._vsn
        method_2888: () => unknown[];
    },
    arg1: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2888();
    arg1.field_639[arg1.field_640++] = var1[arg2];
};

// 831 obf: bootstrap.bkr.g
const method_5375 = (
    arg0: {
        // 831 obf: bootstrap._vsn
        method_2888: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    method_5374(arg0, arg2, 0);
};

// 831 obf: bootstrap.re._sft._bcq
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5375) => boolean) & typeof method_5274)(arg0, method_5375);

// 831 obf: bootstrap.re._sdr._bcq
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5375) => boolean) & typeof method_5273)(arg0, method_5375);

// 831 obf: bootstrap.bkr.d
const method_5376 = (
    arg0: {
        // 831 obf: bootstrap._vsn
        method_2888: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    method_5374(arg0, arg2, 1);
};

// 831 obf: bootstrap.re._sfw._bcq
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5376) => boolean) & typeof method_5274)(arg0, method_5376);

// 831 obf: bootstrap.re._sdv._bcq
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5376) => boolean) & typeof method_5273)(arg0, method_5376);

// 831 obf: bootstrap.bkr.c
const method_5377 = (
    arg0: {
        // 831 obf: bootstrap._vsn
        method_2888: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    method_5374(arg0, arg2, 2);
};

// 831 obf: bootstrap.re._sfv._bcq
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5377) => boolean) & typeof method_5274)(arg0, method_5377);

// 831 obf: bootstrap.re._sdt._bcq
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5377) => boolean) & typeof method_5273)(arg0, method_5377);

// 831 obf: bootstrap.bkr.I
const method_5378 = (
    arg0: {
        // 831 obf: bootstrap._vua
        method_2915: () => unknown[];
    },
    arg1: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2915();
    arg1.field_639[arg1.field_640++] = var1[arg2];
};

// 831 obf: bootstrap.bkr.al
const method_5379 = (
    arg0: {
        // 831 obf: bootstrap._vua
        method_2915: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    method_5378(arg0, arg2, 0);
};

// 831 obf: bootstrap.re._sfy._bcq
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5379) => boolean) & typeof method_5274)(arg0, method_5379);

// 831 obf: bootstrap.re._sdy._bcq
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5379) => boolean) & typeof method_5273)(arg0, method_5379);

// 831 obf: bootstrap.bkr.af
const method_5380 = (
    arg0: {
        // 831 obf: bootstrap._vua
        method_2915: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._uf
        field_640: number;
        // 831 obf: bootstrap._weg
        field_639: unknown[];
    }
): void => {
    method_5378(arg0, arg2, 1);
};

// 831 obf: bootstrap.re._sfz._bcq
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5380) => boolean) & typeof method_5274)(arg0, method_5380);

// 831 obf: bootstrap.re._sdz._bcq
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5380) => boolean) & typeof method_5273)(arg0, method_5380);

// 831 obf: bootstrap.bkr.a2
const method_5381 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640] - 1;
    if (arg0.method_323() !== ComponentModelType.field_3471) {
        throw new Error('254 ');
    }
    const var3 = field_7102.method_1483(Js5ConfigGroup_.field_1276.field_1267, arg0.method_2884());
    if (var3 === null) {
        arg2.field_640 += 2;
        return true;
    }
    let var4 = arg0.method_2911();
    if (var4 === undefined) {
        var4 = (
            class_81 as ((arg0: unknown) => {
                method_2233: () => unknown;
                method_3592: (arg0: unknown) => void;
                method_2612: () => undefined;
                method_2613: () => undefined;
                method_2614: () => undefined;
                method_2615: () => undefined;
                method_339: () => undefined;
                method_340: () => undefined;
            }) &
                typeof class_81
        )({
            field_2293: var3,
            field_4043: true
        });
        arg0.method_2912(var4);
    }
    (var4 as { method_3592: (arg0: number) => void }).method_3592((class_81.method_3590() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2616: () => { length: number } }).method_2616().length) {
        throw new Error('255 ' + var2);
    }
    (var4 as { method_2612: () => number[] }).method_2612()[var2] = var1;
};

// 831 obf: bootstrap.re._rnt._bcq
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5381) => boolean) & typeof method_5274)(arg0, method_5381);

// 831 obf: bootstrap.re._rnu._bcq
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5381) => boolean) & typeof method_5273)(arg0, method_5381);

// 831 obf: bootstrap.bkr.C
const method_5382 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640] - 1;
    if (arg0.method_323() !== ComponentModelType.field_3468) {
        throw new Error('256 ');
    }
    const var3 = field_7102.method_1483(Js5ConfigGroup_.field_1276.field_1267, arg0.method_2884());
    if (var3 === null) {
        arg2.field_640 += 2;
        return true;
    }
    let var4 = arg0.method_2911();
    if (var4 === undefined) {
        var4 = (
            class_81 as ((arg0: unknown) => {
                method_2233: () => unknown;
                method_3592: (arg0: unknown) => void;
                method_2612: () => undefined;
                method_2613: () => undefined;
                method_2614: () => undefined;
                method_2615: () => undefined;
                method_339: () => undefined;
                method_340: () => undefined;
            }) &
                typeof class_81
        )({
            field_2293: var3,
            field_4043: false
        });
        arg0.method_2912(var4);
    }
    (var4 as { method_3592: (arg0: number) => void }).method_3592((class_81.method_3591() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_2633: () => { length: number } }).method_2633().length) {
        throw new Error('257 ' + var2);
    }
    (var4 as { method_2612: () => number[] }).method_2612()[var2] = var1;
};

// 831 obf: bootstrap.re._rnw._bcq
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5382) => boolean) & typeof method_5274)(arg0, method_5382);

// 831 obf: bootstrap.re._rnx._bcq
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5382) => boolean) & typeof method_5273)(arg0, method_5382);

// 831 obf: bootstrap.bkr.aV
const method_5383 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640] - 1;
    let var3 = var2;
    const var4 = arg0.method_323();
    if (var4 !== ComponentModelType.field_3471 && var4 !== ComponentModelType.field_3468) {
        throw new Error('258 ');
    }
    const var5 = field_7102.method_1483(Js5ConfigGroup_.field_1276.field_1267, arg0.method_2884());
    if (var5 === null) {
        arg2.field_640 += 2;
        return true;
    }
    let var6 = arg0.method_2911();
    if (var6 === undefined) {
        var6 = (
            class_81 as ((arg0: unknown) => {
                method_2233: () => unknown;
                method_3592: (arg0: unknown) => void;
                method_2612: () => undefined;
                method_2613: () => undefined;
                method_2614: () => undefined;
                method_2615: () => undefined;
                method_339: () => undefined;
                method_340: () => undefined;
            }) &
                typeof class_81
        )({
            field_2293: var5,
            field_4043: var4 === ComponentModelType.field_3471
        });
        arg0.method_2912(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3471) {
        var7 = class_81.method_3590();
    } else {
        var7 = class_81.method_3591();
    }
    (var6 as { method_3592: (arg0: number) => void }).method_3592((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2636: () => unknown }).method_2636();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('259 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_339: () => unknown }).method_339();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('260 ' + (var2 + 1));
    }
    (var6 as { method_339: () => number[] }).method_339()[var3] = var1;
};

// 831 obf: bootstrap.re._rnz._bcq
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5383) => boolean) & typeof method_5274)(arg0, method_5383);

// 831 obf: bootstrap.re._rob._bcq
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5383) => boolean) & typeof method_5273)(arg0, method_5383);

// 831 obf: bootstrap.bkr.aY
const method_5384 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_639[--arg2.field_640];
    const var2 = arg2.field_639[--arg2.field_640] - 1;
    let var3 = var2;
    const var4 = arg0.method_323();
    if (var4 !== ComponentModelType.field_3471 && var4 !== ComponentModelType.field_3468) {
        throw new Error('261 ');
    }
    const var5 = field_7102.method_1483(Js5ConfigGroup_.field_1276.field_1267, arg0.method_2884());
    if (var5 === null) {
        arg2.field_640 += 2;
        return true;
    }
    let var6 = arg0.method_2911();
    if (var6 === undefined) {
        var6 = (
            class_81 as ((arg0: unknown) => {
                method_2233: () => unknown;
                method_3592: (arg0: unknown) => void;
                method_2612: () => undefined;
                method_2613: () => undefined;
                method_2614: () => undefined;
                method_2615: () => undefined;
                method_339: () => undefined;
                method_340: () => undefined;
            }) &
                typeof class_81
        )({
            field_2293: var5,
            field_4043: var4 === ComponentModelType.field_3471
        });
        arg0.method_2912(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3471) {
        var7 = class_81.method_3590();
    } else {
        var7 = class_81.method_3591();
    }
    (var6 as { method_3592: (arg0: number) => void }).method_3592((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_2637: () => unknown }).method_2637();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('262 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_340: () => unknown }).method_340();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('263 ' + (var2 + 1));
    }
    (var6 as { method_340: () => number[] }).method_340()[var3] = var1;
};

// 831 obf: bootstrap.re._roc._bcq
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5384) => boolean) & typeof method_5274)(arg0, method_5384);

// 831 obf: bootstrap.re._rod._bcq
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5384) => boolean) & typeof method_5273)(arg0, method_5384);

// 831 obf: bootstrap.bkr.Y
const method_5385 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vtv
        method_2912: (arg0: undefined) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2882(ComponentModelType.field_3468);
    arg0.method_2912(undefined);
    arg0.method_2883(arg2.field_639[--arg2.field_640]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rjg._bcq
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5385) => boolean) & typeof method_5274)(arg0, method_5385);

// 831 obf: bootstrap.re._rbr._bcq
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5385) => boolean) & typeof method_5273)(arg0, method_5385);

// 831 obf: bootstrap.bkr.r
const method_5386 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vtv
        method_2912: (arg0: undefined) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2882(ComponentModelType.field_3471);
    arg0.method_2912(undefined);
    arg0.method_2883(arg2.field_639[--arg2.field_640]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rjj._bcq
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5386) => boolean) & typeof method_5274)(arg0, method_5386);

// 831 obf: bootstrap.re._rbu._bcq
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5386) => boolean) & typeof method_5273)(arg0, method_5386);

// 831 obf: bootstrap.bkr.aC
const method_5387 = (
    arg0: {
        // 831 obf: bootstrap._vse
        method_2882: (arg0: number) => void;

        // 831 obf: bootstrap._vsf
        method_2883: (arg0: number) => void;

        // 831 obf: bootstrap._hlo
        getStaticID: () => number;

        // 831 obf: bootstrap._hlm
        method_1735: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2882(ComponentModelType.field_3470);
    arg0.method_2883(arg2.field_639[--arg2.field_640]);
    if (arg0.getStaticID() === -1 && !arg1.method_3644()) {
        field_7105.method_3906(false, arg0.method_1735());
    }
};

// 831 obf: bootstrap.re._rjk._bcq
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5387) => boolean) & typeof method_5274)(arg0, method_5387);

// 831 obf: bootstrap.re._rbw._bcq
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5387) => boolean) & typeof method_5273)(arg0, method_5387);

// 831 obf: bootstrap.bkr.aW
const method_5388 = (arg0: { method_2255: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2255(arg2.field_639[--arg2.field_640]);
};

// 831 obf: bootstrap.re._rlh._bcq
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5388) => boolean) & typeof method_5274)(arg0, method_5388);

// 831 obf: bootstrap.re._rdw._bcq
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5388) => boolean) & typeof method_5273)(arg0, method_5388);

// 831 obf: bootstrap.bkr.a0
const method_5389 = (arg0: ClientModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_640 -= 10;
    field_7107[0] = arg2.field_639[arg2.field_640 + 6];
    field_7107[1] = -arg2.field_639[arg2.field_640 + 7];
    field_7107[2] = arg2.field_639[arg2.field_640 + 8];
    (field_7107 as Float32Array<ArrayBuffer> | number[]) = (
        vec3.normalize as ((arg0: typeof field_7107) => number[]) & typeof vec3.normalize
    )(field_7107);
    (
        arg0.method_2933 as ((
            arg0: typeof field_7101,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number[],
            arg5: typeof field_7107,
            arg6: number
        ) => void) &
            typeof arg0.method_2933
    )(
        field_7101,
        arg2.field_639[arg2.field_640] / 256,
        arg2.field_639[arg2.field_640 + 1] / 256,
        arg2.field_639[arg2.field_640 + 2] / 256,
        [
            Math.max(Math.min(arg2.field_639[arg2.field_640 + 3] / 255, 1), 0),
            Math.max(Math.min(arg2.field_639[arg2.field_640 + 4] / 255, 1), 0),
            Math.max(Math.min(arg2.field_639[arg2.field_640 + 5] / 255, 1), 0)
        ],
        field_7107,
        arg2.field_639[arg2.field_640 + 9]
    );
};

// 831 obf: bootstrap.re._rhv._bcq
ClientScriptOpCode._if_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5389) => boolean) & typeof method_5274)(arg0, method_5389);

// 831 obf: bootstrap.re._rae._bcq
ClientScriptOpCode._cc_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5389) => boolean) & typeof method_5273)(arg0, method_5389);

// 831 obf: bootstrap.bkr.aJ
const method_5390 = (arg0: ClientModel, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_2934();
};

// 831 obf: bootstrap.re._rhx._bcq
ClientScriptOpCode._if_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5274 as ((arg0_2: typeof arg0, arg1: typeof method_5390) => boolean) & typeof method_5274)(arg0, method_5390);

// 831 obf: bootstrap.re._rag._bcq
ClientScriptOpCode._cc_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_5273 as ((arg0_2: typeof arg0, arg1: typeof method_5390) => boolean) & typeof method_5273)(arg0, method_5390);

// 831 obf: bootstrap.re._tiy._bcq
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_7101.interfaceManager.method_3067();
    arg0.field_639[arg0.field_640++] = var1 === undefined ? -1 : var1.method_1735();
};

// 831 obf: bootstrap.re._tja._bcq
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_7101.interfaceManager.method_3936(arg0.field_639[--arg0.field_640] === 1);
};
