import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
import { CursorType } from '../../game/runetek5/config/cursortype/CursorType';
import { FloorOverlayType } from '../../game/runetek5/config/flotype/FloorOverlayType';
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
import { class_49 } from '../../unidentified/class_49';
import { class_105 } from '../../unidentified/class_105';
import { class_73 } from '../../unidentified/class_73';
import { class_67 } from '../../unidentified/class_67';
import { class_93 } from '../../unidentified/class_93';
import { class_77 } from '../../unidentified/class_77';
import { class_112 } from '../../unidentified/class_112';

// 854 obf: bootstrap.vf.V
let field_6541: typeof Js5ResourceProvider;
// 854 obf: bootstrap.vf.U
let field_6542: unknown;
// 854 obf: bootstrap.vf.W
let field_6543: unknown;
// 854 obf: bootstrap.vf.T
let field_6544 = false;

// 854 obf: bootstrap.vf.N
let field_6545: unknown = null;
// 854 obf: bootstrap.vf.k
let field_6546: boolean[];
// 854 obf: bootstrap.vf.d
let field_6547 = false;
// 854 obf: bootstrap.vf.G
let field_6548: unknown;
// 854 obf: bootstrap.vf.aa
let field_6549 = false;
// 854 obf: bootstrap.vf.h
const field_6550 = 0;
// 854 obf: bootstrap.vf.X
const field_6551 = 1;
// 854 obf: bootstrap.vf.m
const field_6552 = 2;
// 854 obf: bootstrap.vf.af
let field_6553 = field_6550;
// 854 obf: bootstrap.vf.x
const field_6554 = new Array<{
    list: (arg0: unknown) => unknown;
    method_2072: (arg0: number) => void;
    method_2071: () => void;
    method_2069: () => unknown;
}>(Js5ConfigGroup_.field_644 + 1);
// 854 obf: bootstrap.vf.o
let field_6555: unknown;
// 854 obf: bootstrap.vf.y
let field_6556: unknown;
// 854 obf: bootstrap.vf.C
let field_6557: unknown;
// 854 obf: bootstrap.vf.e
let field_6558: unknown;
// 854 obf: bootstrap.vf.D
let field_6559: unknown;
// 854 obf: bootstrap.vf.g
let field_6560: unknown;
// 854 obf: bootstrap.vf.ac
let field_6561: unknown;
// 854 obf: bootstrap.vf.z
let field_6562: unknown;
// 854 obf: bootstrap.vf.q
let field_6563: unknown;
// 854 obf: bootstrap.vf.B
let field_6564: unknown;
// 854 obf: bootstrap.vf.J
let field_6565: LocTypeList;
// 854 obf: bootstrap.vf.Y
let field_6566: unknown;
// 854 obf: bootstrap.vf.A
let field_6567: unknown;
// 854 obf: bootstrap.vf.Q
let field_6568: NPCTypeList;
// 854 obf: bootstrap.vf.r
let field_6569: ObjTypeList;

// 854 obf: bootstrap.vf.u
let field_6570: unknown;
// 854 obf: bootstrap.vf.ad
let field_6571: unknown;

// 854 obf: bootstrap.vf.n
let field_6572: unknown;
// 854 obf: bootstrap.vf.L
let field_6573: QuickChatPhraseTypeList;

// 854 obf: bootstrap.vf.I
let field_6574: SeqGroupTypeList;
// 854 obf: bootstrap.vf.H
let field_6575: unknown;
// 854 obf: bootstrap.vf.s
let field_6576: unknown;
// 854 obf: bootstrap.vf.c
let field_6577: unknown;
// 854 obf: bootstrap.vf.j
let field_6578: unknown;
// 854 obf: bootstrap.vf.P
let field_6579: unknown;
// 854 obf: bootstrap.vf.S
let field_6580: VarBitTypeList;

// 854 obf: bootstrap.vf.t
let field_6581: VarTypeList;

// 854 obf: bootstrap.vf.F
let field_6582: VarTypeList;
// 854 obf: bootstrap.vf.O
let field_6583: VarTypeList;

// 854 obf: bootstrap.vf.b
let field_6584: VarTypeList;
// 854 obf: bootstrap.vf.ab
let field_6585: VarTypeList;

// 854 obf: bootstrap.vf.v
let field_6586: VarTypeList;
// 854 obf: bootstrap.vf.R
// 854 obf: bootstrap.vf
export class ConfigProvider {
    private constructor() {}

    // 854 obf: bootstrap.vf._rf
    static method_2070(arg0: boolean): void {
        field_6544 = arg0;
        {
            field_6565.method_2070(field_6544);
            field_6568.method_2070(field_6544);
            field_6569.method_2070(field_6544);
        }
    }

    // 854 obf: bootstrap.vf._voq
    static method_3621(): ObjTypeList {
        return field_6569;
    }

    // 854 obf: bootstrap.vf._vos
    static method_3741(): unknown {
        return field_6571;
    }

    // 854 obf: bootstrap.vf._vou
    static method_3702(): QuickChatPhraseTypeList {
        return field_6573;
    }

    // 854 obf: bootstrap.vf._vow
    static method_2841(): VarBitTypeList {
        return field_6580;
    }

    // 854 obf: bootstrap.vf._vox
    static method_3787(): VarTypeList {
        return field_6581;
    }

    // 854 obf: bootstrap.vf._voz
    static method_2964(): VarTypeList {
        return field_6583;
    }

    // 854 obf: bootstrap.vf._mno
    static method_2812(): VarTypeList {
        return field_6585;
    }

    // 854 obf: bootstrap.vf._mnq
    static method_2835(): VarTypeList {
        return field_6586;
    }

    // 854 obf: bootstrap.vf._bg
    static method_1: (
        arg0: { method_401: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 854 obf: bootstrap.vf._eog
    static method_1522: (arg0: number, arg1: unknown) => unknown;

    // 854 obf: bootstrap.vf._vpb
    static method_2061: (arg0: unknown, arg1: unknown) => unknown;

    // 854 obf: bootstrap.vf._vpc
    static method_2021: (arg0: unknown) => unknown;

    // 854 obf: bootstrap.vf._pu
    static service: () => void;

    // 854 obf: bootstrap.vf._rm
    static method_2071: () => void;

    // 854 obf: bootstrap.vf._qj
    static method_2069: (arg0: number) => unknown;
}

// 854 obf: bootstrap.vf._bg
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
        field_6541 = arg0;
        field_6542 = arg1;
        field_6543 = arg2;
        field_6544 = arg3;
        field_6545 = arg4;
        field_6546 = arg5;
        field_6547 = arg6;
        field_6549 = arg8;
        field_6548 = arg7;
    }
});

// 854 obf: bootstrap.vf._eog
ConfigProvider.method_1522 = (arg0: number, arg1: unknown) => {
    if (field_6553 !== field_6552) {
        return null;
    }
    if (field_6554[arg0] !== undefined) {
        return field_6554[arg0].list(arg1);
    } else {
        throw new Error('1858 ' + arg0);
    }
};

// 854 obf: bootstrap.vf._vpb
ConfigProvider.method_2061 = (arg0: unknown, arg1: unknown) => {
    if (field_6553 !== field_6552) {
        return null;
    }
    if (arg0 === VarDomainType.field_1043) {
        return (field_6585.list as ((arg0: typeof arg1) => ReturnType<typeof field_6585.list>) & typeof field_6585.list)(arg1);
    } else if (arg0 === VarDomainType.field_1995) {
        return (field_6586.list as ((arg0: typeof arg1) => ReturnType<typeof field_6586.list>) & typeof field_6586.list)(arg1);
    } else if (arg0 === VarDomainType.field_1042) {
        return (field_6584.list as ((arg0: typeof arg1) => ReturnType<typeof field_6584.list>) & typeof field_6584.list)(arg1);
    } else if (arg0 === VarDomainType.field_2006) {
        return (field_6583.list as ((arg0: typeof arg1) => ReturnType<typeof field_6583.list>) & typeof field_6583.list)(arg1);
    } else if (arg0 === VarDomainType.field_2007) {
        return (field_6581.list as ((arg0: typeof arg1) => ReturnType<typeof field_6581.list>) & typeof field_6581.list)(arg1);
    } else if (arg0 === VarDomainType.field_2008) {
        return (field_6582.list as ((arg0: typeof arg1) => ReturnType<typeof field_6582.list>) & typeof field_6582.list)(arg1);
    } else {
        throw new Error('1859 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 854 obf: bootstrap.vf._vpc
ConfigProvider.method_2021 = (arg0: unknown) => {
    if (field_6553 !== field_6552) {
        return null;
    }
    return field_6580.list(arg0);
};

// 854 obf: bootstrap.vf._pu
ConfigProvider.service = (): void => {
    if (field_6553 === field_6550) {
        if (field_6541.method_401(Js5Archive.field_652) && field_6541.method_401(Js5Archive.field_660) && field_6541.method_401(Js5Archive.field_661) && field_6541.method_401(Js5Archive.field_662) && field_6541.method_401(Js5Archive.field_663) && field_6541.method_401(Js5Archive.field_664) && field_6541.method_401(Js5Archive.field_665) && field_6541.method_401(Js5Archive.field_666) && field_6541.method_401(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_6541.method_401(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_6548 !== undefined) {
                if (field_6541.method_401(Js5Archive.field_668) && field_6541.method_401(Js5Archive.field_669)) {
                    field_6553 = field_6551;
                }
            } else {
                field_6553 = field_6551;
            }
        }
    } else if (field_6553 === field_6551) {
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_598.field_587]) {
            field_6570 = ConfigTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_598,
                field_3926: (options) => new ParamType(options)
            });
            field_6554[Js5ConfigGroup_.field_598.field_587] = field_6570 as {
                list: (arg0: unknown) => unknown;
                method_2072: (arg0: number) => void;
                method_2071: () => void;
                method_2069: () => unknown;
            };
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_595.field_587]) {
            field_6556 = new class_77({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541
            });
            field_6554[Js5ConfigGroup_.field_595.field_587] = field_6556 as {
                list: (arg0: unknown) => unknown;
                method_2072: (arg0: number) => void;
                method_2071: () => void;
                method_2069: () => unknown;
            };
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_591.field_587]) {
            field_6563 = ConfigTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_591,
                field_3926: (options) => new InvType(options)
            });
            field_6554[Js5ConfigGroup_.field_591.field_587] = field_6563 as {
                list: (arg0: unknown) => unknown;
                method_2072: (arg0: number) => void;
                method_2071: () => void;
                method_2069: () => unknown;
            };
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_597.field_587]) {
            field_6569 = new ObjTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                field_3894: field_6544,
                js5ResourceProvider: field_6541,
                field_1662: ConfigProvider
            });
            (field_6554[Js5ConfigGroup_.field_597.field_587] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_2072: (arg0: number) => void;
                      method_2071: () => void;
                      method_2069: () => unknown;
                  }
                | ObjTypeList) = field_6569;
        }
        if (field_6548 !== undefined) {
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_605.field_587]) {
                field_6572 = (
                    class_93 as ((arg0: {
                        field_1177: unknown;
                        field_1337: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_93) &
                        typeof class_93
                )({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541
                });
                field_6554[Js5ConfigGroup_.field_605.field_587] = field_6572 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_604.field_587]) {
                field_6573 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_1177: unknown;
                        field_1337: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_3840: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    field_3840: field_6548
                });
                (field_6554[Js5ConfigGroup_.field_604.field_587] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2072: (arg0: number) => void;
                          method_2071: () => void;
                          method_2069: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_6573;
            }
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_637.field_587]) {
            field_6580 = new VarBitTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                field_1662: ConfigProvider
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_634.field_587]) {
            field_6581 = new VarTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_634,
                field_3887: VarDomainType.field_2007
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_635.field_587]) {
            field_6582 = new VarTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_635,
                field_3887: VarDomainType.field_2008
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_630.field_587]) {
            field_6583 = new VarTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_630,
                field_3887: VarDomainType.field_2006
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_629.field_587]) {
            field_6584 = new VarTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_629,
                field_3887: VarDomainType.field_1042
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_628.field_587]) {
            field_6585 = new VarTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_628,
                field_3887: VarDomainType.field_1043
            });
        }
        if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_603.field_587]) {
            field_6577 = ConfigTypeList({
                field_1177: field_6543,
                field_1337: field_6542,
                js5ResourceProvider: field_6541,
                configGroup: Js5ConfigGroup_.field_603,
                field_3926: (options) => new StructType(options),
                field_3927: Js5Archive.field_666
            });
            field_6554[Js5ConfigGroup_.field_603.field_587] = field_6577 as {
                list: (arg0: unknown) => unknown;
                method_2072: (arg0: number) => void;
                method_2071: () => void;
                method_2069: () => unknown;
            };
        }
        {
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_643.field_587]) {
                field_6586 = new VarTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_643,
                    field_3887: VarDomainType.field_1995
                });
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_609.field_587]) {
                field_6555 = new BASTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541
                });
                field_6554[Js5ConfigGroup_.field_609.field_587] = field_6555 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_600.field_587]) {
                field_6557 = new class_112({ js5ResourceProvider: field_6541 });
                field_6554[Js5ConfigGroup_.field_600.field_587] = field_6557 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_586.field_587]) {
                field_6558 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_586,
                    field_3926: (options) => new class_105(options)
                });
                field_6554[Js5ConfigGroup_.field_586.field_587] = field_6558 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_590.field_587]) {
                field_6559 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_590,
                    field_3926: (options) => new FloorOverlayType(options)
                });
                field_6554[Js5ConfigGroup_.field_590.field_587] = field_6559 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_617.field_587]) {
                field_6560 = new class_73({
                    js5ResourceProvider: field_6541,
                    field_1662: ConfigProvider,
                    field_2245: field_6545
                });
                field_6554[Js5ConfigGroup_.field_617.field_587] = field_6560 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_639.field_587]) {
                field_6561 = new class_67({ js5ResourceProvider: field_6541 });
                field_6554[Js5ConfigGroup_.field_639.field_587] = field_6561 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_608.field_587]) {
                field_6564 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_608,
                    field_3926: (options) => new LightType(options)
                });
                field_6554[Js5ConfigGroup_.field_608.field_587] = field_6564 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_589.field_587]) {
                field_6562 = ConfigTypeList<IDKType>({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_589,
                    field_3926: (options) => new IDKType(options)
                });
                field_6554[Js5ConfigGroup_.field_589.field_587] = field_6562 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_592.field_587]) {
                field_6565 = new LocTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    field_2244: field_6544,
                    js5ResourceProvider: field_6541,
                    field_1662: ConfigProvider,
                    field_2245: field_6545
                });
                (field_6554[Js5ConfigGroup_.field_592.field_587] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2072: (arg0: number) => void;
                          method_2071: () => void;
                          method_2069: () => unknown;
                      }
                    | {
                          // 854 obf: bootstrap._rf
                          method_2070: (arg0: boolean) => void;
                      }) = field_6565;
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_613.field_587]) {
                field_6566 = new MapElementTypeList({
                    js5ResourceProvider: field_6541,
                    field_1662: ConfigProvider,
                    field_2245: field_6545
                });
                field_6554[Js5ConfigGroup_.field_613.field_587] = field_6566 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_611.field_587]) {
                field_6567 = new class_49({ js5ResourceProvider: field_6541 });
                field_6554[Js5ConfigGroup_.field_611.field_587] = field_6567 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_596.field_587]) {
                field_6568 = new NPCTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    field_2244: field_6544,
                    js5ResourceProvider: field_6541,
                    field_1662: ConfigProvider,
                    field_2245: field_6545
                });
                (field_6554[Js5ConfigGroup_.field_596.field_587] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2072: (arg0: number) => void;
                          method_2071: () => void;
                          method_2069: () => unknown;
                      }
                    | {
                          // 854 obf: bootstrap._rf
                          method_2070: (arg0: boolean) => void;
                      }) = field_6568;
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_612.field_587]) {
                field_6571 = new QuestTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    field_1662: ConfigProvider
                });
                field_6554[Js5ConfigGroup_.field_612.field_587] = field_6571 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_642.field_587]) {
                field_6574 = new SeqGroupTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541
                });
                field_6554[Js5ConfigGroup_.field_642.field_587] = field_6574 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_599.field_587]) {
                field_6575 = new SeqTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    field_3924: field_6574
                });
                field_6554[Js5ConfigGroup_.field_599.field_587] = field_6575 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_606.field_587]) {
                field_6576 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_606,
                    field_3926: (options) => new SkyBoxType(options)
                });
                field_6554[Js5ConfigGroup_.field_606.field_587] = field_6576 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_641.field_587]) {
                field_6578 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_641,
                    field_3926: (options) => new WaterType(options)
                });
                field_6554[Js5ConfigGroup_.field_641.field_587] = field_6578 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
            if (field_6546 === undefined || field_6546[Js5ConfigGroup_.field_610.field_587]) {
                field_6579 = ConfigTypeList({
                    field_1177: field_6543,
                    field_1337: field_6542,
                    js5ResourceProvider: field_6541,
                    configGroup: Js5ConfigGroup_.field_610,
                    field_3926: (options) => new CursorType(options)
                });
                field_6554[Js5ConfigGroup_.field_610.field_587] = field_6579 as {
                    list: (arg0: unknown) => unknown;
                    method_2072: (arg0: number) => void;
                    method_2071: () => void;
                    method_2069: () => unknown;
                };
            }
        }
        field_6553 = field_6552;
    } else if (field_6553 === field_6552) {
        for (let var1 = 0; var1 < field_6554.length; var1++) {
            if (field_6554[var1] !== undefined) {
                field_6554[var1].method_2072(2e3);
            }
        }
        if (field_6547 && !field_6569.method_3622()) {
            field_6569.method_3761();
        }
        if (field_6549 && !field_6573.method_3703()) {
            field_6573.method_3750();
        }
    }
};

// 854 obf: bootstrap.vf._rm
ConfigProvider.method_2071 = (): void => {
    for (let var1 = 0; var1 < field_6554.length; var1++) {
        if (field_6554[var1] !== undefined) {
            field_6554[var1].method_2071();
        }
    }
};
// 854 obf: bootstrap.vf.E
const method_5195 = ConfigProvider.method_2071;

// 854 obf: bootstrap.vf._qj
ConfigProvider.method_2069 = (arg0: number) => {
    return field_6554[arg0].method_2069();
};
// 854 obf: bootstrap.vf.a
const method_5196 = ConfigProvider.method_2069;
