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
import { class_106 } from '../../unidentified/class_106';
import { class_18 } from '../../unidentified/class_18';
import { class_112 } from '../../unidentified/class_112';
import { class_81 } from '../../unidentified/class_81';
import { class_51 } from '../../unidentified/class_51';
import { class_52 } from '../../unidentified/class_52';
import { class_116 } from '../../unidentified/class_116';
import { class_172 } from '../../unidentified/class_172';
import { class_50 } from '../../unidentified/class_50';

// 789 obf: bootstrap.qh.U
let field_6340: typeof Js5ResourceProvider;
// 789 obf: bootstrap.qh.e
let field_6341: unknown;
// 789 obf: bootstrap.qh.f
let field_6342: unknown;
// 789 obf: bootstrap.qh.d
let field_6343 = false;

// 789 obf: bootstrap.qh.a
let field_6344: unknown = null;
// 789 obf: bootstrap.qh.n
let field_6345: boolean[];
// 789 obf: bootstrap.qh.g
let field_6346 = false;
// 789 obf: bootstrap.qh.H
let field_6347: unknown;
// 789 obf: bootstrap.qh.Y
let field_6348 = false;
// 789 obf: bootstrap.qh.j
const field_6349 = 0;
// 789 obf: bootstrap.qh.V
const field_6350 = 1;
// 789 obf: bootstrap.qh.v
const field_6351 = 2;
// 789 obf: bootstrap.qh.ac
let field_6352 = field_6349;
// 789 obf: bootstrap.qh.A
const field_6353 = new Array<{
    list: (arg0: unknown) => unknown;
    method_2066: (arg0: number) => void;
    method_2065: () => void;
    method_2435: () => unknown;
}>(Js5ConfigGroup_.field_536 + 1);
// 789 obf: bootstrap.qh.r
let field_6354: unknown;
// 789 obf: bootstrap.qh.B
let field_6355: unknown;
// 789 obf: bootstrap.qh.F
let field_6356: unknown;
// 789 obf: bootstrap.qh.h
let field_6357: unknown;
// 789 obf: bootstrap.qh.G
let field_6358: unknown;
// 789 obf: bootstrap.qh.i
let field_6359: unknown;
// 789 obf: bootstrap.qh.aa
let field_6360: unknown;
// 789 obf: bootstrap.qh.C
let field_6361: unknown;
// 789 obf: bootstrap.qh.s
let field_6362: unknown;
// 789 obf: bootstrap.qh.E
let field_6363: unknown;
// 789 obf: bootstrap.qh.N
let field_6364: LocTypeList;
// 789 obf: bootstrap.qh.X
let field_6365: unknown;
// 789 obf: bootstrap.qh.D
let field_6366: unknown;
// 789 obf: bootstrap.qh.R
let field_6367: NPCTypeList;
// 789 obf: bootstrap.qh.t
let field_6368: ObjTypeList;

// 789 obf: bootstrap.qh.z
let field_6369: unknown;
// 789 obf: bootstrap.qh.ab
let field_6370: unknown;

// 789 obf: bootstrap.qh.q
let field_6371: unknown;
// 789 obf: bootstrap.qh.O
let field_6372: QuickChatPhraseTypeList;

// 789 obf: bootstrap.qh.M
let field_6373: unknown;
// 789 obf: bootstrap.qh.L
let field_6374: unknown;
// 789 obf: bootstrap.qh.x
let field_6375: unknown;
// 789 obf: bootstrap.qh.c
let field_6376: unknown;
// 789 obf: bootstrap.qh.m
let field_6377: unknown;
// 789 obf: bootstrap.qh.T
let field_6378: VarBitTypeList;
// 789 obf: bootstrap.qh.y
let field_6379: VarTypeList;

// 789 obf: bootstrap.qh.I
let field_6380: VarTypeList;
// 789 obf: bootstrap.qh.Q
let field_6381: VarTypeList;
// 789 obf: bootstrap.qh.S
// 789 obf: bootstrap.qh
export class ConfigProvider {
    private constructor() {}

    // 789 obf: bootstrap.qh._qq
    static method_2198(arg0: boolean): void {
        field_6343 = arg0;
        field_6364.method_2198(field_6343);
        field_6367.method_2198(field_6343);
        field_6368.method_2198(field_6343);
    }

    // 789 obf: bootstrap.qh._umk
    static method_2395(): ObjTypeList {
        return field_6368;
    }

    // 789 obf: bootstrap.qh._umm
    static method_2647(): unknown {
        return field_6370;
    }

    // 789 obf: bootstrap.qh._umn
    static method_3670(): QuickChatPhraseTypeList {
        return field_6372;
    }

    // 789 obf: bootstrap.qh._ump
    static method_3764(): VarTypeList {
        return field_6379;
    }

    // 789 obf: bootstrap.qh._umq
    static method_2238(): VarTypeList {
        return field_6381;
    }

    // 789 obf: bootstrap.qh._bi
    static method_27: (
        arg0: { method_129: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 789 obf: bootstrap.qh._enp
    static method_1493: (arg0: number, arg1: unknown) => unknown;

    // 789 obf: bootstrap.qh._ums
    static method_1829: (arg0: unknown, arg1: unknown) => unknown;

    // 789 obf: bootstrap.qh._umt
    static method_1891: (arg0: unknown) => unknown;

    // 789 obf: bootstrap.qh._ph
    static method_138: () => void;

    // 789 obf: bootstrap.qh._rb
    static method_2065: () => void;

    // 789 obf: bootstrap.qh._pu
    static method_2435: (arg0: number) => unknown;
}
// 789 obf: bootstrap.qh.b
let field_6383: VarTypeList;
// 789 obf: bootstrap.qh.Z
let field_6384: VarTypeList;

// 789 obf: bootstrap.qh._bi
Object.defineProperty(ConfigProvider, 'method_27', {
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
        field_6340 = arg0;
        field_6341 = arg1;
        field_6342 = arg2;
        field_6343 = arg3;
        field_6344 = arg4;
        field_6345 = arg5;
        field_6346 = arg6;
        field_6348 = arg8;
        field_6347 = arg7;
    }
});

// 789 obf: bootstrap.qh._enp
ConfigProvider.method_1493 = (arg0: number, arg1: unknown) => {
    if (field_6352 !== field_6351) {
        return null;
    }
    if (field_6353[arg0] !== undefined) {
        return field_6353[arg0].list(arg1);
    } else {
        throw new Error('1262 ' + arg0);
    }
};

// 789 obf: bootstrap.qh._ums
ConfigProvider.method_1829 = (arg0: unknown, arg1: unknown) => {
    if (field_6352 !== field_6351) {
        return null;
    }
    if (arg0 === VarDomainType.field_1665) {
        return (field_6384.list as ((arg0: typeof arg1) => ReturnType<typeof field_6384.list>) & typeof field_6384.list)(arg1);
    } else if (arg0 === VarDomainType.field_1611) {
        return (field_6383.list as ((arg0: typeof arg1) => ReturnType<typeof field_6383.list>) & typeof field_6383.list)(arg1);
    } else if (arg0 === VarDomainType.field_1756) {
        return (field_6381.list as ((arg0: typeof arg1) => ReturnType<typeof field_6381.list>) & typeof field_6381.list)(arg1);
    } else if (arg0 === VarDomainType.field_1757) {
        return (field_6379.list as ((arg0: typeof arg1) => ReturnType<typeof field_6379.list>) & typeof field_6379.list)(arg1);
    } else if (arg0 === VarDomainType.field_1758) {
        return (field_6380.list as ((arg0: typeof arg1) => ReturnType<typeof field_6380.list>) & typeof field_6380.list)(arg1);
    } else {
        throw new Error('1263 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 789 obf: bootstrap.qh._umt
ConfigProvider.method_1891 = (arg0: unknown) => {
    if (field_6352 !== field_6351) {
        return null;
    }
    return field_6378.list(arg0);
};

// 789 obf: bootstrap.qh._ph
ConfigProvider.method_138 = (): void => {
    if (field_6352 === field_6349) {
        if (field_6340.method_129(Js5Archive.JS5_CONFIG) && field_6340.method_129(Js5Archive.field_283) && field_6340.method_129(Js5Archive.field_284) && field_6340.method_129(Js5Archive.field_285) && field_6340.method_129(Js5Archive.field_286) && field_6340.method_129(Js5Archive.field_287) && field_6340.method_129(Js5Archive.field_288) && field_6340.method_129(Js5Archive.field_289) && field_6340.method_129(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_6340.method_129(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_6347 !== undefined) {
                if (field_6340.method_129(Js5Archive.field_291) && field_6340.method_129(Js5Archive.field_292)) {
                    field_6352 = field_6350;
                }
            } else {
                field_6352 = field_6350;
            }
        }
    } else if (field_6352 === field_6350) {
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_491.field_480]) {
            field_6369 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_491,
                field_3952: (options) => new class_172(options)
            });
            field_6353[Js5ConfigGroup_.field_491.field_480] = field_6369 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_502.field_480]) {
            field_6354 = new BASTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340
            });
            field_6353[Js5ConfigGroup_.field_502.field_480] = field_6354 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_493.field_480]) {
            field_6356 = new class_112({ js5ResourceProvider: field_6340 });
            field_6353[Js5ConfigGroup_.field_493.field_480] = field_6356 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_488.field_480]) {
            field_6355 = new class_18({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340
            });
            field_6353[Js5ConfigGroup_.field_488.field_480] = field_6355 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_479.field_480]) {
            field_6357 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_479,
                field_3952: (options) => new FloorUnderlayType(options)
            });
            field_6353[Js5ConfigGroup_.field_479.field_480] = field_6357 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_483.field_480]) {
            field_6358 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_483,
                field_3952: (options) => new class_116(options)
            });
            field_6353[Js5ConfigGroup_.field_483.field_480] = field_6358 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_510.field_480]) {
            field_6359 = new class_52({ js5ResourceProvider: field_6340 });
            field_6353[Js5ConfigGroup_.field_510.field_480] = field_6359 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_532.field_480]) {
            field_6360 = new class_51({ js5ResourceProvider: field_6340 });
            field_6353[Js5ConfigGroup_.field_532.field_480] = field_6360 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_484.field_480]) {
            field_6362 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_484,
                field_3952: (options) => new InvType(options)
            });
            field_6353[Js5ConfigGroup_.field_484.field_480] = field_6362 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_501.field_480]) {
            field_6363 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_501,
                field_3952: (options) => new LightType(options)
            });
            field_6353[Js5ConfigGroup_.field_501.field_480] = field_6363 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_482.field_480]) {
            field_6361 = ConfigTypeList<IDKType>({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_482,
                field_3952: (options) => new IDKType(options)
            });
            field_6353[Js5ConfigGroup_.field_482.field_480] = field_6361 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_485.field_480]) {
            field_6364 = new LocTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                field_2949: field_6343,
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider,
                field_2225: field_6344
            });
            (field_6353[Js5ConfigGroup_.field_485.field_480] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_2066: (arg0: number) => void;
                      method_2065: () => void;
                      method_2435: () => unknown;
                  }
                | {
                      // 789 obf: bootstrap._qq
                      method_2198: (arg0: boolean) => void;
                  }) = field_6364;
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_506.field_480]) {
            field_6365 = new MapElementTypeList({
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider,
                field_2225: field_6344
            });
            field_6353[Js5ConfigGroup_.field_506.field_480] = field_6365 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_504.field_480]) {
            field_6366 = new class_50({ js5ResourceProvider: field_6340 });
            field_6353[Js5ConfigGroup_.field_504.field_480] = field_6366 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_489.field_480]) {
            field_6367 = new NPCTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                field_2949: field_6343,
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider,
                field_2225: field_6344
            });
            (field_6353[Js5ConfigGroup_.field_489.field_480] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_2066: (arg0: number) => void;
                      method_2065: () => void;
                      method_2435: () => unknown;
                  }
                | {
                      // 789 obf: bootstrap._qq
                      method_2198: (arg0: boolean) => void;
                  }) = field_6367;
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_490.field_480]) {
            field_6368 = new ObjTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                field_4010: field_6343,
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider
            });
            (field_6353[Js5ConfigGroup_.field_490.field_480] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_2066: (arg0: number) => void;
                      method_2065: () => void;
                      method_2435: () => unknown;
                  }
                | ObjTypeList) = field_6368;
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_505.field_480]) {
            field_6370 = new QuestTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider
            });
            field_6353[Js5ConfigGroup_.field_505.field_480] = field_6370 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6347 !== undefined) {
            if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_498.field_480]) {
                field_6371 = (
                    class_81 as ((arg0: {
                        field_1294: unknown;
                        field_1269: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_81) &
                        typeof class_81
                )({
                    field_1294: field_6342,
                    field_1269: field_6341,
                    js5ResourceProvider: field_6340
                });
                field_6353[Js5ConfigGroup_.field_498.field_480] = field_6371 as {
                    list: (arg0: unknown) => unknown;
                    method_2066: (arg0: number) => void;
                    method_2065: () => void;
                    method_2435: () => unknown;
                };
            }
            if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_497.field_480]) {
                field_6372 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_1294: unknown;
                        field_1269: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_4020: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_1294: field_6342,
                    field_1269: field_6341,
                    js5ResourceProvider: field_6340,
                    field_4020: field_6347
                });
                (field_6353[Js5ConfigGroup_.field_497.field_480] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_2066: (arg0: number) => void;
                          method_2065: () => void;
                          method_2435: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_6372;
            }
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_535.field_480]) {
            field_6373 = new SeqGroupTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340
            });
            field_6353[Js5ConfigGroup_.field_535.field_480] = field_6373 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_492.field_480]) {
            field_6374 = new SeqTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                field_4014: field_6373
            });
            field_6353[Js5ConfigGroup_.field_492.field_480] = field_6374 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_499.field_480]) {
            field_6375 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_499,
                field_3952: (options) => new SkyBoxType(options)
            });
            field_6353[Js5ConfigGroup_.field_499.field_480] = field_6375 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_496.field_480]) {
            field_6376 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_496,
                field_3952: (options) => new StructType(options),
                field_3953: Js5Archive.field_289
            });
            field_6353[Js5ConfigGroup_.field_496.field_480] = field_6376 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_534.field_480]) {
            field_6377 = ConfigTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_534,
                field_3952: (options) => new class_106(options)
            });
            field_6353[Js5ConfigGroup_.field_534.field_480] = field_6377 as {
                list: (arg0: unknown) => unknown;
                method_2066: (arg0: number) => void;
                method_2065: () => void;
                method_2435: () => unknown;
            };
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_530.field_480]) {
            field_6378 = new VarBitTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                field_1523: ConfigProvider
            });
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_527.field_480]) {
            field_6379 = new VarTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_527,
                field_3999: VarDomainType.field_1757
            });
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_528.field_480]) {
            field_6380 = new VarTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_528,
                field_3999: VarDomainType.field_1758
            });
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_523.field_480]) {
            field_6381 = new VarTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_523,
                field_3999: VarDomainType.field_1756
            });
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_522.field_480]) {
            field_6383 = new VarTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_522,
                field_3999: VarDomainType.field_1611
            });
        }
        if (field_6345 === undefined || field_6345[Js5ConfigGroup_.field_521.field_480]) {
            field_6384 = new VarTypeList({
                field_1294: field_6342,
                field_1269: field_6341,
                js5ResourceProvider: field_6340,
                configGroup: Js5ConfigGroup_.field_521,
                field_3999: VarDomainType.field_1665
            });
        }
        field_6352 = field_6351;
    } else if (field_6352 === field_6351) {
        for (let var1 = 0; var1 < field_6353.length; var1++) {
            if (field_6353[var1] !== undefined) {
                field_6353[var1].method_2066(2e3);
            }
        }
        if (field_6346 && !field_6368.method_2396()) {
            field_6368.method_3749();
        }
        if (field_6348 && !field_6372.method_3762()) {
            field_6372.method_3763();
        }
    }
};

// 789 obf: bootstrap.qh._rb
ConfigProvider.method_2065 = (): void => {
    for (let var1 = 0; var1 < field_6353.length; var1++) {
        if (field_6353[var1] !== undefined) {
            field_6353[var1].method_2065();
        }
    }
};
// 789 obf: bootstrap.qh.P
const method_5069 = ConfigProvider.method_2065;

// 789 obf: bootstrap.qh._pu
ConfigProvider.method_2435 = (arg0: number) => {
    return field_6353[arg0].method_2435();
};
// 789 obf: bootstrap.qh.k
const method_5070 = ConfigProvider.method_2435;
