import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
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
import { class_138 } from '../../unidentified/class_138';
import { class_162 } from '../../unidentified/class_162';
import { class_172 } from '../../unidentified/class_172';
import { class_81 } from '../../unidentified/class_81';
import { class_167 } from '../../unidentified/class_167';
import { class_16 } from '../../unidentified/class_16';
import { class_171 } from '../../unidentified/class_171';
import { class_141 } from '../../unidentified/class_141';
import { class_154 } from '../../unidentified/class_154';
import { class_89 } from '../../unidentified/class_89';

// 780 obf: bootstrap.zr.Q
let field_5412: typeof Js5ResourceProvider;
// 780 obf: bootstrap.zr.c
let field_5413: unknown;
// 780 obf: bootstrap.zr.d
let field_5414: unknown;
// 780 obf: bootstrap.zr.aa
let field_5415 = false;

// 780 obf: bootstrap.zr.Z
let field_5416: unknown = null;
// 780 obf: bootstrap.zr.k
let field_5417: boolean[];
// 780 obf: bootstrap.zr.e
let field_5418 = false;
// 780 obf: bootstrap.zr.H
let field_5419: unknown;
// 780 obf: bootstrap.zr.V
let field_5420 = false;
// 780 obf: bootstrap.zr.h
const field_5421 = 0;
// 780 obf: bootstrap.zr.S
const field_5422 = 1;
// 780 obf: bootstrap.zr.r
const field_5423 = 2;
// 780 obf: bootstrap.zr.ab
let field_5424 = field_5421;
// 780 obf: bootstrap.zr.v
const field_5425 = new Array<{
    list: (arg0: unknown) => unknown;
    method_1808: (arg0: number) => void;
    method_1807: () => void;
    method_1806: () => unknown;
}>(Js5ConfigGroup_.field_383 + 1);
// 780 obf: bootstrap.zr.n
let field_5426: unknown;
// 780 obf: bootstrap.zr.x
let field_5427: unknown;
// 780 obf: bootstrap.zr.B
let field_5428: unknown;
// 780 obf: bootstrap.zr.f
let field_5429: unknown;
// 780 obf: bootstrap.zr.C
let field_5430: unknown;
// 780 obf: bootstrap.zr.g
let field_5431: unknown;
// 780 obf: bootstrap.zr.X
let field_5432: unknown;
// 780 obf: bootstrap.zr.y
let field_5433: unknown;
// 780 obf: bootstrap.zr.o
let field_5434: unknown;
// 780 obf: bootstrap.zr.A
let field_5435: unknown;
// 780 obf: bootstrap.zr.J
let field_5436: LocTypeList;
// 780 obf: bootstrap.zr.U
let field_5437: unknown;
// 780 obf: bootstrap.zr.z
let field_5438: unknown;
// 780 obf: bootstrap.zr.N
let field_5439: NPCTypeList;
// 780 obf: bootstrap.zr.p
let field_5440: ObjTypeList;

// 780 obf: bootstrap.zr.t
let field_5441: unknown;
// 780 obf: bootstrap.zr.Y
let field_5442: unknown;

// 780 obf: bootstrap.zr.m
let field_5443: unknown;
// 780 obf: bootstrap.zr.L
let field_5444: QuickChatPhraseTypeList;

// 780 obf: bootstrap.zr.F
let field_5445: unknown;
// 780 obf: bootstrap.zr.E
let field_5446: unknown;
// 780 obf: bootstrap.zr.q
let field_5447: unknown;
// 780 obf: bootstrap.zr.b
let field_5448: unknown;
// 780 obf: bootstrap.zr.j
let field_5449: unknown;
// 780 obf: bootstrap.zr.R
let field_5450: VarBitTypeList;
// 780 obf: bootstrap.zr.s
let field_5451: VarTypeList;

// 780 obf: bootstrap.zr.D
let field_5452: VarTypeList;
// 780 obf: bootstrap.zr.M
let field_5453: VarTypeList;
// 780 obf: bootstrap.zr.O
// 780 obf: bootstrap.zr
export class ConfigProvider {
    private constructor() {}

    // 780 obf: bootstrap.zr._qs
    static method_1982(arg0: boolean): void {
        field_5415 = arg0;
        field_5436.method_1982(field_5415);
        field_5439.method_1982(field_5415);
        field_5440.method_1982(field_5415);
    }

    // 780 obf: bootstrap.zr._tzy
    static method_2258(): ObjTypeList {
        return field_5440;
    }

    // 780 obf: bootstrap.zr._tzz
    static method_2259(): unknown {
        return field_5442;
    }

    // 780 obf: bootstrap.zr._uaa
    static method_2260(): QuickChatPhraseTypeList {
        return field_5444;
    }

    // 780 obf: bootstrap.zr._uac
    static method_2261(): VarTypeList {
        return field_5451;
    }

    // 780 obf: bootstrap.zr._uae
    static method_2262(): VarTypeList {
        return field_5453;
    }

    // 780 obf: bootstrap.zr._bi
    static method_7: (
        arg0: { method_536: (arg0: unknown) => unknown },
        arg1: unknown,
        arg2: unknown,
        arg3: boolean,
        arg4: unknown,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ) => void;

    // 780 obf: bootstrap.zr._elu
    static method_1446: (arg0: number, arg1: unknown) => unknown;

    // 780 obf: bootstrap.zr._uag
    static method_1975: (arg0: unknown, arg1: unknown) => unknown;

    // 780 obf: bootstrap.zr._uah
    static method_1921: (arg0: unknown) => unknown;

    // 780 obf: bootstrap.zr._oy
    static method_452: () => void;

    // 780 obf: bootstrap.zr._rd
    static method_1807: () => void;

    // 780 obf: bootstrap.zr._pv
    static method_1806: (arg0: number) => unknown;
}
// 780 obf: bootstrap.zr.a
let field_5455: VarTypeList;
// 780 obf: bootstrap.zr.W
let field_5456: VarTypeList;

// 780 obf: bootstrap.zr._bi
Object.defineProperty(ConfigProvider, 'method_7', {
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
        field_5412 = arg0;
        field_5413 = arg1;
        field_5414 = arg2;
        field_5415 = arg3;
        field_5416 = arg4;
        field_5417 = arg5;
        field_5418 = arg6;
        field_5420 = arg8;
        field_5419 = arg7;
    }
});

// 780 obf: bootstrap.zr._elu
ConfigProvider.method_1446 = (arg0: number, arg1: unknown) => {
    if (field_5424 !== field_5423) {
        return null;
    }
    if (field_5425[arg0] !== undefined) {
        return field_5425[arg0].list(arg1);
    } else {
        throw new Error('1436 ' + arg0);
    }
};

// 780 obf: bootstrap.zr._uag
ConfigProvider.method_1975 = (arg0: unknown, arg1: unknown) => {
    if (field_5424 !== field_5423) {
        return null;
    }
    if (arg0 === VarDomainType.field_1440) {
        return (field_5456.list as ((arg0: typeof arg1) => ReturnType<typeof field_5456.list>) & typeof field_5456.list)(arg1);
    } else if (arg0 === VarDomainType.field_1439) {
        return (field_5455.list as ((arg0: typeof arg1) => ReturnType<typeof field_5455.list>) & typeof field_5455.list)(arg1);
    } else if (arg0 === VarDomainType.field_2565) {
        return (field_5453.list as ((arg0: typeof arg1) => ReturnType<typeof field_5453.list>) & typeof field_5453.list)(arg1);
    } else if (arg0 === VarDomainType.field_2566) {
        return (field_5451.list as ((arg0: typeof arg1) => ReturnType<typeof field_5451.list>) & typeof field_5451.list)(arg1);
    } else if (arg0 === VarDomainType.field_2567) {
        return (field_5452.list as ((arg0: typeof arg1) => ReturnType<typeof field_5452.list>) & typeof field_5452.list)(arg1);
    } else {
        throw new Error('1437 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
    }
};

// 780 obf: bootstrap.zr._uah
ConfigProvider.method_1921 = (arg0: unknown) => {
    if (field_5424 !== field_5423) {
        return null;
    }
    return field_5450.list(arg0);
};

// 780 obf: bootstrap.zr._oy
ConfigProvider.method_452 = (): void => {
    if (field_5424 === field_5421) {
        if (field_5412.method_536(Js5Archive.JS5_CONFIG) && field_5412.method_536(Js5Archive.field_882) && field_5412.method_536(Js5Archive.field_883) && field_5412.method_536(Js5Archive.field_884) && field_5412.method_536(Js5Archive.field_885) && field_5412.method_536(Js5Archive.field_886) && field_5412.method_536(Js5Archive.field_887) && field_5412.method_536(Js5Archive.field_888) && field_5412.method_536(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_5412.method_536(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
            if (field_5419 !== undefined) {
                if (field_5412.method_536(Js5Archive.field_890) && field_5412.method_536(Js5Archive.field_891)) {
                    field_5424 = field_5422;
                }
            } else {
                field_5424 = field_5422;
            }
        }
    } else if (field_5424 === field_5422) {
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_338.field_327]) {
            field_5441 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_338,
                field_2848: (options) => new class_162(options)
            });
            field_5425[Js5ConfigGroup_.field_338.field_327] = field_5441 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_349.field_327]) {
            field_5426 = new BASTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412
            });
            field_5425[Js5ConfigGroup_.field_349.field_327] = field_5426 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_340.field_327]) {
            field_5428 = new class_167({ js5ResourceProvider: field_5412 });
            field_5425[Js5ConfigGroup_.field_340.field_327] = field_5428 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_335.field_327]) {
            field_5427 = new class_154({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412
            });
            field_5425[Js5ConfigGroup_.field_335.field_327] = field_5427 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_326.field_327]) {
            field_5429 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_326,
                field_2848: (options) => new class_81(options)
            });
            field_5425[Js5ConfigGroup_.field_326.field_327] = field_5429 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_330.field_327]) {
            field_5430 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_330,
                field_2848: (options) => new class_141(options)
            });
            field_5425[Js5ConfigGroup_.field_330.field_327] = field_5430 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_357.field_327]) {
            field_5431 = new class_16({ js5ResourceProvider: field_5412 });
            field_5425[Js5ConfigGroup_.field_357.field_327] = field_5431 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_379.field_327]) {
            field_5432 = new class_172({ js5ResourceProvider: field_5412 });
            field_5425[Js5ConfigGroup_.field_379.field_327] = field_5432 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_331.field_327]) {
            field_5434 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_331,
                field_2848: (options) => new InvType(options)
            });
            field_5425[Js5ConfigGroup_.field_331.field_327] = field_5434 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_348.field_327]) {
            field_5435 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_348,
                field_2848: (options) => new LightType(options)
            });
            field_5425[Js5ConfigGroup_.field_348.field_327] = field_5435 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_329.field_327]) {
            field_5433 = ConfigTypeList<IDKType>({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_329,
                field_2848: (options) => new IDKType(options)
            });
            field_5425[Js5ConfigGroup_.field_329.field_327] = field_5433 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_332.field_327]) {
            field_5436 = new LocTypeList({
                field_766: field_5414,
                field_729: field_5413,
                field_2651: field_5415,
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider,
                field_2652: field_5416
            });
            (field_5425[Js5ConfigGroup_.field_332.field_327] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1808: (arg0: number) => void;
                      method_1807: () => void;
                      method_1806: () => unknown;
                  }
                | {
                      // 780 obf: bootstrap._qs
                      method_1982: (arg0: boolean) => void;
                  }) = field_5436;
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_353.field_327]) {
            field_5437 = new MapElementTypeList({
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider,
                field_2652: field_5416
            });
            field_5425[Js5ConfigGroup_.field_353.field_327] = field_5437 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_351.field_327]) {
            field_5438 = new class_171({ js5ResourceProvider: field_5412 });
            field_5425[Js5ConfigGroup_.field_351.field_327] = field_5438 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_336.field_327]) {
            field_5439 = new NPCTypeList({
                field_766: field_5414,
                field_729: field_5413,
                field_2651: field_5415,
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider,
                field_2652: field_5416
            });
            (field_5425[Js5ConfigGroup_.field_336.field_327] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1808: (arg0: number) => void;
                      method_1807: () => void;
                      method_1806: () => unknown;
                  }
                | {
                      // 780 obf: bootstrap._qs
                      method_1982: (arg0: boolean) => void;
                  }) = field_5439;
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_337.field_327]) {
            field_5440 = new ObjTypeList({
                field_766: field_5414,
                field_729: field_5413,
                field_2728: field_5415,
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider
            });
            (field_5425[Js5ConfigGroup_.field_337.field_327] as
                | {
                      list: (arg0: unknown) => unknown;
                      method_1808: (arg0: number) => void;
                      method_1807: () => void;
                      method_1806: () => unknown;
                  }
                | ObjTypeList) = field_5440;
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_352.field_327]) {
            field_5442 = new QuestTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider
            });
            field_5425[Js5ConfigGroup_.field_352.field_327] = field_5442 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5419 !== undefined) {
            if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_345.field_327]) {
                field_5443 = (
                    class_138 as ((arg0: {
                        field_766: unknown;
                        field_729: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                    }) => class_138) &
                        typeof class_138
                )({
                    field_766: field_5414,
                    field_729: field_5413,
                    js5ResourceProvider: field_5412
                });
                field_5425[Js5ConfigGroup_.field_345.field_327] = field_5443 as {
                    list: (arg0: unknown) => unknown;
                    method_1808: (arg0: number) => void;
                    method_1807: () => void;
                    method_1806: () => unknown;
                };
            }
            if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_344.field_327]) {
                field_5444 = (
                    QuickChatPhraseTypeList as ((arg0: {
                        field_766: unknown;
                        field_729: unknown;
                        js5ResourceProvider: typeof Js5ResourceProvider;
                        field_2357: {} | null;
                    }) => QuickChatPhraseTypeList) &
                        typeof QuickChatPhraseTypeList
                )({
                    field_766: field_5414,
                    field_729: field_5413,
                    js5ResourceProvider: field_5412,
                    field_2357: field_5419
                });
                (field_5425[Js5ConfigGroup_.field_344.field_327] as
                    | {
                          list: (arg0: unknown) => unknown;
                          method_1808: (arg0: number) => void;
                          method_1807: () => void;
                          method_1806: () => unknown;
                      }
                    | QuickChatPhraseTypeList) = field_5444;
            }
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_382.field_327]) {
            field_5445 = new SeqGroupTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412
            });
            field_5425[Js5ConfigGroup_.field_382.field_327] = field_5445 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_339.field_327]) {
            field_5446 = new SeqTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                field_2310: field_5445
            });
            field_5425[Js5ConfigGroup_.field_339.field_327] = field_5446 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_346.field_327]) {
            field_5447 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_346,
                field_2848: (options) => new SkyBoxType(options)
            });
            field_5425[Js5ConfigGroup_.field_346.field_327] = field_5447 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_343.field_327]) {
            field_5448 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_343,
                field_2848: (options) => new StructType(options),
                field_2849: Js5Archive.field_888
            });
            field_5425[Js5ConfigGroup_.field_343.field_327] = field_5448 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_381.field_327]) {
            field_5449 = ConfigTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_381,
                field_2848: (options) => new class_89(options)
            });
            field_5425[Js5ConfigGroup_.field_381.field_327] = field_5449 as {
                list: (arg0: unknown) => unknown;
                method_1808: (arg0: number) => void;
                method_1807: () => void;
                method_1806: () => unknown;
            };
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_377.field_327]) {
            field_5450 = new VarBitTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                field_1427: ConfigProvider
            });
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_374.field_327]) {
            field_5451 = new VarTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_374,
                field_2817: VarDomainType.field_2566
            });
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_375.field_327]) {
            field_5452 = new VarTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_375,
                field_2817: VarDomainType.field_2567
            });
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_370.field_327]) {
            field_5453 = new VarTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_370,
                field_2817: VarDomainType.field_2565
            });
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_369.field_327]) {
            field_5455 = new VarTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_369,
                field_2817: VarDomainType.field_1439
            });
        }
        if (field_5417 === undefined || field_5417[Js5ConfigGroup_.field_368.field_327]) {
            field_5456 = new VarTypeList({
                field_766: field_5414,
                field_729: field_5413,
                js5ResourceProvider: field_5412,
                configGroup: Js5ConfigGroup_.field_368,
                field_2817: VarDomainType.field_1440
            });
        }
        field_5424 = field_5423;
    } else if (field_5424 === field_5423) {
        for (let var1 = 0; var1 < field_5425.length; var1++) {
            if (field_5425[var1] !== undefined) {
                field_5425[var1].method_1808(2e3);
            }
        }
        if (field_5418 && !field_5440.method_2074()) {
            field_5440.method_2075();
        }
        if (field_5420 && !field_5444.method_1859()) {
            field_5444.method_1860();
        }
    }
};

// 780 obf: bootstrap.zr._rd
ConfigProvider.method_1807 = (): void => {
    for (let var1 = 0; var1 < field_5425.length; var1++) {
        if (field_5425[var1] !== undefined) {
            field_5425[var1].method_1807();
        }
    }
};
// 780 obf: bootstrap.zr.K
const method_4467 = ConfigProvider.method_1807;

// 780 obf: bootstrap.zr._pv
ConfigProvider.method_1806 = (arg0: number) => {
    return field_5425[arg0].method_1806();
};
// 780 obf: bootstrap.zr.i
const method_4468 = ConfigProvider.method_1806;
