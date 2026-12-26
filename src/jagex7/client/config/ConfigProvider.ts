import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
import { CursorType } from '../../game/runetek5/config/cursortype/CursorType';
import { FloorOverlayType } from '../../game/runetek5/config/flotype/FloorOverlayType';
import { FloorUnderlayType } from '../../game/runetek5/config/flutype/FloorUnderlayType';
import { IDKType } from '../../game/runetek5/config/idktype/IDKType';
import { InvType } from '../../game/runetek5/config/invtype/InvType';
import { LightType } from '../../game/runetek5/config/lighttype/LightType';
import { LocTypeList } from '../../game/runetek5/config/loctype/LocTypeList';
import { MapElementTypeList } from '../../game/runetek5/config/meltype/MapElementTypeList';
import { NPCTypeList } from '../../game/runetek5/config/npctype/NPCTypeList';
import { ObjTypeList } from '../../game/runetek5/config/objtype/ObjTypeList';
import { ParamType } from '../../game/runetek5/config/paramtype/ParamType';
import { QuestTypeList } from '../../game/runetek5/config/questtype/QuestTypeList';
import { QuickChatPhraseTypeList } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseTypeList';
import { SeqGroupTypeList } from '../../game/runetek5/config/seqtype/SeqGroupTypeList';
import { SeqTypeList } from '../../game/runetek5/config/seqtype/SeqTypeList';
import { SkyBoxType } from '../../game/runetek5/config/skyboxtype/SkyBoxType';
import { StructType } from '../../game/runetek5/config/structtype/StructType';
import { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import { VarBitTypeList } from '../../game/runetek5/config/vartype/bit/VarBitTypeList';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { WaterType } from '../../game/runetek5/config/watertype/WaterType';
import { class_31 } from '../../unidentified/class_31';
import { class_43 } from '../../unidentified/class_43';
import { class_16 } from '../../unidentified/class_16';
import { class_73 } from '../../unidentified/class_73';
import { class_66 } from '../../unidentified/class_66';
import { class_89 } from '../../unidentified/class_89';

// 855 obf: bootstrap.bx.T
let field_6715: typeof Js5ResourceProvider;
// 855 obf: bootstrap.bx.Z
let field_6716: unknown;
// 855 obf: bootstrap.bx.ad
let field_6717: unknown;
// 855 obf: bootstrap.bx.Y
let field_6718 = false;

// 855 obf: bootstrap.bx.V
let field_6719: unknown = null;
// 855 obf: bootstrap.bx.j
let field_6720: boolean[];
// 855 obf: bootstrap.bx.d
let field_6721 = false;
// 855 obf: bootstrap.bx.K
let field_6722: unknown;
// 855 obf: bootstrap.bx.aa
let field_6723 = false;
// 855 obf: bootstrap.bx.h
const field_6724 = 0;
// 855 obf: bootstrap.bx.U
const field_6725 = 1;
// 855 obf: bootstrap.bx.t
const field_6726 = 2;
// 855 obf: bootstrap.bx.af
let field_6727 = field_6724;
// 855 obf: bootstrap.bx.y
const field_6728 = new Array<{
    list: (arg0: unknown) => unknown;
    method_457: (arg0: number) => void;
    method_456: () => void;
    method_1357: () => unknown;
}>(Js5ConfigGroup_.field_387 + 1);
// 855 obf: bootstrap.bx.m
let field_6729: unknown;
// 855 obf: bootstrap.bx.z
let field_6730: unknown;
// 855 obf: bootstrap.bx.D
let field_6731: unknown;
// 855 obf: bootstrap.bx.e
let field_6732: unknown;
// 855 obf: bootstrap.bx.E
let field_6733: unknown;
// 855 obf: bootstrap.bx.g
let field_6734: unknown;
// 855 obf: bootstrap.bx.ac
let field_6735: unknown;
// 855 obf: bootstrap.bx.A
let field_6736: unknown;
// 855 obf: bootstrap.bx.o
let field_6737: unknown;
// 855 obf: bootstrap.bx.C
let field_6738: unknown;
// 855 obf: bootstrap.bx.J
let field_6739: LocTypeList;
// 855 obf: bootstrap.bx.W
let field_6740: unknown;
// 855 obf: bootstrap.bx.B
let field_6741: unknown;
// 855 obf: bootstrap.bx.O
let field_6742: NPCTypeList;
// 855 obf: bootstrap.bx.q
let field_6743: ObjTypeList;

// 855 obf: bootstrap.bx.v
let field_6744: unknown;
// 855 obf: bootstrap.bx.ae
let field_6745: unknown;

// 855 obf: bootstrap.bx.k
let field_6746: unknown;
// 855 obf: bootstrap.bx.L
let field_6747: QuickChatPhraseTypeList;

// 855 obf: bootstrap.bx.H
let field_6748: SeqGroupTypeList;
// 855 obf: bootstrap.bx.G
let field_6749: unknown;
// 855 obf: bootstrap.bx.s
let field_6750: unknown;
// 855 obf: bootstrap.bx.b
let field_6751: unknown;
// 855 obf: bootstrap.bx.i
let field_6752: unknown;
// 855 obf: bootstrap.bx.N
let field_6753: unknown;
// 855 obf: bootstrap.bx.R
let field_6754: VarBitTypeList;

// 855 obf: bootstrap.bx.u
let field_6755: VarTypeList;

// 855 obf: bootstrap.bx.F
let field_6756: VarTypeList;
// 855 obf: bootstrap.bx.M
let field_6757: VarTypeList;

// 855 obf: bootstrap.bx.a
let field_6758: VarTypeList;
// 855 obf: bootstrap.bx.ab
let field_6759: VarTypeList;

// 855 obf: bootstrap.bx.x
let field_6760: VarTypeList;
// 855 obf: bootstrap.bx.P
// 855 obf: bootstrap.bx
export class ConfigProvider {
    private constructor() {}

    // 855 obf: bootstrap.bx._ra
    static method_2004(arg0: boolean): void {
        field_6718 = arg0;
        {
            field_6739.method_2004(field_6718);
            field_6742.method_2004(field_6718);
            field_6743.method_2004(field_6718);
        }
    }

    // 855 obf: bootstrap.bx._voj
    static method_3745(): ObjTypeList {
        return field_6743;
    }

    // 855 obf: bootstrap.bx._vok
    static method_3919(): unknown {
        return field_6745;
    }

    // 855 obf: bootstrap.bx._vom
    static method_3816(): QuickChatPhraseTypeList {
        return field_6747;
    }

    // 855 obf: bootstrap.bx._voo
    static method_3920(): VarBitTypeList {
        return field_6754;
    }

    // 855 obf: bootstrap.bx._voq
    static method_3638(): VarTypeList {
        return field_6755;
    }

    // 855 obf: bootstrap.bx._vos
    static method_3535(): VarTypeList {
        return field_6757;
    }

    // 855 obf: bootstrap.bx._mnz
    static method_3921(): VarTypeList {
        return field_6759;
    }

    // 855 obf: bootstrap.bx._moa
    static method_3922(): VarTypeList {
        return field_6760;
    }

    // 855 obf: bootstrap.bx._bg
    static method_1: (
        arg0: { method_153: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 855 obf: bootstrap.bx._enb
    static method_1317: (arg0: number, arg1: unknown) => unknown;

    // 855 obf: bootstrap.bx._vot
    static method_1999: (arg0: unknown, arg1: unknown) => unknown;

    // 855 obf: bootstrap.bx._vov
    static method_1978: (arg0: unknown) => unknown;

    // 855 obf: bootstrap.bx._pn
    static service: () => void;

    // 855 obf: bootstrap.bx._rh
    static method_456: () => void;

    // 855 obf: bootstrap.bx._qd
    static method_1357: (arg0: number) => unknown;
}

// 855 obf: bootstrap.bx._bg
Object.defineProperty(ConfigProvider, 'method_1', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: (
        arg0: typeof Js5ResourceProvider,
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ): void => {
        field_6715 = arg0;
        field_6716 = arg1;
        field_6717 = arg2;
        field_6718 = arg3;
        field_6719 = arg4;
        field_6720 = arg5;
        field_6721 = arg6;
        field_6723 = arg8;
        field_6722 = arg7;
    }
});

// 855 obf: bootstrap.bx._enb
ConfigProvider.method_1317 = (arg0: number, arg1: unknown) => {
    if (field_6727 !== field_6726) {
        return null;
    }
    if (field_6728[arg0] !== undefined) {
        return field_6728[arg0].list(arg1);
    } else {
        throw new Error('1649 ' + arg0);
    }
};

// 855 obf: bootstrap.bx._vot
ConfigProvider.method_1999 = (arg0: unknown, arg1: unknown) => {
    if (field_6727 !== field_6726) {
        return null;
    }
    if (arg0 === VarDomainType.field_1111) {
        return (field_6759.list as ((arg0: typeof arg1) => ReturnType<typeof field_6759.list>) & typeof field_6759.list)(arg1);
    } else if (arg0 === VarDomainType.field_2240) {
        return (field_6760.list as ((arg0: typeof arg1) => ReturnType<typeof field_6760.list>) & typeof field_6760.list)(arg1);
    } else if (arg0 === VarDomainType.field_1109) {
        return (field_6758.list as ((arg0: typeof arg1) => ReturnType<typeof field_6758.list>) & typeof field_6758.list)(arg1);
    } else if (arg0 === VarDomainType.field_2256) {
        return (field_6757.list as ((arg0: typeof arg1) => ReturnType<typeof field_6757.list>) & typeof field_6757.list)(arg1);
    } else if (arg0 === VarDomainType.field_2257) {
        return (field_6755.list as ((arg0: typeof arg1) => ReturnType<typeof field_6755.list>) & typeof field_6755.list)(arg1);
    } else if (arg0 === VarDomainType.field_2258) {
        return (field_6756.list as ((arg0: typeof arg1) => ReturnType<typeof field_6756.list>) & typeof field_6756.list)(arg1);
    } else {
        throw new Error('1650 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 855 obf: bootstrap.bx._vov
ConfigProvider.method_1978 = (arg0: unknown) => {
    if (field_6727 !== field_6726) {
        return null;
    }
    return field_6754.list(arg0);
};

// 855 obf: bootstrap.bx._pn
ConfigProvider.service = (): void => {
    if (field_6727 === field_6724) {
        if (field_6715.method_153(Js5Archive.field_391) && field_6715.method_153(Js5Archive.field_399) && field_6715.method_153(Js5Archive.field_400) && field_6715.method_153(Js5Archive.field_401) && field_6715.method_153(Js5Archive.field_402) && field_6715.method_153(Js5Archive.field_403) && field_6715.method_153(Js5Archive.field_404) && field_6715.method_153(Js5Archive.field_405) && field_6715.method_153(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_6715.method_153(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_6722 !== undefined) {
                if (field_6715.method_153(Js5Archive.field_407) && field_6715.method_153(Js5Archive.field_408)) {
                    field_6727 = field_6725;
                }
            } else {
                field_6727 = field_6725;
            }
        }
    } else if (field_6727 === field_6725) {
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_341.field_330]) {
            field_6744 = ConfigTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_341,
                field_3538: (options) => new ParamType(options)
            });
            field_6728[Js5ConfigGroup_.field_341.field_330] = field_6744 as {
                list: (arg0: unknown) => unknown;
                method_457: (arg0: number) => void;
                method_456: () => void;
                method_1357: () => unknown;
            };
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_338.field_330]) {
            field_6730 = new class_43({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715
            });
            field_6728[Js5ConfigGroup_.field_338.field_330] = field_6730 as {
                list: (arg0: unknown) => unknown;
                method_457: (arg0: number) => void;
                method_456: () => void;
                method_1357: () => unknown;
            };
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_334.field_330]) {
            field_6737 = ConfigTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_334,
                field_3538: (options) => new InvType(options)
            });
            field_6728[Js5ConfigGroup_.field_334.field_330] = field_6737 as {
                list: (arg0: unknown) => unknown;
                method_457: (arg0: number) => void;
                method_456: () => void;
                method_1357: () => unknown;
            };
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_340.field_330]) {
            field_6743 = new ObjTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                field_3559: field_6718,
                js5ResourceProvider: field_6715,
                field_1634: ConfigProvider
            });
            (field_6728[Js5ConfigGroup_.field_340.field_330] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_457: (arg0: number) => void;
                      method_456: () => void;
                      method_1357: () => unknown;
                  }
                | ObjTypeList) = field_6743;
        }
        if (field_6722 !== undefined) {
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_348.field_330]) {
                field_6746 = (
                    class_73 as ((arg0: {
                        field_1722: unknown;
                        field_1849: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_73) &
                        typeof class_73
                )({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715
                });
                field_6728[Js5ConfigGroup_.field_348.field_330] = field_6746 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_347.field_330]) {
                field_6747 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_1722: unknown;
                        field_1849: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_3931: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    field_3931: field_6722
                });
                (field_6728[Js5ConfigGroup_.field_347.field_330] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_457: (arg0: number) => void;
                          method_456: () => void;
                          method_1357: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_6747;
            }
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_380.field_330]) {
            field_6754 = new VarBitTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                field_1634: ConfigProvider
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_377.field_330]) {
            field_6755 = new VarTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_377,
                field_4015: VarDomainType.field_2257
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_378.field_330]) {
            field_6756 = new VarTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_378,
                field_4015: VarDomainType.field_2258
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_373.field_330]) {
            field_6757 = new VarTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_373,
                field_4015: VarDomainType.field_2256
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_372.field_330]) {
            field_6758 = new VarTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_372,
                field_4015: VarDomainType.field_1109
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_371.field_330]) {
            field_6759 = new VarTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_371,
                field_4015: VarDomainType.field_1111
            });
        }
        if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_346.field_330]) {
            field_6751 = ConfigTypeList({
                field_1722: field_6717,
                field_1849: field_6716,
                js5ResourceProvider: field_6715,
                configGroup: Js5ConfigGroup_.field_346,
                field_3538: (options) => new StructType(options),
                field_3539: Js5Archive.field_405
            });
            field_6728[Js5ConfigGroup_.field_346.field_330] = field_6751 as {
                list: (arg0: unknown) => unknown;
                method_457: (arg0: number) => void;
                method_456: () => void;
                method_1357: () => unknown;
            };
        }
        {
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_386.field_330]) {
                field_6760 = new VarTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_386,
                    field_4015: VarDomainType.field_2240
                });
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_352.field_330]) {
                field_6729 = new BASTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715
                });
                field_6728[Js5ConfigGroup_.field_352.field_330] = field_6729 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_343.field_330]) {
                field_6731 = new class_89({ js5ResourceProvider: field_6715 });
                field_6728[Js5ConfigGroup_.field_343.field_330] = field_6731 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_329.field_330]) {
                field_6732 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_329,
                    field_3538: (options) => new FloorUnderlayType(options)
                });
                field_6728[Js5ConfigGroup_.field_329.field_330] = field_6732 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_333.field_330]) {
                field_6733 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_333,
                    field_3538: (options) => new FloorOverlayType(options)
                });
                field_6728[Js5ConfigGroup_.field_333.field_330] = field_6733 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_360.field_330]) {
                field_6734 = new class_16({
                    js5ResourceProvider: field_6715,
                    field_1634: ConfigProvider,
                    field_2306: field_6719
                });
                field_6728[Js5ConfigGroup_.field_360.field_330] = field_6734 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_382.field_330]) {
                field_6735 = new class_31({ js5ResourceProvider: field_6715 });
                field_6728[Js5ConfigGroup_.field_382.field_330] = field_6735 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_351.field_330]) {
                field_6738 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_351,
                    field_3538: (options) => new LightType(options)
                });
                field_6728[Js5ConfigGroup_.field_351.field_330] = field_6738 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_332.field_330]) {
                field_6736 = ConfigTypeList<IDKType>({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_332,
                    field_3538: (options) => new IDKType(options)
                });
                field_6728[Js5ConfigGroup_.field_332.field_330] = field_6736 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_335.field_330]) {
                field_6739 = new LocTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    field_2305: field_6718,
                    js5ResourceProvider: field_6715,
                    field_1634: ConfigProvider,
                    field_2306: field_6719
                });
                (field_6728[Js5ConfigGroup_.field_335.field_330] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_457: (arg0: number) => void;
                          method_456: () => void;
                          method_1357: () => unknown;
                      }
                    | {
                          // 855 obf: bootstrap._ra
                          method_2004: (arg0: boolean) => void;
                      }) = field_6739;
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_356.field_330]) {
                field_6740 = new MapElementTypeList({
                    js5ResourceProvider: field_6715,
                    field_1634: ConfigProvider,
                    field_2306: field_6719
                });
                field_6728[Js5ConfigGroup_.field_356.field_330] = field_6740 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_354.field_330]) {
                field_6741 = new class_66({ js5ResourceProvider: field_6715 });
                field_6728[Js5ConfigGroup_.field_354.field_330] = field_6741 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_339.field_330]) {
                field_6742 = new NPCTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    field_2305: field_6718,
                    js5ResourceProvider: field_6715,
                    field_1634: ConfigProvider,
                    field_2306: field_6719
                });
                (field_6728[Js5ConfigGroup_.field_339.field_330] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_457: (arg0: number) => void;
                          method_456: () => void;
                          method_1357: () => unknown;
                      }
                    | {
                          // 855 obf: bootstrap._ra
                          method_2004: (arg0: boolean) => void;
                      }) = field_6742;
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_355.field_330]) {
                field_6745 = new QuestTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    field_1634: ConfigProvider
                });
                field_6728[Js5ConfigGroup_.field_355.field_330] = field_6745 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_385.field_330]) {
                field_6748 = new SeqGroupTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715
                });
                field_6728[Js5ConfigGroup_.field_385.field_330] = field_6748 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_342.field_330]) {
                field_6749 = new SeqTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    field_3698: field_6748
                });
                field_6728[Js5ConfigGroup_.field_342.field_330] = field_6749 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_349.field_330]) {
                field_6750 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_349,
                    field_3538: (options) => new SkyBoxType(options)
                });
                field_6728[Js5ConfigGroup_.field_349.field_330] = field_6750 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_384.field_330]) {
                field_6752 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_384,
                    field_3538: (options) => new WaterType(options)
                });
                field_6728[Js5ConfigGroup_.field_384.field_330] = field_6752 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
            if (field_6720 === undefined || field_6720[Js5ConfigGroup_.field_353.field_330]) {
                field_6753 = ConfigTypeList({
                    field_1722: field_6717,
                    field_1849: field_6716,
                    js5ResourceProvider: field_6715,
                    configGroup: Js5ConfigGroup_.field_353,
                    field_3538: (options) => new CursorType(options)
                });
                field_6728[Js5ConfigGroup_.field_353.field_330] = field_6753 as {
                    list: (arg0: unknown) => unknown;
                    method_457: (arg0: number) => void;
                    method_456: () => void;
                    method_1357: () => unknown;
                };
            }
        }
        field_6727 = field_6726;
    } else if (field_6727 === field_6726) {
        for (let var1 = 0; var1 < field_6728.length; var1++) {
            if (field_6728[var1] !== undefined) {
                field_6728[var1].method_457(2e3);
            }
        }
        if (field_6721 && !field_6743.method_3451()) {
            field_6743.method_3452();
        }
        if (field_6723 && !field_6747.method_3817()) {
            field_6747.method_3918();
        }
    }
};

// 855 obf: bootstrap.bx._rh
ConfigProvider.method_456 = (): void => {
    for (let var1 = 0; var1 < field_6728.length; var1++) {
        if (field_6728[var1] !== undefined) {
            field_6728[var1].method_456();
        }
    }
};
// 855 obf: bootstrap.bx.I
const method_5285 = ConfigProvider.method_456;

// 855 obf: bootstrap.bx._qd
ConfigProvider.method_1357 = (arg0: number) => {
    return field_6728[arg0].method_1357();
};
// 855 obf: bootstrap.bx.c
const method_5286 = ConfigProvider.method_1357;
