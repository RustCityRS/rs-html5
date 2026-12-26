import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
import { FloorUnderlayType } from '../../game/runetek5/config/flutype/FloorUnderlayType';
import { IDKType } from '../../game/runetek5/config/idktype/IDKType';
import { InvType } from '../../game/runetek5/config/invtype/InvType';
import { LightType } from '../../game/runetek5/config/lighttype/LightType';
import { LocTypeList } from '../../game/runetek5/config/loctype/LocTypeList';
import { MapElementTypeList } from '../../game/runetek5/config/meltype/MapElementTypeList';
import { NPCTypeList } from '../../game/runetek5/config/npctype/NPCTypeList';
import { ObjTypeList } from '../../game/runetek5/config/objtype/ObjTypeList';
import { QuestTypeList } from '../../game/runetek5/config/questtype/QuestTypeList';
import { QuickChatPhraseTypeList } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseTypeList';
import { SeqGroupTypeList } from '../../game/runetek5/config/seqtype/SeqGroupTypeList';
import { SeqTypeList } from '../../game/runetek5/config/seqtype/SeqTypeList';
import { SkyBoxType } from '../../game/runetek5/config/skyboxtype/SkyBoxType';
import { StructType } from '../../game/runetek5/config/structtype/StructType';
import { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import { VarBitTypeList } from '../../game/runetek5/config/vartype/bit/VarBitTypeList';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { class_116 } from '../../unidentified/class_116';
import { class_128 } from '../../unidentified/class_128';
import { class_43 } from '../../unidentified/class_43';
import { class_121 } from '../../unidentified/class_121';
import { class_14 } from '../../unidentified/class_14';
import { class_39 } from '../../unidentified/class_39';
import { class_21 } from '../../unidentified/class_21';
import { class_124 } from '../../unidentified/class_124';
import { class_46 } from '../../unidentified/class_46';

// 783 obf: bootstrap.bkl.U
let field_6272: typeof Js5ResourceProvider;
// 783 obf: bootstrap.bkl.e
let field_6273: unknown;
// 783 obf: bootstrap.bkl.f
let field_6274: unknown;
// 783 obf: bootstrap.bkl.d
let field_6275 = false;

// 783 obf: bootstrap.bkl.ab
let field_6276: unknown = null;
// 783 obf: bootstrap.bkl.n
let field_6277: boolean[];
// 783 obf: bootstrap.bkl.g
let field_6278 = false;
// 783 obf: bootstrap.bkl.O
let field_6279: unknown;
// 783 obf: bootstrap.bkl.X
let field_6280 = false;
// 783 obf: bootstrap.bkl.j
const field_6281 = 0;
// 783 obf: bootstrap.bkl.T
const field_6282 = 1;
// 783 obf: bootstrap.bkl.z
const field_6283 = 2;
// 783 obf: bootstrap.bkl.ac
let field_6284 = field_6281;
// 783 obf: bootstrap.bkl.B
const field_6285 = new Array<{
    list: (arg0: unknown) => unknown;
    method_1895: (arg0: number) => void;
    method_1894: () => void;
    method_1892: () => unknown;
}>(Js5ConfigGroup_.field_1172 + 1);
// 783 obf: bootstrap.bkl.s
let field_6286: unknown;
// 783 obf: bootstrap.bkl.C
let field_6287: unknown;
// 783 obf: bootstrap.bkl.G
let field_6288: unknown;
// 783 obf: bootstrap.bkl.h
let field_6289: unknown;
// 783 obf: bootstrap.bkl.H
let field_6290: unknown;
// 783 obf: bootstrap.bkl.i
let field_6291: unknown;
// 783 obf: bootstrap.bkl.Z
let field_6292: unknown;
// 783 obf: bootstrap.bkl.D
let field_6293: unknown;
// 783 obf: bootstrap.bkl.t
let field_6294: unknown;
// 783 obf: bootstrap.bkl.F
let field_6295: unknown;
// 783 obf: bootstrap.bkl.L
let field_6296: LocTypeList;
// 783 obf: bootstrap.bkl.V
let field_6297: unknown;
// 783 obf: bootstrap.bkl.E
let field_6298: unknown;
// 783 obf: bootstrap.bkl.Q
let field_6299: NPCTypeList;
// 783 obf: bootstrap.bkl.u
let field_6300: ObjTypeList;

// 783 obf: bootstrap.bkl.A
let field_6301: unknown;
// 783 obf: bootstrap.bkl.aa
let field_6302: unknown;

// 783 obf: bootstrap.bkl.r
let field_6303: unknown;
// 783 obf: bootstrap.bkl.N
let field_6304: QuickChatPhraseTypeList;

// 783 obf: bootstrap.bkl.K
let field_6305: unknown;
// 783 obf: bootstrap.bkl.J
let field_6306: unknown;
// 783 obf: bootstrap.bkl.x
let field_6307: unknown;
// 783 obf: bootstrap.bkl.c
let field_6308: unknown;
// 783 obf: bootstrap.bkl.m
let field_6309: unknown;
// 783 obf: bootstrap.bkl.S
let field_6310: VarBitTypeList;
// 783 obf: bootstrap.bkl.y
let field_6311: VarTypeList;

// 783 obf: bootstrap.bkl.I
let field_6312: VarTypeList;
// 783 obf: bootstrap.bkl.P
let field_6313: VarTypeList;
// 783 obf: bootstrap.bkl.R
// 783 obf: bootstrap.bkl
export class ConfigProvider {
    private constructor() {}

    // 783 obf: bootstrap.bkl._qs
    static method_1893(arg0: boolean): void {
        field_6275 = arg0;
        field_6296.method_1893(field_6275);
        field_6299.method_1893(field_6275);
        field_6300.method_1893(field_6275);
    }

    // 783 obf: bootstrap.bkl._ubk
    static method_2577(): ObjTypeList {
        return field_6300;
    }

    // 783 obf: bootstrap.bkl._ubl
    static method_3629(): unknown {
        return field_6302;
    }

    // 783 obf: bootstrap.bkl._ubm
    static method_3486(): QuickChatPhraseTypeList {
        return field_6304;
    }

    // 783 obf: bootstrap.bkl._ubn
    static method_1907(): VarTypeList {
        return field_6311;
    }

    // 783 obf: bootstrap.bkl._ubp
    static method_2619(): VarTypeList {
        return field_6313;
    }

    // 783 obf: bootstrap.bkl._bg
    static method_1: (
        arg0: { method_307: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 783 obf: bootstrap.bkl._elb
    static method_2019: (arg0: number, arg1: unknown) => unknown;

    // 783 obf: bootstrap.bkl._ubr
    static method_1884: (arg0: unknown, arg1: unknown) => unknown;

    // 783 obf: bootstrap.bkl._ubt
    static method_1839: (arg0: unknown) => unknown;

    // 783 obf: bootstrap.bkl._pf
    static method_46: () => void;

    // 783 obf: bootstrap.bkl._re
    static method_1894: () => void;

    // 783 obf: bootstrap.bkl._pu
    static method_1892: (arg0: number) => unknown;
}
// 783 obf: bootstrap.bkl.b
let field_6315: VarTypeList;
// 783 obf: bootstrap.bkl.Y
let field_6316: VarTypeList;

// 783 obf: bootstrap.bkl._bg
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
        field_6272 = arg0;
        field_6273 = arg1;
        field_6274 = arg2;
        field_6275 = arg3;
        field_6276 = arg4;
        field_6277 = arg5;
        field_6278 = arg6;
        field_6280 = arg8;
        field_6279 = arg7;
    }
});

// 783 obf: bootstrap.bkl._elb
ConfigProvider.method_2019 = (arg0: number, arg1: unknown) => {
    if (field_6284 !== field_6283) {
        return null;
    }
    if (field_6285[arg0] !== undefined) {
        return field_6285[arg0].list(arg1);
    } else {
        throw new Error('1721 ' + arg0);
    }
};

// 783 obf: bootstrap.bkl._ubr
ConfigProvider.method_1884 = (arg0: unknown, arg1: unknown) => {
    if (field_6284 !== field_6283) {
        return null;
    }
    if (arg0 === VarDomainType.field_1812) {
        return (field_6316.list as ((arg0: typeof arg1) => ReturnType<typeof field_6316.list>) & typeof field_6316.list)(arg1);
    } else if (arg0 === VarDomainType.field_1804) {
        return (field_6315.list as ((arg0: typeof arg1) => ReturnType<typeof field_6315.list>) & typeof field_6315.list)(arg1);
    } else if (arg0 === VarDomainType.field_1817) {
        return (field_6313.list as ((arg0: typeof arg1) => ReturnType<typeof field_6313.list>) & typeof field_6313.list)(arg1);
    } else if (arg0 === VarDomainType.field_1818) {
        return (field_6311.list as ((arg0: typeof arg1) => ReturnType<typeof field_6311.list>) & typeof field_6311.list)(arg1);
    } else if (arg0 === VarDomainType.field_1819) {
        return (field_6312.list as ((arg0: typeof arg1) => ReturnType<typeof field_6312.list>) & typeof field_6312.list)(arg1);
    } else {
        throw new Error('1722 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 783 obf: bootstrap.bkl._ubt
ConfigProvider.method_1839 = (arg0: unknown) => {
    if (field_6284 !== field_6283) {
        return null;
    }
    return field_6310.list(arg0);
};

// 783 obf: bootstrap.bkl._pf
ConfigProvider.method_46 = (): void => {
    if (field_6284 === field_6281) {
        if (field_6272.method_307(Js5Archive.JS5_CONFIG) && field_6272.method_307(Js5Archive.field_1002) && field_6272.method_307(Js5Archive.field_1003) && field_6272.method_307(Js5Archive.field_1004) && field_6272.method_307(Js5Archive.field_1005) && field_6272.method_307(Js5Archive.field_1006) && field_6272.method_307(Js5Archive.field_1007) && field_6272.method_307(Js5Archive.field_1008) && field_6272.method_307(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_6272.method_307(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_6279 !== undefined) {
                if (field_6272.method_307(Js5Archive.field_1010) && field_6272.method_307(Js5Archive.field_1011)) {
                    field_6284 = field_6282;
                }
            } else {
                field_6284 = field_6282;
            }
        }
    } else if (field_6284 === field_6282) {
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1127.field_634]) {
            field_6301 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1127,
                field_3822: (options) => new class_128(options)
            });
            field_6285[Js5ConfigGroup_.field_1127.field_634] = field_6301 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1138.field_634]) {
            field_6286 = new BASTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272
            });
            field_6285[Js5ConfigGroup_.field_1138.field_634] = field_6286 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1129.field_634]) {
            field_6288 = new class_21({ js5ResourceProvider: field_6272 });
            field_6285[Js5ConfigGroup_.field_1129.field_634] = field_6288 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1124.field_634]) {
            field_6287 = new class_43({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272
            });
            field_6285[Js5ConfigGroup_.field_1124.field_634] = field_6287 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1116.field_634]) {
            field_6289 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1116,
                field_3822: (options) => new FloorUnderlayType(options)
            });
            field_6285[Js5ConfigGroup_.field_1116.field_634] = field_6289 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1119.field_634]) {
            field_6290 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1119,
                field_3822: (options) => new class_124(options)
            });
            field_6285[Js5ConfigGroup_.field_1119.field_634] = field_6290 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1146.field_634]) {
            field_6291 = new class_116({ js5ResourceProvider: field_6272 });
            field_6285[Js5ConfigGroup_.field_1146.field_634] = field_6291 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1168.field_634]) {
            field_6292 = new class_46({ js5ResourceProvider: field_6272 });
            field_6285[Js5ConfigGroup_.field_1168.field_634] = field_6292 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1120.field_634]) {
            field_6294 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1120,
                field_3822: (options) => new InvType(options)
            });
            field_6285[Js5ConfigGroup_.field_1120.field_634] = field_6294 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1137.field_634]) {
            field_6295 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1137,
                field_3822: (options) => new LightType(options)
            });
            field_6285[Js5ConfigGroup_.field_1137.field_634] = field_6295 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1118.field_634]) {
            field_6293 = ConfigTypeList<IDKType>({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1118,
                field_3822: (options) => new IDKType(options)
            });
            field_6285[Js5ConfigGroup_.field_1118.field_634] = field_6293 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1121.field_634]) {
            field_6296 = new LocTypeList({
                field_650: field_6274,
                field_604: field_6273,
                field_2051: field_6275,
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider,
                field_2053: field_6276
            });
            (field_6285[Js5ConfigGroup_.field_1121.field_634] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1895: (arg0: number) => void;
                      method_1894: () => void;
                      method_1892: () => unknown;
                  }
                | {
                      // 783 obf: bootstrap._qs
                      method_1893: (arg0: boolean) => void;
                  }) = field_6296;
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1142.field_634]) {
            field_6297 = new MapElementTypeList({
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider,
                field_2053: field_6276
            });
            field_6285[Js5ConfigGroup_.field_1142.field_634] = field_6297 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1140.field_634]) {
            field_6298 = new class_121({ js5ResourceProvider: field_6272 });
            field_6285[Js5ConfigGroup_.field_1140.field_634] = field_6298 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1125.field_634]) {
            field_6299 = new NPCTypeList({
                field_650: field_6274,
                field_604: field_6273,
                field_2051: field_6275,
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider,
                field_2053: field_6276
            });
            (field_6285[Js5ConfigGroup_.field_1125.field_634] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1895: (arg0: number) => void;
                      method_1894: () => void;
                      method_1892: () => unknown;
                  }
                | {
                      // 783 obf: bootstrap._qs
                      method_1893: (arg0: boolean) => void;
                  }) = field_6299;
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1126.field_634]) {
            field_6300 = new ObjTypeList({
                field_650: field_6274,
                field_604: field_6273,
                field_3586: field_6275,
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider
            });
            (field_6285[Js5ConfigGroup_.field_1126.field_634] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1895: (arg0: number) => void;
                      method_1894: () => void;
                      method_1892: () => unknown;
                  }
                | ObjTypeList) = field_6300;
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1141.field_634]) {
            field_6302 = new QuestTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider
            });
            field_6285[Js5ConfigGroup_.field_1141.field_634] = field_6302 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6279 !== undefined) {
            if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1134.field_634]) {
                field_6303 = (
                    class_14 as ((arg0: {
                        field_650: unknown;
                        field_604: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_14) &
                        typeof class_14
                )({
                    field_650: field_6274,
                    field_604: field_6273,
                    js5ResourceProvider: field_6272
                });
                field_6285[Js5ConfigGroup_.field_1134.field_634] = field_6303 as {
                    list: (arg0: unknown) => unknown;
                    method_1895: (arg0: number) => void;
                    method_1894: () => void;
                    method_1892: () => unknown;
                };
            }
            if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1133.field_634]) {
                field_6304 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_650: unknown;
                        field_604: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_3693: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_650: field_6274,
                    field_604: field_6273,
                    js5ResourceProvider: field_6272,
                    field_3693: field_6279
                });
                (field_6285[Js5ConfigGroup_.field_1133.field_634] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_1895: (arg0: number) => void;
                          method_1894: () => void;
                          method_1892: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_6304;
            }
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1171.field_634]) {
            field_6305 = new SeqGroupTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272
            });
            field_6285[Js5ConfigGroup_.field_1171.field_634] = field_6305 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1128.field_634]) {
            field_6306 = new SeqTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                field_3906: field_6305
            });
            field_6285[Js5ConfigGroup_.field_1128.field_634] = field_6306 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1135.field_634]) {
            field_6307 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1135,
                field_3822: (options) => new SkyBoxType(options)
            });
            field_6285[Js5ConfigGroup_.field_1135.field_634] = field_6307 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1132.field_634]) {
            field_6308 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1132,
                field_3822: (options) => new StructType(options),
                field_3823: Js5Archive.field_1008
            });
            field_6285[Js5ConfigGroup_.field_1132.field_634] = field_6308 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1170.field_634]) {
            field_6309 = ConfigTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1170,
                field_3822: (options) => new class_39(options)
            });
            field_6285[Js5ConfigGroup_.field_1170.field_634] = field_6309 as {
                list: (arg0: unknown) => unknown;
                method_1895: (arg0: number) => void;
                method_1894: () => void;
                method_1892: () => unknown;
            };
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1166.field_634]) {
            field_6310 = new VarBitTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                field_2052: ConfigProvider
            });
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1163.field_634]) {
            field_6311 = new VarTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1163,
                field_3905: VarDomainType.field_1818
            });
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1164.field_634]) {
            field_6312 = new VarTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1164,
                field_3905: VarDomainType.field_1819
            });
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1159.field_634]) {
            field_6313 = new VarTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1159,
                field_3905: VarDomainType.field_1817
            });
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1158.field_634]) {
            field_6315 = new VarTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1158,
                field_3905: VarDomainType.field_1804
            });
        }
        if (field_6277 === undefined || field_6277[Js5ConfigGroup_.field_1157.field_634]) {
            field_6316 = new VarTypeList({
                field_650: field_6274,
                field_604: field_6273,
                js5ResourceProvider: field_6272,
                configGroup: Js5ConfigGroup_.field_1157,
                field_3905: VarDomainType.field_1812
            });
        }
        field_6284 = field_6283;
    } else if (field_6284 === field_6283) {
        for (let var1 = 0; var1 < field_6285.length; var1++) {
            if (field_6285[var1] !== undefined) {
                field_6285[var1].method_1895(2e3);
            }
        }
        if (field_6278 && !field_6300.method_2578()) {
            field_6300.method_3287();
        }
        if (field_6280 && !field_6304.method_3487()) {
            field_6304.method_3755();
        }
    }
};

// 783 obf: bootstrap.bkl._re
ConfigProvider.method_1894 = (): void => {
    for (let var1 = 0; var1 < field_6285.length; var1++) {
        if (field_6285[var1] !== undefined) {
            field_6285[var1].method_1894();
        }
    }
};
// 783 obf: bootstrap.bkl.M
const method_4959 = ConfigProvider.method_1894;

// 783 obf: bootstrap.bkl._pu
ConfigProvider.method_1892 = (arg0: number) => {
    return field_6285[arg0].method_1892();
};
// 783 obf: bootstrap.bkl.k
const method_4960 = ConfigProvider.method_1892;
