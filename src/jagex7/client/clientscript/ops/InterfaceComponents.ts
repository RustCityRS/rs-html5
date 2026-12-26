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
import { NPCTypeCustomisation } from '../../../game/runetek5/config/npctype/NPCTypeCustomisation';
import { ClientScriptOpCode, type ClientScriptState } from '../../../game/runetek5/script/ClientScriptOpCode';
import { vec3 } from '../../../glMatrix/vec3';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 858 obf: bootstrap.cf.aF
let field_4089: {
    // 858 obf: bootstrap._ib
    configProvider: typeof ConfigProvider;
    // 858 obf: bootstrap._cpt
    interfaceManager: {
        method_1789: () => { getParentLayer$0: () => number };
        method_1790: (arg0: boolean) => void;
        updateComponentDimensions: (
            arg0:
                | {
                      setDataX: (arg0: number) => void;
                      setDataY: (arg0: number) => void;
                      setModeX: (arg0: number) => void;
                      setModeY: (arg0: number) => void;
                      method_33: () => number;
                      getStaticID: () => number;
                      getParentLayer$0: () => number;
                  }
                | {
                      setDataWidth: (arg0: number) => void;
                      setDataHeight: (arg0: number) => void;
                      method_33: () => number;
                      method_1723: (arg0: number) => void;
                      method_1725: (arg0: number) => void;
                      setModeWidth: (arg0: number) => void;
                      setModeHeight: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: number) => void;
                      setsetAspectRatioHeight: (arg0: number) => void;
                      method_33: () => number;
                  },
            arg1: unknown
        ) => void;
        calculateLayerDimensions: (
            arg0:
                | {
                      setDataX: (arg0: number) => void;
                      setDataY: (arg0: number) => void;
                      setModeX: (arg0: number) => void;
                      setModeY: (arg0: number) => void;
                      method_33: () => number;
                      getStaticID: () => number;
                      getParentLayer$0: () => number;
                  }
                | {
                      setDataWidth: (arg0: number) => void;
                      setDataHeight: (arg0: number) => void;
                      method_33: () => number;
                      method_1723: (arg0: number) => void;
                      method_1725: (arg0: number) => void;
                      setModeWidth: (arg0: number) => void;
                      setModeHeight: (arg0: number) => void;
                  }
                | { setScrollWidth: (arg0: number) => void; setScrollHeight: (arg0: number) => void; method_33: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: number) => void;
                      setsetAspectRatioHeight: (arg0: number) => void;
                      method_33: () => number;
                  },
            arg1: boolean
        ) => void;
        method_1791: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
        method_1515: (arg0: unknown) => { method_1490: () => number };
        method_1792: () => number;
        method_1793: () => unknown;
        method_1794: () => void;
        method_1795: (arg0: unknown) => void;
    };
    // 858 obf: bootstrap._cny
    delayedStateChange: {
        method_1796: (arg0: boolean, arg1: unknown) => void;
        method_1797: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_1798: (arg0: boolean, arg1: unknown) => void;
        setComponentPosition: (arg0: boolean, arg1: unknown) => void;
        method_1799: (arg0: boolean, arg1: unknown) => void;
        method_1800: (arg0: boolean, arg1: unknown) => void;
        method_1801: (arg0: boolean, arg1: unknown) => void;
        method_1802: (arg0: boolean, arg1: unknown) => void;
        method_1803: (arg0: boolean, arg1: unknown) => void;
        setComponentScrollPos: (arg0: boolean, arg1: unknown) => void;
        method_1804: (arg0: boolean, arg1: unknown) => void;
        method_1805: (arg0: boolean, arg1: unknown) => void;
        method_1806: (arg0: boolean, arg1: unknown) => void;
        method_1807: (arg0: boolean, arg1: unknown) => void;
        method_1808: (arg0: boolean, arg1: unknown) => void;
        method_1809: (arg0: boolean, arg1: unknown) => void;
        method_1810: (arg0: boolean, arg1: unknown) => void;
    };
    // 858 obf: bootstrap._cmh
    field_1582: { method_904: (arg0: unknown) => unknown };

    // 858 obf: bootstrap._ovt
    method_1811: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

    // 858 obf: bootstrap._ort
    method_1792: () => number;

    // 858 obf: bootstrap._cll
    getUserDetails: () => { getSlotID: () => number };
};
// 858 obf: bootstrap.cf.aj
let field_4090: typeof field_4089.configProvider;
// 858 obf: bootstrap.cf.bv
let field_4091: InterfaceList;
// 858 obf: bootstrap.cf.aD
let field_4092: {
    // 858 obf: bootstrap._ouz
    updateComponentDimensions: (
        arg0:
            | {
                  setDataX: (arg0: number) => void;
                  setDataY: (arg0: number) => void;
                  setModeX: (arg0: number) => void;
                  setModeY: (arg0: number) => void;
                  method_33: () => number;
                  getStaticID: () => number;
                  getParentLayer$0: () => number;
              }
            | {
                  setDataWidth: (arg0: number) => void;
                  setDataHeight: (arg0: number) => void;
                  method_33: () => number;
                  method_1723: (arg0: number) => void;
                  method_1725: (arg0: number) => void;
                  setModeWidth: (arg0: number) => void;
                  setModeHeight: (arg0: number) => void;
              }
            | { setsetAspectRatioWidth: (arg0: number) => void; setsetAspectRatioHeight: (arg0: number) => void; method_33: () => number },
        arg1: unknown
    ) => void;

    // 858 obf: bootstrap._oux
    calculateLayerDimensions: (
        arg0:
            | {
                  setDataX: (arg0: number) => void;
                  setDataY: (arg0: number) => void;
                  setModeX: (arg0: number) => void;
                  setModeY: (arg0: number) => void;
                  method_33: () => number;
                  getStaticID: () => number;
                  getParentLayer$0: () => number;
              }
            | {
                  setDataWidth: (arg0: number) => void;
                  setDataHeight: (arg0: number) => void;
                  method_33: () => number;
                  method_1723: (arg0: number) => void;
                  method_1725: (arg0: number) => void;
                  setModeWidth: (arg0: number) => void;
                  setModeHeight: (arg0: number) => void;
              }
            | { setScrollWidth: (arg0: number) => void; setScrollHeight: (arg0: number) => void; method_33: () => number }
            | { setsetAspectRatioWidth: (arg0: number) => void; setsetAspectRatioHeight: (arg0: number) => void; method_33: () => number },
        arg1: boolean
    ) => void;

    // 858 obf: bootstrap._ovv
    method_1791: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;

    // 858 obf: bootstrap._hlw
    method_1515: (arg0: unknown) => { method_1490: () => number };

    // 858 obf: bootstrap._ort
    method_1792: () => number;

    // 858 obf: bootstrap._orw
    method_1793: () => unknown;

    // 858 obf: bootstrap._ove
    method_1794: () => void;

    // 858 obf: bootstrap._ovd
    method_1795: (arg0: unknown) => void;
};
// 858 obf: bootstrap.cf.bj
let field_4093: {
    // 858 obf: bootstrap._lnv
    method_1796: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnu
    method_1797: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 858 obf: bootstrap._lnt
    method_1798: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnm
    setComponentPosition: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lmz
    method_1799: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lmx
    method_1800: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnq
    method_1801: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnj
    method_1802: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnk
    method_1803: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lng
    setComponentScrollPos: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnb
    method_1804: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lne
    method_1805: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnw
    method_1806: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lny
    method_1807: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lmw
    method_1808: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnr
    method_1809: (arg0: boolean, arg1: unknown) => void;

    // 858 obf: bootstrap._lnh
    method_1810: (arg0: boolean, arg1: unknown) => void;
};
// 858 obf: bootstrap.cf.r
let field_4094: {
    // 858 obf: bootstrap._zm
    method_904: (arg0: unknown) => unknown;
};
// 858 obf: bootstrap.cf.aX
let field_4095 = new Float32Array(3);
// 858 obf: bootstrap.cf.bt
let method_3528: typeof InterfaceCore.method_1693;
// 858 obf: bootstrap.cf.bq
let method_3529: typeof InterfaceCore.method_1695;
// 858 obf: bootstrap.cf.bl
let method_3530: (arg0: ClientScriptState) => unknown;

// 858 obf: bootstrap.cf.bC
// 858 obf: bootstrap.cf
export class InterfaceComponents {
    private constructor() {}

    // 858 obf: bootstrap.cf._bf
    static method_7(
        arg0: {
            // 858 obf: bootstrap._ib
            configProvider: typeof ConfigProvider;
            // 858 obf: bootstrap._cpt
            interfaceManager: {
                method_1789: () => { getParentLayer$0: () => number };
                method_1790: (arg0: boolean) => void;
                updateComponentDimensions: (
                    arg0:
                        | {
                              setDataX: (arg0: number) => void;
                              setDataY: (arg0: number) => void;
                              setModeX: (arg0: number) => void;
                              setModeY: (arg0: number) => void;
                              method_33: () => number;
                              getStaticID: () => number;
                              getParentLayer$0: () => number;
                          }
                        | {
                              setDataWidth: (arg0: number) => void;
                              setDataHeight: (arg0: number) => void;
                              method_33: () => number;
                              method_1723: (arg0: number) => void;
                              method_1725: (arg0: number) => void;
                              setModeWidth: (arg0: number) => void;
                              setModeHeight: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: number) => void;
                              setsetAspectRatioHeight: (arg0: number) => void;
                              method_33: () => number;
                          },
                    arg1: unknown
                ) => void;
                calculateLayerDimensions: (
                    arg0:
                        | {
                              setDataX: (arg0: number) => void;
                              setDataY: (arg0: number) => void;
                              setModeX: (arg0: number) => void;
                              setModeY: (arg0: number) => void;
                              method_33: () => number;
                              getStaticID: () => number;
                              getParentLayer$0: () => number;
                          }
                        | {
                              setDataWidth: (arg0: number) => void;
                              setDataHeight: (arg0: number) => void;
                              method_33: () => number;
                              method_1723: (arg0: number) => void;
                              method_1725: (arg0: number) => void;
                              setModeWidth: (arg0: number) => void;
                              setModeHeight: (arg0: number) => void;
                          }
                        | { setScrollWidth: (arg0: number) => void; setScrollHeight: (arg0: number) => void; method_33: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: number) => void;
                              setsetAspectRatioHeight: (arg0: number) => void;
                              method_33: () => number;
                          },
                    arg1: boolean
                ) => void;
                method_1791: (arg0: unknown, arg1: number, arg2: number, arg3: unknown) => void;
                method_1515: (arg0: unknown) => { method_1490: () => number };
                method_1792: () => number;
                method_1793: () => unknown;
                method_1794: () => void;
                method_1795: (arg0: unknown) => void;
            };
            // 858 obf: bootstrap._cny
            delayedStateChange: {
                method_1796: (arg0: boolean, arg1: unknown) => void;
                method_1797: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_1798: (arg0: boolean, arg1: unknown) => void;
                setComponentPosition: (arg0: boolean, arg1: unknown) => void;
                method_1799: (arg0: boolean, arg1: unknown) => void;
                method_1800: (arg0: boolean, arg1: unknown) => void;
                method_1801: (arg0: boolean, arg1: unknown) => void;
                method_1802: (arg0: boolean, arg1: unknown) => void;
                method_1803: (arg0: boolean, arg1: unknown) => void;
                setComponentScrollPos: (arg0: boolean, arg1: unknown) => void;
                method_1804: (arg0: boolean, arg1: unknown) => void;
                method_1805: (arg0: boolean, arg1: unknown) => void;
                method_1806: (arg0: boolean, arg1: unknown) => void;
                method_1807: (arg0: boolean, arg1: unknown) => void;
                method_1808: (arg0: boolean, arg1: unknown) => void;
                method_1809: (arg0: boolean, arg1: unknown) => void;
                method_1810: (arg0: boolean, arg1: unknown) => void;
            };
            // 858 obf: bootstrap._cmh
            field_1582: { method_904: (arg0: unknown) => unknown };

            // 858 obf: bootstrap._ovt
            method_1811: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: string) => void;

            // 858 obf: bootstrap._ort
            method_1792: () => number;

            // 858 obf: bootstrap._cll
            getUserDetails: () => { getSlotID: () => number };
        },
        arg1: InterfaceList
    ): void {
        field_4089 = arg0;
        field_4090 = field_4089.configProvider;
        field_4091 = arg1;
        field_4092 = field_4089.interfaceManager;
        field_4093 = field_4089.delayedStateChange;
        field_4094 = field_4089.field_1582;
        method_3528 = InterfaceCore.method_1693;
        method_3529 = InterfaceCore.method_1695;
        method_3530 = InterfaceCore.method_1697;
    }
}

// 858 obf: bootstrap.cf.x
const method_3531 = (
    arg0: { method_1545: (arg0: number, arg1: number) => void; method_1546: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    arg2.intStackPointer -= 2;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    const var3 = field_4090.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var1);
    if (var3 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_1436: () => number }).method_1436()) {
        arg0.method_1545(var1, var2);
    } else {
        arg0.method_1546(var1);
    }
};

// 858 obf: bootstrap.bli._ris._bcc
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3531) => boolean) & typeof method_3529)(arg0, method_3531);

// 858 obf: bootstrap.bli._rbe._bcc
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3531) => boolean) & typeof method_3528)(arg0, method_3531);

// 858 obf: bootstrap.bli._rbl._bcc
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3531) => boolean) & typeof method_3528)(arg0, method_3531);

// 858 obf: bootstrap.cf.aN
const method_3532 = (
    arg0: { method_1545: (arg0: number, arg1: unknown) => void; method_1546: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.objectStack[--arg2.objectStackPointer];
    const var3 = field_4090.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var1);
    if (var3 === null) {
        arg2.intStackPointer++;
        arg2.objectStackPointer++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { getDefaultStr: () => unknown }).getDefaultStr()) {
        arg0.method_1545(var1, var2);
    } else {
        arg0.method_1546(var1);
    }
};

// 858 obf: bootstrap.bli._riu._bcc
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3532) => boolean) & typeof method_3529)(arg0, method_3532);

// 858 obf: bootstrap.bli._rbf._bcc
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3532) => boolean) & typeof method_3528)(arg0, method_3532);

// 858 obf: bootstrap.cf.K
const method_3533 = (
    arg0: { method_1729: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.intStackPointer -= 3;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    const var3 = arg2.intStack[arg2.intStackPointer + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_1729(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1796(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._riv._bcc
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3533) => boolean) & typeof method_3529)(arg0, method_3533);

// 858 obf: bootstrap.bli._rbh._bcc
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3533) => boolean) & typeof method_3528)(arg0, method_3533);

// 858 obf: bootstrap.cf.L
const method_3534 = (
    arg0: { method_1730: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.intStackPointer -= 3;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    const var3 = arg2.intStack[arg2.intStackPointer + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_1730(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1797(false, arg0.getParentLayer$0(), var1);
    }
};

// 858 obf: bootstrap.bli._riw._bcc
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3534) => boolean) & typeof method_3529)(arg0, method_3534);

// 858 obf: bootstrap.bli._rbi._bcc
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3534) => boolean) & typeof method_3528)(arg0, method_3534);

// 858 obf: bootstrap.cf.o
const method_3535 = (
    arg0: { method_1812: (arg0: boolean) => void; getStaticID: () => number; getParentLayer$0: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1812(arg2.intStack[--arg2.intStackPointer] === 1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1798(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._riy._bcc
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3535) => boolean) & typeof method_3529)(arg0, method_3535);

// 858 obf: bootstrap.bli._rbj._bcc
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3535) => boolean) & typeof method_3528)(arg0, method_3535);

// 858 obf: bootstrap.bli._sdk._bcc
ClientScriptOpCode._cc_param.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = var1.method_1606();
    const var3 = arg0.intStack[--arg0.intStackPointer];
    const var4 = field_4090.getConfigType(Js5ConfigGroup_.PARAMTYPE.groupId, var3);
    if (var4 === null) {
        arg0.intStackPointer++;
        return true;
    }
    if ((var4 as typeof var4 & { isString: () => unknown }).isString()) {
        arg0.objectStack[arg0.objectStackPointer++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { getDefaultStr: () => unknown }).getDefaultStr()
        );
    } else {
        arg0.intStack[arg0.intStackPointer++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_1436: () => unknown }).method_1436()
        );
    }
};

// 858 obf: bootstrap.cf.be
const method_3536 = (
    arg0: {
        setDataX: (arg0: number) => void;
        setDataY: (arg0: number) => void;
        setModeX: (arg0: number) => void;
        setModeY: (arg0: number) => void;
        method_33: () => number;
        getStaticID: () => number;
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 4;
    arg0.setDataX(arg2.intStack[arg2.intStackPointer]);
    arg0.setDataY(arg2.intStack[arg2.intStackPointer + 1]);
    let var1 = arg2.intStack[arg2.intStackPointer + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.intStack[arg2.intStackPointer + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.setModeX(var1);
    arg0.setModeY(var2);
    field_4092.updateComponentDimensions(arg0, arg1);
    if (arg0.method_33() === ComponentType.LAYER) {
        field_4092.calculateLayerDimensions(arg0, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.setComponentPosition(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rgt._bcc
ClientScriptOpCode._if_setposition.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3536) => boolean) & typeof method_3529)(arg0, method_3536);

// 858 obf: bootstrap.bli._qyx._bcc
ClientScriptOpCode._cc_setposition.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3536) => boolean) & typeof method_3528)(arg0, method_3536);

// 858 obf: bootstrap.cf.ag
const method_3537 = (arg0: { getCurrentX: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getCurrentX();
};

// 858 obf: bootstrap.bli._sed._bcc
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3537) => boolean) & typeof method_3529)(arg0, method_3537);

// 858 obf: bootstrap.bli._scj._bcc
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3537) => boolean) & typeof method_3528)(arg0, method_3537);

// 858 obf: bootstrap.cf.ae
const method_3538 = (arg0: { getCurrentY: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getCurrentY();
};

// 858 obf: bootstrap.bli._see._bcc
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3538) => boolean) & typeof method_3529)(arg0, method_3538);

// 858 obf: bootstrap.bli._scl._bcc
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3538) => boolean) & typeof method_3528)(arg0, method_3538);

// 858 obf: bootstrap.cf.aA
const method_3539 = (
    arg0: {
        setDataWidth: (arg0: number) => void;
        setDataHeight: (arg0: number) => void;
        method_33: () => number;
        method_1723: (arg0: number) => void;
        method_1725: (arg0: number) => void;
        setModeWidth: (arg0: number) => void;
        setModeHeight: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 4;
    arg0.setDataWidth(arg2.intStack[arg2.intStackPointer]);
    arg0.setDataHeight(arg2.intStack[arg2.intStackPointer + 1]);
    if (arg0.method_33() === ComponentType.MODEL) {
        arg0.method_1723(0);
        arg0.method_1725(0);
    }
    let var1 = arg2.intStack[arg2.intStackPointer + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.intStack[arg2.intStackPointer + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.setModeWidth(var1);
    arg0.setModeHeight(var2);
    field_4092.updateComponentDimensions(arg0, arg1);
    if (arg0.method_33() === ComponentType.LAYER) {
        field_4092.calculateLayerDimensions(arg0, false);
    }
};

// 858 obf: bootstrap.bli._rgv._bcc
ClientScriptOpCode._if_setsize.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3539) => boolean) & typeof method_3529)(arg0, method_3539);

// 858 obf: bootstrap.bli._qyz._bcc
ClientScriptOpCode._cc_setsize.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3539) => boolean) & typeof method_3528)(arg0, method_3539);

// 858 obf: bootstrap.cf.e
const method_3540 = (arg0: { getCurrentWidth: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getCurrentWidth();
};

// 858 obf: bootstrap.bli._seg._bcc
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3540) => boolean) & typeof method_3529)(arg0, method_3540);

// 858 obf: bootstrap.bli._scm._bcc
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3540) => boolean) & typeof method_3528)(arg0, method_3540);

// 858 obf: bootstrap.cf.a5
const method_3541 = (arg0: { getCurrentHeight: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getCurrentHeight();
};

// 858 obf: bootstrap.bli._sei._bcc
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3541) => boolean) & typeof method_3529)(arg0, method_3541);

// 858 obf: bootstrap.bli._sco._bcc
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3541) => boolean) & typeof method_3528)(arg0, method_3541);

// 858 obf: bootstrap.cf.a7
const method_3542 = (
    arg0: { method_1505: (arg0: boolean) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer] === 1;
    arg0.method_1505(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1799(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rgw._bcc
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3542) => boolean) & typeof method_3529)(arg0, method_3542);

// 858 obf: bootstrap.bli._qzb._bcc
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3542) => boolean) & typeof method_3528)(arg0, method_3542);

// 858 obf: bootstrap.cf.bD
const method_3543 = (arg0: { isHidden: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.isHidden() ? 1 : 0;
};

// 858 obf: bootstrap.bli._sej._bcc
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3543) => boolean) & typeof method_3529)(arg0, method_3543);

// 858 obf: bootstrap.bli._scp._bcc
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3543) => boolean) & typeof method_3528)(arg0, method_3543);

// 858 obf: bootstrap.cf.aI
const method_3544 = (
    arg0: { method_1354: (arg0: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1354(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1800(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhb._bcc
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3544) => boolean) & typeof method_3529)(arg0, method_3544);

// 858 obf: bootstrap.bli._qzi._bcc
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3544) => boolean) & typeof method_3528)(arg0, method_3544);

// 858 obf: bootstrap.cf.Z
const method_3545 = (arg0: { method_1514: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1514(255 - arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rhf._bcc
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3545) => boolean) & typeof method_3529)(arg0, method_3545);

// 858 obf: bootstrap.bli._qzl._bcc
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3545) => boolean) & typeof method_3528)(arg0, method_3545);

// 858 obf: bootstrap.cf.a6
const method_3546 = (arg0: { getAlpha: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = 255 - arg0.getAlpha();
};

// 858 obf: bootstrap.bli._sfg._bcc
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3546) => boolean) & typeof method_3529)(arg0, method_3546);

// 858 obf: bootstrap.bli._sde._bcc
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3546) => boolean) & typeof method_3528)(arg0, method_3546);

// 858 obf: bootstrap.cf.S
const method_3547 = (arg0: { method_1521: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.objectStackPointer--;
        return;
    }
    arg0.method_1521(var1, arg2.objectStack[--arg2.objectStackPointer]);
};

// 858 obf: bootstrap.bli._rjw._bcc
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3547) => boolean) & typeof method_3529)(arg0, method_3547);

// 858 obf: bootstrap.bli._rcp._bcc
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3547) => boolean) & typeof method_3528)(arg0, method_3547);

// 858 obf: bootstrap.bli._sgf._bcc
ClientScriptOpCode._if_getop.execute = (arg0: ClientScriptState) => {
    const var1 = method_3530(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.intStack[--arg0.intStackPointer] - 1;
    let var3 = (var1 as typeof var1 & { method_1520: (arg0: number) => string }).method_1520(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.objectStack[arg0.objectStackPointer++] = var3;
};

// 858 obf: bootstrap.bli._sdy._bcc
ClientScriptOpCode._cc_getop.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = arg0.intStack[--arg0.intStackPointer] - 1;
    let var3 = (var1 as { method_1606: () => { method_1520: (arg0: number) => string } }).method_1606().method_1520(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.objectStack[arg0.objectStackPointer++] = var3;
};

// 858 obf: bootstrap.cf.a0
const method_3548 = (arg0: { method_1519: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1519(arg2.objectStack[--arg2.objectStackPointer]);
};

// 858 obf: bootstrap.bli._rkd._bcc
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3548) => boolean) & typeof method_3529)(arg0, method_3548);

// 858 obf: bootstrap.bli._rcw._bcc
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3548) => boolean) & typeof method_3528)(arg0, method_3548);

// 858 obf: bootstrap.cf.y
const method_3549 = (arg0: { method_1518: () => string }, arg1: unknown, arg2: ClientScriptState): void => {
    if (arg0.method_1518() === null) {
        arg2.objectStack[arg2.objectStackPointer++] = '';
    } else {
        arg2.objectStack[arg2.objectStackPointer++] = arg0.method_1518();
    }
};

// 858 obf: bootstrap.bli._sgg._bcc
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3549) => boolean) & typeof method_3529)(arg0, method_3549);

// 858 obf: bootstrap.bli._sdz._bcc
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3549) => boolean) & typeof method_3528)(arg0, method_3549);

// 858 obf: bootstrap.cf.br
const method_3550 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties | undefined;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_1516();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_1517(var1);
        } else {
            return;
        }
    }
    const var2 = (var1 as { getOpKeyChar: () => number[] }).getOpKeyChar();
    var2[arg1] = arg2;
    if (arg2 > 0) {
        var1.setOpCharEnabled(true);
    } else {
        var1.setOpCharEnabled(false);
        for (let var3 = 0; var3 < var2.length; var3++) {
            if ((var2 as unknown[])[var3] !== undefined) {
                var1.setOpCharEnabled(true);
                break;
            }
        }
    }
};

// 858 obf: bootstrap.cf.af
const method_3551 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties | undefined;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    const var1 = arg2.intStack[arg2.intStackPointer] - 1;
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1112 ' + (var1 + 1));
    }
    method_3550(arg0, var1, var2, arg2);
};

// 858 obf: bootstrap.bli._rkm._bcc
ClientScriptOpCode._if_setopchar.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3551) => boolean) & typeof method_3529)(arg0, method_3551);

// 858 obf: bootstrap.bli._rdf._bcc
ClientScriptOpCode._cc_setopchar.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3551) => boolean) & typeof method_3528)(arg0, method_3551);

// 858 obf: bootstrap.cf.aW
const method_3552 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties | undefined;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.intStack[--arg2.intStackPointer];
    method_3550(arg0, var1, var2, arg2);
};

// 858 obf: bootstrap.bli._rkn._bcc
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3552) => boolean) & typeof method_3529)(arg0, method_3552);

// 858 obf: bootstrap.bli._rdh._bcc
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3552) => boolean) & typeof method_3528)(arg0, method_3552);

// 858 obf: bootstrap.cf.al
const method_3553 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => unknown;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_1516();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_1517(var1 as ServerKeyProperties);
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

// 858 obf: bootstrap.cf.aa
const method_3554 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => unknown;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.intStack[--arg3.intStackPointer] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1113 ' + (var1 + 1));
    }
    method_3553(arg0, var1, arg1, arg2, arg3);
};

// 858 obf: bootstrap.bli._rko._bcc
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = [arg0.intStack[arg0.intStackPointer]];
    const var2 = [arg0.intStack[arg0.intStackPointer + 1]];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = field_4091.getStaticComponent(var3);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    method_3554(
        var4 as {
            // 858 obf: bootstrap._hlz
            method_1516: () => unknown;

            // 858 obf: bootstrap._hma
            method_1517: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 858 obf: bootstrap.bli._rdi._bcc
ClientScriptOpCode._cc_setopkey.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = var1.method_1606();
    arg0.intStackPointer -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.intStack[arg0.intStackPointer + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.intStack[arg0.intStackPointer + var5];
            var4[var5 / 2] = arg0.intStack[arg0.intStackPointer + var5 + 1];
        }
    }
    (method_3554 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_3554)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 858 obf: bootstrap.cf.m
const method_3555 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties | undefined;

        // 858 obf: bootstrap._hma
        method_1517: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    const var1 = 10;
    const var2 = [arg2.intStack[arg2.intStackPointer]];
    const var3 = [arg2.intStack[arg2.intStackPointer + 1]];
    method_3553(arg0, var1, var2, var3, arg2);
};

// 858 obf: bootstrap.bli._rdj._bcc
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3555) => boolean) & typeof method_3528)(arg0, method_3555);

// 858 obf: bootstrap.bli._rkq._bcc
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3555) => boolean) & typeof method_3529)(arg0, method_3555);

// 858 obf: bootstrap.cf.ac
const method_3556 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3: number,
    arg4?: unknown
): void => {
    const var1 = arg0.method_1516();
    if (var1 === undefined) {
        throw new Error('1114 ');
    }
    const var2 = var1.getOpKeyRate();
    const var3 = var1.getOpKeyDelay();
    var2[arg1] = arg2;
    var3[arg1] = arg3;
};

// 858 obf: bootstrap.cf.D
const method_3557 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 3;
    const var1 = arg2.intStack[arg2.intStackPointer] - 1;
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    const var3 = arg2.intStack[arg2.intStackPointer + 2];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1115 ' + (var1 + 1));
    }
    method_3556(arg0, var1, var2, var3, arg2);
};

// 858 obf: bootstrap.bli._rkr._bcc
ClientScriptOpCode._if_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3557) => boolean) & typeof method_3529)(arg0, method_3557);

// 858 obf: bootstrap.bli._rdl._bcc
ClientScriptOpCode._cc_setopkeyrate.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3557) => boolean) & typeof method_3528)(arg0, method_3557);

// 858 obf: bootstrap.cf.a8
const method_3558 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.intStack[--arg2.intStackPointer];
    const var3 = arg2.intStack[--arg2.intStackPointer];
    method_3556(arg0, var1, var2, var3, arg2);
};

// 858 obf: bootstrap.bli._rdn._bcc
ClientScriptOpCode._cc_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3558) => boolean) & typeof method_3528)(arg0, method_3558);

// 858 obf: bootstrap.bli._rkt._bcc
ClientScriptOpCode._if_setoptkeyrate.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3558) => boolean) & typeof method_3529)(arg0, method_3558);

// 858 obf: bootstrap.cf.J
const method_3559 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_1516();
    if (var1 === undefined) {
        throw new Error('1116 ');
    }
    let var2 = var1.getOpKeyRepeatCycle();
    if (var2 === null) {
        var2 = new Int32Array(var1.getOpKey().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.setOpKeyRepeatCycle(var2);
};

// 858 obf: bootstrap.cf.aC
const method_3560 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 1;
    const var1 = arg2.intStack[arg2.intStackPointer] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1117 ' + (var1 + 1));
    }
    method_3559(arg0, var1, arg2);
};

// 858 obf: bootstrap.bli._rku._bcc
ClientScriptOpCode._if_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3560) => boolean) & typeof method_3529)(arg0, method_3560);

// 858 obf: bootstrap.bli._rdo._bcc
ClientScriptOpCode._cc_setopkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3560) => boolean) & typeof method_3528)(arg0, method_3560);

// 858 obf: bootstrap.cf.aY
const method_3561 = (
    arg0: {
        // 858 obf: bootstrap._hlz
        method_1516: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_3559(arg0, var1, arg2);
};

// 858 obf: bootstrap.bli._rdp._bcc
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3561) => boolean) & typeof method_3528)(arg0, method_3561);

// 858 obf: bootstrap.bli._rkw._bcc
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3561) => boolean) & typeof method_3529)(arg0, method_3561);

// 858 obf: bootstrap.cf.t
const method_3562 = (arg0: { method_1522: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_1522();
};

// 858 obf: bootstrap.bli._rkg._bcc
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3562) => boolean) & typeof method_3529)(arg0, method_3562);

// 858 obf: bootstrap.bli._rcz._bcc
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3562) => boolean) & typeof method_3528)(arg0, method_3562);

// 858 obf: bootstrap.cf.Y
const method_3563 = (arg0: { method_1513: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1513(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rgy._bcc
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3563) => boolean) & typeof method_3529)(arg0, method_3563);

// 858 obf: bootstrap.bli._qzf._bcc
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3563) => boolean) & typeof method_3528)(arg0, method_3563);

// 858 obf: bootstrap.cf.aG
const method_3564 = (arg0: { method_1526: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_1526(var2 - 1, var1);
    }
};

// 858 obf: bootstrap.bli._rki._bcc
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3564) => boolean) & typeof method_3529)(arg0, method_3564);

// 858 obf: bootstrap.bli._rdc._bcc
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3564) => boolean) & typeof method_3528)(arg0, method_3564);

// 858 obf: bootstrap.cf.h
const method_3565 = (arg0: { method_1524: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1524(arg2.objectStack[--arg2.objectStackPointer]);
};

// 858 obf: bootstrap.bli._rkj._bcc
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3565) => boolean) & typeof method_3529)(arg0, method_3565);

// 858 obf: bootstrap.bli._rdd._bcc
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3565) => boolean) & typeof method_3528)(arg0, method_3565);

// 858 obf: bootstrap.cf.ao
const method_3566 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    arg4.intStackPointer -= 2;
    const var1 = arg4.intStack[arg4.intStackPointer];
    const var2 = arg4.intStack[arg4.intStackPointer + 1];
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1801(false, arg0.getParentLayer$0());
        field_4093.method_1802(false, arg0.getParentLayer$0());
        field_4093.method_1803(false, arg0.getParentLayer$0());
    }
    if (var1 === -1) {
        if (arg0.method_33() === ComponentType.MODEL) {
            arg0.method_1711(ComponentModelType.MODEL);
            arg0.method_1712(-1);
        }
        arg0.method_1572(-1);
        return;
    }
    const var3 = field_4090.getConfigType(Js5ConfigGroup_.OBJTYPE.groupId, var1);
    if (var3 === null) {
        arg4.intStackPointer += 2;
        return true;
    }
    arg0.method_1572(var1);
    arg0.method_1574(var2);
    if (arg0.method_33() === ComponentType.MODEL) {
        arg0.method_1578(arg2);
        arg0.method_1716((var3 as typeof var3 & { get2dAngle: () => unknown }).get2dAngle());
        arg0.method_1745((var3 as typeof var3 & { get2dOffset: () => unknown }).get2dOffset());
        arg0.method_1719((var3 as typeof var3 & { getDescription: () => unknown }).getDescription());
        if (arg0.method_1722() > 0) {
            arg0.method_1719((arg0.method_1718() * 32) / arg0.method_1722());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_1719((arg0.method_1718() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_33() === ComponentType.SPRITE) {
        arg0.method_1578(arg2);
        arg0.method_1575(arg3);
    }
};

// 858 obf: bootstrap.cf.b
const method_3567 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, false, ObjCountMode.STACKABLE, arg2);
};

// 858 obf: bootstrap.bli._rjb._bcc
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3567) => boolean) & typeof method_3529)(arg0, method_3567);

// 858 obf: bootstrap.bli._rbo._bcc
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3567) => boolean) & typeof method_3528)(arg0, method_3567);

// 858 obf: bootstrap.cf.aL
const method_3568 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, false, ObjCountMode.NEVER, arg2);
};

// 858 obf: bootstrap.bli._rjh._bcc
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3568) => boolean) & typeof method_3529)(arg0, method_3568);

// 858 obf: bootstrap.bli._rbv._bcc
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3568) => boolean) & typeof method_3528)(arg0, method_3568);

// 858 obf: bootstrap.cf.u
const method_3569 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, false, ObjCountMode.ALWAYS, arg2);
};

// 858 obf: bootstrap.bli._rju._bcc
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3569) => boolean) & typeof method_3529)(arg0, method_3569);

// 858 obf: bootstrap.bli._rcm._bcc
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3569) => boolean) & typeof method_3528)(arg0, method_3569);

// 858 obf: bootstrap.cf.aw
const method_3570 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, true, ObjCountMode.STACKABLE, arg2);
};

// 858 obf: bootstrap.bli._rjo._bcc
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3570) => boolean) & typeof method_3529)(arg0, method_3570);

// 858 obf: bootstrap.bli._rch._bcc
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3570) => boolean) & typeof method_3528)(arg0, method_3570);

// 858 obf: bootstrap.cf.O
const method_3571 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, true, ObjCountMode.NEVER, arg2);
};

// 858 obf: bootstrap.bli._rjq._bcc
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3571) => boolean) & typeof method_3529)(arg0, method_3571);

// 858 obf: bootstrap.bli._rcj._bcc
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3571) => boolean) & typeof method_3528)(arg0, method_3571);

// 858 obf: bootstrap.cf.i
const method_3572 = (
    arg0: {
        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => unknown;

        // 858 obf: bootstrap._xu
        method_33: () => number;

        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._kdo
        method_1572: (arg0: number) => void;

        // 858 obf: bootstrap._kds
        method_1574: (arg0: number) => void;

        // 858 obf: bootstrap._kdz
        method_1578: (arg0: boolean) => void;

        // 858 obf: bootstrap._vtx
        method_1716: (arg0: unknown) => void;

        // 858 obf: bootstrap._vvo
        method_1745: (arg0: unknown) => void;

        // 858 obf: bootstrap._vub
        method_1719: (arg0: unknown) => void;

        // 858 obf: bootstrap._vue
        method_1722: () => number;

        // 858 obf: bootstrap._vua
        method_1718: () => number;

        // 858 obf: bootstrap._hkb
        getDataWidth: () => number;

        // 858 obf: bootstrap._kdu
        method_1575: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
) => {
    return method_3566(arg0, arg1, true, ObjCountMode.ALWAYS, arg2);
};

// 858 obf: bootstrap.bli._rjv._bcc
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3572) => boolean) & typeof method_3529)(arg0, method_3572);

// 858 obf: bootstrap.bli._rco._bcc
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3572) => boolean) & typeof method_3528)(arg0, method_3572);

// 858 obf: bootstrap.cf.I
const method_3573 = (arg0: { method_1530: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.intStackPointer -= 2;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_1530(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_4091.method_1788(var1, var2);
        if (var3 === null) {
            arg2.intStackPointer += 2;
            return true;
        } else {
            arg0.method_1530(var3);
        }
    } else {
        const var4: unknown = field_4091.getStaticComponent(var1);
        if (var4 === null) {
            arg2.intStackPointer += 2;
            return true;
        } else {
            arg0.method_1530(var4);
        }
    }
};

// 858 obf: bootstrap.bli._rjy._bcc
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3573) => boolean) & typeof method_3529)(arg0, method_3573);

// 858 obf: bootstrap.bli._rcq._bcc
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3573) => boolean) & typeof method_3528)(arg0, method_3573);

// 858 obf: bootstrap.cf.bx
const method_3574 = (arg0: { method_1536: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    if (var1 !== DragRenderBehaviour.field_1522 && var1 !== DragRenderBehaviour.field_1523 && var1 !== DragRenderBehaviour.field_1524 && var1 !== DragRenderBehaviour.field_1525) {
        return;
    }
    arg0.method_1536(var1);
};

// 858 obf: bootstrap.bli._rjz._bcc
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3574) => boolean) & typeof method_3529)(arg0, method_3574);

// 858 obf: bootstrap.bli._rcs._bcc
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3574) => boolean) & typeof method_3528)(arg0, method_3574);

// 858 obf: bootstrap.cf.R
const method_3575 = (arg0: { method_1532: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1532(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rka._bcc
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3575) => boolean) & typeof method_3529)(arg0, method_3575);

// 858 obf: bootstrap.bli._rcu._bcc
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3575) => boolean) & typeof method_3528)(arg0, method_3575);

// 858 obf: bootstrap.cf.ax
const method_3576 = (arg0: { method_1534: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1534(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rkb._bcc
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3576) => boolean) & typeof method_3529)(arg0, method_3576);

// 858 obf: bootstrap.bli._rcv._bcc
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3576) => boolean) & typeof method_3528)(arg0, method_3576);

// 858 obf: bootstrap.cf.z
const method_3577 = (arg0: unknown, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStackPointer -= 2;
    const var1 = arg2.intStack[arg2.intStackPointer];
    const var2 = arg2.intStack[arg2.intStackPointer + 1];
    field_4092.method_1791(arg0, var1, var2, arg1);
};

// 858 obf: bootstrap.bli._rom._bcc
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3577) => boolean) & typeof method_3529)(arg0, method_3577);

// 858 obf: bootstrap.bli._ron._bcc
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3577) => boolean) & typeof method_3528)(arg0, method_3577);

// 858 obf: bootstrap.cf.aZ
const method_3578 = (
    arg0: { method_1511: (arg0: number) => void; method_1509: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg0.method_1511(arg2.intStack[--arg2.intStackPointer]);
    arg0.method_1509(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rkh._bcc
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3578) => boolean) & typeof method_3529)(arg0, method_3578);

// 858 obf: bootstrap.bli._rdb._bcc
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3578) => boolean) & typeof method_3528)(arg0, method_3578);

// 858 obf: bootstrap.cf.k
const method_3579 = (arg0: { method_1528: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1528(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rkl._bcc
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3579) => boolean) & typeof method_3529)(arg0, method_3579);

// 858 obf: bootstrap.bli._rde._bcc
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3579) => boolean) & typeof method_3528)(arg0, method_3579);

// 858 obf: bootstrap.bli._sge._bcc
ClientScriptOpCode._if_gettargetmask.execute = (arg0: ClientScriptState) => {
    const var1 = method_3530(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.intStack[arg0.intStackPointer++] = field_4092.method_1515(var1).method_1490();
    }
};

// 858 obf: bootstrap.bli._sdx._bcc
ClientScriptOpCode._cc_gettargetmask.execute = (arg0: ClientScriptState): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    arg0.intStack[arg0.intStackPointer++] = field_4092.method_1515(var1.method_1606()).method_1490();
};

// 858 obf: bootstrap.cf.ap
const method_3580 = (arg0: { method_1538: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1538(arg2.objectStack[--arg2.objectStackPointer]);
};

// 858 obf: bootstrap.bli._rkf._bcc
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3580) => boolean) & typeof method_3529)(arg0, method_3580);

// 858 obf: bootstrap.bli._rcx._bcc
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3580) => boolean) & typeof method_3528)(arg0, method_3580);

// 858 obf: bootstrap.cf.av
const method_3581 = (
    arg0: { setScrollWidth: (arg0: number) => void; setScrollHeight: (arg0: number) => void; method_33: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    arg0.setScrollWidth(arg2.intStack[arg2.intStackPointer]);
    arg0.setScrollHeight(arg2.intStack[arg2.intStackPointer + 1]);
    if (arg0.method_33() === ComponentType.LAYER) {
        field_4092.calculateLayerDimensions(arg0, false);
    }
};

// 858 obf: bootstrap.bli._rii._bcc
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3581) => boolean) & typeof method_3529)(arg0, method_3581);

// 858 obf: bootstrap.bli._rav._bcc
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3581) => boolean) & typeof method_3528)(arg0, method_3581);

// 858 obf: bootstrap.cf.a3
const method_3582 = (arg0: { getScrollWidth: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getScrollWidth();
};

// 858 obf: bootstrap.bli._sew._bcc
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3582) => boolean) & typeof method_3529)(arg0, method_3582);

// 858 obf: bootstrap.bli._scy._bcc
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3582) => boolean) & typeof method_3528)(arg0, method_3582);

// 858 obf: bootstrap.cf.aH
const method_3583 = (arg0: { getScrollHeight: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getScrollHeight();
};

// 858 obf: bootstrap.bli._sex._bcc
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3583) => boolean) & typeof method_3529)(arg0, method_3583);

// 858 obf: bootstrap.bli._scz._bcc
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3583) => boolean) & typeof method_3528)(arg0, method_3583);

// 858 obf: bootstrap.cf.a9
const method_3584 = (
    arg0: {
        method_1762: (arg0: number) => void;
        method_1552: () => number;
        getScrollWidth: () => number;
        getCurrentWidth: () => number;
        method_1763: (arg0: number) => void;
        method_1553: () => number;
        getScrollHeight: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    arg0.method_1762(arg2.intStack[arg2.intStackPointer]);
    if (arg0.method_1552() > arg0.getScrollWidth() - arg0.getCurrentWidth()) {
        arg0.method_1762(arg0.getScrollWidth() - arg0.getCurrentWidth());
    }
    if (arg0.method_1552() < 0) {
        arg0.method_1762(0);
    }
    arg0.method_1763(arg2.intStack[arg2.intStackPointer + 1]);
    if (arg0.method_1553() > arg0.getScrollHeight() - arg0.getCurrentHeight()) {
        arg0.method_1763(arg0.getScrollHeight() - arg0.getCurrentHeight());
    }
    if (arg0.method_1553() < 0) {
        arg0.method_1763(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.setComponentScrollPos(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rha._bcc
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3584) => boolean) & typeof method_3529)(arg0, method_3584);

// 858 obf: bootstrap.bli._qzh._bcc
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3584) => boolean) & typeof method_3528)(arg0, method_3584);

// 858 obf: bootstrap.cf.bo
const method_3585 = (arg0: { getRGB: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getRGB();
};

// 858 obf: bootstrap.bli._seo._bcc
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3585) => boolean) & typeof method_3529)(arg0, method_3585);

// 858 obf: bootstrap.bli._sct._bcc
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3585) => boolean) & typeof method_3528)(arg0, method_3585);

// 858 obf: bootstrap.cf.Q
const method_3586 = (arg0: { method_1552: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1552();
};

// 858 obf: bootstrap.bli._ses._bcc
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3586) => boolean) & typeof method_3529)(arg0, method_3586);

// 858 obf: bootstrap.bli._scu._bcc
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3586) => boolean) & typeof method_3528)(arg0, method_3586);

// 858 obf: bootstrap.cf.P
const method_3587 = (arg0: { method_1553: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1553();
};

// 858 obf: bootstrap.bli._seu._bcc
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3587) => boolean) & typeof method_3529)(arg0, method_3587);

// 858 obf: bootstrap.bli._scv._bcc
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3587) => boolean) & typeof method_3528)(arg0, method_3587);

// 858 obf: bootstrap.bli._tej._bcc
ClientScriptOpCode._if_gettop.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4092.method_1792();
};

// 858 obf: bootstrap.bli._sap._bcc
ClientScriptOpCode._if_debug_button1.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 1, '');
};

// 858 obf: bootstrap.bli._saq._bcc
ClientScriptOpCode._if_debug_button2.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 2, '');
};

// 858 obf: bootstrap.bli._sar._bcc
ClientScriptOpCode._if_debug_button3.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 3, '');
};

// 858 obf: bootstrap.bli._sas._bcc
ClientScriptOpCode._if_debug_button4.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 4, '');
};

// 858 obf: bootstrap.bli._sat._bcc
ClientScriptOpCode._if_debug_button5.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 5, '');
};

// 858 obf: bootstrap.bli._sav._bcc
ClientScriptOpCode._if_debug_button6.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 6, '');
};

// 858 obf: bootstrap.bli._saw._bcc
ClientScriptOpCode._if_debug_button7.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 7, '');
};

// 858 obf: bootstrap.bli._say._bcc
ClientScriptOpCode._if_debug_button8.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 8, '');
};

// 858 obf: bootstrap.bli._sba._bcc
ClientScriptOpCode._if_debug_button9.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 9, '');
};

// 858 obf: bootstrap.bli._sbb._bcc
ClientScriptOpCode._if_debug_button10.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.method_1606(var1, var2);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    field_4089.method_1811(var3, var1, var2, 10, '');
};

// 858 obf: bootstrap.bli._ter._bcc
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4091.getInterface(var1, false);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (var2 as typeof var2 & { method_1685: () => { length: number } }).method_1685().length;
};

// 858 obf: bootstrap.bli._tet._bcc
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.getInterface(var1, false);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    const var4 = (
        (var3 as typeof var3 & { method_1685: () => { method_86: () => unknown }[] }).method_1685() as { length: number } & {
            method_86: () => string;
        }[]
    )[var2].method_86();
    if (var4 === undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = var4;
    }
};

// 858 obf: bootstrap.bli._tev._bcc
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 2;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = field_4091.getInterface(var1, false);
    if (var3 === null) {
        arg0.intStackPointer += 2;
        return true;
    }
    arg0.intStack[arg0.intStackPointer++] = (
        (var3 as typeof var3 & { method_1685: () => { method_1500: () => number }[] }).method_1685() as { length: number } & {
            method_1500: () => number;
        }[]
    )[var2].method_1500();
};

// 858 obf: bootstrap.bli._tel._bcc
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_4092.method_1793() as { length: number }).length;
    if (field_4092.method_1792() !== -1) {
        var1++;
    }
    arg0.intStack[arg0.intStackPointer++] = var1;
};

// 858 obf: bootstrap.bli._ten._bcc
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.intStack[--arg0.intStackPointer];
    if (field_4092.method_1792() !== -1) {
        if (var2 === 0) {
            arg0.intStack[arg0.intStackPointer++] = field_4089.method_1792();
            return;
        }
        var2--;
    }
    const var3 = field_4092.method_1793();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.intStack[arg0.intStackPointer++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 858 obf: bootstrap.bli._tep._bcc
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.intStack[--arg0.intStackPointer];
    const var2 = field_4091.getInterface(var1, false);
    if (var2 === null) {
        arg0.intStackPointer++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_86: () => unknown } })
        .getBaseComponent(0)
        .method_86();
    if (var3 === undefined) {
        arg0.objectStack[arg0.objectStackPointer++] = '';
    } else {
        arg0.objectStack[arg0.objectStackPointer++] = (
            var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }
        ).substring(0, (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':'));
    }
};

// 858 obf: bootstrap.bli._sbc._bcc
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = field_4091.method_1606((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    field_4092.method_1794();
    field_4092.method_1795(var4);
};

// 858 obf: bootstrap.cf.s
const method_3588 = (
    arg0: { method_1551: (arg0: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1551(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1804(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhi._bcc
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3588) => boolean) & typeof method_3529)(arg0, method_3588);

// 858 obf: bootstrap.bli._qzp._bcc
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3588) => boolean) & typeof method_3528)(arg0, method_3588);

// 858 obf: bootstrap.cf.a1
const method_3589 = (arg0: { getGraphic$0: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.getGraphic$0();
};

// 858 obf: bootstrap.bli._sfm._bcc
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3589) => boolean) & typeof method_3529)(arg0, method_3589);

// 858 obf: bootstrap.bli._sdi._bcc
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3589) => boolean) & typeof method_3528)(arg0, method_3589);

// 858 obf: bootstrap.cf.aM
const method_3590 = (arg0: { method_1564: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1564(var1);
};

// 858 obf: bootstrap.bli._rie._bcc
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3590) => boolean) & typeof method_3529)(arg0, method_3590);

// 858 obf: bootstrap.bli._raq._bcc
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3590) => boolean) & typeof method_3528)(arg0, method_3590);

// 858 obf: bootstrap.cf.bm
const method_3591 = (arg0: { method_1558: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1558(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rhj._bcc
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3591) => boolean) & typeof method_3529)(arg0, method_3591);

// 858 obf: bootstrap.bli._qzq._bcc
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3591) => boolean) & typeof method_3528)(arg0, method_3591);

// 858 obf: bootstrap.cf.az
const method_3592 = (arg0: { method_1557: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1557();
};

// 858 obf: bootstrap.bli._sfo._bcc
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3592) => boolean) & typeof method_3529)(arg0, method_3592);

// 858 obf: bootstrap.bli._sdl._bcc
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3592) => boolean) & typeof method_3528)(arg0, method_3592);

// 858 obf: bootstrap.cf.j
const method_3593 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1711(ComponentModelType.MODEL);
    arg0.method_1712(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhl._bcc
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3593) => boolean) & typeof method_3529)(arg0, method_3593);

// 858 obf: bootstrap.bli._qzu._bcc
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3593) => boolean) & typeof method_3528)(arg0, method_3593);

// 858 obf: bootstrap.cf.ak
const method_3594 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_566() === 1 ? arg0.method_1713() : -1;
};

// 858 obf: bootstrap.bli._sfq._bcc
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3594) => boolean) & typeof method_3529)(arg0, method_3594);

// 858 obf: bootstrap.bli._sdm._bcc
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3594) => boolean) & typeof method_3528)(arg0, method_3594);

// 858 obf: bootstrap.cf.U
const method_3595 = (
    arg0: {
        // 858 obf: bootstrap._mue
        method_1766: () => number;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1766();
};

// 858 obf: bootstrap.bli._sfr._bcc
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3595) => boolean) & typeof method_3529)(arg0, method_3595);

// 858 obf: bootstrap.bli._sdo._bcc
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3595) => boolean) & typeof method_3528)(arg0, method_3595);

// 858 obf: bootstrap.cf.G
const method_3596 = (arg0: { method_1595: () => number; method_1596: () => number }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg0.method_1595();
    const var2 = arg0.method_1596();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.intStack[arg2.intStackPointer++] = var1;
    arg2.intStack[arg2.intStackPointer++] = var2;
};

// 858 obf: bootstrap.bli._sdp._bcc
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3596) => boolean) & typeof method_3528)(arg0, method_3596);

// 858 obf: bootstrap.bli._sfs._bcc
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3596) => boolean) & typeof method_3529)(arg0, method_3596);

// 858 obf: bootstrap.cf.F
const method_3597 = (arg0: { method_1566: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1566(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rif._bcc
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3597) => boolean) & typeof method_3529)(arg0, method_3597);

// 858 obf: bootstrap.bli._ras._bcc
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3597) => boolean) & typeof method_3528)(arg0, method_3597);

// 858 obf: bootstrap.cf.a4
const method_3598 = (arg0: { method_1568: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1568(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rig._bcc
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3598) => boolean) & typeof method_3529)(arg0, method_3598);

// 858 obf: bootstrap.bli._rau._bcc
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3598) => boolean) & typeof method_3528)(arg0, method_3598);

// 858 obf: bootstrap.cf.aS
const method_3599 = (arg0: { method_1560: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1560(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rhk._bcc
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3599) => boolean) & typeof method_3529)(arg0, method_3599);

// 858 obf: bootstrap.bli._qzs._bcc
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3599) => boolean) & typeof method_3528)(arg0, method_3599);

// 858 obf: bootstrap.cf.E
const method_3600 = (
    arg0: { method_1780: (arg0: boolean) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1780(arg2.intStack[--arg2.intStackPointer] === 1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1806(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rib._bcc
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3600) => boolean) & typeof method_3529)(arg0, method_3600);

// 858 obf: bootstrap.bli._ran._bcc
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3600) => boolean) & typeof method_3528)(arg0, method_3600);

// 858 obf: bootstrap.cf.aQ
const method_3601 = (arg0: { method_1561: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1561(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rid._bcc
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3601) => boolean) & typeof method_3529)(arg0, method_3601);

// 858 obf: bootstrap.bli._rap._bcc
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3601) => boolean) & typeof method_3528)(arg0, method_3601);

// 858 obf: bootstrap.cf.ad
const method_3602 = (arg0: { method_1569: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1569(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rik._bcc
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3602) => boolean) & typeof method_3529)(arg0, method_3602);

// 858 obf: bootstrap.bli._raw._bcc
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3602) => boolean) & typeof method_3528)(arg0, method_3602);

// 858 obf: bootstrap.cf.W
const method_3603 = (
    arg0: { method_1571: (arg0: boolean) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1571(arg2.intStack[--arg2.intStackPointer] === 1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1807(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._riz._bcc
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3603) => boolean) & typeof method_3529)(arg0, method_3603);

// 858 obf: bootstrap.bli._rbm._bcc
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3603) => boolean) & typeof method_3528)(arg0, method_3603);

// 858 obf: bootstrap.cf.bA
const method_3604 = (
    arg0: { method_1548: (arg0: unknown) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.objectStack[--arg2.objectStackPointer];
    arg0.method_1548(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1808(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhv._bcc
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3604) => boolean) & typeof method_3529)(arg0, method_3604);

// 858 obf: bootstrap.bli._rag._bcc
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3604) => boolean) & typeof method_3528)(arg0, method_3604);

// 858 obf: bootstrap.cf.n
const method_3605 = (
    arg0: { method_1549: () => unknown },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._wgu
        objectStack: unknown[];
        // 858 obf: bootstrap._tv
        objectStackPointer: number;
    }
): void => {
    arg2.objectStack[arg2.objectStackPointer++] = arg0.method_1549();
};

// 858 obf: bootstrap.bli._sev._bcc
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3605) => boolean) & typeof method_3529)(arg0, method_3605);

// 858 obf: bootstrap.bli._scw._bcc
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3605) => boolean) & typeof method_3528)(arg0, method_3605);

// 858 obf: bootstrap.cf.aU
const method_3606 = (
    arg0: { method_1767: (arg0: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1767(arg2.intStack[--arg2.intStackPointer]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1809(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhw._bcc
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3606) => boolean) & typeof method_3529)(arg0, method_3606);

// 858 obf: bootstrap.bli._rai._bcc
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3606) => boolean) & typeof method_3528)(arg0, method_3606);

// 858 obf: bootstrap.cf.au
const method_3607 = (
    arg0: {
        // 858 obf: bootstrap._mue
        method_1766: () => number;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1766();
};

// 858 obf: bootstrap.bli._sft._bcc
ClientScriptOpCode._if_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3607) => boolean) & typeof method_3529)(arg0, method_3607);

// 858 obf: bootstrap.bli._sdr._bcc
ClientScriptOpCode._cc_getfontmetrics.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3607) => boolean) & typeof method_3528)(arg0, method_3607);

// 858 obf: bootstrap.cf.aK
const method_3608 = (
    arg0: { method_1773: (arg0: number) => void; method_1775: (arg0: number) => void; method_1771: (arg0: number) => void },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 3;
    arg0.method_1773(arg2.intStack[arg2.intStackPointer]);
    arg0.method_1775(arg2.intStack[arg2.intStackPointer + 1]);
    arg0.method_1771(arg2.intStack[arg2.intStackPointer + 2]);
};

// 858 obf: bootstrap.bli._rhx._bcc
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3608) => boolean) & typeof method_3529)(arg0, method_3608);

// 858 obf: bootstrap.bli._rak._bcc
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3608) => boolean) & typeof method_3528)(arg0, method_3608);

// 858 obf: bootstrap.cf.v
const method_3609 = (arg0: { method_1777: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1777(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rhz._bcc
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3609) => boolean) & typeof method_3529)(arg0, method_3609);

// 858 obf: bootstrap.bli._ram._bcc
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3609) => boolean) & typeof method_3528)(arg0, method_3609);

// 858 obf: bootstrap.cf.X
const method_3610 = (
    arg0: {
        // 858 obf: bootstrap._mue
        method_1766: () => number;

        // 858 obf: bootstrap._hof
        method_1549: () => string;

        // 858 obf: bootstrap._hku
        getCurrentWidth: () => number;

        // 858 obf: bootstrap._muj
        method_1770: () => number;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer];
    const var3 = arg0.method_1766();
    const var4 = field_4094.method_904(var3);
    if (var4 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_903 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_923: { method_409: () => unknown; method_394: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_903
    )(
        arg0.method_1549(),
        arg0.getCurrentWidth(),
        arg0.method_1770(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_1435 as {
                field_1436: { groupId: number };
                field_1437: { groupId: number };
                field_1438: { groupId: number };
                field_1439: { groupId: number };
                field_1440: { groupId: number };
                field_1441: { groupId: number };
                otherLevel: { groupId: number };
                cross: { groupId: number };
                field_1442: { groupId: number };
                field_1443: { groupId: number };
                field_1444: { groupId: number };
                field_1445: { groupId: number };
            } & { modicon: { field_923: { method_409: () => unknown; method_394: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.intStack[arg2.intStackPointer++] = var5;
};

// 858 obf: bootstrap.bli._sgi._bcc
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3610) => boolean) & typeof method_3529)(arg0, method_3610);

// 858 obf: bootstrap.bli._sea._bcc
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3610) => boolean) & typeof method_3528)(arg0, method_3610);

// 858 obf: bootstrap.cf.bB
const method_3611 = (
    arg0: {
        // 858 obf: bootstrap._mue
        method_1766: () => number;

        // 858 obf: bootstrap._hof
        method_1549: () => string;

        // 858 obf: bootstrap._hku
        getCurrentWidth: () => number;

        // 858 obf: bootstrap._muj
        method_1770: () => number;
    },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg0.method_1766();
    const var3 = field_4094.method_904(var2);
    if (var3 === null) {
        arg2.intStackPointer++;
        return true;
    }
    const var4 = (
        FontRenderer.method_902 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_883: () => { method_884: () => unknown; method_889: () => unknown } },
            arg4: number,
            arg5: { field_923: { method_409: () => unknown; method_394: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_902
    )(
        arg0.method_1549(),
        arg0.getCurrentWidth(),
        arg0.method_1770(),
        var3 as { method_883: () => { method_884: () => unknown; method_889: () => unknown } },
        var1,
        (
            HardCodedSprites.field_1435 as {
                field_1436: { groupId: number };
                field_1437: { groupId: number };
                field_1438: { groupId: number };
                field_1439: { groupId: number };
                field_1440: { groupId: number };
                field_1441: { groupId: number };
                otherLevel: { groupId: number };
                cross: { groupId: number };
                field_1442: { groupId: number };
                field_1443: { groupId: number };
                field_1444: { groupId: number };
                field_1445: { groupId: number };
            } & { modicon: { field_923: { method_409: () => unknown; method_394: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.intStack[arg2.intStackPointer++] = var4![0];
    arg2.intStack[arg2.intStackPointer++] = var4![1];
};

// 858 obf: bootstrap.bli._sgk._bcc
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3611) => boolean) & typeof method_3529)(arg0, method_3611);

// 858 obf: bootstrap.bli._sec._bcc
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3611) => boolean) & typeof method_3528)(arg0, method_3611);

// 858 obf: bootstrap.cf.ai
const method_3612 = (arg0: { method_1705: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1705(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rhd._bcc
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3612) => boolean) & typeof method_3529)(arg0, method_3612);

// 858 obf: bootstrap.bli._qzk._bcc
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3612) => boolean) & typeof method_3528)(arg0, method_3612);

// 858 obf: bootstrap.cf.at
const method_3613 = (arg0: { method_1761: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1761(var1 === 1);
};

// 858 obf: bootstrap.bli._rio._bcc
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3613) => boolean) & typeof method_3529)(arg0, method_3613);

// 858 obf: bootstrap.bli._raz._bcc
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3613) => boolean) & typeof method_3528)(arg0, method_3613);

// 858 obf: bootstrap.cf.aJ
const method_3614 = (arg0: { method_1759: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1759(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rhg._bcc
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3614) => boolean) & typeof method_3529)(arg0, method_3614);

// 858 obf: bootstrap.bli._qzn._bcc
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3614) => boolean) & typeof method_3528)(arg0, method_3614);

// 858 obf: bootstrap.cf.N
const method_3615 = (arg0: { method_1779: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1779(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._riq._bcc
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3615) => boolean) & typeof method_3529)(arg0, method_3615);

// 858 obf: bootstrap.bli._rbd._bcc
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3615) => boolean) & typeof method_3528)(arg0, method_3615);

// 858 obf: bootstrap.cf.bh
const method_3616 = (
    arg0: { setsetAspectRatioWidth: (arg0: number) => void; setsetAspectRatioHeight: (arg0: number) => void; method_33: () => number },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 2;
    arg0.setsetAspectRatioWidth(arg2.intStack[arg2.intStackPointer]);
    arg0.setsetAspectRatioHeight(arg2.intStack[arg2.intStackPointer + 1]);
    field_4092.updateComponentDimensions(arg0, arg1);
    if (arg0.method_33() === ComponentType.LAYER) {
        field_4092.calculateLayerDimensions(arg0, false);
    }
};

// 858 obf: bootstrap.bli._rgx._bcc
ClientScriptOpCode._if_setaspect.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3616) => boolean) & typeof method_3529)(arg0, method_3616);

// 858 obf: bootstrap.bli._qzd._bcc
ClientScriptOpCode._cc_setaspect.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3616) => boolean) & typeof method_3528)(arg0, method_3616);

// 858 obf: bootstrap.cf.am
const method_3617 = (arg0: { method_1720: () => number[] }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStackPointer -= 2;
    const var1 = arg0.method_1720();
    var1[0] = arg2.intStack[arg2.intStackPointer];
    var1[1] = arg2.intStack[arg2.intStackPointer + 1];
};

// 858 obf: bootstrap.bli._rip._bcc
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3617) => boolean) & typeof method_3529)(arg0, method_3617);

// 858 obf: bootstrap.bli._rbb._bcc
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3617) => boolean) & typeof method_3528)(arg0, method_3617);

// 858 obf: bootstrap.cf.a2
const method_3618 = (arg0: { method_1727: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1727(arg2.intStack[--arg2.intStackPointer] === 1);
};

// 858 obf: bootstrap.bli._rhp._bcc
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3618) => boolean) & typeof method_3529)(arg0, method_3618);

// 858 obf: bootstrap.bli._qzz._bcc
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3618) => boolean) & typeof method_3528)(arg0, method_3618);

// 858 obf: bootstrap.cf.A
const method_3619 = (
    arg0: {
        method_1732: (arg0: number) => void;
        method_1734: (arg0: number) => void;
        method_1736: (arg0: number) => void;
        method_1738: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 4;
    arg0.method_1732(arg2.intStack[arg2.intStackPointer]);
    arg0.method_1734(arg2.intStack[arg2.intStackPointer + 1]);
    arg0.method_1736(arg2.intStack[arg2.intStackPointer + 2]);
    arg0.method_1738(arg2.intStack[arg2.intStackPointer + 3]);
};

// 858 obf: bootstrap.bli._rhr._bcc
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3619) => boolean) & typeof method_3529)(arg0, method_3619);

// 858 obf: bootstrap.bli._rab._bcc
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3619) => boolean) & typeof method_3528)(arg0, method_3619);

// 858 obf: bootstrap.cf.a
const method_3620 = (
    arg0: { method_1719: (arg0: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1719(arg2.intStack[--arg2.intStackPointer]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1802(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rim._bcc
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3620) => boolean) & typeof method_3529)(arg0, method_3620);

// 858 obf: bootstrap.bli._rax._bcc
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3620) => boolean) & typeof method_3528)(arg0, method_3620);

// 858 obf: bootstrap.cf.T
const method_3621 = (
    arg0: { method_1742: (arg0: number) => void; getStaticID: () => number; getParentLayer$0: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    arg0.method_1742(var1);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1810(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rho._bcc
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3621) => boolean) & typeof method_3529)(arg0, method_3621);

// 858 obf: bootstrap.bli._qzy._bcc
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3621) => boolean) & typeof method_3528)(arg0, method_3621);

// 858 obf: bootstrap.cf.an
const method_3622 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._vtu
        method_1714: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_1711(ComponentModelType.PLAYER_BODY);
    const var1 = field_4089.getUserDetails();
    if (var1 !== undefined) {
        arg0.method_1712(var1.getSlotID());
    } else {
        arg0.method_1712(0);
    }
    arg0.method_1714(0);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rjs._bcc
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3622) => boolean) & typeof method_3529)(arg0, method_3622);

// 858 obf: bootstrap.bli._rck._bcc
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3622) => boolean) & typeof method_3528)(arg0, method_3622);

// 858 obf: bootstrap.bli._ski._bcc
ClientScriptOpCode._self_player_uid.execute = (arg0: ClientScriptState): void => {
    arg0.intStack[arg0.intStackPointer++] = field_4089.getUserDetails().getSlotID();
};

// 858 obf: bootstrap.cf.M
const method_3623 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._vtu
        method_1714: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_1711(ComponentModelType.PLAYER_HEAD);
    const var1 = field_4089.getUserDetails();
    if (var1 !== undefined) {
        arg0.method_1712(var1.getSlotID());
    } else {
        arg0.method_1712(0);
    }
    arg0.method_1714(0);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rje._bcc
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3623) => boolean) & typeof method_3529)(arg0, method_3623);

// 858 obf: bootstrap.bli._rbr._bcc
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3623) => boolean) & typeof method_3528)(arg0, method_3623);

// 858 obf: bootstrap.cf.ar
const method_3624 = (
    arg0: {
        method_1744: () => number[];
        method_1717: () => number[];
        method_1719: (arg0: number) => void;
        getStaticID: () => number;
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.intStackPointer -= 6;
    const var1 = arg0.method_1744();
    var1[0] = arg2.intStack[arg2.intStackPointer];
    var1[1] = arg2.intStack[arg2.intStackPointer + 1];
    const var2 = arg0.method_1717();
    var2[0] = arg2.intStack[arg2.intStackPointer + 2];
    var2[1] = arg2.intStack[arg2.intStackPointer + 3];
    var2[2] = arg2.intStack[arg2.intStackPointer + 4];
    arg0.method_1719(arg2.intStack[arg2.intStackPointer + 5]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1802(false, arg0.getParentLayer$0());
        field_4093.method_1803(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rhn._bcc
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3624) => boolean) & typeof method_3529)(arg0, method_3624);

// 858 obf: bootstrap.bli._qzw._bcc
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3624) => boolean) & typeof method_3528)(arg0, method_3624);

// 858 obf: bootstrap.cf.C
const method_3625 = (arg0: { method_1718: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStack[arg2.intStackPointer++] = arg0.method_1718();
};

// 858 obf: bootstrap.bli._sez._bcc
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3625) => boolean) & typeof method_3529)(arg0, method_3625);

// 858 obf: bootstrap.bli._sda._bcc
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3625) => boolean) & typeof method_3528)(arg0, method_3625);

// 858 obf: bootstrap.cf.aq
const method_3626 = (
    arg0: {
        // 858 obf: bootstrap._vtz
        method_1717: () => number[];
    },
    arg1: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_1717();
    arg1.intStack[arg1.intStackPointer++] = var1[arg2];
};

// 858 obf: bootstrap.cf.g
const method_3627 = (
    arg0: {
        // 858 obf: bootstrap._vtz
        method_1717: () => number[];
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
): void => {
    method_3626(arg0, arg2, 0);
};

// 858 obf: bootstrap.bli._sfa._bcc
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3627) => boolean) & typeof method_3529)(arg0, method_3627);

// 858 obf: bootstrap.bli._sdb._bcc
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3627) => boolean) & typeof method_3528)(arg0, method_3627);

// 858 obf: bootstrap.cf.d
const method_3628 = (
    arg0: {
        // 858 obf: bootstrap._vtz
        method_1717: () => number[];
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
): void => {
    method_3626(arg0, arg2, 1);
};

// 858 obf: bootstrap.bli._sfe._bcc
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3628) => boolean) & typeof method_3529)(arg0, method_3628);

// 858 obf: bootstrap.bli._sdd._bcc
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3628) => boolean) & typeof method_3528)(arg0, method_3628);

// 858 obf: bootstrap.cf.c
const method_3629 = (
    arg0: {
        // 858 obf: bootstrap._vtz
        method_1717: () => number[];
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
): void => {
    method_3626(arg0, arg2, 2);
};

// 858 obf: bootstrap.bli._sfc._bcc
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3629) => boolean) & typeof method_3529)(arg0, method_3629);

// 858 obf: bootstrap.bli._sdc._bcc
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3629) => boolean) & typeof method_3528)(arg0, method_3629);

// 858 obf: bootstrap.cf.H
const method_3630 = (
    arg0: {
        // 858 obf: bootstrap._vvn
        method_1744: () => number[];
    },
    arg1: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_1744();
    arg1.intStack[arg1.intStackPointer++] = var1[arg2];
};

// 858 obf: bootstrap.cf.ah
const method_3631 = (
    arg0: {
        // 858 obf: bootstrap._vvn
        method_1744: () => number[];
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
): void => {
    method_3630(arg0, arg2, 0);
};

// 858 obf: bootstrap.bli._sfi._bcc
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3631) => boolean) & typeof method_3529)(arg0, method_3631);

// 858 obf: bootstrap.bli._sdg._bcc
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3631) => boolean) & typeof method_3528)(arg0, method_3631);

// 858 obf: bootstrap.cf.ab
const method_3632 = (
    arg0: {
        // 858 obf: bootstrap._vvn
        method_1744: () => number[];
    },
    arg1: unknown,
    arg2: {
        // 858 obf: bootstrap._tu
        intStackPointer: number;
        // 858 obf: bootstrap._wgs
        intStack: number[];
    }
): void => {
    method_3630(arg0, arg2, 1);
};

// 858 obf: bootstrap.bli._sfk._bcc
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3632) => boolean) & typeof method_3529)(arg0, method_3632);

// 858 obf: bootstrap.bli._sdh._bcc
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3632) => boolean) & typeof method_3528)(arg0, method_3632);

// 858 obf: bootstrap.cf.aV
const method_3633 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer] - 1;
    if (arg0.method_566() !== ComponentModelType.field_1607) {
        throw new Error('1118 ');
    }
    const var3 = field_4090.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, arg0.method_1713());
    if (var3 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    let var4 = arg0.method_1740();
    if (var4 === undefined) {
        var4 = (
            NPCTypeCustomisation as ((arg0: unknown) => {
                method_1499: () => unknown;
                method_1784: (arg0: unknown) => void;
                getModels$0: () => undefined;
                method_1785: () => undefined;
                method_1786: () => undefined;
                method_1787: () => undefined;
                getRecolD: () => undefined;
                getRetexD: () => undefined;
            }) &
                typeof NPCTypeCustomisation
        )({
            field_1664: var3,
            field_1665: true
        });
        arg0.method_1741(var4);
    }
    (var4 as { method_1784: (arg0: number) => void }).method_1784((NPCTypeCustomisation.method_1782() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as { getModels$1: () => { length: number } }).getModels$1().length) {
        throw new Error('1119 ' + var2);
    }
    (var4 as { getModels$0: () => number[] }).getModels$0()[var2] = var1;
};

// 858 obf: bootstrap.bli._rnn._bcc
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3633) => boolean) & typeof method_3529)(arg0, method_3633);

// 858 obf: bootstrap.bli._rnp._bcc
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3633) => boolean) & typeof method_3528)(arg0, method_3633);

// 858 obf: bootstrap.cf.B
const method_3634 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer] - 1;
    if (arg0.method_566() !== ComponentModelType.NPC_HEAD) {
        throw new Error('1120 ');
    }
    const var3 = field_4090.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, arg0.method_1713());
    if (var3 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    let var4 = arg0.method_1740();
    if (var4 === undefined) {
        var4 = (
            NPCTypeCustomisation as ((arg0: unknown) => {
                method_1499: () => unknown;
                method_1784: (arg0: unknown) => void;
                getModels$0: () => undefined;
                method_1785: () => undefined;
                method_1786: () => undefined;
                method_1787: () => undefined;
                getRecolD: () => undefined;
                getRetexD: () => undefined;
            }) &
                typeof NPCTypeCustomisation
        )({
            field_1664: var3,
            field_1665: false
        });
        arg0.method_1741(var4);
    }
    (var4 as { method_1784: (arg0: number) => void }).method_1784((NPCTypeCustomisation.method_1783() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as { getHeadModels: () => { length: number } }).getHeadModels().length) {
        throw new Error('1121 ' + var2);
    }
    (var4 as { getModels$0: () => number[] }).getModels$0()[var2] = var1;
};

// 858 obf: bootstrap.bli._rnq._bcc
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3634) => boolean) & typeof method_3529)(arg0, method_3634);

// 858 obf: bootstrap.bli._rns._bcc
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3634) => boolean) & typeof method_3528)(arg0, method_3634);

// 858 obf: bootstrap.cf.aO
const method_3635 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer] - 1;
    let var3 = var2;
    const var4 = arg0.method_566();
    if (var4 !== ComponentModelType.field_1607 && var4 !== ComponentModelType.NPC_HEAD) {
        throw new Error('1122 ');
    }
    const var5 = field_4090.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, arg0.method_1713());
    if (var5 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    let var6 = arg0.method_1740();
    if (var6 === undefined) {
        var6 = (
            NPCTypeCustomisation as ((arg0: unknown) => {
                method_1499: () => unknown;
                method_1784: (arg0: unknown) => void;
                getModels$0: () => undefined;
                method_1785: () => undefined;
                method_1786: () => undefined;
                method_1787: () => undefined;
                getRecolD: () => undefined;
                getRetexD: () => undefined;
            }) &
                typeof NPCTypeCustomisation
        )({
            field_1664: var5,
            field_1665: var4 === ComponentModelType.field_1607
        });
        arg0.method_1741(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_1607) {
        var7 = NPCTypeCustomisation.method_1782();
    } else {
        var7 = NPCTypeCustomisation.method_1783();
    }
    (var6 as { method_1784: (arg0: number) => void }).method_1784((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = var5.getRecolIndices();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= var8.length) {
            throw new Error('1123 ' + (var2 + 1));
        } else {
            var3 = var8[var2];
        }
    }
    const var9 = var5.getRecolD();
    if (var9 === null || var3 < 0 || var3 >= var9.length) {
        throw new Error('1124 ' + (var2 + 1));
    }
    (var6 as { getRecolD: () => number[] }).getRecolD()[var3] = var1;
};

// 858 obf: bootstrap.bli._rnu._bcc
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3635) => boolean) & typeof method_3529)(arg0, method_3635);

// 858 obf: bootstrap.bli._rnv._bcc
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3635) => boolean) & typeof method_3528)(arg0, method_3635);

// 858 obf: bootstrap.cf.aR
const method_3636 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.intStack[--arg2.intStackPointer];
    const var2 = arg2.intStack[--arg2.intStackPointer] - 1;
    let var3 = var2;
    const var4 = arg0.method_566();
    if (var4 !== ComponentModelType.field_1607 && var4 !== ComponentModelType.NPC_HEAD) {
        throw new Error('1125 ');
    }
    const var5 = field_4090.getConfigType(Js5ConfigGroup_.NPCTYPE.groupId, arg0.method_1713());
    if (var5 === null) {
        arg2.intStackPointer += 2;
        return true;
    }
    let var6 = arg0.method_1740();
    if (var6 === undefined) {
        var6 = (
            NPCTypeCustomisation as ((arg0: unknown) => {
                method_1499: () => unknown;
                method_1784: (arg0: unknown) => void;
                getModels$0: () => undefined;
                method_1785: () => undefined;
                method_1786: () => undefined;
                method_1787: () => undefined;
                getRecolD: () => undefined;
                getRetexD: () => undefined;
            }) &
                typeof NPCTypeCustomisation
        )({
            field_1664: var5,
            field_1665: var4 === ComponentModelType.field_1607
        });
        arg0.method_1741(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_1607) {
        var7 = NPCTypeCustomisation.method_1782();
    } else {
        var7 = NPCTypeCustomisation.method_1783();
    }
    (var6 as { method_1784: (arg0: number) => void }).method_1784((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = var5.getRetexIndices();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= var8.length) {
            throw new Error('1126 ' + (var2 + 1));
        } else {
            var3 = var8[var2];
        }
    }
    const var9 = var5.getRetexD();
    if (var9 === null || var3 < 0 || var3 >= var9.length) {
        throw new Error('1127 ' + (var2 + 1));
    }
    (var6 as { getRetexD: () => number[] }).getRetexD()[var3] = var1;
};

// 858 obf: bootstrap.bli._rnw._bcc
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3636) => boolean) & typeof method_3529)(arg0, method_3636);

// 858 obf: bootstrap.bli._rny._bcc
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3636) => boolean) & typeof method_3528)(arg0, method_3636);

// 858 obf: bootstrap.cf.V
const method_3637 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vvi
        method_1741: (arg0: undefined) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1711(ComponentModelType.NPC_HEAD);
    arg0.method_1741(undefined);
    arg0.method_1712(arg2.intStack[--arg2.intStackPointer]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rjd._bcc
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3637) => boolean) & typeof method_3529)(arg0, method_3637);

// 858 obf: bootstrap.bli._rbp._bcc
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3637) => boolean) & typeof method_3528)(arg0, method_3637);

// 858 obf: bootstrap.cf.q
const method_3638 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vvi
        method_1741: (arg0: undefined) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1711(ComponentModelType.field_1607);
    arg0.method_1741(undefined);
    arg0.method_1712(arg2.intStack[--arg2.intStackPointer]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rjf._bcc
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3638) => boolean) & typeof method_3529)(arg0, method_3638);

// 858 obf: bootstrap.bli._rbt._bcc
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3638) => boolean) & typeof method_3528)(arg0, method_3638);

// 858 obf: bootstrap.cf.ay
const method_3639 = (
    arg0: {
        // 858 obf: bootstrap._vtq
        method_1711: (arg0: number) => void;

        // 858 obf: bootstrap._vtr
        method_1712: (arg0: number) => void;

        // 858 obf: bootstrap._hje
        getStaticID: () => number;

        // 858 obf: bootstrap._hjd
        getParentLayer$0: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1711(ComponentModelType.PLAYER_BODY);
    arg0.method_1712(arg2.intStack[--arg2.intStackPointer]);
    if (arg0.getStaticID() === -1 && !arg1.getDisableClientPredictionsRollback()) {
        field_4093.method_1805(false, arg0.getParentLayer$0());
    }
};

// 858 obf: bootstrap.bli._rjg._bcc
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3639) => boolean) & typeof method_3529)(arg0, method_3639);

// 858 obf: bootstrap.bli._rbu._bcc
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3639) => boolean) & typeof method_3528)(arg0, method_3639);

// 858 obf: bootstrap.cf.aP
const method_3640 = (arg0: { method_1507: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_1507(arg2.intStack[--arg2.intStackPointer]);
};

// 858 obf: bootstrap.bli._rkx._bcc
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3640) => boolean) & typeof method_3529)(arg0, method_3640);

// 858 obf: bootstrap.bli._rdr._bcc
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3640) => boolean) & typeof method_3528)(arg0, method_3640);

// 858 obf: bootstrap.cf.aT
const method_3641 = (arg0: ClientModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.intStackPointer -= 10;
    field_4095[0] = arg2.intStack[arg2.intStackPointer + 6];
    field_4095[1] = -arg2.intStack[arg2.intStackPointer + 7];
    field_4095[2] = arg2.intStack[arg2.intStackPointer + 8];
    field_4095 = vec3.normalize(field_4095) as Float32Array<ArrayBuffer>;
    (
        arg0.method_1813 as ((
            arg0: typeof field_4089,
            arg1: number,
            arg2: number,
            arg3: number,
            arg4: number[],
            arg5: typeof field_4095,
            arg6: number
        ) => void) &
            typeof arg0.method_1813
    )(
        field_4089,
        arg2.intStack[arg2.intStackPointer] / 256,
        arg2.intStack[arg2.intStackPointer + 1] / 256,
        arg2.intStack[arg2.intStackPointer + 2] / 256,
        [
            Math.max(Math.min(arg2.intStack[arg2.intStackPointer + 3] / 255, 1), 0),
            Math.max(Math.min(arg2.intStack[arg2.intStackPointer + 4] / 255, 1), 0),
            Math.max(Math.min(arg2.intStack[arg2.intStackPointer + 5] / 255, 1), 0)
        ],
        field_4095,
        arg2.intStack[arg2.intStackPointer + 9]
    );
};

// 858 obf: bootstrap.bli._rhs._bcc
ClientScriptOpCode._if_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3641) => boolean) & typeof method_3529)(arg0, method_3641);

// 858 obf: bootstrap.bli._rac._bcc
ClientScriptOpCode._cc_setmodellighting.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3641) => boolean) & typeof method_3528)(arg0, method_3641);

// 858 obf: bootstrap.cf.aE
const method_3642 = (arg0: ClientModel, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_1814();
};

// 858 obf: bootstrap.bli._rht._bcc
ClientScriptOpCode._if_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_3529 as ((arg0_2: typeof arg0, arg1: typeof method_3642) => boolean) & typeof method_3529)(arg0, method_3642);

// 858 obf: bootstrap.bli._rae._bcc
ClientScriptOpCode._cc_resetmodellighting.execute = (arg0: ClientScriptState) =>
    (method_3528 as ((arg0_2: typeof arg0, arg1: typeof method_3642) => boolean) & typeof method_3528)(arg0, method_3642);

// 858 obf: bootstrap.bli._tis._bcc
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_4089.interfaceManager.method_1789();
    arg0.intStack[arg0.intStackPointer++] = var1 === undefined ? -1 : var1.getParentLayer$0();
};

// 858 obf: bootstrap.bli._tit._bcc
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_4089.interfaceManager.method_1790(arg0.intStack[--arg0.intStackPointer] === 1);
};

// 858 obf: bootstrap.cf.bb
const method_3643 = (
    arg0: number,
    arg1: {
        // 858 obf: bootstrap._hja
        getInterfaceID: () => unknown;

        // 858 obf: bootstrap._hje
        getStaticID: () => unknown;
    },
    arg2?: ClientScriptState
): void => {
    if (arg0 < 1 || arg0 > 10) {
        throw new Error('1128 ' + arg0);
    }
    field_4089.method_1811(arg1, arg1.getInterfaceID(), arg1.getStaticID(), arg0, '');
};

// 858 obf: bootstrap.bli._sbg._bcc
ClientScriptOpCode._cc_triggerop.execute = (
    arg0: ClientScriptState & {
        // 858 obf: bootstrap._un
        dotCommand: unknown;
        // 858 obf: bootstrap._iey
        dotActiveComponent: unknown;
        // 858 obf: bootstrap._iez
        activeComponent: unknown;

        // 858 obf: bootstrap._hja
        getInterfaceID: () => unknown;

        // 858 obf: bootstrap._hje
        getStaticID: () => unknown;
    }
): void => {
    const var1 = arg0.dotCommand ? arg0.dotActiveComponent : arg0.activeComponent;
    const var2 = var1.method_1606();
    return (method_3643 as ((arg0_2: typeof var2, arg1: typeof arg0) => void) & typeof method_3643)(var2, arg0);
};

// 858 obf: bootstrap.bli._sbe._bcc
ClientScriptOpCode._if_triggerop.execute = (arg0: ClientScriptState) => {
    arg0.intStackPointer -= 3;
    const var1 = arg0.intStack[arg0.intStackPointer];
    const var2 = arg0.intStack[arg0.intStackPointer + 1];
    const var3 = arg0.intStack[arg0.intStackPointer + 2];
    const var4 = field_4091.method_1606(var1, var2);
    if (var4 === null) {
        arg0.intStackPointer += 3;
        return true;
    }
    return method_3643(
        var3,
        var4 as {
            // 858 obf: bootstrap._hja
            getInterfaceID: () => unknown;

            // 858 obf: bootstrap._hje
            getStaticID: () => unknown;
        },
        arg0
    );
};
