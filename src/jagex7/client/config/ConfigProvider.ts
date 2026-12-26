import type { EnumType } from '../../game/runetek5/config/enumtype/EnumType';
import type { QuickChatCatType } from '../../game/runetek5/config/quickchatcattype/QuickChatCatType';
import type { QuickChatPhraseType } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseType';
import type { BASType } from '../../game/runetek5/config/bastype/BASType';
import type { EffectAnimType } from '../../game/runetek5/config/effectanimtype/EffectAnimType';
import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { LocType } from '../../game/runetek5/config/loctype/LocType';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { QuestType } from '../../game/runetek5/config/questtype/QuestType';
import type { SeqGroupType } from '../../game/runetek5/config/seqtype/SeqGroupType';
import type { SeqType } from '../../game/runetek5/config/seqtype/SeqType';
import type { Language } from '../../constants/Language';
import type { ModeGame } from '../../constants/ModeGame';
import type { PlayerVarDomain } from '../../game/runetek5/config/vartype/PlayerVarDomain';
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { Js5ConfigGroup_ } from '../../game/runetek5/config/Js5ConfigGroup';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
import { CursorType } from '../../game/runetek5/config/cursortype/CursorType';
import { EffectAnimTypeList } from '../../game/runetek5/config/effectanimtype/EffectAnimTypeList';
import { EnumTypeList } from '../../game/runetek5/config/enumtype/EnumTypeList';
import { FloorOverlayType } from '../../game/runetek5/config/flotype/FloorOverlayType';
import { FloorUnderlayType } from '../../game/runetek5/config/flutype/FloorUnderlayType';
import { HeadbarTypeList } from '../../game/runetek5/config/headbartype/HeadbarTypeList';
import { HitmarkTypeList } from '../../game/runetek5/config/hitmarktype/HitmarkTypeList';
import { IDKType } from '../../game/runetek5/config/idktype/IDKType';
import { InvType } from '../../game/runetek5/config/invtype/InvType';
import { LightType } from '../../game/runetek5/config/lighttype/LightType';
import { LocTypeList } from '../../game/runetek5/config/loctype/LocTypeList';
import { MapElementTypeList } from '../../game/runetek5/config/meltype/MapElementTypeList';
import { MSITypeList } from '../../game/runetek5/config/msitype/MSITypeList';
import { NPCTypeList } from '../../game/runetek5/config/npctype/NPCTypeList';
import { ObjTypeList } from '../../game/runetek5/config/objtype/ObjTypeList';
import { ParamType } from '../../game/runetek5/config/paramtype/ParamType';
import { QuestTypeList } from '../../game/runetek5/config/questtype/QuestTypeList';
import { QuickChatCatTypeList } from '../../game/runetek5/config/quickchatcattype/QuickChatCatTypeList';
import { QuickChatPhraseTypeList } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseTypeList';
import { SeqGroupTypeList } from '../../game/runetek5/config/seqtype/SeqGroupTypeList';
import { SeqTypeList } from '../../game/runetek5/config/seqtype/SeqTypeList';
import { SkyBoxType } from '../../game/runetek5/config/skyboxtype/SkyBoxType';
import { StructType } from '../../game/runetek5/config/structtype/StructType';
import { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import { VarBitTypeList } from '../../game/runetek5/config/vartype/bit/VarBitTypeList';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { WaterType } from '../../game/runetek5/config/watertype/WaterType';

// 858 obf: bootstrap.bxs.V
let field_5104: typeof Js5ResourceProvider;
// 858 obf: bootstrap.bxs.ae
let field_5105: Language | null | undefined;
// 858 obf: bootstrap.bxs.a
let field_5106: ModeGame | null | undefined;
// 858 obf: bootstrap.bxs.ac
let field_5107 = false;

// 858 obf: bootstrap.bxs.Y
let field_5108: PlayerVarDomain | null = null;
// 858 obf: bootstrap.bxs.o
let field_5109: boolean[];
// 858 obf: bootstrap.bxs.g
let field_5110 = false;
// 858 obf: bootstrap.bxs.x
let field_5111: unknown;
// 858 obf: bootstrap.bxs.Z
let field_5112 = false;
// 858 obf: bootstrap.bxs.m
const field_5113 = 0;
// 858 obf: bootstrap.bxs.U
const field_5114 = 1;
// 858 obf: bootstrap.bxs.d
const field_5115 = 2;
// 858 obf: bootstrap.bxs.af
let field_5116 = field_5113;
// 858 obf: bootstrap.bxs.C
const field_5117 = new Array<{
    list: (arg0: unknown) => unknown;
    cleanCache: (arg0: number) => void;
    resetCache: () => void;
    method_642: () => unknown;
}>(Js5ConfigGroup_.field_477 + 1);
// 858 obf: bootstrap.bxs.s
let field_5118: unknown;
// 858 obf: bootstrap.bxs.D
let field_5119: unknown;
// 858 obf: bootstrap.bxs.H
let field_5120: unknown;
// 858 obf: bootstrap.bxs.i
let field_5121: unknown;
// 858 obf: bootstrap.bxs.I
let field_5122: unknown;
// 858 obf: bootstrap.bxs.k
let field_5123: unknown;
// 858 obf: bootstrap.bxs.ab
let field_5124: unknown;
// 858 obf: bootstrap.bxs.E
let field_5125: unknown;
// 858 obf: bootstrap.bxs.t
let field_5126: unknown;
// 858 obf: bootstrap.bxs.G
let field_5127: unknown;
// 858 obf: bootstrap.bxs.M
let field_5128: LocTypeList;
// 858 obf: bootstrap.bxs.W
let field_5129: unknown;
// 858 obf: bootstrap.bxs.F
let field_5130: unknown;
// 858 obf: bootstrap.bxs.R
let field_5131: NPCTypeList;
// 858 obf: bootstrap.bxs.u
let field_5132: ObjTypeList;

// 858 obf: bootstrap.bxs.A
let field_5133: unknown;
// 858 obf: bootstrap.bxs.ad
let field_5134: unknown;

// 858 obf: bootstrap.bxs.r
let field_5135: unknown;
// 858 obf: bootstrap.bxs.O
let field_5136: QuickChatPhraseTypeList;

// 858 obf: bootstrap.bxs.L
let field_5137: SeqGroupTypeList;
// 858 obf: bootstrap.bxs.K
let field_5138: unknown;
// 858 obf: bootstrap.bxs.y
let field_5139: unknown;
// 858 obf: bootstrap.bxs.c
let field_5140: unknown;
// 858 obf: bootstrap.bxs.n
let field_5141: unknown;
// 858 obf: bootstrap.bxs.Q
let field_5142: unknown;
// 858 obf: bootstrap.bxs.T
let field_5143: VarBitTypeList;

// 858 obf: bootstrap.bxs.z
let field_5144: VarTypeList;

// 858 obf: bootstrap.bxs.J
let field_5145: VarTypeList;
// 858 obf: bootstrap.bxs.P
let field_5146: VarTypeList;

// 858 obf: bootstrap.bxs.b
let field_5147: VarTypeList;
// 858 obf: bootstrap.bxs.aa
let field_5148: VarTypeList;

// 858 obf: bootstrap.bxs.B
let field_5149: VarTypeList;

// 858 obf: bootstrap.bxs.S
// 858 obf: bootstrap.bxs
export class ConfigProvider {
    private constructor() {}

    // 858 obf: bootstrap.bxs._qt
    static method_2152(arg0: boolean): void {
        field_5107 = arg0;
        {
            field_5128.method_2152(field_5107);
            field_5131.method_2152(field_5107);
            field_5132.method_2152(field_5107);
        }
    }

    // 858 obf: bootstrap.bxs._vno
    static getObjTypeList(): ObjTypeList {
        return field_5132;
    }

    // 858 obf: bootstrap.bxs._vnq
    static getQuestTypeList(): unknown {
        return field_5134;
    }

    // 858 obf: bootstrap.bxs._vns
    static getChatPhraseTypeList(): QuickChatPhraseTypeList {
        return field_5136;
    }

    // 858 obf: bootstrap.bxs._vnu
    static getVarBitTypeList(): VarBitTypeList {
        return field_5143;
    }

    // 858 obf: bootstrap.bxs._vnv
    static getVarClanTypeList(): VarTypeList {
        return field_5144;
    }

    // 858 obf: bootstrap.bxs._vnw
    static getVarClientTypeList(): VarTypeList {
        return field_5146;
    }

    // 858 obf: bootstrap.bxs._mno
    static getVarPlayerTypeList(): VarTypeList {
        return field_5148;
    }

    // 858 obf: bootstrap.bxs._mnq
    static getVarPlayerGroupTypeList(): VarTypeList {
        return field_5149;
    }

    // 858 obf: bootstrap.bxs._bf
    static method_7(
        arg0: typeof Js5ResourceProvider,
        arg1: Language | null | undefined,
        arg2: ModeGame | null | undefined,
        arg3: boolean,
        arg4: PlayerVarDomain | null,
        arg5: boolean[],
        arg6: boolean,
        arg7: unknown,
        arg8: boolean
    ): void {
        field_5104 = arg0;
        field_5105 = arg1;
        field_5106 = arg2;
        field_5107 = arg3;
        field_5108 = arg4;
        field_5109 = arg5;
        field_5110 = arg6;
        field_5112 = arg8;
        field_5111 = arg7;
    }

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.PARAMTYPE.groupId, arg1: number): ParamType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.INVTYPE.groupId, arg1: number): InvType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.FLUTYPE.groupId, arg1: number): FloorUnderlayType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.FLOTYPE.groupId, arg1: number): FloorOverlayType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.LIGHTTYPE.groupId, arg1: number): LightType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.SKYBOXTYPE.groupId, arg1: number): SkyBoxType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.WATERTYPE.groupId, arg1: number): WaterType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.CURSORTYPE.groupId, arg1: number): CursorType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.ENUMTYPE.groupId, arg1: number): EnumType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.CHATCATTYPE.groupId, arg1: number): QuickChatCatType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.CHATPHRASETYPE.groupId, arg1: number): QuickChatPhraseType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.STRUCTTYPE.groupId, arg1: number): StructType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.BASTYPE.groupId, arg1: number): BASType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.SPOTTYPE.groupId, arg1: unknown): EffectAnimType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.HITMARKTYPE.groupId, arg1: number): HitmarkType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.HEADBARTYPE.groupId, arg1: number): HeadbarType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.IDKTYPE.groupId, arg1: number): IDKType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.LOCTYPE.groupId, arg1: number): LocType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.MELTYPE.groupId, arg1: number): MapElementType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.MSITYPE.groupId, arg1: number): MSIType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.NPCTYPE.groupId, arg1: number): NPCType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.QUESTTYPE.groupId, arg1: number): QuestType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.SEQGROUPTYPE.groupId, arg1: number): SeqGroupType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: typeof Js5ConfigGroup_.SEQTYPE.groupId, arg1: number): SeqType | null;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: number, arg1: unknown): unknown;

    // 858 obf: bootstrap.bxs._enn
    static getConfigType(arg0: number, arg1: unknown): unknown {
        if (field_5116 !== field_5115) {
            return null;
        }
        if (field_5117[arg0] !== undefined) {
            return field_5117[arg0].list(arg1);
        } else {
            throw new Error('1722 ' + arg0);
        }
    }

    // 858 obf: bootstrap.bxs._vnx
    static getVarType(arg0: unknown, arg1: number) {
        if (field_5116 !== field_5115) {
            return null;
        }
        if (arg0 === VarDomainType.PLAYER) {
            return field_5148.list(arg1);
        } else if (arg0 === VarDomainType.PLAYER_GROUP) {
            return field_5149.list(arg1);
        } else if (arg0 === VarDomainType.NPC) {
            return field_5147.list(arg1);
        } else if (arg0 === VarDomainType.CLIENT) {
            return field_5146.list(arg1);
        } else if (arg0 === VarDomainType.CLAN) {
            return field_5144.list(arg1);
        } else if (arg0 === VarDomainType.CLAN_SETTING) {
            return field_5145.list(arg1);
        } else {
            throw new Error('1723 ' + (VarDomainType as typeof VarDomainType & { serialID: string }).serialID);
        }
    }

    // 858 obf: bootstrap.bxs._vnz
    static getVarBitType(arg0: number) {
        if (field_5116 !== field_5115) {
            return null;
        }
        return field_5143.list(arg0);
    }

    // 858 obf: bootstrap.bxs._pk
    static service(): void {
        if (field_5116 === field_5113) {
            if (field_5104.indexReady(Js5Archive.JS5_CONFIG) && field_5104.indexReady(Js5Archive.JS5_CONFIG_LOC) && field_5104.indexReady(Js5Archive.JS5_CONFIG_ENUM) && field_5104.indexReady(Js5Archive.JS5_CONFIG_NPC) && field_5104.indexReady(Js5Archive.JS5_CONFIG_OBJ) && field_5104.indexReady(Js5Archive.JS5_CONFIG_SEQ) && field_5104.indexReady(Js5Archive.JS5_CONFIG_SPOT) && field_5104.indexReady(Js5Archive.JS5_CONFIG_STRUCT) && field_5104.indexReady(Js5Archive.JS5_CONFIG_AUDIOGROUPS) && field_5104.indexReady(Js5Archive.JS5_CONFIG_AUDIOBUSS)) {
                if (field_5111 !== undefined) {
                    if (field_5104.indexReady(Js5Archive.JS5_QUICKCHAT) && field_5104.indexReady(Js5Archive.JS5_QUICKCHAT_GLOBAL)) {
                        field_5116 = field_5114;
                    }
                } else {
                    field_5116 = field_5114;
                }
            }
        } else if (field_5116 === field_5114) {
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.PARAMTYPE.groupId]) {
                field_5133 = ConfigTypeList<ParamType>({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.PARAMTYPE,
                    configTypeConstructor: (options) => new ParamType(options)
                });
                field_5117[Js5ConfigGroup_.PARAMTYPE.groupId] = field_5133 as {
                    list: (arg0: unknown) => unknown;
                    cleanCache: (arg0: number) => void;
                    resetCache: () => void;
                    method_642: () => unknown;
                };
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.ENUMTYPE.groupId]) {
                field_5119 = new EnumTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104
                });
                field_5117[Js5ConfigGroup_.ENUMTYPE.groupId] = field_5119 as {
                    list: (arg0: unknown) => unknown;
                    cleanCache: (arg0: number) => void;
                    resetCache: () => void;
                    method_642: () => unknown;
                };
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.INVTYPE.groupId]) {
                field_5126 = ConfigTypeList<InvType>({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.INVTYPE,
                    configTypeConstructor: (options) => new InvType(options)
                });
                field_5117[Js5ConfigGroup_.INVTYPE.groupId] = field_5126 as {
                    list: (arg0: unknown) => unknown;
                    cleanCache: (arg0: number) => void;
                    resetCache: () => void;
                    method_642: () => unknown;
                };
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.OBJTYPE.groupId]) {
                field_5132 = new ObjTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    field_2224: field_5107,
                    js5ResourceProvider: field_5104,
                    configProvider: ConfigProvider
                });
                (field_5117[Js5ConfigGroup_.OBJTYPE.groupId] as
                    | {
                          list: (arg0: unknown) => unknown;
                          cleanCache: (arg0: number) => void;
                          resetCache: () => void;
                          method_642: () => unknown;
                      }
                    | ObjTypeList) = field_5132;
            }
            if (field_5111 !== undefined) {
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.CHATCATTYPE.groupId]) {
                    field_5135 = (
                        QuickChatCatTypeList as ((arg0: {
                            modeGame: unknown;
                            field_1079: unknown;
                            js5ResourceProvider: typeof Js5ResourceProvider;
                        }) => QuickChatCatTypeList) &
                            typeof QuickChatCatTypeList
                    )({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104
                    });
                    field_5117[Js5ConfigGroup_.CHATCATTYPE.groupId] = field_5135 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.CHATPHRASETYPE.groupId]) {
                    field_5136 = (
                        QuickChatPhraseTypeList as ((arg0: {
                            modeGame: unknown;
                            field_1079: unknown;
                            js5ResourceProvider: typeof Js5ResourceProvider;
                            field_2141: {} | null;
                        }) => QuickChatPhraseTypeList) &
                            typeof QuickChatPhraseTypeList
                    )({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        field_2141: field_5111
                    });
                    (field_5117[Js5ConfigGroup_.CHATPHRASETYPE.groupId] as
                        | {
                              list: (arg0: unknown) => unknown;
                              cleanCache: (arg0: number) => void;
                              resetCache: () => void;
                              method_642: () => unknown;
                          }
                        | QuickChatPhraseTypeList) = field_5136;
                }
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_BIT.groupId]) {
                field_5143 = new VarBitTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configProvider: ConfigProvider
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_CLAN.groupId]) {
                field_5144 = new VarTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.VAR_CLAN,
                    domain$2: VarDomainType.CLAN
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_CLAN_SETTING.groupId]) {
                field_5145 = new VarTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.VAR_CLAN_SETTING,
                    domain$2: VarDomainType.CLAN_SETTING
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_CLIENT.groupId]) {
                field_5146 = new VarTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.VAR_CLIENT,
                    domain$2: VarDomainType.CLIENT
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_NPC.groupId]) {
                field_5147 = new VarTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.VAR_NPC,
                    domain$2: VarDomainType.NPC
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_PLAYER.groupId]) {
                field_5148 = new VarTypeList({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.VAR_PLAYER,
                    domain$2: VarDomainType.PLAYER
                });
            }
            if (field_5109 === undefined || field_5109[Js5ConfigGroup_.STRUCTTYPE.groupId]) {
                field_5140 = ConfigTypeList<StructType>({
                    modeGame: field_5106,
                    field_1079: field_5105,
                    js5ResourceProvider: field_5104,
                    configGroup: Js5ConfigGroup_.STRUCTTYPE,
                    configTypeConstructor: (options) => new StructType(options),
                    field_2448: Js5Archive.JS5_CONFIG_STRUCT
                });
                field_5117[Js5ConfigGroup_.STRUCTTYPE.groupId] = field_5140 as {
                    list: (arg0: unknown) => unknown;
                    cleanCache: (arg0: number) => void;
                    resetCache: () => void;
                    method_642: () => unknown;
                };
            }
            {
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.VAR_PLAYER_GROUP.groupId]) {
                    field_5149 = new VarTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.VAR_PLAYER_GROUP,
                        domain$2: VarDomainType.PLAYER_GROUP
                    });
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.BASTYPE.groupId]) {
                    field_5118 = new BASTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104
                    });
                    field_5117[Js5ConfigGroup_.BASTYPE.groupId] = field_5118 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.SPOTTYPE.groupId]) {
                    field_5120 = new EffectAnimTypeList({ js5ResourceProvider: field_5104 });
                    field_5117[Js5ConfigGroup_.SPOTTYPE.groupId] = field_5120 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.FLUTYPE.groupId]) {
                    field_5121 = ConfigTypeList<FloorUnderlayType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.FLUTYPE,
                        configTypeConstructor: (options) => new FloorUnderlayType(options)
                    });
                    field_5117[Js5ConfigGroup_.FLUTYPE.groupId] = field_5121 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.FLOTYPE.groupId]) {
                    field_5122 = ConfigTypeList<FloorOverlayType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.FLOTYPE,
                        configTypeConstructor: (options) => new FloorOverlayType(options)
                    });
                    field_5117[Js5ConfigGroup_.FLOTYPE.groupId] = field_5122 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.HITMARKTYPE.groupId]) {
                    field_5123 = new HitmarkTypeList({
                        js5ResourceProvider: field_5104,
                        configProvider: ConfigProvider,
                        field_1861: field_5108
                    });
                    field_5117[Js5ConfigGroup_.HITMARKTYPE.groupId] = field_5123 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.HEADBARTYPE.groupId]) {
                    field_5124 = new HeadbarTypeList({ js5ResourceProvider: field_5104 });
                    field_5117[Js5ConfigGroup_.HEADBARTYPE.groupId] = field_5124 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.LIGHTTYPE.groupId]) {
                    field_5127 = ConfigTypeList<LightType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.LIGHTTYPE,
                        configTypeConstructor: (options) => new LightType(options)
                    });
                    field_5117[Js5ConfigGroup_.LIGHTTYPE.groupId] = field_5127 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.IDKTYPE.groupId]) {
                    field_5125 = ConfigTypeList<IDKType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.IDKTYPE,
                        configTypeConstructor: (options) => new IDKType(options)
                    });
                    field_5117[Js5ConfigGroup_.IDKTYPE.groupId] = field_5125 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.LOCTYPE.groupId]) {
                    field_5128 = new LocTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        field_1860: field_5107,
                        js5ResourceProvider: field_5104,
                        configProvider: ConfigProvider,
                        field_1861: field_5108
                    });
                    (field_5117[Js5ConfigGroup_.LOCTYPE.groupId] as
                        | {
                              list: (arg0: unknown) => unknown;
                              cleanCache: (arg0: number) => void;
                              resetCache: () => void;
                              method_642: () => unknown;
                          }
                        | {
                              // 858 obf: bootstrap._qt
                              method_2152: (arg0: boolean) => void;
                          }) = field_5128;
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.MELTYPE.groupId]) {
                    field_5129 = new MapElementTypeList({
                        js5ResourceProvider: field_5104,
                        configProvider: ConfigProvider,
                        field_1861: field_5108
                    });
                    field_5117[Js5ConfigGroup_.MELTYPE.groupId] = field_5129 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.MSITYPE.groupId]) {
                    field_5130 = new MSITypeList({ js5ResourceProvider: field_5104 });
                    field_5117[Js5ConfigGroup_.MSITYPE.groupId] = field_5130 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.NPCTYPE.groupId]) {
                    field_5131 = new NPCTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        field_1860: field_5107,
                        js5ResourceProvider: field_5104,
                        configProvider: ConfigProvider,
                        field_1861: field_5108
                    });
                    (field_5117[Js5ConfigGroup_.NPCTYPE.groupId] as
                        | {
                              list: (arg0: unknown) => unknown;
                              cleanCache: (arg0: number) => void;
                              resetCache: () => void;
                              method_642: () => unknown;
                          }
                        | {
                              // 858 obf: bootstrap._qt
                              method_2152: (arg0: boolean) => void;
                          }) = field_5131;
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.QUESTTYPE.groupId]) {
                    field_5134 = new QuestTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configProvider: ConfigProvider
                    });
                    field_5117[Js5ConfigGroup_.QUESTTYPE.groupId] = field_5134 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.SEQGROUPTYPE.groupId]) {
                    field_5137 = new SeqGroupTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104
                    });
                    field_5117[Js5ConfigGroup_.SEQGROUPTYPE.groupId] = field_5137 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.SEQTYPE.groupId]) {
                    field_5138 = new SeqTypeList({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        seqGroupTypeList: field_5137
                    });
                    field_5117[Js5ConfigGroup_.SEQTYPE.groupId] = field_5138 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.SKYBOXTYPE.groupId]) {
                    field_5139 = ConfigTypeList<SkyBoxType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.SKYBOXTYPE,
                        configTypeConstructor: (options) => new SkyBoxType(options)
                    });
                    field_5117[Js5ConfigGroup_.SKYBOXTYPE.groupId] = field_5139 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.WATERTYPE.groupId]) {
                    field_5141 = ConfigTypeList<WaterType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.WATERTYPE,
                        configTypeConstructor: (options) => new WaterType(options)
                    });
                    field_5117[Js5ConfigGroup_.WATERTYPE.groupId] = field_5141 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
                if (field_5109 === undefined || field_5109[Js5ConfigGroup_.CURSORTYPE.groupId]) {
                    field_5142 = ConfigTypeList<CursorType>({
                        modeGame: field_5106,
                        field_1079: field_5105,
                        js5ResourceProvider: field_5104,
                        configGroup: Js5ConfigGroup_.CURSORTYPE,
                        configTypeConstructor: (options) => new CursorType(options)
                    });
                    field_5117[Js5ConfigGroup_.CURSORTYPE.groupId] = field_5142 as {
                        list: (arg0: unknown) => unknown;
                        cleanCache: (arg0: number) => void;
                        resetCache: () => void;
                        method_642: () => unknown;
                    };
                }
            }
            field_5116 = field_5115;
        } else if (field_5116 === field_5115) {
            for (let var1 = 0; var1 < field_5117.length; var1++) {
                if (field_5117[var1] !== undefined) {
                    field_5117[var1].cleanCache(2e3);
                }
            }
            if (field_5110 && !field_5132.method_2571()) {
                field_5132.method_2703();
            }
            if (field_5112 && !field_5136.method_2594()) {
                field_5136.method_2678();
            }
        }
    }

    // 858 obf: bootstrap.bxs.N
    // 858 obf: bootstrap.bxs._rf
    static resetCache(): void {
        for (let var1 = 0; var1 < field_5117.length; var1++) {
            if (field_5117[var1] !== undefined) {
                field_5117[var1].resetCache();
            }
        }
    }

    // 858 obf: bootstrap.bxs.e
    // 858 obf: bootstrap.bxs._qb
    static method_642(arg0: number): unknown {
        return field_5117[arg0].method_642();
    }
}
