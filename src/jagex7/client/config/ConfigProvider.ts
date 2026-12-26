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
import { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import { VarBitTypeList } from '../../game/runetek5/config/vartype/bit/VarBitTypeList';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_20 } from '../../unidentified/class_20';
import { class_22 } from '../../unidentified/class_22';
import { class_31 } from '../../unidentified/class_31';
import { class_104 } from '../../unidentified/class_104';
import { class_103 } from '../../unidentified/class_103';
import { class_123 } from '../../unidentified/class_123';
import { class_8 } from '../../unidentified/class_8';
import { class_52 } from '../../unidentified/class_52';

// 822 obf: bootstrap.bmb.S
let field_6810: typeof Js5ResourceProvider;
// 822 obf: bootstrap.bmb.ae
let field_6811: unknown;
// 822 obf: bootstrap.bmb.c
let field_6812: unknown;
// 822 obf: bootstrap.bmb.ac
let field_6813 = false;

// 822 obf: bootstrap.bmb.X
let field_6814: unknown = null;
// 822 obf: bootstrap.bmb.k
let field_6815: boolean[];
// 822 obf: bootstrap.bmb.d
let field_6816 = false;
// 822 obf: bootstrap.bmb.H
let field_6817: unknown;
// 822 obf: bootstrap.bmb.Y
let field_6818 = false;
// 822 obf: bootstrap.bmb.h
const field_6819 = 0;
// 822 obf: bootstrap.bmb.T
const field_6820 = 1;
// 822 obf: bootstrap.bmb.r
const field_6821 = 2;
// 822 obf: bootstrap.bmb.af
let field_6822 = field_6819;
// 822 obf: bootstrap.bmb.z
const field_6823 = new Array<{
    list: (arg0: unknown) => unknown;
    method_2457: (arg0: number) => void;
    method_2456: () => void;
    method_2454: () => unknown;
}>(Js5ConfigGroup_.field_671 + 1);
// 822 obf: bootstrap.bmb.n
let field_6824: unknown;
// 822 obf: bootstrap.bmb.A
let field_6825: unknown;
// 822 obf: bootstrap.bmb.E
let field_6826: unknown;
// 822 obf: bootstrap.bmb.e
let field_6827: unknown;
// 822 obf: bootstrap.bmb.F
let field_6828: unknown;
// 822 obf: bootstrap.bmb.g
let field_6829: unknown;
// 822 obf: bootstrap.bmb.ab
let field_6830: unknown;
// 822 obf: bootstrap.bmb.B
let field_6831: unknown;
// 822 obf: bootstrap.bmb.o
let field_6832: unknown;
// 822 obf: bootstrap.bmb.D
let field_6833: unknown;
// 822 obf: bootstrap.bmb.L
let field_6834: LocTypeList;
// 822 obf: bootstrap.bmb.U
let field_6835: unknown;
// 822 obf: bootstrap.bmb.C
let field_6836: unknown;
// 822 obf: bootstrap.bmb.P
let field_6837: NPCTypeList;
// 822 obf: bootstrap.bmb.q
let field_6838: ObjTypeList;

// 822 obf: bootstrap.bmb.x
let field_6839: unknown;
// 822 obf: bootstrap.bmb.ad
let field_6840: unknown;

// 822 obf: bootstrap.bmb.m
let field_6841: unknown;
// 822 obf: bootstrap.bmb.M
let field_6842: QuickChatPhraseTypeList;

// 822 obf: bootstrap.bmb.J
let field_6843: SeqGroupTypeList;
// 822 obf: bootstrap.bmb.I
let field_6844: unknown;
// 822 obf: bootstrap.bmb.u
let field_6845: unknown;
// 822 obf: bootstrap.bmb.b
let field_6846: unknown;
// 822 obf: bootstrap.bmb.j
let field_6847: unknown;
// 822 obf: bootstrap.bmb.O
let field_6848: unknown;
// 822 obf: bootstrap.bmb.R
let field_6849: VarBitTypeList;
// 822 obf: bootstrap.bmb.v
let field_6850: VarTypeList;

// 822 obf: bootstrap.bmb.G
let field_6851: VarTypeList;
// 822 obf: bootstrap.bmb.N
let field_6852: VarTypeList;

// 822 obf: bootstrap.bmb.a
let field_6853: VarTypeList;
// 822 obf: bootstrap.bmb.aa
let field_6854: VarTypeList;

// 822 obf: bootstrap.bmb.y
let field_6855: VarTypeList;
// 822 obf: bootstrap.bmb.Q
// 822 obf: bootstrap.bmb
export class ConfigProvider {
    private constructor() {}

    // 822 obf: bootstrap.bmb._qu
    static method_2455(arg0: boolean): void {
        field_6813 = arg0;
        {
            field_6834.method_2455(field_6813);
            field_6837.method_2455(field_6813);
            field_6838.method_2455(field_6813);
        }
    }

    // 822 obf: bootstrap.bmb._vbv
    static method_3889(): ObjTypeList {
        return field_6838;
    }

    // 822 obf: bootstrap.bmb._vbx
    static method_3711(): unknown {
        return field_6840;
    }

    // 822 obf: bootstrap.bmb._vbz
    static method_3919(): QuickChatPhraseTypeList {
        return field_6842;
    }

    // 822 obf: bootstrap.bmb._vca
    static method_3243(): VarTypeList {
        return field_6850;
    }

    // 822 obf: bootstrap.bmb._vcc
    static method_2982(): VarTypeList {
        return field_6852;
    }

    // 822 obf: bootstrap.bmb._mja
    static method_3964(): VarTypeList {
        return field_6854;
    }

    // 822 obf: bootstrap.bmb._mjc
    static method_3963(): VarTypeList {
        return field_6855;
    }

    // 822 obf: bootstrap.bmb._bg
    static method_1: (
        arg0: { method_144: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 822 obf: bootstrap.bmb._eqe
    static method_1505: (arg0: number, arg1: unknown) => unknown;

    // 822 obf: bootstrap.bmb._vcd
    static method_1858: (arg0: unknown, arg1: unknown) => unknown;

    // 822 obf: bootstrap.bmb._vcf
    static method_2417: (arg0: unknown) => unknown;

    // 822 obf: bootstrap.bmb._pj
    static service: () => void;

    // 822 obf: bootstrap.bmb._rg
    static method_2456: () => void;

    // 822 obf: bootstrap.bmb._pv
    static method_2454: (arg0: number) => unknown;
}

// 822 obf: bootstrap.bmb._bg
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
        field_6810 = arg0;
        field_6811 = arg1;
        field_6812 = arg2;
        field_6813 = arg3;
        field_6814 = arg4;
        field_6815 = arg5;
        field_6816 = arg6;
        field_6818 = arg8;
        field_6817 = arg7;
    }
});

// 822 obf: bootstrap.bmb._eqe
ConfigProvider.method_1505 = (arg0: number, arg1: unknown) => {
    if (field_6822 !== field_6821) {
        return null;
    }
    if (field_6823[arg0] !== undefined) {
        return field_6823[arg0].list(arg1);
    } else {
        throw new Error('1579 ' + arg0);
    }
};

// 822 obf: bootstrap.bmb._vcd
ConfigProvider.method_1858 = (arg0: unknown, arg1: unknown) => {
    if (field_6822 !== field_6821) {
        return null;
    }
    if (arg0 === VarDomainType.field_1548) {
        return (field_6854.list as ((arg0: typeof arg1) => ReturnType<typeof field_6854.list>) & typeof field_6854.list)(arg1);
    } else if (arg0 === VarDomainType.field_1556) {
        return (field_6855.list as ((arg0: typeof arg1) => ReturnType<typeof field_6855.list>) & typeof field_6855.list)(arg1);
    } else if (arg0 === VarDomainType.field_1540) {
        return (field_6853.list as ((arg0: typeof arg1) => ReturnType<typeof field_6853.list>) & typeof field_6853.list)(arg1);
    } else if (arg0 === VarDomainType.field_1553) {
        return (field_6852.list as ((arg0: typeof arg1) => ReturnType<typeof field_6852.list>) & typeof field_6852.list)(arg1);
    } else if (arg0 === VarDomainType.field_1554) {
        return (field_6850.list as ((arg0: typeof arg1) => ReturnType<typeof field_6850.list>) & typeof field_6850.list)(arg1);
    } else if (arg0 === VarDomainType.field_1555) {
        return (field_6851.list as ((arg0: typeof arg1) => ReturnType<typeof field_6851.list>) & typeof field_6851.list)(arg1);
    } else {
        throw new Error('1580 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 822 obf: bootstrap.bmb._vcf
ConfigProvider.method_2417 = (arg0: unknown) => {
    if (field_6822 !== field_6821) {
        return null;
    }
    return field_6849.list(arg0);
};

// 822 obf: bootstrap.bmb._pj
ConfigProvider.service = (): void => {
    if (field_6822 === field_6819) {
        if (field_6810.method_144(Js5Archive.field_565) && field_6810.method_144(Js5Archive.field_574) && field_6810.method_144(Js5Archive.field_575) && field_6810.method_144(Js5Archive.field_576) && field_6810.method_144(Js5Archive.field_577) && field_6810.method_144(Js5Archive.field_578) && field_6810.method_144(Js5Archive.field_579) && field_6810.method_144(Js5Archive.field_580) && field_6810.method_144(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_6810.method_144(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_6817 !== undefined) {
                if (field_6810.method_144(Js5Archive.field_582) && field_6810.method_144(Js5Archive.field_583)) {
                    field_6822 = field_6820;
                }
            } else {
                field_6822 = field_6820;
            }
        }
    } else if (field_6822 === field_6820) {
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_625.field_614]) {
            field_6839 = ConfigTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_625,
                field_4167: (options) => new ParamType(options)
            });
            field_6823[Js5ConfigGroup_.field_625.field_614] = field_6839 as {
                list: (arg0: unknown) => unknown;
                method_2457: (arg0: number) => void;
                method_2456: () => void;
                method_2454: () => unknown;
            };
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_622.field_614]) {
            field_6825 = new class_123({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810
            });
            field_6823[Js5ConfigGroup_.field_622.field_614] = field_6825 as {
                list: (arg0: unknown) => unknown;
                method_2457: (arg0: number) => void;
                method_2456: () => void;
                method_2454: () => unknown;
            };
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_618.field_614]) {
            field_6832 = ConfigTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_618,
                field_4167: (options) => new InvType(options)
            });
            field_6823[Js5ConfigGroup_.field_618.field_614] = field_6832 as {
                list: (arg0: unknown) => unknown;
                method_2457: (arg0: number) => void;
                method_2456: () => void;
                method_2454: () => unknown;
            };
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_624.field_614]) {
            field_6838 = new ObjTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                field_4192: field_6813,
                js5ResourceProvider: field_6810,
                field_1488: ConfigProvider
            });
            (field_6823[Js5ConfigGroup_.field_624.field_614] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_2457: (arg0: number) => void;
                      method_2456: () => void;
                      method_2454: () => unknown;
                  }
                | ObjTypeList) = field_6838;
        }
        if (field_6817 !== undefined) {
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_632.field_614]) {
                field_6841 = (
                    class_52 as ((arg0: {
                        field_1364: unknown;
                        field_1309: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_52) &
                        typeof class_52
                )({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810
                });
                field_6823[Js5ConfigGroup_.field_632.field_614] = field_6841 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_631.field_614]) {
                field_6842 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_1364: unknown;
                        field_1309: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_4087: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    field_4087: field_6817
                });
                (field_6823[Js5ConfigGroup_.field_631.field_614] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2457: (arg0: number) => void;
                          method_2456: () => void;
                          method_2454: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_6842;
            }
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_664.field_614]) {
            field_6849 = new VarBitTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                field_1488: ConfigProvider
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_661.field_614]) {
            field_6850 = new VarTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_661,
                field_4078: VarDomainType.field_1554
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_662.field_614]) {
            field_6851 = new VarTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_662,
                field_4078: VarDomainType.field_1555
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_657.field_614]) {
            field_6852 = new VarTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_657,
                field_4078: VarDomainType.field_1553
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_656.field_614]) {
            field_6853 = new VarTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_656,
                field_4078: VarDomainType.field_1540
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_655.field_614]) {
            field_6854 = new VarTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_655,
                field_4078: VarDomainType.field_1548
            });
        }
        if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_630.field_614]) {
            field_6846 = ConfigTypeList({
                field_1364: field_6812,
                field_1309: field_6811,
                js5ResourceProvider: field_6810,
                configGroup: Js5ConfigGroup_.field_630,
                field_4167: (options) => new class_104(options),
                field_4168: Js5Archive.field_580
            });
            field_6823[Js5ConfigGroup_.field_630.field_614] = field_6846 as {
                list: (arg0: unknown) => unknown;
                method_2457: (arg0: number) => void;
                method_2456: () => void;
                method_2454: () => unknown;
            };
        }
        {
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_670.field_614]) {
                field_6855 = new VarTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_670,
                    field_4078: VarDomainType.field_1556
                });
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_636.field_614]) {
                field_6824 = new BASTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810
                });
                field_6823[Js5ConfigGroup_.field_636.field_614] = field_6824 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_627.field_614]) {
                field_6826 = new class_31({ js5ResourceProvider: field_6810 });
                field_6823[Js5ConfigGroup_.field_627.field_614] = field_6826 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_613.field_614]) {
                field_6827 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_613,
                    field_4167: (options) => new FloorUnderlayType(options)
                });
                field_6823[Js5ConfigGroup_.field_613.field_614] = field_6827 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_617.field_614]) {
                field_6828 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_617,
                    field_4167: (options) => new FloorOverlayType(options)
                });
                field_6823[Js5ConfigGroup_.field_617.field_614] = field_6828 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_644.field_614]) {
                field_6829 = new class_8({
                    js5ResourceProvider: field_6810,
                    field_1488: ConfigProvider,
                    field_2967: field_6814
                });
                field_6823[Js5ConfigGroup_.field_644.field_614] = field_6829 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_666.field_614]) {
                field_6830 = new class_103({ js5ResourceProvider: field_6810 });
                field_6823[Js5ConfigGroup_.field_666.field_614] = field_6830 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_635.field_614]) {
                field_6833 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_635,
                    field_4167: (options) => new LightType(options)
                });
                field_6823[Js5ConfigGroup_.field_635.field_614] = field_6833 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_616.field_614]) {
                field_6831 = ConfigTypeList<IDKType>({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_616,
                    field_4167: (options) => new IDKType(options)
                });
                field_6823[Js5ConfigGroup_.field_616.field_614] = field_6831 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_619.field_614]) {
                field_6834 = new LocTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    field_2966: field_6813,
                    js5ResourceProvider: field_6810,
                    field_1488: ConfigProvider,
                    field_2967: field_6814
                });
                (field_6823[Js5ConfigGroup_.field_619.field_614] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2457: (arg0: number) => void;
                          method_2456: () => void;
                          method_2454: () => unknown;
                      }
                    | {
                          // 822 obf: bootstrap._qu
                          method_2455: (arg0: boolean) => void;
                      }) = field_6834;
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_640.field_614]) {
                field_6835 = new MapElementTypeList({
                    js5ResourceProvider: field_6810,
                    field_1488: ConfigProvider,
                    field_2967: field_6814
                });
                field_6823[Js5ConfigGroup_.field_640.field_614] = field_6835 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_638.field_614]) {
                field_6836 = new class_22({ js5ResourceProvider: field_6810 });
                field_6823[Js5ConfigGroup_.field_638.field_614] = field_6836 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_623.field_614]) {
                field_6837 = new NPCTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    field_2966: field_6813,
                    js5ResourceProvider: field_6810,
                    field_1488: ConfigProvider,
                    field_2967: field_6814
                });
                (field_6823[Js5ConfigGroup_.field_623.field_614] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2457: (arg0: number) => void;
                          method_2456: () => void;
                          method_2454: () => unknown;
                      }
                    | {
                          // 822 obf: bootstrap._qu
                          method_2455: (arg0: boolean) => void;
                      }) = field_6837;
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_639.field_614]) {
                field_6840 = new QuestTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    field_1488: ConfigProvider
                });
                field_6823[Js5ConfigGroup_.field_639.field_614] = field_6840 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_669.field_614]) {
                field_6843 = new SeqGroupTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810
                });
                field_6823[Js5ConfigGroup_.field_669.field_614] = field_6843 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_626.field_614]) {
                field_6844 = new SeqTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    field_4074: field_6843
                });
                field_6823[Js5ConfigGroup_.field_626.field_614] = field_6844 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_633.field_614]) {
                field_6845 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_633,
                    field_4167: (options) => new SkyBoxType(options)
                });
                field_6823[Js5ConfigGroup_.field_633.field_614] = field_6845 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_668.field_614]) {
                field_6847 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_668,
                    field_4167: (options) => new class_20(options)
                });
                field_6823[Js5ConfigGroup_.field_668.field_614] = field_6847 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
            if (field_6815 === undefined || field_6815[Js5ConfigGroup_.field_637.field_614]) {
                field_6848 = ConfigTypeList({
                    field_1364: field_6812,
                    field_1309: field_6811,
                    js5ResourceProvider: field_6810,
                    configGroup: Js5ConfigGroup_.field_637,
                    field_4167: (options) => new CursorType(options)
                });
                field_6823[Js5ConfigGroup_.field_637.field_614] = field_6848 as {
                    list: (arg0: unknown) => unknown;
                    method_2457: (arg0: number) => void;
                    method_2456: () => void;
                    method_2454: () => unknown;
                };
            }
        }
        field_6822 = field_6821;
    } else if (field_6822 === field_6821) {
        for (let var1 = 0; var1 < field_6823.length; var1++) {
            if (field_6823[var1] !== undefined) {
                field_6823[var1].method_2457(2e3);
            }
        }
        if (field_6816 && !field_6838.method_3890()) {
            field_6838.method_4026();
        }
        if (field_6818 && !field_6842.method_3920()) {
            field_6842.method_4012();
        }
    }
};

// 822 obf: bootstrap.bmb._rg
ConfigProvider.method_2456 = (): void => {
    for (let var1 = 0; var1 < field_6823.length; var1++) {
        if (field_6823[var1] !== undefined) {
            field_6823[var1].method_2456();
        }
    }
};
// 822 obf: bootstrap.bmb.K
const method_5314 = ConfigProvider.method_2456;

// 822 obf: bootstrap.bmb._pv
ConfigProvider.method_2454 = (arg0: number) => {
    return field_6823[arg0].method_2454();
};
// 822 obf: bootstrap.bmb.i
const method_5315 = ConfigProvider.method_2454;
