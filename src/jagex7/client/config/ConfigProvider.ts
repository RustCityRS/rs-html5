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
import { class_41 } from '../../unidentified/class_41';
import { class_70 } from '../../unidentified/class_70';
import { class_118 } from '../../unidentified/class_118';
import { class_140 } from '../../unidentified/class_140';
import { class_98 } from '../../unidentified/class_98';
import { class_30 } from '../../unidentified/class_30';
import { class_135 } from '../../unidentified/class_135';

// 831 obf: bootstrap.bmp.X
let field_7050: typeof Js5ResourceProvider;
// 831 obf: bootstrap.bmp.U
let field_7051: unknown;
// 831 obf: bootstrap.bmp.V
let field_7052: unknown;
// 831 obf: bootstrap.bmp.O
let field_7053 = false;

// 831 obf: bootstrap.bmp.N
let field_7054: unknown = null;
// 831 obf: bootstrap.bmp.m
let field_7055: boolean[];
// 831 obf: bootstrap.bmp.c
let field_7056 = false;
// 831 obf: bootstrap.bmp.t
let field_7057: unknown;
// 831 obf: bootstrap.bmp.aa
let field_7058 = false;
// 831 obf: bootstrap.bmp.j
const field_7059 = 0;
// 831 obf: bootstrap.bmp.W
const field_7060 = 1;
// 831 obf: bootstrap.bmp.d
const field_7061 = 2;
// 831 obf: bootstrap.bmp.af
let field_7062 = field_7059;
// 831 obf: bootstrap.bmp.y
const field_7063 = new Array<{
    list: (arg0: unknown) => unknown;
    method_1988: (arg0: number) => void;
    method_1987: () => void;
    method_1985: () => unknown;
}>(Js5ConfigGroup_.field_1324 + 1);
// 831 obf: bootstrap.bmp.o
let field_7064: unknown;
// 831 obf: bootstrap.bmp.z
let field_7065: unknown;
// 831 obf: bootstrap.bmp.E
let field_7066: unknown;
// 831 obf: bootstrap.bmp.g
let field_7067: unknown;
// 831 obf: bootstrap.bmp.F
let field_7068: unknown;
// 831 obf: bootstrap.bmp.i
let field_7069: unknown;
// 831 obf: bootstrap.bmp.ac
let field_7070: unknown;
// 831 obf: bootstrap.bmp.A
let field_7071: unknown;
// 831 obf: bootstrap.bmp.q
let field_7072: unknown;
// 831 obf: bootstrap.bmp.D
let field_7073: unknown;
// 831 obf: bootstrap.bmp.L
let field_7074: LocTypeList;
// 831 obf: bootstrap.bmp.Y
let field_7075: unknown;
// 831 obf: bootstrap.bmp.B
let field_7076: unknown;
// 831 obf: bootstrap.bmp.R
let field_7077: NPCTypeList;
// 831 obf: bootstrap.bmp.r
let field_7078: ObjTypeList;

// 831 obf: bootstrap.bmp.v
let field_7079: unknown;
// 831 obf: bootstrap.bmp.ad
let field_7080: unknown;

// 831 obf: bootstrap.bmp.n
let field_7081: unknown;
// 831 obf: bootstrap.bmp.M
let field_7082: QuickChatPhraseTypeList;

// 831 obf: bootstrap.bmp.K
let field_7083: SeqGroupTypeList;
// 831 obf: bootstrap.bmp.J
let field_7084: unknown;
// 831 obf: bootstrap.bmp.s
let field_7085: unknown;
// 831 obf: bootstrap.bmp.b
let field_7086: unknown;
// 831 obf: bootstrap.bmp.k
let field_7087: unknown;
// 831 obf: bootstrap.bmp.Q
let field_7088: unknown;
// 831 obf: bootstrap.bmp.T
let field_7089: VarBitTypeList;

// 831 obf: bootstrap.bmp.u
let field_7090: VarTypeList;

// 831 obf: bootstrap.bmp.I
let field_7091: VarTypeList;
// 831 obf: bootstrap.bmp.P
let field_7092: VarTypeList;

// 831 obf: bootstrap.bmp.a
let field_7093: VarTypeList;
// 831 obf: bootstrap.bmp.ab
let field_7094: VarTypeList;

// 831 obf: bootstrap.bmp.x
let field_7095: VarTypeList;
// 831 obf: bootstrap.bmp.S
// 831 obf: bootstrap.bmp
export class ConfigProvider {
    private constructor() {}

    // 831 obf: bootstrap.bmp._ri
    static method_2670(arg0: boolean): void {
        field_7053 = arg0;
        {
            field_7074.method_2670(field_7053);
            field_7077.method_2670(field_7053);
            field_7078.method_2670(field_7053);
        }
    }

    // 831 obf: bootstrap.bmp._vmc
    static method_3520(): ObjTypeList {
        return field_7078;
    }

    // 831 obf: bootstrap.bmp._vmd
    static method_4003(): unknown {
        return field_7080;
    }

    // 831 obf: bootstrap.bmp._vme
    static method_3799(): QuickChatPhraseTypeList {
        return field_7082;
    }

    // 831 obf: bootstrap.bmp._vmg
    static method_3786(): VarBitTypeList {
        return field_7089;
    }

    // 831 obf: bootstrap.bmp._vmi
    static method_3604(): VarTypeList {
        return field_7090;
    }

    // 831 obf: bootstrap.bmp._vmj
    static method_3876(): VarTypeList {
        return field_7092;
    }

    // 831 obf: bootstrap.bmp._mpa
    static method_3295(): VarTypeList {
        return field_7094;
    }

    // 831 obf: bootstrap.bmp._mpb
    static method_3783(): VarTypeList {
        return field_7095;
    }

    // 831 obf: bootstrap.bmp._bg
    static method_21: (
        arg0: { method_667: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 831 obf: bootstrap.bmp._equ
    static method_1483: (arg0: number, arg1: unknown) => unknown;

    // 831 obf: bootstrap.bmp._vml
    static method_1875: (arg0: unknown, arg1: unknown) => unknown;

    // 831 obf: bootstrap.bmp._vmm
    static method_1999: (arg0: unknown) => unknown;

    // 831 obf: bootstrap.bmp._pz
    static service: () => void;

    // 831 obf: bootstrap.bmp._ru
    static method_1987: () => void;

    // 831 obf: bootstrap.bmp._qk
    static method_1985: (arg0: number) => unknown;
}

// 831 obf: bootstrap.bmp._bg
Object.defineProperty(ConfigProvider, 'method_21', {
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
        field_7050 = arg0;
        field_7051 = arg1;
        field_7052 = arg2;
        field_7053 = arg3;
        field_7054 = arg4;
        field_7055 = arg5;
        field_7056 = arg6;
        field_7058 = arg8;
        field_7057 = arg7;
    }
});

// 831 obf: bootstrap.bmp._equ
ConfigProvider.method_1483 = (arg0: number, arg1: unknown) => {
    if (field_7062 !== field_7061) {
        return null;
    }
    if (field_7063[arg0] !== undefined) {
        return field_7063[arg0].list(arg1);
    } else {
        throw new Error('841 ' + arg0);
    }
};

// 831 obf: bootstrap.bmp._vml
ConfigProvider.method_1875 = (arg0: unknown, arg1: unknown) => {
    if (field_7062 !== field_7061) {
        return null;
    }
    if (arg0 === VarDomainType.field_295) {
        return (field_7094.list as ((arg0: typeof arg1) => ReturnType<typeof field_7094.list>) & typeof field_7094.list)(arg1);
    } else if (arg0 === VarDomainType.field_2071) {
        return (field_7095.list as ((arg0: typeof arg1) => ReturnType<typeof field_7095.list>) & typeof field_7095.list)(arg1);
    } else if (arg0 === VarDomainType.field_292) {
        return (field_7093.list as ((arg0: typeof arg1) => ReturnType<typeof field_7093.list>) & typeof field_7093.list)(arg1);
    } else if (arg0 === VarDomainType.field_2127) {
        return (field_7092.list as ((arg0: typeof arg1) => ReturnType<typeof field_7092.list>) & typeof field_7092.list)(arg1);
    } else if (arg0 === VarDomainType.field_2128) {
        return (field_7090.list as ((arg0: typeof arg1) => ReturnType<typeof field_7090.list>) & typeof field_7090.list)(arg1);
    } else if (arg0 === VarDomainType.field_2129) {
        return (field_7091.list as ((arg0: typeof arg1) => ReturnType<typeof field_7091.list>) & typeof field_7091.list)(arg1);
    } else {
        throw new Error('842 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 831 obf: bootstrap.bmp._vmm
ConfigProvider.method_1999 = (arg0: unknown) => {
    if (field_7062 !== field_7061) {
        return null;
    }
    return field_7089.list(arg0);
};

// 831 obf: bootstrap.bmp._pz
ConfigProvider.service = (): void => {
    if (field_7062 === field_7059) {
        if (field_7050.method_667(Js5Archive.field_1060) && field_7050.method_667(Js5Archive.field_1069) && field_7050.method_667(Js5Archive.field_1070) && field_7050.method_667(Js5Archive.field_1071) && field_7050.method_667(Js5Archive.field_1072) && field_7050.method_667(Js5Archive.field_1073) && field_7050.method_667(Js5Archive.field_1074) && field_7050.method_667(Js5Archive.field_1075) && field_7050.method_667(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_7050.method_667(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_7057 !== undefined) {
                if (field_7050.method_667(Js5Archive.field_1077) && field_7050.method_667(Js5Archive.field_1078)) {
                    field_7062 = field_7060;
                }
            } else {
                field_7062 = field_7060;
            }
        }
    } else if (field_7062 === field_7060) {
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1278.field_1267]) {
            field_7079 = ConfigTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1278,
                field_4304: (options) => new ParamType(options)
            });
            field_7063[Js5ConfigGroup_.field_1278.field_1267] = field_7079 as {
                list: (arg0: unknown) => unknown;
                method_1988: (arg0: number) => void;
                method_1987: () => void;
                method_1985: () => unknown;
            };
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1275.field_1267]) {
            field_7065 = new class_30({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050
            });
            field_7063[Js5ConfigGroup_.field_1275.field_1267] = field_7065 as {
                list: (arg0: unknown) => unknown;
                method_1988: (arg0: number) => void;
                method_1987: () => void;
                method_1985: () => unknown;
            };
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1271.field_1267]) {
            field_7072 = ConfigTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1271,
                field_4304: (options) => new InvType(options)
            });
            field_7063[Js5ConfigGroup_.field_1271.field_1267] = field_7072 as {
                list: (arg0: unknown) => unknown;
                method_1988: (arg0: number) => void;
                method_1987: () => void;
                method_1985: () => unknown;
            };
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1277.field_1267]) {
            field_7078 = new ObjTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                field_4228: field_7053,
                js5ResourceProvider: field_7050,
                field_1946: ConfigProvider
            });
            (field_7063[Js5ConfigGroup_.field_1277.field_1267] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1988: (arg0: number) => void;
                      method_1987: () => void;
                      method_1985: () => unknown;
                  }
                | ObjTypeList) = field_7078;
        }
        if (field_7057 !== undefined) {
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1285.field_1267]) {
                field_7081 = (
                    class_41 as ((arg0: {
                        field_1611: unknown;
                        field_1551: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_41) &
                        typeof class_41
                )({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050
                });
                field_7063[Js5ConfigGroup_.field_1285.field_1267] = field_7081 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1284.field_1267]) {
                field_7082 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_1611: unknown;
                        field_1551: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_2964: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    field_2964: field_7057
                });
                (field_7063[Js5ConfigGroup_.field_1284.field_1267] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_1988: (arg0: number) => void;
                          method_1987: () => void;
                          method_1985: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_7082;
            }
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1317.field_1267]) {
            field_7089 = new VarBitTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                field_1946: ConfigProvider
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1314.field_1267]) {
            field_7090 = new VarTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1314,
                field_4303: VarDomainType.field_2128
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1315.field_1267]) {
            field_7091 = new VarTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1315,
                field_4303: VarDomainType.field_2129
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1310.field_1267]) {
            field_7092 = new VarTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1310,
                field_4303: VarDomainType.field_2127
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1309.field_1267]) {
            field_7093 = new VarTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1309,
                field_4303: VarDomainType.field_292
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1308.field_1267]) {
            field_7094 = new VarTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1308,
                field_4303: VarDomainType.field_295
            });
        }
        if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1283.field_1267]) {
            field_7086 = ConfigTypeList({
                field_1611: field_7052,
                field_1551: field_7051,
                js5ResourceProvider: field_7050,
                configGroup: Js5ConfigGroup_.field_1283,
                field_4304: (options) => new StructType(options),
                field_4305: Js5Archive.field_1075
            });
            field_7063[Js5ConfigGroup_.field_1283.field_1267] = field_7086 as {
                list: (arg0: unknown) => unknown;
                method_1988: (arg0: number) => void;
                method_1987: () => void;
                method_1985: () => unknown;
            };
        }
        {
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1323.field_1267]) {
                field_7095 = new VarTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1323,
                    field_4303: VarDomainType.field_2071
                });
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1289.field_1267]) {
                field_7064 = new BASTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050
                });
                field_7063[Js5ConfigGroup_.field_1289.field_1267] = field_7064 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1280.field_1267]) {
                field_7066 = new class_98({ js5ResourceProvider: field_7050 });
                field_7063[Js5ConfigGroup_.field_1280.field_1267] = field_7066 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1266.field_1267]) {
                field_7067 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1266,
                    field_4304: (options) => new FloorUnderlayType(options)
                });
                field_7063[Js5ConfigGroup_.field_1266.field_1267] = field_7067 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1270.field_1267]) {
                field_7068 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1270,
                    field_4304: (options) => new FloorOverlayType(options)
                });
                field_7063[Js5ConfigGroup_.field_1270.field_1267] = field_7068 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1297.field_1267]) {
                field_7069 = new class_70({
                    js5ResourceProvider: field_7050,
                    field_1946: ConfigProvider,
                    field_2470: field_7054
                });
                field_7063[Js5ConfigGroup_.field_1297.field_1267] = field_7069 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1319.field_1267]) {
                field_7070 = new class_135({ js5ResourceProvider: field_7050 });
                field_7063[Js5ConfigGroup_.field_1319.field_1267] = field_7070 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1288.field_1267]) {
                field_7073 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1288,
                    field_4304: (options) => new LightType(options)
                });
                field_7063[Js5ConfigGroup_.field_1288.field_1267] = field_7073 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1269.field_1267]) {
                field_7071 = ConfigTypeList<IDKType>({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1269,
                    field_4304: (options) => new IDKType(options)
                });
                field_7063[Js5ConfigGroup_.field_1269.field_1267] = field_7071 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1272.field_1267]) {
                field_7074 = new LocTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    field_3139: field_7053,
                    js5ResourceProvider: field_7050,
                    field_1946: ConfigProvider,
                    field_2470: field_7054
                });
                (field_7063[Js5ConfigGroup_.field_1272.field_1267] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_1988: (arg0: number) => void;
                          method_1987: () => void;
                          method_1985: () => unknown;
                      }
                    | {
                          // 831 obf: bootstrap._ri
                          method_2670: (arg0: boolean) => void;
                      }) = field_7074;
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1293.field_1267]) {
                field_7075 = new MapElementTypeList({
                    js5ResourceProvider: field_7050,
                    field_1946: ConfigProvider,
                    field_2470: field_7054
                });
                field_7063[Js5ConfigGroup_.field_1293.field_1267] = field_7075 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1291.field_1267]) {
                field_7076 = new class_140({ js5ResourceProvider: field_7050 });
                field_7063[Js5ConfigGroup_.field_1291.field_1267] = field_7076 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1276.field_1267]) {
                field_7077 = new NPCTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    field_3139: field_7053,
                    js5ResourceProvider: field_7050,
                    field_1946: ConfigProvider,
                    field_2470: field_7054
                });
                (field_7063[Js5ConfigGroup_.field_1276.field_1267] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_1988: (arg0: number) => void;
                          method_1987: () => void;
                          method_1985: () => unknown;
                      }
                    | {
                          // 831 obf: bootstrap._ri
                          method_2670: (arg0: boolean) => void;
                      }) = field_7077;
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1292.field_1267]) {
                field_7080 = new QuestTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    field_1946: ConfigProvider
                });
                field_7063[Js5ConfigGroup_.field_1292.field_1267] = field_7080 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1322.field_1267]) {
                field_7083 = new SeqGroupTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050
                });
                field_7063[Js5ConfigGroup_.field_1322.field_1267] = field_7083 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1279.field_1267]) {
                field_7084 = new SeqTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    field_3136: field_7083
                });
                field_7063[Js5ConfigGroup_.field_1279.field_1267] = field_7084 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1286.field_1267]) {
                field_7085 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1286,
                    field_4304: (options) => new SkyBoxType(options)
                });
                field_7063[Js5ConfigGroup_.field_1286.field_1267] = field_7085 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1321.field_1267]) {
                field_7087 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1321,
                    field_4304: (options) => new class_118(options)
                });
                field_7063[Js5ConfigGroup_.field_1321.field_1267] = field_7087 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
            if (field_7055 === undefined || field_7055[Js5ConfigGroup_.field_1290.field_1267]) {
                field_7088 = ConfigTypeList({
                    field_1611: field_7052,
                    field_1551: field_7051,
                    js5ResourceProvider: field_7050,
                    configGroup: Js5ConfigGroup_.field_1290,
                    field_4304: (options) => new CursorType(options)
                });
                field_7063[Js5ConfigGroup_.field_1290.field_1267] = field_7088 as {
                    list: (arg0: unknown) => unknown;
                    method_1988: (arg0: number) => void;
                    method_1987: () => void;
                    method_1985: () => unknown;
                };
            }
        }
        field_7062 = field_7061;
    } else if (field_7062 === field_7061) {
        for (let var1 = 0; var1 < field_7063.length; var1++) {
            if (field_7063[var1] !== undefined) {
                field_7063[var1].method_1988(2e3);
            }
        }
        if (field_7056 && !field_7078.method_3521()) {
            field_7078.method_3921();
        }
        if (field_7058 && !field_7082.method_2499()) {
            field_7082.method_2500();
        }
    }
};

// 831 obf: bootstrap.bmp._ru
ConfigProvider.method_1987 = (): void => {
    for (let var1 = 0; var1 < field_7063.length; var1++) {
        if (field_7063[var1] !== undefined) {
            field_7063[var1].method_1987();
        }
    }
};
// 831 obf: bootstrap.bmp.C
const method_5270 = ConfigProvider.method_1987;

// 831 obf: bootstrap.bmp._qk
ConfigProvider.method_1985 = (arg0: number) => {
    return field_7063[arg0].method_1985();
};
// 831 obf: bootstrap.bmp.ae
const method_5271 = ConfigProvider.method_1985;
