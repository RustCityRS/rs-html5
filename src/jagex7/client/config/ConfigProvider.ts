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
import type { Js5ResourceProvider } from '../../js5/Js5ResourceProvider';
import type { Language } from '../../constants/Language';
import type { ModeGame } from '../../constants/ModeGame';
import type { QuickChatManager } from '../chat/QuickChatManager';
import type { PlayerVarDomain } from '../../game/runetek5/config/vartype/PlayerVarDomain';
import type { VarBitType } from '../../game/runetek5/config/vartype/bit/VarBitType';
import type { VarType } from '../../game/runetek5/config/vartype/VarType';
import type { LocType } from '../../game/runetek5/config/loctype/LocType';
import type { EnumType } from '../../game/runetek5/config/enumtype/EnumType';
import type { NPCType } from '../../game/runetek5/config/npctype/NPCType';
import type { ObjType } from '../../game/runetek5/config/objtype/ObjType';
import type { SeqType } from '../../game/runetek5/config/seqtype/SeqType';
import type { EffectAnimType } from '../../game/runetek5/config/effectanimtype/EffectAnimType';
import type { QuickChatPhraseType } from '../../game/runetek5/config/quickchatphrasetype/QuickChatPhraseType';
import type { QuickChatCatType } from '../../game/runetek5/config/quickchatcattype/QuickChatCatType';
import type { BASType } from '../../game/runetek5/config/bastype/BASType';
import type { MSIType } from '../../game/runetek5/config/msitype/MSIType';
import type { QuestType } from '../../game/runetek5/config/questtype/QuestType';
import type { MapElementType } from '../../game/runetek5/config/meltype/MapElementType';
import type { HitmarkType } from '../../game/runetek5/config/hitmarktype/HitmarkType';
import type { HeadbarType } from '../../game/runetek5/config/headbartype/HeadbarType';
import type { SeqGroupType } from '../../game/runetek5/config/seqtype/SeqGroupType';

/** Each JS5 group has one record format. Preserve that type through getConfigType. */
interface ConfigTypes {
    [Js5ConfigGroup.FLUTYPE.groupId]: FloorUnderlayType;
    [Js5ConfigGroup.IDKTYPE.groupId]: IDKType;
    [Js5ConfigGroup.FLOTYPE.groupId]: FloorOverlayType;
    [Js5ConfigGroup.INVTYPE.groupId]: InvType;
    [Js5ConfigGroup.LOCTYPE.groupId]: LocType;
    [Js5ConfigGroup.ENUMTYPE.groupId]: EnumType;
    [Js5ConfigGroup.NPCTYPE.groupId]: NPCType;
    [Js5ConfigGroup.OBJTYPE.groupId]: ObjType;
    [Js5ConfigGroup.PARAMTYPE.groupId]: ParamType;
    [Js5ConfigGroup.SEQTYPE.groupId]: SeqType;
    [Js5ConfigGroup.SPOTTYPE.groupId]: EffectAnimType;
    [Js5ConfigGroup.STRUCTTYPE.groupId]: StructType;
    [Js5ConfigGroup.CHATPHRASETYPE.groupId]: QuickChatPhraseType;
    [Js5ConfigGroup.CHATCATTYPE.groupId]: QuickChatCatType;
    [Js5ConfigGroup.SKYBOXTYPE.groupId]: SkyBoxType;
    [Js5ConfigGroup.LIGHTTYPE.groupId]: LightType;
    [Js5ConfigGroup.BASTYPE.groupId]: BASType;
    [Js5ConfigGroup.CURSORTYPE.groupId]: CursorType;
    [Js5ConfigGroup.MSITYPE.groupId]: MSIType;
    [Js5ConfigGroup.QUESTTYPE.groupId]: QuestType;
    [Js5ConfigGroup.MELTYPE.groupId]: MapElementType;
    [Js5ConfigGroup.HITMARKTYPE.groupId]: HitmarkType;
    [Js5ConfigGroup.HEADBARTYPE.groupId]: HeadbarType;
    [Js5ConfigGroup.WATERTYPE.groupId]: WaterType;
    [Js5ConfigGroup.SEQGROUPTYPE.groupId]: SeqGroupType;
}

type ConfigGroup = keyof ConfigTypes;
interface ConfigList<T> {
    list(id: number): T | null;
    getCapacity?(): number;
    resetCache(): void;
    cleanCache(age: number): void;
}
type ConfigLists = { [Group in ConfigGroup]?: ConfigList<ConfigTypes[Group]> };
interface VariableDomain {
    serialID: number;
    member7258: boolean;
    member7259: boolean;
}
type PlayerVars = PlayerVarDomain;

const WAIT_FOR_ARCHIVES = 0;
const CREATE_LISTS = 1;
const READY = 2;
let stage = WAIT_FOR_ARCHIVES;
const configTypeLists: ConfigLists = {};
let activeLists: ConfigList<ConfigTypes[ConfigGroup]>[] = [];

let js5ResourceProvider: typeof Js5ResourceProvider;
let language: Language;
let modeGame: ModeGame;
let members = false;
let varDomain: PlayerVars | null = null;
let enabledGroups: readonly boolean[] | undefined;
let preloadObjects = false;
let quickChatManager: typeof QuickChatManager | undefined;
let preloadChat = false;

let locTypeList: LocTypeList;
let npcTypeList: NPCTypeList;
let objTypeList: ObjTypeList;
let questTypeList: QuestTypeList;
let quickChatPhraseTypeList: QuickChatPhraseTypeList;
let varBitTypeList: VarBitTypeList;
let varClanTypeList: VarTypeList;
let varClanSettingTypeList: VarTypeList;
let varClientTypeList: VarTypeList;
let varNpcTypeList: VarTypeList;
let varPlayerTypeList: VarTypeList;
let varPlayerGroupTypeList: VarTypeList;

export class ConfigProvider {
    static init(
        resources: typeof Js5ResourceProvider,
        clientLanguage: Language,
        game: ModeGame,
        isMembers: boolean,
        domain: PlayerVars | null,
        groupFilter?: readonly boolean[],
        loadObjects = false,
        chat?: typeof QuickChatManager,
        loadChat = false
    ): void {
        js5ResourceProvider = resources;
        language = clientLanguage;
        modeGame = game;
        members = isMembers;
        varDomain = domain;
        enabledGroups = groupFilter;
        preloadObjects = loadObjects;
        preloadChat = loadChat;
        quickChatManager = chat;
    }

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

    static resetCache(): void {
        for (const list of activeLists) {
            list.resetCache();
        }
    }

    static getCapacity(groupId: ConfigGroup): number {
        return configTypeLists[groupId].getCapacity();
    }

    static getConfigType<Group extends ConfigGroup>(groupId: Group, id: number): ConfigTypes[Group] | null {
        if (stage !== READY) {
            return null;
        }
        const types = configTypeLists[groupId];
        if (types === undefined) {
            throw new Error('1722 ' + groupId);
        }
        return types.list(id);
    }

    static getVarType(domain: VariableDomain, id: number): VarType | null {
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
    }

    static getVarBitType(id: number): VarBitType | null {
        return stage === READY ? varBitTypeList.list(id) : null;
    }

    static service(): void {
        if (stage === WAIT_FOR_ARCHIVES) {
            if (archivesReady()) {
                stage = CREATE_LISTS;
            }
            return;
        }
        if (stage === CREATE_LISTS) {
            createLists();
            activeLists = Object.values(configTypeLists);
            stage = READY;
            return;
        }

        for (const list of activeLists) {
            list.cleanCache(2000);
        }
        if (preloadObjects && !objTypeList.isSearchReady()) {
            objTypeList.updateSearchIndex();
        }
        if (preloadChat && !quickChatPhraseTypeList.isSearchReady()) {
            quickChatPhraseTypeList.preloadSearchIndex();
        }
    }
}

function archivesReady(): boolean {
    return (
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_LOC) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_ENUM) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_NPC) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_OBJ) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_SEQ) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_SPOT) &&
        js5ResourceProvider.indexReady(Js5Archive.JS5_CONFIG_STRUCT) &&
        (quickChatManager === undefined ||
            (js5ResourceProvider.indexReady(Js5Archive.JS5_QUICKCHAT) && js5ResourceProvider.indexReady(Js5Archive.JS5_QUICKCHAT_GLOBAL)))
    );
}

function enabled(group: { groupId: number }): boolean {
    return enabledGroups === undefined || enabledGroups[group.groupId];
}

function createLists(): void {
    const base = { modeGame, language, js5ResourceProvider };
    const withVars = { js5ResourceProvider, configProvider: ConfigProvider, varValueProvider: varDomain };
    const entities = { ...base, ...withVars, allowMembers: members };
    let seqGroupTypeList: SeqGroupTypeList | undefined;
    if (enabled(Js5ConfigGroup.PARAMTYPE)) {
        configTypeLists[Js5ConfigGroup.PARAMTYPE.groupId] = new ConfigTypeList<ParamType>(
            js5ResourceProvider,
            Js5ConfigGroup.PARAMTYPE,
            ParamType
        );
    }
    if (enabled(Js5ConfigGroup.ENUMTYPE)) {
        configTypeLists[Js5ConfigGroup.ENUMTYPE.groupId] = new EnumTypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.INVTYPE)) {
        configTypeLists[Js5ConfigGroup.INVTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.INVTYPE, InvType);
    }
    if (enabled(Js5ConfigGroup.OBJTYPE)) {
        configTypeLists[Js5ConfigGroup.OBJTYPE.groupId] = objTypeList = new ObjTypeList({
            ...base,
            allowMembers: members,
            configProvider: ConfigProvider
        });
    }
    if (quickChatManager !== undefined && enabled(Js5ConfigGroup.CHATCATTYPE)) {
        configTypeLists[Js5ConfigGroup.CHATCATTYPE.groupId] = new QuickChatCatTypeList(js5ResourceProvider);
    }
    if (quickChatManager !== undefined && enabled(Js5ConfigGroup.CHATPHRASETYPE)) {
        configTypeLists[Js5ConfigGroup.CHATPHRASETYPE.groupId] = quickChatPhraseTypeList = new QuickChatPhraseTypeList(
            js5ResourceProvider,
            quickChatManager
        );
    }
    if (enabled(Js5ConfigGroup.VAR_BIT)) {
        varBitTypeList = new VarBitTypeList(js5ResourceProvider, ConfigProvider);
    }
    if (enabled(Js5ConfigGroup.VAR_CLAN)) {
        varClanTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_CLAN, VarDomainType.CLAN);
    }
    if (enabled(Js5ConfigGroup.VAR_CLAN_SETTING)) {
        varClanSettingTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_CLAN_SETTING, VarDomainType.CLAN_SETTING);
    }
    if (enabled(Js5ConfigGroup.VAR_CLIENT)) {
        varClientTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_CLIENT, VarDomainType.CLIENT);
    }
    if (enabled(Js5ConfigGroup.VAR_NPC)) {
        varNpcTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_NPC, VarDomainType.NPC);
    }
    if (enabled(Js5ConfigGroup.VAR_PLAYER)) {
        varPlayerTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_PLAYER, VarDomainType.PLAYER);
    }
    if (enabled(Js5ConfigGroup.STRUCTTYPE)) {
        configTypeLists[Js5ConfigGroup.STRUCTTYPE.groupId] = new ConfigTypeList(
            js5ResourceProvider,
            Js5ConfigGroup.STRUCTTYPE,
            StructType,
            Js5Archive.JS5_CONFIG_STRUCT
        );
    }
    if (enabled(Js5ConfigGroup.VAR_PLAYER_GROUP)) {
        varPlayerGroupTypeList = new VarTypeList(js5ResourceProvider, Js5ConfigGroup.VAR_PLAYER_GROUP, VarDomainType.PLAYER_GROUP);
    }
    if (enabled(Js5ConfigGroup.BASTYPE)) {
        configTypeLists[Js5ConfigGroup.BASTYPE.groupId] = new BASTypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.SPOTTYPE)) {
        configTypeLists[Js5ConfigGroup.SPOTTYPE.groupId] = new EffectAnimTypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.FLUTYPE)) {
        configTypeLists[Js5ConfigGroup.FLUTYPE.groupId] = new ConfigTypeList(
            js5ResourceProvider,
            Js5ConfigGroup.FLUTYPE,
            FloorUnderlayType
        );
    }
    if (enabled(Js5ConfigGroup.FLOTYPE)) {
        configTypeLists[Js5ConfigGroup.FLOTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.FLOTYPE, FloorOverlayType);
    }
    if (enabled(Js5ConfigGroup.HITMARKTYPE)) {
        configTypeLists[Js5ConfigGroup.HITMARKTYPE.groupId] = new HitmarkTypeList(withVars);
    }
    if (enabled(Js5ConfigGroup.HEADBARTYPE)) {
        configTypeLists[Js5ConfigGroup.HEADBARTYPE.groupId] = new HeadbarTypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.LIGHTTYPE)) {
        configTypeLists[Js5ConfigGroup.LIGHTTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.LIGHTTYPE, LightType);
    }
    if (enabled(Js5ConfigGroup.IDKTYPE)) {
        configTypeLists[Js5ConfigGroup.IDKTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.IDKTYPE, IDKType);
    }
    if (enabled(Js5ConfigGroup.LOCTYPE)) {
        configTypeLists[Js5ConfigGroup.LOCTYPE.groupId] = locTypeList = new LocTypeList(entities);
    }
    if (enabled(Js5ConfigGroup.MELTYPE)) {
        configTypeLists[Js5ConfigGroup.MELTYPE.groupId] = new MapElementTypeList(withVars);
    }
    if (enabled(Js5ConfigGroup.MSITYPE)) {
        configTypeLists[Js5ConfigGroup.MSITYPE.groupId] = new MSITypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.NPCTYPE)) {
        configTypeLists[Js5ConfigGroup.NPCTYPE.groupId] = npcTypeList = new NPCTypeList(entities);
    }
    if (enabled(Js5ConfigGroup.QUESTTYPE)) {
        configTypeLists[Js5ConfigGroup.QUESTTYPE.groupId] = questTypeList = new QuestTypeList(js5ResourceProvider, ConfigProvider);
    }
    if (enabled(Js5ConfigGroup.SEQGROUPTYPE)) {
        configTypeLists[Js5ConfigGroup.SEQGROUPTYPE.groupId] = seqGroupTypeList = new SeqGroupTypeList(js5ResourceProvider);
    }
    if (enabled(Js5ConfigGroup.SEQTYPE)) {
        configTypeLists[Js5ConfigGroup.SEQTYPE.groupId] = new SeqTypeList(js5ResourceProvider, seqGroupTypeList);
    }
    if (enabled(Js5ConfigGroup.SKYBOXTYPE)) {
        configTypeLists[Js5ConfigGroup.SKYBOXTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.SKYBOXTYPE, SkyBoxType);
    }
    if (enabled(Js5ConfigGroup.WATERTYPE)) {
        configTypeLists[Js5ConfigGroup.WATERTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.WATERTYPE, WaterType);
    }
    if (enabled(Js5ConfigGroup.CURSORTYPE)) {
        configTypeLists[Js5ConfigGroup.CURSORTYPE.groupId] = new ConfigTypeList(js5ResourceProvider, Js5ConfigGroup.CURSORTYPE, CursorType);
    }
}
