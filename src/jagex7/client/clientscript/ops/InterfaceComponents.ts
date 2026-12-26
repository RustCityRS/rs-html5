import type { InterfaceList } from '../../../game/runetek5/config/iftype/InterfaceList';
import type { InterfaceDefinition } from '../../../game/runetek5/config/iftype/InterfaceDefinition';
import type { NPCType } from '../../../game/runetek5/config/npctype/NPCType';
import type { ObjType } from '../../../game/runetek5/config/objtype/ObjType';
import type { class_128 } from '../../../unidentified/class_128';
import type { class_13 } from '../../../unidentified/class_13';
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
import { class_138 } from '../../../unidentified/class_138';
import { HardCodedSprites } from '../../draw/HardCodedSprites';
import { InterfaceCore } from './InterfaceCore';

// 783 obf: bootstrap.cb.aN
let field_5996: {
    // 783 obf: bootstrap._ie
    field_2052: typeof ConfigProvider;
    // 783 obf: bootstrap._ckj
    field_1694: {
        method_1747: () => { method_196: () => number };
        method_3430: (arg0: boolean) => void;
        method_3431: (
            arg0:
                | {
                      method_211: (arg0: number) => void;
                      method_212: (arg0: number) => void;
                      method_204: (arg0: number) => void;
                      method_206: (arg0: number) => void;
                      method_199: () => number;
                      getStaticID: () => number;
                      method_196: () => number;
                  }
                | {
                      method_213: (arg0: number) => void;
                      method_214: (arg0: number) => void;
                      method_199: () => number;
                      method_3207: (arg0: number) => void;
                      method_3209: (arg0: number) => void;
                      method_208: (arg0: number) => void;
                      method_210: (arg0: number) => void;
                  }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_199: () => number;
                  },
            arg1: unknown
        ) => void;
        method_3432: (
            arg0:
                | {
                      method_211: (arg0: number) => void;
                      method_212: (arg0: number) => void;
                      method_204: (arg0: number) => void;
                      method_206: (arg0: number) => void;
                      method_199: () => number;
                      getStaticID: () => number;
                      method_196: () => number;
                  }
                | {
                      method_213: (arg0: number) => void;
                      method_214: (arg0: number) => void;
                      method_199: () => number;
                      method_3207: (arg0: number) => void;
                      method_3209: (arg0: number) => void;
                      method_208: (arg0: number) => void;
                      method_210: (arg0: number) => void;
                  }
                | { method_281: (arg0: number) => void; method_283: (arg0: number) => void; method_199: () => number }
                | {
                      setsetAspectRatioWidth: (arg0: unknown) => void;
                      setsetAspectRatioHeight: (arg0: unknown) => void;
                      method_199: () => number;
                  },
            arg1: unknown,
            arg2?: boolean
        ) => void;
        method_3433: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
        method_233: (arg0: unknown) => { method_60: () => unknown };
        method_3434: () => unknown;
        method_3435: () => unknown;
        method_2747: () => void;
        method_2748: (arg0: unknown) => void;
    };
    // 783 obf: bootstrap._cmp
    field_2236: {
        method_2820: (arg0: boolean, arg1: unknown) => void;
        method_2818: (arg0: boolean, arg1: unknown, arg2: number) => void;
        method_2817: (arg0: boolean, arg1: unknown) => void;
        method_2814: (arg0: boolean, arg1: unknown) => void;
        method_2807: (arg0: boolean, arg1: unknown) => void;
        method_2806: (arg0: boolean, arg1: unknown) => void;
        method_2815: (arg0: boolean, arg1: unknown) => void;
        method_2812: (arg0: boolean, arg1: unknown) => void;
        method_2813: (arg0: boolean, arg1: unknown) => void;
        method_2810: (arg0: boolean, arg1: unknown) => void;
        method_2808: (arg0: boolean, arg1: unknown) => void;
        method_2809: (arg0: boolean, arg1: unknown) => void;
        method_2821: (arg0: boolean, arg1: unknown) => void;
        method_2822: (arg0: boolean, arg1: unknown) => void;
        method_2805: (arg0: boolean, arg1: unknown) => void;
        method_2816: (arg0: boolean, arg1: unknown) => void;
        method_2811: (arg0: boolean, arg1: unknown) => void;
    };
    // 783 obf: bootstrap._cjx
    field_2677: { method_1144: (arg0: unknown) => unknown };

    // 783 obf: bootstrap.ifbuttonx
    ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

    // 783 obf: bootstrap._nwl
    method_3434: () => number;

    // 783 obf: bootstrap._cjd
    method_1744: () => { method_2373: () => unknown };
};
// 783 obf: bootstrap.cb.am
let field_5997: typeof field_5996.field_2052;
// 783 obf: bootstrap.cb.q
let field_5998: InterfaceList;
// 783 obf: bootstrap.cb.ar
let field_5999: {
    // 783 obf: bootstrap._oal
    method_3431: (
        arg0:
            | {
                  method_211: (arg0: number) => void;
                  method_212: (arg0: number) => void;
                  method_204: (arg0: number) => void;
                  method_206: (arg0: number) => void;
                  method_199: () => number;
                  getStaticID: () => number;
                  method_196: () => number;
              }
            | {
                  method_213: (arg0: number) => void;
                  method_214: (arg0: number) => void;
                  method_199: () => number;
                  method_3207: (arg0: number) => void;
                  method_3209: (arg0: number) => void;
                  method_208: (arg0: number) => void;
                  method_210: (arg0: number) => void;
              }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_199: () => number;
              },
        arg1: unknown
    ) => void;

    // 783 obf: bootstrap._oaj
    method_3432: (
        arg0:
            | {
                  method_211: (arg0: number) => void;
                  method_212: (arg0: number) => void;
                  method_204: (arg0: number) => void;
                  method_206: (arg0: number) => void;
                  method_199: () => number;
                  getStaticID: () => number;
                  method_196: () => number;
              }
            | {
                  method_213: (arg0: number) => void;
                  method_214: (arg0: number) => void;
                  method_199: () => number;
                  method_3207: (arg0: number) => void;
                  method_3209: (arg0: number) => void;
                  method_208: (arg0: number) => void;
                  method_210: (arg0: number) => void;
              }
            | { method_281: (arg0: number) => void; method_283: (arg0: number) => void; method_199: () => number }
            | {
                  setsetAspectRatioWidth: (arg0: unknown) => void;
                  setsetAspectRatioHeight: (arg0: unknown) => void;
                  method_199: () => number;
              },
        arg1: unknown,
        arg2?: boolean
    ) => void;

    // 783 obf: bootstrap._obn
    method_3433: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;

    // 783 obf: bootstrap._hfr
    method_233: (arg0: unknown) => { method_60: () => unknown };

    // 783 obf: bootstrap._nwl
    method_3434: () => unknown;

    // 783 obf: bootstrap._nwp
    method_3435: () => unknown;

    // 783 obf: bootstrap._oaq
    method_2747: () => void;

    // 783 obf: bootstrap._oao
    method_2748: (arg0: unknown) => void;
};
// 783 obf: bootstrap.cb.m
let field_6000: {
    // 783 obf: bootstrap._lae
    method_2820: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._lab
    method_2818: (arg0: boolean, arg1: unknown, arg2: number) => void;

    // 783 obf: bootstrap._kzz
    method_2817: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzv
    method_2814: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzj
    method_2807: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzi
    method_2806: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzw
    method_2815: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzs
    method_2812: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzt
    method_2813: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzp
    method_2810: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzk
    method_2808: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzn
    method_2809: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._laf
    method_2821: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._lag
    method_2822: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzh
    method_2805: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzy
    method_2816: (arg0: boolean, arg1: unknown) => void;

    // 783 obf: bootstrap._kzq
    method_2811: (arg0: boolean, arg1: unknown) => void;
};
// 783 obf: bootstrap.cb.aH
let field_6001: {
    // 783 obf: bootstrap._zb
    method_1144: (arg0: unknown) => unknown;
};
// 783 obf: bootstrap.cb.at
let method_4708: typeof InterfaceCore.method_2531;
// 783 obf: bootstrap.cb.ap
let method_4709: typeof InterfaceCore.method_2533;
// 783 obf: bootstrap.cb.an
let method_4710: (
    arg0: { field_822: number[]; field_823: number; field_824: string[]; field_825: number } | { field_822: unknown[]; field_823: number }
) => unknown;

// 783 obf: bootstrap.cb.bE
// 783 obf: bootstrap.cb
export class InterfaceComponents {
    private constructor() {}

    // 783 obf: bootstrap.cb._bg
    static method_1(
        arg0: {
            // 783 obf: bootstrap._ie
            field_2052: typeof ConfigProvider;
            // 783 obf: bootstrap._ckj
            field_1694: {
                method_1747: () => { method_196: () => number };
                method_3430: (arg0: boolean) => void;
                method_3431: (
                    arg0:
                        | {
                              method_211: (arg0: number) => void;
                              method_212: (arg0: number) => void;
                              method_204: (arg0: number) => void;
                              method_206: (arg0: number) => void;
                              method_199: () => number;
                              getStaticID: () => number;
                              method_196: () => number;
                          }
                        | {
                              method_213: (arg0: number) => void;
                              method_214: (arg0: number) => void;
                              method_199: () => number;
                              method_3207: (arg0: number) => void;
                              method_3209: (arg0: number) => void;
                              method_208: (arg0: number) => void;
                              method_210: (arg0: number) => void;
                          }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_199: () => number;
                          },
                    arg1: unknown
                ) => void;
                method_3432: (
                    arg0:
                        | {
                              method_211: (arg0: number) => void;
                              method_212: (arg0: number) => void;
                              method_204: (arg0: number) => void;
                              method_206: (arg0: number) => void;
                              method_199: () => number;
                              getStaticID: () => number;
                              method_196: () => number;
                          }
                        | {
                              method_213: (arg0: number) => void;
                              method_214: (arg0: number) => void;
                              method_199: () => number;
                              method_3207: (arg0: number) => void;
                              method_3209: (arg0: number) => void;
                              method_208: (arg0: number) => void;
                              method_210: (arg0: number) => void;
                          }
                        | { method_281: (arg0: number) => void; method_283: (arg0: number) => void; method_199: () => number }
                        | {
                              setsetAspectRatioWidth: (arg0: unknown) => void;
                              setsetAspectRatioHeight: (arg0: unknown) => void;
                              method_199: () => number;
                          },
                    arg1: unknown,
                    arg2?: boolean
                ) => void;
                method_3433: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown) => void;
                method_233: (arg0: unknown) => { method_60: () => unknown };
                method_3434: () => unknown;
                method_3435: () => unknown;
                method_2747: () => void;
                method_2748: (arg0: unknown) => void;
            };
            // 783 obf: bootstrap._cmp
            field_2236: {
                method_2820: (arg0: boolean, arg1: unknown) => void;
                method_2818: (arg0: boolean, arg1: unknown, arg2: number) => void;
                method_2817: (arg0: boolean, arg1: unknown) => void;
                method_2814: (arg0: boolean, arg1: unknown) => void;
                method_2807: (arg0: boolean, arg1: unknown) => void;
                method_2806: (arg0: boolean, arg1: unknown) => void;
                method_2815: (arg0: boolean, arg1: unknown) => void;
                method_2812: (arg0: boolean, arg1: unknown) => void;
                method_2813: (arg0: boolean, arg1: unknown) => void;
                method_2810: (arg0: boolean, arg1: unknown) => void;
                method_2808: (arg0: boolean, arg1: unknown) => void;
                method_2809: (arg0: boolean, arg1: unknown) => void;
                method_2821: (arg0: boolean, arg1: unknown) => void;
                method_2822: (arg0: boolean, arg1: unknown) => void;
                method_2805: (arg0: boolean, arg1: unknown) => void;
                method_2816: (arg0: boolean, arg1: unknown) => void;
                method_2811: (arg0: boolean, arg1: unknown) => void;
            };
            // 783 obf: bootstrap._cjx
            field_2677: { method_1144: (arg0: unknown) => unknown };

            // 783 obf: bootstrap.ifbuttonx
            ifbuttonx: (arg0: unknown, arg1: number, arg2: number, arg3: number, arg4: string) => void;

            // 783 obf: bootstrap._nwl
            method_3434: () => number;

            // 783 obf: bootstrap._cjd
            method_1744: () => { method_2373: () => unknown };
        },
        arg1: InterfaceList
    ): void {
        field_5996 = arg0;
        field_5997 = field_5996.field_2052;
        field_5998 = arg1;
        field_5999 = field_5996.field_1694;
        field_6000 = field_5996.field_2236;
        field_6001 = field_5996.field_2677;
        method_4708 = InterfaceCore.method_2531;
        method_4709 = InterfaceCore.method_2533;
        method_4710 = InterfaceCore.method_2535;
    }
}

// 783 obf: bootstrap.cb.z
const method_4711 = (
    arg0: {
        // 783 obf: bootstrap._hhr
        method_265: (arg0: number, arg1: number) => void;

        // 783 obf: bootstrap._hht
        method_266: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_13
) => {
    arg2.field_823 -= 2;
    const var1 = arg2.field_822[arg2.field_823];
    const var2 = arg2.field_822[arg2.field_823 + 1];
    const var3 = field_5997.method_2019(Js5ConfigGroup_.field_1127.field_634, var1);
    if (var3 === null) {
        arg2.field_823 += 2;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2265: () => unknown }).method_2265()) {
        arg0.method_265(var1, var2);
    } else {
        arg0.method_266(var1);
    }
};

// 783 obf: bootstrap.bfl._qib._bbq
ClientScriptOpCode._if_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4711) => boolean) & typeof method_4709)(arg0, method_4711);

// 783 obf: bootstrap.bfl._qbh._bbq
ClientScriptOpCode._cc_setparam_int.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4711) => boolean) & typeof method_4708)(arg0, method_4711);

// 783 obf: bootstrap.bfl._qbt._bbq
ClientScriptOpCode._cc_setparam.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4711) => boolean) & typeof method_4708)(arg0, method_4711);

// 783 obf: bootstrap.cb.aW
const method_4712 = (
    arg0: {
        // 783 obf: bootstrap._hhr
        method_265: (arg0: unknown, arg1: unknown) => void;

        // 783 obf: bootstrap._hht
        method_266: (arg0: unknown) => void;
    },
    arg1: unknown,
    arg2: class_13
) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_824[--arg2.field_825];
    const var3 = field_5997.method_2019(Js5ConfigGroup_.field_1127.field_634, var1);
    if (var3 === null) {
        arg2.field_823++;
        arg2.field_825++;
        return true;
    }
    if (var2 !== (var3 as typeof var3 & { method_2266: () => unknown }).method_2266()) {
        arg0.method_265(var1, var2);
    } else {
        arg0.method_266(var1);
    }
};

// 783 obf: bootstrap.bfl._qid._bbq
ClientScriptOpCode._if_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4712) => boolean) & typeof method_4709)(arg0, method_4712);

// 783 obf: bootstrap.bfl._qbj._bbq
ClientScriptOpCode._cc_setparam_string.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4712) => boolean) & typeof method_4708)(arg0, method_4712);

// 783 obf: bootstrap.cb.N
const method_4713 = (
    arg0: { method_2838: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_823 -= 3;
    const var1 = arg2.field_822[arg2.field_823];
    const var2 = arg2.field_822[arg2.field_823 + 1];
    const var3 = arg2.field_822[arg2.field_823 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RECOLS: number }).MAX_RECOLS) {
        return;
    }
    arg0.method_2838(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2820(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qih._bbq
ClientScriptOpCode._if_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4713) => boolean) & typeof method_4709)(arg0, method_4713);

// 783 obf: bootstrap.bfl._qbo._bbq
ClientScriptOpCode._cc_setrecol.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4713) => boolean) & typeof method_4708)(arg0, method_4713);

// 783 obf: bootstrap.cb.af
const method_4714 = (
    arg0: { method_3008: () => number; method_2836: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    if (arg0.method_3008() !== var1) {
        arg0.method_2836(var1);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2820(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.cb.aj
const method_4715 = (
    arg0: {
        method_199: () => number;
        method_3008: () => number;
        method_2836: (arg0: number) => void;
        getStaticID: () => number;
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
) => {
    if (arg0.method_199() !== ComponentType.field_74) {
        return;
    }
    method_4714(arg0, arg1, arg2);
};

// 783 obf: bootstrap.bfl._qig._bbq
ClientScriptOpCode.field_694.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4715) => boolean) & typeof method_4709)(arg0, method_4715);

// 783 obf: bootstrap.bfl._qbn._bbq
ClientScriptOpCode.field_677.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4715) => boolean) & typeof method_4708)(arg0, method_4715);

// 783 obf: bootstrap.cb.G
const method_4716 = (
    arg0: {
        method_199: () => unknown;
        method_3008: () => number;
        method_2836: (arg0: number) => void;
        getStaticID: () => number;
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
) => {
    if (arg0.method_199() !== (ComponentType as typeof ComponentType & { field_1800: unknown }).field_1800) {
        return;
    }
    method_4714(arg0, arg1, arg2);
};

// 783 obf: bootstrap.bfl._qif._bbq
ClientScriptOpCode.field_693.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4716) => boolean) & typeof method_4709)(arg0, method_4716);

// 783 obf: bootstrap.bfl._qbl._bbq
ClientScriptOpCode.field_676.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4716) => boolean) & typeof method_4708)(arg0, method_4716);

// 783 obf: bootstrap.cb.O
const method_4717 = (
    arg0: { method_2837: (arg0: number, arg1: number, arg2: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    arg2.field_823 -= 3;
    const var1 = arg2.field_822[arg2.field_823];
    const var2 = arg2.field_822[arg2.field_823 + 1];
    const var3 = arg2.field_822[arg2.field_823 + 2];
    if (var1 < 0 || var1 >= (IfModel as typeof IfModel & { MAX_RETEXS: number }).MAX_RETEXS) {
        return;
    }
    arg0.method_2837(var1, var2, var3);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2818(false, arg0.method_196(), var1);
    }
};

// 783 obf: bootstrap.bfl._qij._bbq
ClientScriptOpCode._if_setretex.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4717) => boolean) & typeof method_4709)(arg0, method_4717);

// 783 obf: bootstrap.bfl._qbq._bbq
ClientScriptOpCode._cc_setretex.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4717) => boolean) & typeof method_4708)(arg0, method_4717);

// 783 obf: bootstrap.cb.r
const method_4718 = (
    arg0: { method_1931: (arg0: boolean) => void; getStaticID: () => number; method_196: () => unknown },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_1931(arg2.field_822[--arg2.field_823] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2817(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qik._bbq
ClientScriptOpCode._if_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4718) => boolean) & typeof method_4709)(arg0, method_4718);

// 783 obf: bootstrap.bfl._qbr._bbq
ClientScriptOpCode._cc_setfontmono.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4718) => boolean) & typeof method_4708)(arg0, method_4718);

// 783 obf: bootstrap.bfl._rcx._bbq
ClientScriptOpCode._cc_param.execute = (arg0: ClientScriptState & class_13) => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    const var2 = var1.method_2523();
    const var3 = arg0.field_822[--arg0.field_823];
    const var4 = field_5997.method_2019(Js5ConfigGroup_.field_1127.field_634, var3);
    if (var4 === null) {
        arg0.field_823++;
        return true;
    }
    if ((var4 as typeof var4 & { method_2268: () => unknown }).method_2268()) {
        arg0.field_824[arg0.field_825++] = (var2 as { getParam: (arg0: number, arg1: unknown) => string }).getParam(
            var3,
            (var4 as typeof var4 & { method_2266: () => unknown }).method_2266()
        );
    } else {
        arg0.field_822[arg0.field_823++] = (var2 as { getParam: (arg0: number, arg1: unknown) => number }).getParam(
            var3,
            (var4 as typeof var4 & { method_2265: () => unknown }).method_2265()
        );
    }
};

// 783 obf: bootstrap.cb.br
const method_4719 = (
    arg0: {
        method_211: (arg0: number) => void;
        method_212: (arg0: number) => void;
        method_204: (arg0: number) => void;
        method_206: (arg0: number) => void;
        method_199: () => number;
        getStaticID: () => number;
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 4;
    arg0.method_211(arg2.field_822[arg2.field_823]);
    arg0.method_212(arg2.field_822[arg2.field_823 + 1]);
    let var1 = arg2.field_822[arg2.field_823 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 5) {
        var1 = 5;
    }

    let var2 = arg2.field_822[arg2.field_823 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 5) {
        var2 = 5;
    }

    arg0.method_204(var1);
    arg0.method_206(var2);
    field_5999.method_3431(arg0, arg1);
    if (arg0.method_199() === ComponentType.field_72) {
        field_5999.method_3432(arg0, arg1, false);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2814(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgf._bbq
ClientScriptOpCode.field_690.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4719) => boolean) & typeof method_4709)(arg0, method_4719);

// 783 obf: bootstrap.bfl._pzg._bbq
ClientScriptOpCode.field_673.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4719) => boolean) & typeof method_4708)(arg0, method_4719);

// 783 obf: bootstrap.cb.al
const method_4720 = (
    arg0: { getCurrentX: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.getCurrentX();
};

// 783 obf: bootstrap.bfl._rdq._bbq
ClientScriptOpCode._if_getx.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4720) => boolean) & typeof method_4709)(arg0, method_4720);

// 783 obf: bootstrap.bfl._rbo._bbq
ClientScriptOpCode._cc_getx.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4720) => boolean) & typeof method_4708)(arg0, method_4720);

// 783 obf: bootstrap.cb.ai
const method_4721 = (
    arg0: { getCurrentY: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.getCurrentY();
};

// 783 obf: bootstrap.bfl._rds._bbq
ClientScriptOpCode._if_gety.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4721) => boolean) & typeof method_4709)(arg0, method_4721);

// 783 obf: bootstrap.bfl._rbq._bbq
ClientScriptOpCode._cc_gety.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4721) => boolean) & typeof method_4708)(arg0, method_4721);

// 783 obf: bootstrap.cb.aL
const method_4722 = (
    arg0: {
        method_213: (arg0: number) => void;
        method_214: (arg0: number) => void;
        method_199: () => number;
        method_3207: (arg0: number) => void;
        method_3209: (arg0: number) => void;
        method_208: (arg0: number) => void;
        method_210: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 4;
    arg0.method_213(arg2.field_822[arg2.field_823]);
    arg0.method_214(arg2.field_822[arg2.field_823 + 1]);
    if (arg0.method_199() === ComponentType.field_76) {
        arg0.method_3207(0);
        arg0.method_3209(0);
    }
    let var1 = arg2.field_822[arg2.field_823 + 2];
    if (var1 < 0) {
        var1 = 0;
    } else if (var1 > 4) {
        var1 = 4;
    }

    let var2 = arg2.field_822[arg2.field_823 + 3];
    if (var2 < 0) {
        var2 = 0;
    } else if (var2 > 4) {
        var2 = 4;
    }

    arg0.method_208(var1);
    arg0.method_210(var2);
    field_5999.method_3431(arg0, arg1);
    if (arg0.method_199() === ComponentType.field_72) {
        field_5999.method_3432(arg0, arg1, false);
    }
};

// 783 obf: bootstrap.bfl._qgg._bbq
ClientScriptOpCode.field_691.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4722) => boolean) & typeof method_4709)(arg0, method_4722);

// 783 obf: bootstrap.bfl._pzi._bbq
ClientScriptOpCode.field_674.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4722) => boolean) & typeof method_4708)(arg0, method_4722);

// 783 obf: bootstrap.cb.e
const method_4723 = (
    arg0: { getCurrentWidth: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.getCurrentWidth();
};

// 783 obf: bootstrap.bfl._rdt._bbq
ClientScriptOpCode._if_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4723) => boolean) & typeof method_4709)(arg0, method_4723);

// 783 obf: bootstrap.bfl._rbr._bbq
ClientScriptOpCode._cc_getwidth.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4723) => boolean) & typeof method_4708)(arg0, method_4723);

// 783 obf: bootstrap.cb.bf
const method_4724 = (
    arg0: { getCurrentHeight: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.getCurrentHeight();
};

// 783 obf: bootstrap.bfl._rdv._bbq
ClientScriptOpCode._if_getheight.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4724) => boolean) & typeof method_4709)(arg0, method_4724);

// 783 obf: bootstrap.bfl._rbt._bbq
ClientScriptOpCode._cc_getheight.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4724) => boolean) & typeof method_4708)(arg0, method_4724);

// 783 obf: bootstrap.cb.bl
const method_4725 = (
    arg0: { method_220: (arg0: boolean) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    const var1 = arg2.field_822[--arg2.field_823] === 1;
    arg0.method_220(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2807(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgh._bbq
ClientScriptOpCode._if_sethide.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4725) => boolean) & typeof method_4709)(arg0, method_4725);

// 783 obf: bootstrap.bfl._pzj._bbq
ClientScriptOpCode._cc_sethide.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4725) => boolean) & typeof method_4708)(arg0, method_4725);

// 783 obf: bootstrap.cb.bF
const method_4726 = (arg0: { method_219: () => unknown }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_219() ? 1 : 0;
};

// 783 obf: bootstrap.bfl._rdw._bbq
ClientScriptOpCode._if_gethide.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4726) => boolean) & typeof method_4709)(arg0, method_4726);

// 783 obf: bootstrap.bfl._rbv._bbq
ClientScriptOpCode._cc_gethide.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4726) => boolean) & typeof method_4708)(arg0, method_4726);

// 783 obf: bootstrap.cb.aR
const method_4727 = (
    arg0: { method_230: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_230(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2806(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgn._bbq
ClientScriptOpCode._if_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4727) => boolean) & typeof method_4709)(arg0, method_4727);

// 783 obf: bootstrap.bfl._pzp._bbq
ClientScriptOpCode._cc_setcolour.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4727) => boolean) & typeof method_4708)(arg0, method_4727);

// 783 obf: bootstrap.cb.ac
const method_4728 = (arg0: { method_232: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_232(255 - arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qgp._bbq
ClientScriptOpCode._if_settrans.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4728) => boolean) & typeof method_4709)(arg0, method_4728);

// 783 obf: bootstrap.bfl._pzs._bbq
ClientScriptOpCode._cc_settrans.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4728) => boolean) & typeof method_4708)(arg0, method_4728);

// 783 obf: bootstrap.cb.bh
const method_4729 = (arg0: { method_231: () => number }, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_822[arg2.field_823++] = 255 - arg0.method_231();
};

// 783 obf: bootstrap.bfl._rep._bbq
ClientScriptOpCode._if_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4729) => boolean) & typeof method_4709)(arg0, method_4729);

// 783 obf: bootstrap.bfl._rcs._bbq
ClientScriptOpCode._cc_gettrans.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4729) => boolean) & typeof method_4708)(arg0, method_4729);

// 783 obf: bootstrap.cb.V
const method_4730 = (arg0: { method_239: (arg0: number, arg1: unknown) => void }, arg1: unknown, arg2: class_13) => {
    const var1 = arg2.field_822[--arg2.field_823] - 1;
    if (var1 < 0 || var1 > 9) {
        arg2.field_825--;
        return;
    }
    arg0.method_239(var1, arg2.field_824[--arg2.field_825]);
};

// 783 obf: bootstrap.bfl._qjg._bbq
ClientScriptOpCode._if_setop.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4730) => boolean) & typeof method_4709)(arg0, method_4730);

// 783 obf: bootstrap.bfl._qcy._bbq
ClientScriptOpCode._cc_setop.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4730) => boolean) & typeof method_4708)(arg0, method_4730);

// 783 obf: bootstrap.bfl._rfq._bbq
ClientScriptOpCode._if_getop.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: number[];
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._usu
        field_824: string[];
        // 783 obf: bootstrap._tn
        field_825: number;
    }
) => {
    const var1 = method_4710(arg0);
    if (var1 === null) {
        return true;
    }
    const var2 = arg0.field_822[--arg0.field_823] - 1;
    let var3 = (var1 as typeof var1 & { method_238: (arg0: number) => unknown }).method_238(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_824[arg0.field_825++] = var3 as string;
};

// 783 obf: bootstrap.bfl._rdm._bbq
ClientScriptOpCode._cc_getop.execute = (arg0: ClientScriptState & class_13): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    const var2 = arg0.field_822[--arg0.field_823] - 1;
    let var3 = (var1 as { method_2523: () => { method_238: (arg0: number) => unknown } }).method_2523().method_238(var2);
    if (var3 === null) {
        var3 = '';
    }
    arg0.field_824[arg0.field_825++] = var3 as string;
};

// 783 obf: bootstrap.cb.a7
const method_4731 = (arg0: { method_237: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_237(arg2.field_824[--arg2.field_825]);
};

// 783 obf: bootstrap.bfl._qjn._bbq
ClientScriptOpCode._if_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4731) => boolean) & typeof method_4709)(arg0, method_4731);

// 783 obf: bootstrap.bfl._qdf._bbq
ClientScriptOpCode._cc_setopbase.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4731) => boolean) & typeof method_4708)(arg0, method_4731);

// 783 obf: bootstrap.cb.A
const method_4732 = (arg0: { method_236: () => unknown }, arg1: unknown, arg2: class_13): void => {
    if (arg0.method_236() === null) {
        arg2.field_824[arg2.field_825++] = '';
    } else {
        arg2.field_824[arg2.field_825++] = arg0.method_236() as string;
    }
};

// 783 obf: bootstrap.bfl._rfs._bbq
ClientScriptOpCode._if_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4732) => boolean) & typeof method_4709)(arg0, method_4732);

// 783 obf: bootstrap.bfl._rdn._bbq
ClientScriptOpCode._cc_getopbase.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4732) => boolean) & typeof method_4708)(arg0, method_4732);

// 783 obf: bootstrap.cb.bA
const method_4733 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties | undefined;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
) => {
    let var1 = arg0.method_234();
    if (var1 === undefined) {
        if (arg2 > 0) {
            var1 = new ServerKeyProperties();
            arg0.method_235(var1);
        } else {
            return;
        }
    }
    const var2 = var1.method_28();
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

// 783 obf: bootstrap.cb.ak
const method_4734 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties | undefined;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 2;
    const var1 = arg2.field_822[arg2.field_823] - 1;
    const var2 = arg2.field_822[arg2.field_823 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1139 ' + var1);
    }
    method_4733(arg0, var1, var2, arg2);
};

// 783 obf: bootstrap.bfl._qjw._bbq
ClientScriptOpCode.field_699.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4734) => boolean) & typeof method_4709)(arg0, method_4734);

// 783 obf: bootstrap.bfl._qdr._bbq
ClientScriptOpCode.field_682.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4734) => boolean) & typeof method_4708)(arg0, method_4734);

// 783 obf: bootstrap.cb.a4
const method_4735 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties | undefined;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_822[--arg2.field_823];
    method_4733(arg0, var1, var2, arg2);
};

// 783 obf: bootstrap.bfl._qjx._bbq
ClientScriptOpCode._if_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4735) => boolean) & typeof method_4709)(arg0, method_4735);

// 783 obf: bootstrap.bfl._qds._bbq
ClientScriptOpCode._cc_setoptchar.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4735) => boolean) & typeof method_4708)(arg0, method_4735);

// 783 obf: bootstrap.cb.aw
const method_4736 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => unknown;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: number,
    arg2: number[] | undefined,
    arg3: number[] | undefined,
    arg4?: unknown
) => {
    let var1 = arg0.method_234();
    if (var1 === undefined) {
        if (arg2 !== undefined) {
            var1 = new ServerKeyProperties();
            arg0.method_235(var1 as ServerKeyProperties);
        } else {
            return;
        }
    }
    const var2 = (var1 as { method_20: () => unknown }).method_20();
    const var3 = (var1 as { method_22: () => unknown }).method_22();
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

// 783 obf: bootstrap.cb.ad
const method_4737 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => unknown;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: number[] | undefined,
    arg2: number[] | undefined,
    arg3: ClientScriptState
): void => {
    const var1 = arg3.field_822[--arg3.field_823] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1140 ');
    }
    method_4736(arg0, var1, arg1, arg2, arg3);
};

// 783 obf: bootstrap.bfl._qjy._bbq
ClientScriptOpCode._if_setopkey.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = [arg0.field_822[arg0.field_823]];
    const var2 = [arg0.field_822[arg0.field_823 + 1]];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.getStaticComponent(var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    method_4737(
        var4 as {
            // 783 obf: bootstrap._hft
            method_234: () => unknown;

            // 783 obf: bootstrap._hfu
            method_235: (arg0: ServerKeyProperties) => void;
        },
        var1,
        var2,
        arg0
    );
};

// 783 obf: bootstrap.bfl._qdt._bbq
ClientScriptOpCode._cc_setopkey.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
    }
): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    const var2 = (var1 as { method_2523: () => unknown }).method_2523();
    arg0.field_823 -= 10;
    let var3: number[] | undefined = undefined;
    let var4: number[] | undefined = undefined;
    let var5: number;
    for (var5 = 0; var5 < 10; var5 += 2) {
        if (arg0.field_822[arg0.field_823 + var5] < 0) {
            break;
        }
    }
    if (var5 > 0) {
        var3 = new Array<number>(var5 / 2);
        var4 = new Array<number>(var5 / 2);
        for (var5 -= 2; var5 >= 0; var5 -= 2) {
            var3[var5 / 2] = arg0.field_822[arg0.field_823 + var5];
            var4[var5 / 2] = arg0.field_822[arg0.field_823 + var5 + 1];
        }
    }
    (method_4737 as ((arg0_2: typeof var2, arg1: typeof var3, arg2: typeof var4, arg3: typeof arg0) => void) & typeof method_4737)(
        var2,
        var3,
        var4,
        arg0
    );
};

// 783 obf: bootstrap.cb.n
const method_4738 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties | undefined;

        // 783 obf: bootstrap._hfu
        method_235: (arg0: ServerKeyProperties) => void;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 2;
    const var1 = 10;
    const var2 = [arg2.field_822[arg2.field_823]];
    const var3 = [arg2.field_822[arg2.field_823 + 1]];
    method_4736(arg0, var1, var2, var3, arg2);
};

// 783 obf: bootstrap.bfl._qdu._bbq
ClientScriptOpCode._cc_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4738) => boolean) & typeof method_4708)(arg0, method_4738);

// 783 obf: bootstrap.bfl._qjz._bbq
ClientScriptOpCode._if_setoptkey.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4738) => boolean) & typeof method_4709)(arg0, method_4738);

// 783 obf: bootstrap.cb.ag
const method_4739 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: number,
    arg2: number,
    arg3?: unknown
): void => {
    const var1 = arg0.method_234();
    if (var1 === undefined) {
        throw new Error('1141 ');
    }
    const var2 = var1.method_24();
    var2[arg1] = arg2;
};

// 783 obf: bootstrap.cb.F
const method_4740 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 2;
    const var1 = arg2.field_822[arg2.field_823] - 1;
    const var2 = arg2.field_822[arg2.field_823 + 1];
    if (var1 < 0 || var1 > 9) {
        throw new Error('1142 ');
    }
    method_4739(arg0, var1, var2, arg2);
};

// 783 obf: bootstrap.bfl._qkb._bbq
ClientScriptOpCode.field_700.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4740) => boolean) & typeof method_4709)(arg0, method_4740);

// 783 obf: bootstrap.bfl._qdw._bbq
ClientScriptOpCode.field_683.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4740) => boolean) & typeof method_4708)(arg0, method_4740);

// 783 obf: bootstrap.cb.bm
const method_4741 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    const var1 = 10;
    const var2 = arg2.field_822[--arg2.field_823];
    method_4739(arg0, var1, var2, arg2);
};

// 783 obf: bootstrap.bfl._qdx._bbq
ClientScriptOpCode.field_684.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4741) => boolean) & typeof method_4708)(arg0, method_4741);

// 783 obf: bootstrap.bfl._qkc._bbq
ClientScriptOpCode.field_701.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4741) => boolean) & typeof method_4709)(arg0, method_4741);

// 783 obf: bootstrap.cb.M
const method_4742 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: number,
    arg2?: unknown
): void => {
    const var1 = arg0.method_234();
    if (var1 === undefined) {
        throw new Error('1143 ');
    }
    let var2 = var1.method_26();
    if (var2 === null) {
        var2 = new Int32Array(var1.method_20().length);
    }
    (var2 as number[])[arg1] = 0x7fffffff;
    var1.method_27(var2);
};

// 783 obf: bootstrap.cb.aO
const method_4743 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 1;
    const var1 = arg2.field_822[arg2.field_823] - 1;
    if (var1 < 0 || var1 > 9) {
        throw new Error('1144 ');
    }
    method_4742(arg0, var1, arg2);
};

// 783 obf: bootstrap.bfl._qke._bbq
ClientScriptOpCode.field_702.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4743) => boolean) & typeof method_4709)(arg0, method_4743);

// 783 obf: bootstrap.bfl._qdz._bbq
ClientScriptOpCode.field_685.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4743) => boolean) & typeof method_4708)(arg0, method_4743);

// 783 obf: bootstrap.cb.a5
const method_4744 = (
    arg0: {
        // 783 obf: bootstrap._hft
        method_234: () => ServerKeyProperties;
    },
    arg1: unknown,
    arg2: unknown
): void => {
    const var1 = 10;
    method_4742(arg0, var1, arg2);
};

// 783 obf: bootstrap.bfl._qeb._bbq
ClientScriptOpCode._cc_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4744) => boolean) & typeof method_4708)(arg0, method_4744);

// 783 obf: bootstrap.bfl._qkg._bbq
ClientScriptOpCode._if_setoptkeyignoreheld.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4744) => boolean) & typeof method_4709)(arg0, method_4744);

// 783 obf: bootstrap.cb.u
const method_4745 = (arg0: { method_240: () => void }, arg1?: unknown, arg2?: unknown): void => {
    arg0.method_240();
};

// 783 obf: bootstrap.bfl._qjp._bbq
ClientScriptOpCode._if_clearops.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4745) => boolean) & typeof method_4709)(arg0, method_4745);

// 783 obf: bootstrap.bfl._qdj._bbq
ClientScriptOpCode._cc_clearops.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4745) => boolean) & typeof method_4708)(arg0, method_4745);

// 783 obf: bootstrap.cb.ab
const method_4746 = (arg0: { method_228: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_228(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qgk._bbq
ClientScriptOpCode._if_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4746) => boolean) & typeof method_4709)(arg0, method_4746);

// 783 obf: bootstrap.bfl._pzm._bbq
ClientScriptOpCode._cc_setnoclickthrough.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4746) => boolean) & typeof method_4708)(arg0, method_4746);

// 783 obf: bootstrap.cb.aP
const method_4747 = (arg0: { method_244: (arg0: number, arg1: number) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823];
    if (var2 >= 1 && var2 <= 10) {
        arg0.method_244(var2 - 1, var1);
    }
};

// 783 obf: bootstrap.bfl._qjs._bbq
ClientScriptOpCode._if_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4747) => boolean) & typeof method_4709)(arg0, method_4747);

// 783 obf: bootstrap.bfl._qdn._bbq
ClientScriptOpCode._cc_setopcursor.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4747) => boolean) & typeof method_4708)(arg0, method_4747);

// 783 obf: bootstrap.cb.g
const method_4748 = (arg0: { method_242: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_242(arg2.field_824[--arg2.field_825]);
};

// 783 obf: bootstrap.bfl._qjt._bbq
ClientScriptOpCode._if_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4748) => boolean) & typeof method_4709)(arg0, method_4748);

// 783 obf: bootstrap.bfl._qdp._bbq
ClientScriptOpCode._cc_setpausetext.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4748) => boolean) & typeof method_4708)(arg0, method_4748);

// 783 obf: bootstrap.cb.az
const method_4749 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: boolean,
    arg3: number,
    arg4: ClientScriptState
) => {
    arg4.field_823 -= 2;
    const var1 = arg4.field_822[arg4.field_823];
    const var2 = arg4.field_822[arg4.field_823 + 1];
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2815(false, arg0.method_196());
        field_6000.method_2812(false, arg0.method_196());
        field_6000.method_2813(false, arg0.method_196());
    }
    if (var1 === -1) {
        if (arg0.method_199() === ComponentType.field_76) {
            arg0.method_2824(ComponentModelType.field_76);
            arg0.method_2823(-1);
        }
        arg0.method_2833(-1);
        return;
    }
    const var3 = field_5997.method_2019(Js5ConfigGroup_.field_1126.field_634, var1);
    if (var3 === null) {
        arg4.field_823 += 2;
        return true;
    }
    arg0.method_2833(var1);
    arg0.method_2834(var2);
    if (arg0.method_199() === ComponentType.field_76) {
        arg0.method_2995(arg2);
        arg0.method_3204((var3 as typeof var3 & { method_3021: () => unknown }).method_3021());
        arg0.method_3224((var3 as typeof var3 & { method_3022: () => unknown }).method_3022());
        arg0.method_2829((var3 as typeof var3 & { method_3020: () => unknown }).method_3020());
        if (arg0.method_2830() > 0) {
            arg0.method_2829((arg0.method_2831() * 32) / arg0.method_2830());
        } else if (arg0.getDataWidth() > 0) {
            arg0.method_2829((arg0.method_2831() * 32) / arg0.getDataWidth());
        }
    } else if (arg0.method_199() === ComponentType.field_75) {
        arg0.method_2995(arg2);
        arg0.method_2992(arg3);
    }
};

// 783 obf: bootstrap.cb.b
const method_4750 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, false, ObjCountMode.field_3283, arg2);
};

// 783 obf: bootstrap.bfl._qin._bbq
ClientScriptOpCode._if_setobject.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4750) => boolean) & typeof method_4709)(arg0, method_4750);

// 783 obf: bootstrap.bfl._qca._bbq
ClientScriptOpCode._cc_setobject.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4750) => boolean) & typeof method_4708)(arg0, method_4750);

// 783 obf: bootstrap.cb.aU
const method_4751 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, false, ObjCountMode.field_3281, arg2);
};

// 783 obf: bootstrap.bfl._qit._bbq
ClientScriptOpCode._if_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4751) => boolean) & typeof method_4709)(arg0, method_4751);

// 783 obf: bootstrap.bfl._qch._bbq
ClientScriptOpCode._cc_setobject_nonum.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4751) => boolean) & typeof method_4708)(arg0, method_4751);

// 783 obf: bootstrap.cb.x
const method_4752 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, false, ObjCountMode.field_3282, arg2);
};

// 783 obf: bootstrap.bfl._qje._bbq
ClientScriptOpCode._if_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4752) => boolean) & typeof method_4709)(arg0, method_4752);

// 783 obf: bootstrap.bfl._qcu._bbq
ClientScriptOpCode._cc_setobject_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4752) => boolean) & typeof method_4708)(arg0, method_4752);

// 783 obf: bootstrap.cb.aG
const method_4753 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, true, ObjCountMode.field_3283, arg2);
};

// 783 obf: bootstrap.bfl._qiz._bbq
ClientScriptOpCode._if_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4753) => boolean) & typeof method_4709)(arg0, method_4753);

// 783 obf: bootstrap.bfl._qco._bbq
ClientScriptOpCode._cc_setobject_wearcol.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4753) => boolean) & typeof method_4708)(arg0, method_4753);

// 783 obf: bootstrap.cb.R
const method_4754 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, true, ObjCountMode.field_3281, arg2);
};

// 783 obf: bootstrap.bfl._qja._bbq
ClientScriptOpCode._if_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4754) => boolean) & typeof method_4709)(arg0, method_4754);

// 783 obf: bootstrap.bfl._qcq._bbq
ClientScriptOpCode._cc_setobject_wearcol_nonum.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4754) => boolean) & typeof method_4708)(arg0, method_4754);

// 783 obf: bootstrap.cb.h
const method_4755 = (
    arg0: {
        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;

        // 783 obf: bootstrap._bfk
        method_199: () => number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._jst
        method_2833: (arg0: number) => void;

        // 783 obf: bootstrap._jsv
        method_2834: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._ugy
        method_3204: (arg0: unknown) => void;

        // 783 obf: bootstrap._uiq
        method_3224: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhc
        method_2829: (arg0: unknown) => void;

        // 783 obf: bootstrap._uhh
        method_2830: () => number;

        // 783 obf: bootstrap._uha
        method_2831: () => number;

        // 783 obf: bootstrap._hec
        getDataWidth: () => number;

        // 783 obf: bootstrap._jsx
        method_2992: (arg0: number) => void;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
) => {
    return method_4749(arg0, arg1, true, ObjCountMode.field_3282, arg2);
};

// 783 obf: bootstrap.bfl._qjf._bbq
ClientScriptOpCode._if_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4755) => boolean) & typeof method_4709)(arg0, method_4755);

// 783 obf: bootstrap.bfl._qcw._bbq
ClientScriptOpCode._cc_setobject_wearcol_alwaysnum.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4755) => boolean) & typeof method_4708)(arg0, method_4755);

// 783 obf: bootstrap.cb.L
const method_4756 = (arg0: { method_248: (arg0: unknown) => void }, arg1: unknown, arg2: ClientScriptState) => {
    arg2.field_823 -= 2;
    const var1 = arg2.field_822[arg2.field_823];
    const var2 = arg2.field_822[arg2.field_823 + 1];
    if (var1 === -1 && var2 === -1) {
        arg0.method_248(null);
    } else if (var2 !== -1) {
        const var3: unknown = field_5998.method_3429(var1, var2);
        if (var3 === null) {
            arg2.field_823 += 2;
            return true;
        } else {
            arg0.method_248(var3);
        }
    } else {
        const var4: unknown = field_5998.getStaticComponent(var1);
        if (var4 === null) {
            arg2.field_823 += 2;
            return true;
        } else {
            arg0.method_248(var4);
        }
    }
};

// 783 obf: bootstrap.bfl._qjh._bbq
ClientScriptOpCode._if_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4756) => boolean) & typeof method_4709)(arg0, method_4756);

// 783 obf: bootstrap.bfl._qcz._bbq
ClientScriptOpCode._cc_setdraggable.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4756) => boolean) & typeof method_4708)(arg0, method_4756);

// 783 obf: bootstrap.cb.bB
const method_4757 = (arg0: { method_254: (arg0: number) => void }, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_822[--arg2.field_823];
    if (var1 !== DragRenderBehaviour.field_164 && var1 !== DragRenderBehaviour.field_165 && var1 !== DragRenderBehaviour.field_166 && var1 !== DragRenderBehaviour.field_167) {
        return;
    }
    arg0.method_254(var1);
};

// 783 obf: bootstrap.bfl._qjj._bbq
ClientScriptOpCode._if_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4757) => boolean) & typeof method_4709)(arg0, method_4757);

// 783 obf: bootstrap.bfl._qda._bbq
ClientScriptOpCode._cc_setdragrenderbehaviour.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4757) => boolean) & typeof method_4708)(arg0, method_4757);

// 783 obf: bootstrap.cb.U
const method_4758 = (arg0: { method_250: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_250(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qjl._bbq
ClientScriptOpCode._if_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4758) => boolean) & typeof method_4709)(arg0, method_4758);

// 783 obf: bootstrap.bfl._qdc._bbq
ClientScriptOpCode._cc_setdragdeadzone.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4758) => boolean) & typeof method_4708)(arg0, method_4758);

// 783 obf: bootstrap.cb.aI
const method_4759 = (arg0: { method_252: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_252(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qjm._bbq
ClientScriptOpCode._if_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4759) => boolean) & typeof method_4709)(arg0, method_4759);

// 783 obf: bootstrap.bfl._qde._bbq
ClientScriptOpCode._cc_setdragdeadtime.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4759) => boolean) & typeof method_4708)(arg0, method_4759);

// 783 obf: bootstrap.cb.B
const method_4760 = (arg0: unknown, arg1: unknown, arg2: class_13): void => {
    arg2.field_823 -= 2;
    const var1 = arg2.field_822[arg2.field_823];
    const var2 = arg2.field_822[arg2.field_823 + 1];
    field_5999.method_3433(arg0, var1, var2, arg1);
};

// 783 obf: bootstrap.bfl._qnh._bbq
ClientScriptOpCode._if_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4760) => boolean) & typeof method_4709)(arg0, method_4760);

// 783 obf: bootstrap.bfl._qnj._bbq
ClientScriptOpCode._cc_dragpickup.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4760) => boolean) & typeof method_4708)(arg0, method_4760);

// 783 obf: bootstrap.cb.a6
const method_4761 = (
    arg0: { method_226: (arg0: number) => void; method_224: (arg0: number) => void },
    arg1: unknown,
    arg2: class_13
): void => {
    arg0.method_226(arg2.field_822[--arg2.field_823]);
    arg0.method_224(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qjr._bbq
ClientScriptOpCode._if_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4761) => boolean) & typeof method_4709)(arg0, method_4761);

// 783 obf: bootstrap.bfl._qdl._bbq
ClientScriptOpCode._cc_settargetcursors.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4761) => boolean) & typeof method_4708)(arg0, method_4761);

// 783 obf: bootstrap.cb.j
const method_4762 = (arg0: { method_246: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_246(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qju._bbq
ClientScriptOpCode._if_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4762) => boolean) & typeof method_4709)(arg0, method_4762);

// 783 obf: bootstrap.bfl._qdq._bbq
ClientScriptOpCode._cc_settargetopcursor.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4762) => boolean) & typeof method_4708)(arg0, method_4762);

// 783 obf: bootstrap.bfl._rfp._bbq
ClientScriptOpCode._if_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = method_4710(arg0);
    if (var1 === null) {
        return true;
    } else {
        arg0.field_822[arg0.field_823++] = field_5999.method_233(var1).method_60() as number;
    }
};

// 783 obf: bootstrap.bfl._rdk._bbq
ClientScriptOpCode._cc_gettargetmask.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._ud
        field_3043: unknown;
        // 783 obf: bootstrap._dwf
        field_3044: unknown;
        // 783 obf: bootstrap._dwh
        field_3045: unknown;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    const var1 = arg0.field_3043 ? arg0.field_3044 : arg0.field_3045;
    arg0.field_822[arg0.field_823++] = field_5999.method_233((var1 as { method_2523: () => unknown }).method_2523()).method_60() as number;
};

// 783 obf: bootstrap.cb.aA
const method_4763 = (arg0: { method_256: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_256(arg2.field_824[--arg2.field_825]);
};

// 783 obf: bootstrap.bfl._qjo._bbq
ClientScriptOpCode._if_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4763) => boolean) & typeof method_4709)(arg0, method_4763);

// 783 obf: bootstrap.bfl._qdh._bbq
ClientScriptOpCode._cc_settargetverb.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4763) => boolean) & typeof method_4708)(arg0, method_4763);

// 783 obf: bootstrap.cb.aF
const method_4764 = (
    arg0: { method_281: (arg0: number) => void; method_283: (arg0: number) => void; method_199: () => number },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 2;
    arg0.method_281(arg2.field_822[arg2.field_823]);
    arg0.method_283(arg2.field_822[arg2.field_823 + 1]);
    if (arg0.method_199() === ComponentType.field_72) {
        field_5999.method_3432(arg0, false);
    }
};

// 783 obf: bootstrap.bfl._qht._bbq
ClientScriptOpCode._if_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4764) => boolean) & typeof method_4709)(arg0, method_4764);

// 783 obf: bootstrap.bfl._qat._bbq
ClientScriptOpCode._cc_setscrollsize.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4764) => boolean) & typeof method_4708)(arg0, method_4764);

// 783 obf: bootstrap.cb.bb
const method_4765 = (
    arg0: { method_280: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_280();
};

// 783 obf: bootstrap.bfl._reg._bbq
ClientScriptOpCode._if_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4765) => boolean) & typeof method_4709)(arg0, method_4765);

// 783 obf: bootstrap.bfl._rch._bbq
ClientScriptOpCode._cc_getscrollwidth.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4765) => boolean) & typeof method_4708)(arg0, method_4765);

// 783 obf: bootstrap.cb.aQ
const method_4766 = (
    arg0: { method_282: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_282();
};

// 783 obf: bootstrap.bfl._reh._bbq
ClientScriptOpCode._if_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4766) => boolean) & typeof method_4709)(arg0, method_4766);

// 783 obf: bootstrap.bfl._rcj._bbq
ClientScriptOpCode._cc_getscrollheight.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4766) => boolean) & typeof method_4708)(arg0, method_4766);

// 783 obf: bootstrap.cb.bp
const method_4767 = (
    arg0: {
        method_278: (arg0: number) => void;
        method_272: () => number;
        method_280: () => number;
        getCurrentWidth: () => number;
        method_279: (arg0: number) => void;
        method_273: () => number;
        method_282: () => number;
        getCurrentHeight: () => number;
        getStaticID: () => number;
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg2.field_823 -= 2;
    arg0.method_278(arg2.field_822[arg2.field_823]);
    if (arg0.method_272() > arg0.method_280() - arg0.getCurrentWidth()) {
        arg0.method_278(arg0.method_280() - arg0.getCurrentWidth());
    }
    if (arg0.method_272() < 0) {
        arg0.method_278(0);
    }
    arg0.method_279(arg2.field_822[arg2.field_823 + 1]);
    if (arg0.method_273() > arg0.method_282() - arg0.getCurrentHeight()) {
        arg0.method_279(arg0.method_282() - arg0.getCurrentHeight());
    }
    if (arg0.method_273() < 0) {
        arg0.method_279(0);
    }
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2810(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgl._bbq
ClientScriptOpCode._if_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4767) => boolean) & typeof method_4709)(arg0, method_4767);

// 783 obf: bootstrap.bfl._pzn._bbq
ClientScriptOpCode._cc_setscrollpos.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4767) => boolean) & typeof method_4708)(arg0, method_4767);

// 783 obf: bootstrap.cb.bx
const method_4768 = (
    arg0: { method_229: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_229();
};

// 783 obf: bootstrap.bfl._rdz._bbq
ClientScriptOpCode._if_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4768) => boolean) & typeof method_4709)(arg0, method_4768);

// 783 obf: bootstrap.bfl._rbz._bbq
ClientScriptOpCode._cc_getcolour.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4768) => boolean) & typeof method_4708)(arg0, method_4768);

// 783 obf: bootstrap.cb.T
const method_4769 = (
    arg0: { method_272: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_272();
};

// 783 obf: bootstrap.bfl._reb._bbq
ClientScriptOpCode._if_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4769) => boolean) & typeof method_4709)(arg0, method_4769);

// 783 obf: bootstrap.bfl._rcb._bbq
ClientScriptOpCode._cc_getscrollx.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4769) => boolean) & typeof method_4708)(arg0, method_4769);

// 783 obf: bootstrap.cb.S
const method_4770 = (
    arg0: { method_273: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_273();
};

// 783 obf: bootstrap.bfl._rec._bbq
ClientScriptOpCode._if_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4770) => boolean) & typeof method_4709)(arg0, method_4770);

// 783 obf: bootstrap.bfl._rcd._bbq
ClientScriptOpCode._cc_getscrolly.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4770) => boolean) & typeof method_4708)(arg0, method_4770);

// 783 obf: bootstrap.bfl._scg._bbq
ClientScriptOpCode._if_gettop.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_822[arg0.field_823++] = field_5999.method_3434() as number;
};

// 783 obf: bootstrap.bfl._qzm._bbq
ClientScriptOpCode.field_734.execute = (arg0?: ClientScriptState): void => {};

// 783 obf: bootstrap.bfl._qzn._bbq
ClientScriptOpCode.field_735.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 1, '');
};

// 783 obf: bootstrap.bfl._qzp._bbq
ClientScriptOpCode.field_736.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 2, '');
};

// 783 obf: bootstrap.bfl._qzr._bbq
ClientScriptOpCode.field_737.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 3, '');
};

// 783 obf: bootstrap.bfl._qzs._bbq
ClientScriptOpCode.field_738.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 4, '');
};

// 783 obf: bootstrap.bfl._qzt._bbq
ClientScriptOpCode.field_739.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 5, '');
};

// 783 obf: bootstrap.bfl._qzv._bbq
ClientScriptOpCode.field_740.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 6, '');
};

// 783 obf: bootstrap.bfl._qzw._bbq
ClientScriptOpCode.field_741.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 7, '');
};

// 783 obf: bootstrap.bfl._qzx._bbq
ClientScriptOpCode.field_742.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 8, '');
};

// 783 obf: bootstrap.bfl._qzy._bbq
ClientScriptOpCode.field_743.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 9, '');
};

// 783 obf: bootstrap.bfl._raa._bbq
ClientScriptOpCode.field_744.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5996.ifbuttonx(var4, (var1 * Math.pow(2, 16)) | var2, var3, 10, '');
};

// 783 obf: bootstrap.bfl._scm._bbq
ClientScriptOpCode._if_debug_getcomcount.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5998.method_2439(var1, false);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var2 as typeof var2 & { method_2528: () => { length: number } }).method_2528().length;
};

// 783 obf: bootstrap.bfl._scn._bbq
ClientScriptOpCode._if_debug_getcomname.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5998.method_2439(var1, false);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    const var4 = (var3 as typeof var3 & { method_2528: () => { method_201: () => unknown }[] }).method_2528()[var2].method_201();
    if (var4 === undefined) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = var4 as string;
    }
};

// 783 obf: bootstrap.bfl._sco._bbq
ClientScriptOpCode._if_debug_getservertriggers.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 2;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = field_5998.method_2439(var1, false);
    if (var3 === null) {
        arg0.field_823 += 2;
        return true;
    }
    arg0.field_822[arg0.field_823++] = (var3 as typeof var3 & { method_2528: () => { method_202: () => number }[] })
        .method_2528()
        [var2].method_202();
};

// 783 obf: bootstrap.bfl._sci._bbq
ClientScriptOpCode._if_debug_getopenifcount.execute = (arg0: ClientScriptState): void => {
    let var1 = (field_5999.method_3435() as { length: number }).length;
    if (field_5999.method_3434() !== -1) {
        var1++;
    }
    arg0.field_822[arg0.field_823++] = var1;
};

// 783 obf: bootstrap.bfl._scj._bbq
ClientScriptOpCode._if_debug_getopenifid.execute = (arg0: ClientScriptState) => {
    let var1: string;

    let var2 = arg0.field_822[--arg0.field_823];
    if (field_5999.method_3434() !== -1) {
        if (var2 === 0) {
            arg0.field_822[arg0.field_823++] = field_5996.method_3434();
            return;
        }
        var2--;
    }
    const var3 = field_5999.method_3435();
    let var4: typeof var1;
    for (var1 in var3 as Record<string, unknown>) {
        var4 = var1;
    }
    arg0.field_822[arg0.field_823++] = (var4! as string & { getInterfaceID: () => number }).getInterfaceID();
};

// 783 obf: bootstrap.bfl._scl._bbq
ClientScriptOpCode._if_debug_getname.execute = (arg0: ClientScriptState) => {
    const var1 = arg0.field_822[--arg0.field_823];
    const var2 = field_5998.method_2439(var1, false);
    if (var2 === null) {
        arg0.field_823++;
        return true;
    }
    const var3 = (var2 as typeof var2 & { getBaseComponent: (arg0: number) => { method_201: () => unknown } })
        .getBaseComponent(0)
        .method_201();
    if (var3 === undefined) {
        arg0.field_824[arg0.field_825++] = '';
    } else {
        arg0.field_824[arg0.field_825++] = (var3 as typeof var3 & { substring: (arg0: number, arg1: unknown) => string }).substring(
            0,
            (var3 as typeof var3 & { indexOf: (arg0: string) => unknown }).indexOf(':')
        );
    }
};

// 783 obf: bootstrap.bfl._rac._bbq
ClientScriptOpCode._if_debug_target.execute = (arg0: ClientScriptState) => {
    arg0.field_823 -= 3;
    const var1 = arg0.field_822[arg0.field_823];
    const var2 = arg0.field_822[arg0.field_823 + 1];
    const var3 = arg0.field_822[arg0.field_823 + 2];
    const var4 = field_5998.method_2523((var1 * Math.pow(2, 16)) | var2, var3);
    if (var4 === null) {
        arg0.field_823 += 3;
        return true;
    }
    field_5999.method_2747();
    field_5999.method_2748(var4);
};

// 783 obf: bootstrap.cb.t
const method_4771 = (
    arg0: { method_271: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_271(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2808(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgs._bbq
ClientScriptOpCode._if_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4771) => boolean) & typeof method_4709)(arg0, method_4771);

// 783 obf: bootstrap.bfl._pzv._bbq
ClientScriptOpCode._cc_setgraphic.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4771) => boolean) & typeof method_4708)(arg0, method_4771);

// 783 obf: bootstrap.cb.a8
const method_4772 = (
    arg0: { method_2888: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_2888();
};

// 783 obf: bootstrap.bfl._rew._bbq
ClientScriptOpCode._if_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4772) => boolean) & typeof method_4709)(arg0, method_4772);

// 783 obf: bootstrap.bfl._rcv._bbq
ClientScriptOpCode._cc_getgraphic.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4772) => boolean) & typeof method_4708)(arg0, method_4772);

// 783 obf: bootstrap.cb.aV
const method_4773 = (arg0: { method_2985: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_2985(var1);
};

// 783 obf: bootstrap.bfl._qho._bbq
ClientScriptOpCode._if_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4773) => boolean) & typeof method_4709)(arg0, method_4773);

// 783 obf: bootstrap.bfl._qao._bbq
ClientScriptOpCode._cc_setgraphicshadow.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4773) => boolean) & typeof method_4708)(arg0, method_4773);

// 783 obf: bootstrap.cb.bv
const method_4774 = (arg0: { method_2979: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_2979(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qgt._bbq
ClientScriptOpCode._if_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4774) => boolean) & typeof method_4709)(arg0, method_4774);

// 783 obf: bootstrap.bfl._pzx._bbq
ClientScriptOpCode._cc_set2dangle.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4774) => boolean) & typeof method_4708)(arg0, method_4774);

// 783 obf: bootstrap.cb.aK
const method_4775 = (
    arg0: { method_2978: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_2978();
};

// 783 obf: bootstrap.bfl._rey._bbq
ClientScriptOpCode._if_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4775) => boolean) & typeof method_4709)(arg0, method_4775);

// 783 obf: bootstrap.bfl._rcy._bbq
ClientScriptOpCode._cc_get2dangle.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4775) => boolean) & typeof method_4708)(arg0, method_4775);

// 783 obf: bootstrap.cb.i
const method_4776 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_2824(ComponentModelType.field_76);
    arg0.method_2823(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgx._bbq
ClientScriptOpCode._if_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4776) => boolean) & typeof method_4709)(arg0, method_4776);

// 783 obf: bootstrap.bfl._pzz._bbq
ClientScriptOpCode._cc_setmodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4776) => boolean) & typeof method_4708)(arg0, method_4776);

// 783 obf: bootstrap.cb.av
const method_4777 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_1135() === 1 ? arg0.method_3202() : -1;
};

// 783 obf: bootstrap.bfl._rez._bbq
ClientScriptOpCode._if_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4777) => boolean) & typeof method_4709)(arg0, method_4777);

// 783 obf: bootstrap.bfl._rcz._bbq
ClientScriptOpCode._cc_getmodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4777) => boolean) & typeof method_4708)(arg0, method_4777);

// 783 obf: bootstrap.cb.X
const method_4778 = (
    arg0: {
        // 783 obf: bootstrap._mff
        method_3366: () => number;
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_3366();
};

// 783 obf: bootstrap.bfl._rfb._bbq
ClientScriptOpCode._if_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4778) => boolean) & typeof method_4709)(arg0, method_4778);

// 783 obf: bootstrap.bfl._rdb._bbq
ClientScriptOpCode._cc_getfontgraphic.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4778) => boolean) & typeof method_4708)(arg0, method_4778);

// 783 obf: bootstrap.cb.J
const method_4779 = (
    arg0: { method_3010: () => unknown; method_3011: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
) => {
    const var1 = arg0.method_3010();
    const var2 = arg0.method_3011();
    if (var1 === null || var2 === null) {
        return true;
    }
    arg2.field_822[arg2.field_823++] = var1;
    arg2.field_822[arg2.field_823++] = var2;
};

// 783 obf: bootstrap.bfl._rdc._bbq
ClientScriptOpCode._cc_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4779) => boolean) & typeof method_4708)(arg0, method_4779);

// 783 obf: bootstrap.bfl._rfc._bbq
ClientScriptOpCode._if_getgraphicdimensions.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4779) => boolean) & typeof method_4709)(arg0, method_4779);

// 783 obf: bootstrap.cb.I
const method_4780 = (arg0: { method_2987: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2987(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qhq._bbq
ClientScriptOpCode._if_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4780) => boolean) & typeof method_4709)(arg0, method_4780);

// 783 obf: bootstrap.bfl._qap._bbq
ClientScriptOpCode._cc_setvflip.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4780) => boolean) & typeof method_4708)(arg0, method_4780);

// 783 obf: bootstrap.cb.bc
const method_4781 = (arg0: { method_2989: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2989(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qhs._bbq
ClientScriptOpCode._if_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4781) => boolean) & typeof method_4709)(arg0, method_4781);

// 783 obf: bootstrap.bfl._qar._bbq
ClientScriptOpCode._cc_sethflip.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4781) => boolean) & typeof method_4708)(arg0, method_4781);

// 783 obf: bootstrap.cb.a1
const method_4782 = (arg0: { method_2981: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2981(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qgv._bbq
ClientScriptOpCode._if_settiling.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4782) => boolean) & typeof method_4709)(arg0, method_4782);

// 783 obf: bootstrap.bfl._pzy._bbq
ClientScriptOpCode._cc_settiling.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4782) => boolean) & typeof method_4708)(arg0, method_4782);

// 783 obf: bootstrap.cb.H
const method_4783 = (
    arg0: { method_2840: (arg0: boolean) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2840(arg2.field_822[--arg2.field_823] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2821(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qhl._bbq
ClientScriptOpCode._if_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4783) => boolean) & typeof method_4709)(arg0, method_4783);

// 783 obf: bootstrap.bfl._qam._bbq
ClientScriptOpCode._cc_settextantimacro.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4783) => boolean) & typeof method_4708)(arg0, method_4783);

// 783 obf: bootstrap.cb.aZ
const method_4784 = (arg0: { method_2982: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_2982(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qhn._bbq
ClientScriptOpCode._if_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4784) => boolean) & typeof method_4709)(arg0, method_4784);

// 783 obf: bootstrap.bfl._qan._bbq
ClientScriptOpCode._cc_setoutline.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4784) => boolean) & typeof method_4708)(arg0, method_4784);

// 783 obf: bootstrap.cb.ah
const method_4785 = (arg0: { method_2990: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_2990(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qhv._bbq
ClientScriptOpCode._if_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4785) => boolean) & typeof method_4709)(arg0, method_4785);

// 783 obf: bootstrap.bfl._qav._bbq
ClientScriptOpCode._cc_setalpha.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4785) => boolean) & typeof method_4708)(arg0, method_4785);

// 783 obf: bootstrap.cb.Z
const method_4786 = (
    arg0: { method_2841: (arg0: boolean) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg0.method_2841(arg2.field_822[--arg2.field_823] === 1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2822(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qil._bbq
ClientScriptOpCode._if_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4786) => boolean) & typeof method_4709)(arg0, method_4786);

// 783 obf: bootstrap.bfl._qbv._bbq
ClientScriptOpCode._cc_setclickmask.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4786) => boolean) & typeof method_4708)(arg0, method_4786);

// 783 obf: bootstrap.cb.bC
const method_4787 = (
    arg0: { method_268: (arg0: unknown) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_824[--arg2.field_825];
    arg0.method_268(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2805(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qhg._bbq
ClientScriptOpCode._if_settext.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4787) => boolean) & typeof method_4709)(arg0, method_4787);

// 783 obf: bootstrap.bfl._qag._bbq
ClientScriptOpCode._cc_settext.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4787) => boolean) & typeof method_4708)(arg0, method_4787);

// 783 obf: bootstrap.cb.o
const method_4788 = (arg0: { method_269: () => unknown }, arg1: unknown, arg2: class_13): void => {
    arg2.field_824[arg2.field_825++] = arg0.method_269();
};

// 783 obf: bootstrap.bfl._ree._bbq
ClientScriptOpCode._if_gettext.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4788) => boolean) & typeof method_4709)(arg0, method_4788);

// 783 obf: bootstrap.bfl._rcf._bbq
ClientScriptOpCode._cc_gettext.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4788) => boolean) & typeof method_4708)(arg0, method_4788);

// 783 obf: bootstrap.cb.a2
const method_4789 = (
    arg0: { method_2835: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg0.method_2835(arg2.field_822[--arg2.field_823]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2816(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qhh._bbq
ClientScriptOpCode._if_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4789) => boolean) & typeof method_4709)(arg0, method_4789);

// 783 obf: bootstrap.bfl._qai._bbq
ClientScriptOpCode._cc_settextfont.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4789) => boolean) & typeof method_4708)(arg0, method_4789);

// 783 obf: bootstrap.cb.aE
const method_4790 = (
    arg0: {
        // 783 obf: bootstrap._mff
        method_3366: () => number;
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_3366();
};

// 783 obf: bootstrap.bfl._rfe._bbq
ClientScriptOpCode.field_756.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4790) => boolean) & typeof method_4709)(arg0, method_4790);

// 783 obf: bootstrap.bfl._rdd._bbq
ClientScriptOpCode.field_753.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4790) => boolean) & typeof method_4708)(arg0, method_4790);

// 783 obf: bootstrap.cb.aT
const method_4791 = (
    arg0: { method_3371: (arg0: number) => void; method_3373: (arg0: number) => void; method_3369: (arg0: number) => void },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 3;
    arg0.method_3371(arg2.field_822[arg2.field_823]);
    arg0.method_3373(arg2.field_822[arg2.field_823 + 1]);
    arg0.method_3369(arg2.field_822[arg2.field_823 + 2]);
};

// 783 obf: bootstrap.bfl._qhj._bbq
ClientScriptOpCode._if_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4791) => boolean) & typeof method_4709)(arg0, method_4791);

// 783 obf: bootstrap.bfl._qak._bbq
ClientScriptOpCode._cc_settextalign.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4791) => boolean) & typeof method_4708)(arg0, method_4791);

// 783 obf: bootstrap.cb.y
const method_4792 = (arg0: { method_3375: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3375(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qhk._bbq
ClientScriptOpCode._if_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4792) => boolean) & typeof method_4709)(arg0, method_4792);

// 783 obf: bootstrap.bfl._qal._bbq
ClientScriptOpCode._cc_settextshadow.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4792) => boolean) & typeof method_4708)(arg0, method_4792);

// 783 obf: bootstrap.cb.aa
const method_4793 = (
    arg0: { method_3366: () => number; method_269: () => string; getCurrentWidth: () => number; method_3368: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823];
    const var3 = arg0.method_3366();
    const var4 = field_6001.method_1144(var3);
    if (var4 === null) {
        arg2.field_823 += 2;
        return true;
    }
    const var5 = (
        FontRenderer.method_793 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: typeof var4,
            arg4: number,
            arg5: number,
            arg6: { field_970: { method_783: () => unknown; method_784: () => unknown }; width: number; height: number }[]
        ) => number) &
            typeof FontRenderer.method_793
    )(
        arg0.method_269(),
        arg0.getCurrentWidth(),
        arg0.method_3368(),
        var4,
        var2,
        var1,
        (
            HardCodedSprites.field_2635 as {
                field_2636: unknown;
                field_2637: unknown;
                field_2638: unknown;
                field_2639: unknown;
                field_2640: unknown;
                field_2641: unknown;
                otherLevel: unknown;
                method_600: unknown;
                field_2642: unknown;
                field_2643: unknown;
                field_2644: unknown;
                field_2645: unknown;
                field_2646: unknown;
                field_2647: unknown;
            } & { modicon: { field_970: { method_783: () => unknown; method_784: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_822[arg2.field_823++] = var5;
};

// 783 obf: bootstrap.bfl._rft._bbq
ClientScriptOpCode._if_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4793) => boolean) & typeof method_4709)(arg0, method_4793);

// 783 obf: bootstrap.bfl._rdo._bbq
ClientScriptOpCode._cc_getcharindexatpos.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4793) => boolean) & typeof method_4708)(arg0, method_4793);

// 783 obf: bootstrap.cb.bD
const method_4794 = (
    arg0: { method_3366: () => number; method_269: () => string; getCurrentWidth: () => number; method_3368: () => number },
    arg1: unknown,
    arg2: ClientScriptState
) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg0.method_3366();
    const var3 = field_6001.method_1144(var2);
    if (var3 === null) {
        arg2.field_823++;
        return true;
    }
    const var4 = (
        FontRenderer.method_792 as ((
            arg0: string,
            arg1: unknown,
            arg2: number,
            arg3: { method_772: () => { method_773: () => unknown; method_778: () => unknown } },
            arg4: number,
            arg5: { field_970: { method_783: () => unknown; method_784: () => unknown }; width: number; height: number }[]
        ) => number[] | undefined) &
            typeof FontRenderer.method_792
    )(
        arg0.method_269(),
        arg0.getCurrentWidth(),
        arg0.method_3368(),
        var3 as { method_772: () => { method_773: () => unknown; method_778: () => unknown } },
        var1,
        (
            HardCodedSprites.field_2635 as {
                field_2636: unknown;
                field_2637: unknown;
                field_2638: unknown;
                field_2639: unknown;
                field_2640: unknown;
                field_2641: unknown;
                otherLevel: unknown;
                method_600: unknown;
                field_2642: unknown;
                field_2643: unknown;
                field_2644: unknown;
                field_2645: unknown;
                field_2646: unknown;
                field_2647: unknown;
            } & { modicon: { field_970: { method_783: () => unknown; method_784: () => unknown }; width: number; height: number }[] }
        ).modicon
    );
    arg2.field_822[arg2.field_823++] = var4![0];
    arg2.field_822[arg2.field_823++] = var4![1];
};

// 783 obf: bootstrap.bfl._rfu._bbq
ClientScriptOpCode._if_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4794) => boolean) & typeof method_4709)(arg0, method_4794);

// 783 obf: bootstrap.bfl._rdp._bbq
ClientScriptOpCode._cc_getcharposatindex.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4794) => boolean) & typeof method_4708)(arg0, method_4794);

// 783 obf: bootstrap.cb.aq
const method_4795 = (arg0: { method_3420: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3420(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qgo._bbq
ClientScriptOpCode._if_setfill.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4795) => boolean) & typeof method_4709)(arg0, method_4795);

// 783 obf: bootstrap.bfl._pzq._bbq
ClientScriptOpCode._cc_setfill.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4795) => boolean) & typeof method_4708)(arg0, method_4795);

// 783 obf: bootstrap.cb.aD
const method_4796 = (arg0: { method_3425: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_3425(var1 === 1);
};

// 783 obf: bootstrap.bfl._qhy._bbq
ClientScriptOpCode._if_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4796) => boolean) & typeof method_4709)(arg0, method_4796);

// 783 obf: bootstrap.bfl._qbc._bbq
ClientScriptOpCode._cc_setlinedirection.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4796) => boolean) & typeof method_4708)(arg0, method_4796);

// 783 obf: bootstrap.cb.aS
const method_4797 = (arg0: { method_3423: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_3423(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qgq._bbq
ClientScriptOpCode._if_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4797) => boolean) & typeof method_4709)(arg0, method_4797);

// 783 obf: bootstrap.bfl._pzt._bbq
ClientScriptOpCode._cc_setlinewid.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4797) => boolean) & typeof method_4708)(arg0, method_4797);

// 783 obf: bootstrap.cb.Q
const method_4798 = (arg0: { method_3377: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_3377(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qia._bbq
ClientScriptOpCode._if_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4798) => boolean) & typeof method_4709)(arg0, method_4798);

// 783 obf: bootstrap.bfl._qbf._bbq
ClientScriptOpCode._cc_setmaxlines.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4798) => boolean) & typeof method_4708)(arg0, method_4798);

// 783 obf: bootstrap.cb.bt
const method_4799 = (
    arg0: { setsetAspectRatioWidth: (arg0: unknown) => void; setsetAspectRatioHeight: (arg0: unknown) => void; method_199: () => number },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 2;
    arg0.setsetAspectRatioWidth(arg2.field_822[arg2.field_823]);
    arg0.setsetAspectRatioHeight(arg2.field_822[arg2.field_823 + 1]);
    field_5999.method_3431(arg0, arg1);
    if (arg0.method_199() === ComponentType.field_72) {
        field_5999.method_3432(arg0, arg1, false);
    }
};

// 783 obf: bootstrap.bfl._qgj._bbq
ClientScriptOpCode.field_692.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4799) => boolean) & typeof method_4709)(arg0, method_4799);

// 783 obf: bootstrap.bfl._pzl._bbq
ClientScriptOpCode.field_675.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4799) => boolean) & typeof method_4708)(arg0, method_4799);

// 783 obf: bootstrap.cb.ax
const method_4800 = (arg0: { method_3205: () => unknown[] }, arg1: unknown, arg2: class_13): void => {
    arg2.field_823 -= 2;
    const var1 = arg0.method_3205();
    var1[0] = arg2.field_822[arg2.field_823];
    var1[1] = arg2.field_822[arg2.field_823 + 1];
};

// 783 obf: bootstrap.bfl._qhz._bbq
ClientScriptOpCode._if_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4800) => boolean) & typeof method_4709)(arg0, method_4800);

// 783 obf: bootstrap.bfl._qbe._bbq
ClientScriptOpCode._cc_setmodelorigin.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4800) => boolean) & typeof method_4708)(arg0, method_4800);

// 783 obf: bootstrap.cb.a9
const method_4801 = (arg0: { method_3211: (arg0: boolean) => void }, arg1: unknown, arg2: ClientScriptState): void => {
    arg0.method_3211(arg2.field_822[--arg2.field_823] === 1);
};

// 783 obf: bootstrap.bfl._qhd._bbq
ClientScriptOpCode._if_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4801) => boolean) & typeof method_4709)(arg0, method_4801);

// 783 obf: bootstrap.bfl._qae._bbq
ClientScriptOpCode._cc_setmodelorthog.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4801) => boolean) & typeof method_4708)(arg0, method_4801);

// 783 obf: bootstrap.cb.C
const method_4802 = (
    arg0: {
        method_3214: (arg0: number) => void;
        method_3216: (arg0: number) => void;
        method_3218: (arg0: number) => void;
        method_3220: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 4;
    arg0.method_3214(arg2.field_822[arg2.field_823]);
    arg0.method_3216(arg2.field_822[arg2.field_823 + 1]);
    arg0.method_3218(arg2.field_822[arg2.field_823 + 2]);
    arg0.method_3220(arg2.field_822[arg2.field_823 + 3]);
};

// 783 obf: bootstrap.bfl._qhe._bbq
ClientScriptOpCode._if_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4802) => boolean) & typeof method_4709)(arg0, method_4802);

// 783 obf: bootstrap.bfl._qaf._bbq
ClientScriptOpCode._cc_setmodeltint.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4802) => boolean) & typeof method_4708)(arg0, method_4802);

// 783 obf: bootstrap.cb.a
const method_4803 = (
    arg0: { method_2829: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg0.method_2829(arg2.field_822[--arg2.field_823]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2812(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qhw._bbq
ClientScriptOpCode._if_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4803) => boolean) & typeof method_4709)(arg0, method_4803);

// 783 obf: bootstrap.bfl._qba._bbq
ClientScriptOpCode._cc_setmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4803) => boolean) & typeof method_4708)(arg0, method_4803);

// 783 obf: bootstrap.cb.W
const method_4804 = (
    arg0: { method_2827: (arg0: number) => void; getStaticID: () => number; method_196: () => number },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    const var1 = arg2.field_822[--arg2.field_823];
    arg0.method_2827(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2811(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qhb._bbq
ClientScriptOpCode._if_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4804) => boolean) & typeof method_4709)(arg0, method_4804);

// 783 obf: bootstrap.bfl._qac._bbq
ClientScriptOpCode._cc_setmodelanim.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4804) => boolean) & typeof method_4708)(arg0, method_4804);

// 783 obf: bootstrap.cb.au
const method_4805 = (
    arg0: {
        method_2997: (arg0: unknown) => void;
        method_3002: (arg0: number) => void;
        method_3004: (arg0: number) => void;
        method_3006: (arg0: number) => void;
    },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 4;
    arg0.method_2997(arg2.field_822[arg2.field_823]);
    arg0.method_3002(arg2.field_822[arg2.field_823 + 1]);
    arg0.method_3004(arg2.field_822[arg2.field_823 + 2]);
    arg0.method_3006(arg2.field_822[arg2.field_823 + 3]);
};

// 783 obf: bootstrap.bfl._qiv._bbq
ClientScriptOpCode.field_695.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4805) => boolean) & typeof method_4709)(arg0, method_4805);

// 783 obf: bootstrap.bfl._qcj._bbq
ClientScriptOpCode.field_678.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4805) => boolean) & typeof method_4708)(arg0, method_4805);

// 783 obf: bootstrap.cb.k
const method_4806 = (
    arg0: { getSkyBoxZAngle: (arg0: unknown) => void; method_3001: (arg0: unknown) => void },
    arg1: unknown,
    arg2: class_13
): void => {
    arg2.field_823 -= 2;
    arg0.getSkyBoxZAngle(arg2.field_822[arg2.field_823]);
    arg0.method_3001(arg2.field_822[arg2.field_823 + 1]);
};

// 783 obf: bootstrap.bfl._qix._bbq
ClientScriptOpCode.field_696.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4806) => boolean) & typeof method_4709)(arg0, method_4806);

// 783 obf: bootstrap.bfl._qck._bbq
ClientScriptOpCode.field_679.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4806) => boolean) & typeof method_4708)(arg0, method_4806);

// 783 obf: bootstrap.cb.v
const method_4807 = (
    arg0: {
        // 783 obf: bootstrap._hps
        field_3680: number;
        // 783 obf: bootstrap._hpu
        field_3681: number;

        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._jtc
        method_2995: (arg0: boolean) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2: ClientScriptState
): void => {
    arg2.field_823 -= 4;
    arg0.field_3680 = arg2.field_822[arg2.field_823];
    arg0.field_3681 = arg2.field_822[arg2.field_823 + 1];
    if (arg2.field_822[arg2.field_823 + 2] === 1) {
        arg0.method_2824(9);
    } else {
        arg0.method_2824(ComponentModelType.field_3477);
    }
    const var1 = arg2.field_822[arg2.field_823 + 3] === 1;
    arg0.method_2995(var1);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qjb._bbq
ClientScriptOpCode.field_698.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4807) => boolean) & typeof method_4709)(arg0, method_4807);

// 783 obf: bootstrap.bfl._qcs._bbq
ClientScriptOpCode.field_681.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4807) => boolean) & typeof method_4708)(arg0, method_4807);

// 783 obf: bootstrap.cb.ay
const method_4808 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: unknown) => void;

        // 783 obf: bootstrap._ugv
        method_2825: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2824(ComponentModelType.field_3474);
    const var1 = field_5996.method_1744();
    if (var1 !== undefined) {
        arg0.method_2823(var1.method_2373());
    } else {
        arg0.method_2823(0);
    }
    arg0.method_2825(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qjd._bbq
ClientScriptOpCode._if_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4808) => boolean) & typeof method_4709)(arg0, method_4808);

// 783 obf: bootstrap.bfl._qct._bbq
ClientScriptOpCode._cc_setplayermodel_self.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4808) => boolean) & typeof method_4708)(arg0, method_4808);

// 783 obf: bootstrap.bfl._rjo._bbq
ClientScriptOpCode._self_player_uid.execute = (
    arg0: ClientScriptState & {
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg0.field_822[arg0.field_823++] = field_5996.method_1744().method_2373() as number;
};

// 783 obf: bootstrap.cb.P
const method_4809 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: unknown) => void;

        // 783 obf: bootstrap._ugv
        method_2825: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => unknown;
    },
    arg1: InterfaceDefinition,
    arg2?: unknown
): void => {
    arg0.method_2824(ComponentModelType.field_3473);
    const var1 = field_5996.method_1744();
    if (var1 !== undefined) {
        arg0.method_2823(var1.method_2373());
    } else {
        arg0.method_2823(0);
    }
    arg0.method_2825(0);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qiq._bbq
ClientScriptOpCode._if_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4809) => boolean) & typeof method_4709)(arg0, method_4809);

// 783 obf: bootstrap.bfl._qcd._bbq
ClientScriptOpCode._cc_setplayerhead_self.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4809) => boolean) & typeof method_4708)(arg0, method_4809);

// 783 obf: bootstrap.cb.aC
const method_4810 = (
    arg0: {
        method_2832: () => unknown[];
        method_2828: () => unknown[];
        method_2829: (arg0: number) => void;
        getStaticID: () => number;
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg2.field_823 -= 6;
    const var1 = arg0.method_2832();
    var1[0] = arg2.field_822[arg2.field_823];
    var1[1] = arg2.field_822[arg2.field_823 + 1];
    const var2 = arg0.method_2828();
    var2[0] = arg2.field_822[arg2.field_823 + 2];
    var2[1] = arg2.field_822[arg2.field_823 + 3];
    var2[2] = arg2.field_822[arg2.field_823 + 4];
    arg0.method_2829(arg2.field_822[arg2.field_823 + 5]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2812(false, arg0.method_196());
        field_6000.method_2813(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qgz._bbq
ClientScriptOpCode._if_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4810) => boolean) & typeof method_4709)(arg0, method_4810);

// 783 obf: bootstrap.bfl._qaa._bbq
ClientScriptOpCode._cc_setmodelangle.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4810) => boolean) & typeof method_4708)(arg0, method_4810);

// 783 obf: bootstrap.cb.E
const method_4811 = (
    arg0: { method_2831: () => unknown },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    arg2.field_822[arg2.field_823++] = arg0.method_2831();
};

// 783 obf: bootstrap.bfl._rej._bbq
ClientScriptOpCode._if_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4811) => boolean) & typeof method_4709)(arg0, method_4811);

// 783 obf: bootstrap.bfl._rcl._bbq
ClientScriptOpCode._cc_getmodelzoom.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4811) => boolean) & typeof method_4708)(arg0, method_4811);

// 783 obf: bootstrap.cb.aB
const method_4812 = (
    arg0: {
        // 783 obf: bootstrap._ugz
        method_2828: () => unknown[];
    },
    arg1: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2828();
    arg1.field_822[arg1.field_823++] = var1[arg2];
};

// 783 obf: bootstrap.cb.f
const method_4813 = (
    arg0: {
        // 783 obf: bootstrap._ugz
        method_2828: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    method_4812(arg0, arg2, 0);
};

// 783 obf: bootstrap.bfl._rek._bbq
ClientScriptOpCode._if_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4813) => boolean) & typeof method_4709)(arg0, method_4813);

// 783 obf: bootstrap.bfl._rcn._bbq
ClientScriptOpCode._cc_getmodelangle_x.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4813) => boolean) & typeof method_4708)(arg0, method_4813);

// 783 obf: bootstrap.cb.d
const method_4814 = (
    arg0: {
        // 783 obf: bootstrap._ugz
        method_2828: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    method_4812(arg0, arg2, 1);
};

// 783 obf: bootstrap.bfl._ren._bbq
ClientScriptOpCode._if_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4814) => boolean) & typeof method_4709)(arg0, method_4814);

// 783 obf: bootstrap.bfl._rcq._bbq
ClientScriptOpCode._cc_getmodelangle_y.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4814) => boolean) & typeof method_4708)(arg0, method_4814);

// 783 obf: bootstrap.cb.c
const method_4815 = (
    arg0: {
        // 783 obf: bootstrap._ugz
        method_2828: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    method_4812(arg0, arg2, 2);
};

// 783 obf: bootstrap.bfl._rem._bbq
ClientScriptOpCode._if_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4815) => boolean) & typeof method_4709)(arg0, method_4815);

// 783 obf: bootstrap.bfl._rcp._bbq
ClientScriptOpCode._cc_getmodelangle_z.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4815) => boolean) & typeof method_4708)(arg0, method_4815);

// 783 obf: bootstrap.cb.K
const method_4816 = (
    arg0: {
        // 783 obf: bootstrap._uio
        method_2832: () => unknown[];
    },
    arg1: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    },
    arg2: number
): void => {
    const var1 = arg0.method_2832();
    arg1.field_822[arg1.field_823++] = var1[arg2];
};

// 783 obf: bootstrap.cb.ao
const method_4817 = (
    arg0: {
        // 783 obf: bootstrap._uio
        method_2832: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    method_4816(arg0, arg2, 0);
};

// 783 obf: bootstrap.bfl._rer._bbq
ClientScriptOpCode._if_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4817) => boolean) & typeof method_4709)(arg0, method_4817);

// 783 obf: bootstrap.bfl._rct._bbq
ClientScriptOpCode._cc_getmodelxof.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4817) => boolean) & typeof method_4708)(arg0, method_4817);

// 783 obf: bootstrap.cb.ae
const method_4818 = (
    arg0: {
        // 783 obf: bootstrap._uio
        method_2832: () => unknown[];
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._tk
        field_823: number;
        // 783 obf: bootstrap._uss
        field_822: unknown[];
    }
): void => {
    method_4816(arg0, arg2, 1);
};

// 783 obf: bootstrap.bfl._reu._bbq
ClientScriptOpCode._if_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4818) => boolean) & typeof method_4709)(arg0, method_4818);

// 783 obf: bootstrap.bfl._rcu._bbq
ClientScriptOpCode._cc_getmodelyof.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4818) => boolean) & typeof method_4708)(arg0, method_4818);

// 783 obf: bootstrap.cb.a3
const method_4819 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823] - 1;
    if (arg0.method_1135() !== ComponentModelType.field_3475) {
        throw new Error('1145 ');
    }
    const var3 = field_5997.method_2019(Js5ConfigGroup_.field_1125.field_634, arg0.method_3202());
    if (var3 === null) {
        arg2.field_823 += 2;
        return true;
    }
    let var4 = arg0.method_3222();
    if (var4 === undefined) {
        var4 = (
            class_138 as ((arg0: unknown) => {
                method_198: () => unknown;
                method_3428: (arg0: unknown) => void;
                method_1779: () => undefined;
                method_1780: () => undefined;
                method_1781: () => undefined;
                method_1782: () => undefined;
                method_1783: () => undefined;
                method_1784: () => undefined;
            }) &
                typeof class_138
        )({
            field_1766: var3,
            field_3679: true
        });
        arg0.method_2826(var4);
    }
    (var4 as { method_3428: (arg0: number) => void }).method_3428((class_138.method_3426() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_1788: () => { length: number } }).method_1788().length) {
        throw new Error('1146 ' + var2);
    }
    (var4 as { method_1779: () => number[] }).method_1779()[var2] = var1;
};

// 783 obf: bootstrap.bfl._qmg._bbq
ClientScriptOpCode._if_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4819) => boolean) & typeof method_4709)(arg0, method_4819);

// 783 obf: bootstrap.bfl._qmi._bbq
ClientScriptOpCode._cc_npc_setcustombodymodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4819) => boolean) & typeof method_4708)(arg0, method_4819);

// 783 obf: bootstrap.cb.D
const method_4820 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823] - 1;
    if (arg0.method_1135() !== ComponentModelType.field_3472) {
        throw new Error('1147 ');
    }
    const var3 = field_5997.method_2019(Js5ConfigGroup_.field_1125.field_634, arg0.method_3202());
    if (var3 === null) {
        arg2.field_823 += 2;
        return true;
    }
    let var4 = arg0.method_3222();
    if (var4 === undefined) {
        var4 = (
            class_138 as ((arg0: unknown) => {
                method_198: () => unknown;
                method_3428: (arg0: unknown) => void;
                method_1779: () => undefined;
                method_1780: () => undefined;
                method_1781: () => undefined;
                method_1782: () => undefined;
                method_1783: () => undefined;
                method_1784: () => undefined;
            }) &
                typeof class_138
        )({
            field_1766: var3,
            field_3679: false
        });
        arg0.method_2826(var4);
    }
    (var4 as { method_3428: (arg0: number) => void }).method_3428((class_138.method_3427() * Math.pow(2, 32)) | 0xffffffff);
    if (var2 < 0 || var2 >= (var3 as typeof var3 & { method_1854: () => { length: number } }).method_1854().length) {
        throw new Error('1148 ' + var2);
    }
    (var4 as { method_1779: () => number[] }).method_1779()[var2] = var1;
};

// 783 obf: bootstrap.bfl._qmj._bbq
ClientScriptOpCode._if_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4820) => boolean) & typeof method_4709)(arg0, method_4820);

// 783 obf: bootstrap.bfl._qmk._bbq
ClientScriptOpCode._cc_npc_setcustomheadmodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4820) => boolean) & typeof method_4708)(arg0, method_4820);

// 783 obf: bootstrap.cb.aX
const method_4821 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823] - 1;
    let var3 = var2;
    const var4 = arg0.method_1135();
    if (var4 !== ComponentModelType.field_3475 && var4 !== ComponentModelType.field_3472) {
        throw new Error('1149 ');
    }
    const var5 = field_5997.method_2019(Js5ConfigGroup_.field_1125.field_634, arg0.method_3202());
    if (var5 === null) {
        arg2.field_823 += 2;
        return true;
    }
    let var6 = arg0.method_3222();
    if (var6 === undefined) {
        var6 = (
            class_138 as ((arg0: unknown) => {
                method_198: () => unknown;
                method_3428: (arg0: unknown) => void;
                method_1779: () => undefined;
                method_1780: () => undefined;
                method_1781: () => undefined;
                method_1782: () => undefined;
                method_1783: () => undefined;
                method_1784: () => undefined;
            }) &
                typeof class_138
        )({
            field_1766: var5,
            field_3679: var4 === ComponentModelType.field_3475
        });
        arg0.method_2826(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3475) {
        var7 = class_138.method_3426();
    } else {
        var7 = class_138.method_3427();
    }
    (var6 as { method_3428: (arg0: number) => void }).method_3428((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_1856: () => unknown }).method_1856();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1150 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1783: () => unknown }).method_1783();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1151 ' + (var2 + 1));
    }
    (var6 as { method_1783: () => number[] }).method_1783()[var3] = var1;
};

// 783 obf: bootstrap.bfl._qmm._bbq
ClientScriptOpCode._if_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4821) => boolean) & typeof method_4709)(arg0, method_4821);

// 783 obf: bootstrap.bfl._qmo._bbq
ClientScriptOpCode._cc_npc_setcustomrecol.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4821) => boolean) & typeof method_4708)(arg0, method_4821);

// 783 obf: bootstrap.cb.a0
const method_4822 = (arg0: IfModel, arg1: unknown, arg2: ClientScriptState) => {
    const var1 = arg2.field_822[--arg2.field_823];
    const var2 = arg2.field_822[--arg2.field_823] - 1;
    let var3 = var2;
    const var4 = arg0.method_1135();
    if (var4 !== ComponentModelType.field_3475 && var4 !== ComponentModelType.field_3472) {
        throw new Error('1152 ');
    }
    const var5 = field_5997.method_2019(Js5ConfigGroup_.field_1125.field_634, arg0.method_3202());
    if (var5 === null) {
        arg2.field_823 += 2;
        return true;
    }
    let var6 = arg0.method_3222();
    if (var6 === undefined) {
        var6 = (
            class_138 as ((arg0: unknown) => {
                method_198: () => unknown;
                method_3428: (arg0: unknown) => void;
                method_1779: () => undefined;
                method_1780: () => undefined;
                method_1781: () => undefined;
                method_1782: () => undefined;
                method_1783: () => undefined;
                method_1784: () => undefined;
            }) &
                typeof class_138
        )({
            field_1766: var5,
            field_3679: var4 === ComponentModelType.field_3475
        });
        arg0.method_2826(var6);
    }
    let var7: number;
    if (var4 === ComponentModelType.field_3475) {
        var7 = class_138.method_3426();
    } else {
        var7 = class_138.method_3427();
    }
    (var6 as { method_3428: (arg0: number) => void }).method_3428((var7 * Math.pow(2, 32)) | 0xffffffff);
    const var8 = (var5 as typeof var5 & { method_1857: () => unknown }).method_1857();
    if (var8 !== null) {
        if (var2 < 0 || var2 >= (var8 as typeof var8 & { length: number }).length) {
            throw new Error('1153 ' + (var2 + 1));
        } else {
            var3 = (var8 as typeof var8 & number[])[var2];
        }
    }
    const var9 = (var5 as typeof var5 & { method_1784: () => unknown }).method_1784();
    if (var9 === null || var3 < 0 || var3 >= (var9 as typeof var9 & { length: number }).length) {
        throw new Error('1154 ' + (var2 + 1));
    }
    (var6 as { method_1784: () => number[] }).method_1784()[var3] = var1;
};

// 783 obf: bootstrap.bfl._qmq._bbq
ClientScriptOpCode._if_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4822) => boolean) & typeof method_4709)(arg0, method_4822);

// 783 obf: bootstrap.bfl._qms._bbq
ClientScriptOpCode._cc_npc_setcustomretex.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4822) => boolean) & typeof method_4708)(arg0, method_4822);

// 783 obf: bootstrap.cb.Y
const method_4823 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._uij
        method_2826: (arg0: undefined) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg0.method_2824(ComponentModelType.field_3472);
    arg0.method_2826(undefined);
    arg0.method_2823(arg2.field_822[--arg2.field_823]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qio._bbq
ClientScriptOpCode._if_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4823) => boolean) & typeof method_4709)(arg0, method_4823);

// 783 obf: bootstrap.bfl._qcb._bbq
ClientScriptOpCode._cc_setnpchead.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4823) => boolean) & typeof method_4708)(arg0, method_4823);

// 783 obf: bootstrap.cb.s
const method_4824 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._uij
        method_2826: (arg0: undefined) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg0.method_2824(ComponentModelType.field_3475);
    arg0.method_2826(undefined);
    arg0.method_2823(arg2.field_822[--arg2.field_823]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qir._bbq
ClientScriptOpCode._if_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4824) => boolean) & typeof method_4709)(arg0, method_4824);

// 783 obf: bootstrap.bfl._qcf._bbq
ClientScriptOpCode._cc_setnpcmodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4824) => boolean) & typeof method_4708)(arg0, method_4824);

// 783 obf: bootstrap.cb.aJ
const method_4825 = (
    arg0: {
        // 783 obf: bootstrap._ugq
        method_2824: (arg0: number) => void;

        // 783 obf: bootstrap._ugs
        method_2823: (arg0: number) => void;

        // 783 obf: bootstrap._hdd
        getStaticID: () => number;

        // 783 obf: bootstrap._hdc
        method_196: () => number;
    },
    arg1: InterfaceDefinition,
    arg2: class_13
): void => {
    arg0.method_2824(ComponentModelType.field_3474);
    arg0.method_2823(arg2.field_822[--arg2.field_823]);
    if (arg0.getStaticID() === -1 && !arg1.method_3436()) {
        field_6000.method_2809(false, arg0.method_196());
    }
};

// 783 obf: bootstrap.bfl._qis._bbq
ClientScriptOpCode._if_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4825) => boolean) & typeof method_4709)(arg0, method_4825);

// 783 obf: bootstrap.bfl._qcg._bbq
ClientScriptOpCode._cc_setplayermodel.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4825) => boolean) & typeof method_4708)(arg0, method_4825);

// 783 obf: bootstrap.cb.aY
const method_4826 = (arg0: { method_222: (arg0: unknown) => void }, arg1: unknown, arg2: class_13): void => {
    arg0.method_222(arg2.field_822[--arg2.field_823]);
};

// 783 obf: bootstrap.bfl._qki._bbq
ClientScriptOpCode._if_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4709 as ((arg0_2: typeof arg0, arg1: typeof method_4826) => boolean) & typeof method_4709)(arg0, method_4826);

// 783 obf: bootstrap.bfl._qec._bbq
ClientScriptOpCode._cc_setmouseovercursor.execute = (arg0: ClientScriptState) =>
    (method_4708 as ((arg0_2: typeof arg0, arg1: typeof method_4826) => boolean) & typeof method_4708)(arg0, method_4826);

// 783 obf: bootstrap.bfl._sgr._bbq
ClientScriptOpCode._if_get_gamescreen.execute = (arg0: ClientScriptState): void => {
    const var1 = field_5996.field_1694.method_1747();
    arg0.field_822[arg0.field_823++] = var1 === undefined ? -1 : var1.method_196();
};

// 783 obf: bootstrap.bfl._sgt._bbq
ClientScriptOpCode._if_set_gamescreen_enabled.execute = (arg0: ClientScriptState): void => {
    field_5996.field_1694.method_3430(arg0.field_822[--arg0.field_823] === 1);
};
