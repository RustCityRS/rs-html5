// 858 bootstrap.bxs (module 785)
import { Js5ConfigGroup } from '../../game/runetek5/config/Js5ConfigGroup';
import { VarDomainType } from '../../game/runetek5/config/vartype/constants/VarDomainType';
import { Js5Archive } from '../../game/runetek5/config/Js5Archive';
import { ConfigTypeList } from '../../game/runetek5/config/ConfigTypeList';
import { ParamType } from '../../game/runetek5/config/paramtype/ParamType';
import { EnumTypeList } from '../../game/runetek5/config/enumtype/EnumTypeList';
import { InvType } from '../../game/runetek5/config/invtype/InvType';
import { ObjTypeList } from '../../game/runetek5/config/objtype/ObjTypeList';
import { QuickChatCatTypeList } from '../../game/runetek5/config/quickchatcattype/QuickChatCatTypeList';
import { QuickChatPhraseTypeList } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseTypeList';
import { VarBitTypeList } from '../../game/runetek5/config/vartype/bit/VarBitTypeList';
import { VarTypeList } from '../../game/runetek5/config/vartype/VarTypeList';
import { StructType } from '../../game/runetek5/config/structtype/StructType';
import { BASTypeList } from '../../game/runetek5/config/bastype/BASTypeList';
import { EffectAnimTypeList } from '../../game/runetek5/config/effectanimtype/EffectAnimTypeList';
import { FloorUnderlayType } from '../../game/runetek5/config/flutype/FloorUnderlayType';
import { FloorOverlayType } from '../../game/runetek5/config/flotype/FloorOverlayType';
import { HitmarkTypeList } from '../../game/runetek5/config/hitmarktype/HitmarkTypeList';
import { HeadbarTypeList } from '../../game/runetek5/config/headbartype/HeadbarTypeList';
import { LightType } from '../../game/runetek5/config/lighttype/LightType';
import { IDKType } from '../../game/runetek5/config/idktype/IDKType';
import { LocTypeList } from '../../game/runetek5/config/loctype/LocTypeList';
import { MapElementTypeList } from '../../game/runetek5/config/meltype/MapElementTypeList';
import { MSITypeList } from '../../game/runetek5/config/msitype/MSITypeList';
import { NPCTypeList } from '../../game/runetek5/config/npctype/NPCTypeList';
import { QuestTypeList } from '../../game/runetek5/config/questtype/QuestTypeList';
import { SeqGroupTypeList } from '../../game/runetek5/config/seqtype/SeqGroupTypeList';
import { SeqTypeList } from '../../game/runetek5/config/seqtype/SeqTypeList';
import { SkyBoxType } from '../../game/runetek5/config/skyboxtype/SkyBoxType';
import { WaterType } from '../../game/runetek5/config/watertype/WaterType';
import { CursorType } from '../../game/runetek5/config/cursortype/CursorType';
export class ConfigProvider {
    declare static init: typeof init;
    declare static getConfigType: typeof getConfigType;
    declare static getVarType: typeof getVarType;
    declare static getVarBitType: typeof getVarBitType;
    declare static service: typeof service;
    static setMembers(enabled: boolean) {
        members = enabled;
        locTypeList.setMembers(members);
        npcTypeList.setMembers(members);
        objTypeList.setMembers(members);
    }
    static getObjTypeList() {
        return objTypeList;
    }
    static getQuestTypeList() {
        return questTypeList;
    }
    static getChatPhraseTypeList() {
        return quickChatPhraseTypeList;
    }
    static getVarBitTypeList() {
        return varBitTypeList;
    }
    static getVarClanTypeList() {
        return varClanTypeList;
    }
    static getVarClientTypeList() {
        return varClientTypeList;
    }
    static getVarPlayerTypeList() {
        return varPlayerTypeList;
    }
    static getVarPlayerGroupTypeList() {
        return varPlayerGroupTypeList;
    }
    static resetCache() {
        for (let ag = 0; ag < configTypeLists.length; ag++) {
            if (configTypeLists[ag] !== undefined) {
                configTypeLists[ag].resetCache();
            }
        }
    }
    static getCapacity(ag) {
        return configTypeLists[ag].getCapacity();
    }
}
let js5ResourceProvider;
let language;
let modeGame;
var members = false;
let varDomain = null;
let enabledGroups;
let preloadObjects = false;
let quickChatManager;
let preloadChat = false;
const WAIT_FOR_ARCHIVES = 0;
const CREATE_LISTS = 1;
const READY = 2;
let stage = WAIT_FOR_ARCHIVES;
const configTypeLists = new Array(Js5ConfigGroup.member1261 + 1);
let basTypeList;
let enumTypeList;
let effectAnimTypList;
let floorUnderlayTypeList;
let floorOverlayTypeList;
let hitmarkTypeList;
let headbarTypeList;
let idkTypeList;
let invTypeList;
let lightTypeList;
let locTypeList;
let mapElementTypeList;
let msiTypeList;
let npcTypeList;
var objTypeList;
let paramTypeList;
var questTypeList;
let quickChatCatTypeList;
var quickChatPhraseTypeList;
let seqGroupTypeList;
let seqTypeList;
let skyboxTypeList;
let varStructTypeList;
let waterTypeList;
let cursorTypeList;
var varBitTypeList;
var varClanTypeList;
let varClanSettingTypeList;
var varClientTypeList;
let varNpcTypeList;
var varPlayerTypeList;
var varPlayerGroupTypeList;
const init = function (resources, clientLanguage, game, isMembers, domain, groupFilter, loadObjects, chat, loadChat) {
    js5ResourceProvider = resources;
    language = clientLanguage;
    modeGame = game;
    members = isMembers;
    varDomain = domain;
    enabledGroups = groupFilter;
    preloadObjects = loadObjects;
    preloadChat = loadChat;
    quickChatManager = chat;
};
ConfigProvider.init = init;
const getConfigType = function (groupId, id) {
    if (stage !== READY) {
        return null;
    }
    if (configTypeLists[groupId] !== undefined) {
        return configTypeLists[groupId].list(id);
    } else {
        throw new Error('1722 ' + groupId);
    }
};
ConfigProvider.getConfigType = getConfigType;
const getVarType = function (domain, id) {
    if (stage !== READY) {
        return null;
    }
    if (domain === VarDomainType.PLAYER) {
        return varPlayerTypeList.list(id);
    } else if (domain === VarDomainType.PLAYER_GROUP) {
        return varPlayerGroupTypeList.list(id);
    } else if (domain === VarDomainType.NPC) {
        return varNpcTypeList.list(id);
    } else if (domain === VarDomainType.CLIENT) {
        return varClientTypeList.list(id);
    } else if (domain === VarDomainType.CLAN) {
        return varClanTypeList.list(id);
    } else if (domain === VarDomainType.CLAN_SETTING) {
        return varClanSettingTypeList.list(id);
    } else {
        throw new Error('1723 ' + domain?.serialID);
    }
};
ConfigProvider.getVarType = getVarType;
const getVarBitType = function (ag) {
    if (stage !== READY) {
        return null;
    }
    return varBitTypeList.list(ag);
};
ConfigProvider.getVarBitType = getVarBitType;
const service = function () {
    if (stage === WAIT_FOR_ARCHIVES) {
        if (
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_LOC) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_ENUM) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_NPC) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_OBJ) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_SEQ) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_SPOT) &&
            js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_STRUCT)
        ) {
            if (quickChatManager !== undefined) {
                if (
                    js5ResourceProvider.indexReady(Js5Archive.JS5_QUICKCHAT) &&
                    js5ResourceProvider.indexReady(Js5Archive.JS5_QUICKCHAT_GLOBAL)
                ) {
                    stage = CREATE_LISTS;
                }
            } else {
                stage = CREATE_LISTS;
            }
        }
    } else if (stage === CREATE_LISTS) {
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.PARAMTYPE.groupId]) {
            paramTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.PARAMTYPE,
                configTypeConstructor: (options) => new ParamType(options)
            });
            configTypeLists[Js5ConfigGroup.PARAMTYPE.groupId] = paramTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.ENUMTYPE.groupId]) {
            enumTypeList = EnumTypeList({
                modeGame,
                language,
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.ENUMTYPE.groupId] = enumTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.INVTYPE.groupId]) {
            invTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.INVTYPE,
                configTypeConstructor: InvType
            });
            configTypeLists[Js5ConfigGroup.INVTYPE.groupId] = invTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.OBJTYPE.groupId]) {
            objTypeList = ObjTypeList({
                modeGame,
                language,
                member9867: members,
                js5ResourceProvider,
                configProvider: ConfigProvider
            });
            configTypeLists[Js5ConfigGroup.OBJTYPE.groupId] = objTypeList;
        }
        if (quickChatManager !== undefined) {
            if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.CHATCATTYPE.groupId]) {
                quickChatCatTypeList = QuickChatCatTypeList({
                    modeGame,
                    language,
                    js5ResourceProvider
                });
                configTypeLists[Js5ConfigGroup.CHATCATTYPE.groupId] = quickChatCatTypeList;
            }
            if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.CHATPHRASETYPE.groupId]) {
                quickChatPhraseTypeList = QuickChatPhraseTypeList({
                    modeGame,
                    language,
                    js5ResourceProvider,
                    quickChatManager
                });
                configTypeLists[Js5ConfigGroup.CHATPHRASETYPE.groupId] = quickChatPhraseTypeList;
            }
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_BIT.groupId]) {
            varBitTypeList = VarBitTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                configProvider: ConfigProvider
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_CLAN.groupId]) {
            varClanTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_CLAN,
                domain$2: VarDomainType.CLAN
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_CLAN_SETTING.groupId]) {
            varClanSettingTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_CLAN_SETTING,
                domain$2: VarDomainType.CLAN_SETTING
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_CLIENT.groupId]) {
            varClientTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_CLIENT,
                domain$2: VarDomainType.CLIENT
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_NPC.groupId]) {
            varNpcTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_NPC,
                domain$2: VarDomainType.NPC
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_PLAYER.groupId]) {
            varPlayerTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_PLAYER,
                domain$2: VarDomainType.PLAYER
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.STRUCTTYPE.groupId]) {
            varStructTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.STRUCTTYPE,
                configTypeConstructor: StructType,
                archive: Js5Archive.JS5_CONFIG_STRUCT
            });
            configTypeLists[Js5ConfigGroup.STRUCTTYPE.groupId] = varStructTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.VAR_PLAYER_GROUP.groupId]) {
            varPlayerGroupTypeList = VarTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.VAR_PLAYER_GROUP,
                domain$2: VarDomainType.PLAYER_GROUP
            });
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.BASTYPE.groupId]) {
            basTypeList = BASTypeList({
                modeGame,
                language,
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.BASTYPE.groupId] = basTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.SPOTTYPE.groupId]) {
            effectAnimTypList = EffectAnimTypeList({
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.SPOTTYPE.groupId] = effectAnimTypList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.FLUTYPE.groupId]) {
            floorUnderlayTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.FLUTYPE,
                configTypeConstructor: FloorUnderlayType
            });
            configTypeLists[Js5ConfigGroup.FLUTYPE.groupId] = floorUnderlayTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.FLOTYPE.groupId]) {
            floorOverlayTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.FLOTYPE,
                configTypeConstructor: FloorOverlayType
            });
            configTypeLists[Js5ConfigGroup.FLOTYPE.groupId] = floorOverlayTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.HITMARKTYPE.groupId]) {
            hitmarkTypeList = HitmarkTypeList({
                js5ResourceProvider,
                configProvider: ConfigProvider,
                member8577: varDomain
            });
            configTypeLists[Js5ConfigGroup.HITMARKTYPE.groupId] = hitmarkTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.HEADBARTYPE.groupId]) {
            headbarTypeList = HeadbarTypeList({
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.HEADBARTYPE.groupId] = headbarTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.LIGHTTYPE.groupId]) {
            lightTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.LIGHTTYPE,
                configTypeConstructor: LightType
            });
            configTypeLists[Js5ConfigGroup.LIGHTTYPE.groupId] = lightTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.IDKTYPE.groupId]) {
            idkTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.IDKTYPE,
                configTypeConstructor: IDKType
            });
            configTypeLists[Js5ConfigGroup.IDKTYPE.groupId] = idkTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.LOCTYPE.groupId]) {
            locTypeList = LocTypeList({
                modeGame,
                language,
                member8576: members,
                js5ResourceProvider,
                configProvider: ConfigProvider,
                member8577: varDomain
            });
            configTypeLists[Js5ConfigGroup.LOCTYPE.groupId] = locTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.MELTYPE.groupId]) {
            mapElementTypeList = MapElementTypeList({
                js5ResourceProvider,
                configProvider: ConfigProvider,
                member8577: varDomain
            });
            configTypeLists[Js5ConfigGroup.MELTYPE.groupId] = mapElementTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.MSITYPE.groupId]) {
            msiTypeList = MSITypeList({
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.MSITYPE.groupId] = msiTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.NPCTYPE.groupId]) {
            npcTypeList = NPCTypeList({
                modeGame,
                language,
                member8576: members,
                js5ResourceProvider,
                configProvider: ConfigProvider,
                member8577: varDomain
            });
            configTypeLists[Js5ConfigGroup.NPCTYPE.groupId] = npcTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.QUESTTYPE.groupId]) {
            questTypeList = QuestTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                configProvider: ConfigProvider
            });
            configTypeLists[Js5ConfigGroup.QUESTTYPE.groupId] = questTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.SEQGROUPTYPE.groupId]) {
            seqGroupTypeList = SeqGroupTypeList({
                modeGame,
                language,
                js5ResourceProvider
            });
            configTypeLists[Js5ConfigGroup.SEQGROUPTYPE.groupId] = seqGroupTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.SEQTYPE.groupId]) {
            seqTypeList = SeqTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                seqGroupTypeList
            });
            configTypeLists[Js5ConfigGroup.SEQTYPE.groupId] = seqTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.SKYBOXTYPE.groupId]) {
            skyboxTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.SKYBOXTYPE,
                configTypeConstructor: SkyBoxType
            });
            configTypeLists[Js5ConfigGroup.SKYBOXTYPE.groupId] = skyboxTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.WATERTYPE.groupId]) {
            waterTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.WATERTYPE,
                configTypeConstructor: WaterType
            });
            configTypeLists[Js5ConfigGroup.WATERTYPE.groupId] = waterTypeList;
        }
        if (enabledGroups === undefined || enabledGroups[Js5ConfigGroup.CURSORTYPE.groupId]) {
            cursorTypeList = ConfigTypeList({
                modeGame,
                language,
                js5ResourceProvider,
                group: Js5ConfigGroup.CURSORTYPE,
                configTypeConstructor: CursorType
            });
            configTypeLists[Js5ConfigGroup.CURSORTYPE.groupId] = cursorTypeList;
        }
        stage = READY;
    } else if (stage === READY) {
        for (let ag = 0; ag < configTypeLists.length; ag++) {
            if (configTypeLists[ag] !== undefined) {
                configTypeLists[ag].cleanCache(2000);
            }
        }
        if (preloadObjects && !objTypeList.member9476()) {
            objTypeList.member9866();
        }
        if (preloadChat && !quickChatPhraseTypeList.member9628()) {
            quickChatPhraseTypeList.member9766();
        }
    }
};
ConfigProvider.service = service;
