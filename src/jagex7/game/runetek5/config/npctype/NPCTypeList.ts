// 858 bootstrap.bru (module 529)
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import type { Language } from '../../../../constants/Language';
import type { ModeGame } from '../../../../constants/ModeGame';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { NPCType, type NPCBodyModel } from './NPCType';

interface NPCTypeListOptions {
    modeGame: ModeGame;
    language: Language;
    allowMembers: boolean;
    js5ResourceProvider: typeof Js5ResourceProvider;
    configProvider: Pick<typeof ConfigProvider, 'getVarType' | 'getVarBitType'>;
    varValueProvider: Pick<PlayerVarDomain, 'getVarValue' | 'getVarBitValue'> | null;
}

export class NPCTypeList {
    private readonly modeGame: ModeGame;
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly configProvider: Pick<typeof ConfigProvider, 'getVarType' | 'getVarBitType'>;
    private readonly varValueProvider: Pick<PlayerVarDomain, 'getVarValue' | 'getVarBitValue'> | null;

    private allowMembers: boolean;

    private readonly archive: Js5ArchiveSettings;
    private readonly group: { readonly groupId: 9; readonly fileBits: 7; readonly priority: 1 };
    private readonly capacity: number;
    private readonly defaultOps: (string | null)[];
    private readonly types: LRUCache<NPCType>;
    private readonly bodyModels: LRUCache<NPCBodyModel>;
    private readonly bodyJobs: LRUCache<BuildNPCMain>;
    private readonly headModelsRT7: LRUCache<ModelRT7>;
    private readonly headModels: LRUCache<Model>;
    private readonly caches: (LRUCache<NPCType> | LRUCache<NPCBodyModel> | LRUCache<BuildNPCMain> | LRUCache<ModelRT7> | LRUCache<Model>)[];

    constructor(options: NPCTypeListOptions) {
        const { modeGame, language, js5ResourceProvider, configProvider, varValueProvider } = options;
        this.modeGame = modeGame;
        this.js5ResourceProvider = js5ResourceProvider;
        this.configProvider = configProvider;
        this.varValueProvider = varValueProvider;
        this.allowMembers = options.allowMembers;
        this.archive = Js5Archive.JS5_CONFIG_NPC;
        this.group = Js5ConfigGroup.NPCTYPE;
        const index = this.js5ResourceProvider.getIndex(this.archive);
        const lastGroup = index.getHighestGroupId();
        this.capacity = lastGroup * Js5ConfigGroup.getGroupSize(this.group.fileBits) + index.getGroupFileArrayLength(lastGroup);
        this.defaultOps = [null, null, null, null, null, LocalisedText.EXAMINE[language.id]];
        this.types = new LRUCache<NPCType>({ cacheSize: 64 });
        this.bodyModels = new LRUCache<NPCBodyModel>({
            cacheSize: 50,
            cacheAddListener: (body: NPCBodyModel) => body.modelRT7.incRefCount(),
            cacheRemoveListener: (body: NPCBodyModel) => body.modelRT7.decRefCount()
        });
        this.bodyJobs = new LRUCache<BuildNPCMain>({ cacheSize: 100 });
        this.headModelsRT7 = new LRUCache<ModelRT7>({
            cacheSize: 5,
            cacheAddListener: (model: ModelRT7) => model.incRefCount(),
            cacheRemoveListener: (model: ModelRT7) => model.decRefCount()
        });
        this.headModels = new LRUCache<Model>({ cacheSize: 5 });
        this.caches = [this.types, this.bodyModels, this.bodyJobs, this.headModelsRT7, this.headModels];
    }

    list(id: number): NPCType | null {
        const cached: NPCType | null = this.types.find(id);
        if (cached !== null) {
            return cached;
        }

        const file = this.js5ResourceProvider.getFile(
            this.archive,
            Js5ConfigGroup.getClientGroupID(id, this.group.fileBits),
            Js5ConfigGroup.getClientFileID(id, this.group.fileBits),
            Js5FetchPriority.SHARED,
            this.group.priority
        );
        // null means JS5 is still loading. A missing file uses the default definition.
        if (file === null) {
            return null;
        }
        const npc = new NPCType(id, this, this.defaultOps.slice());
        if (file !== undefined) {
            npc.decode(file);
        }
        npc.postDecode();
        this.types.put(npc, 1, id);
        return npc;
    }

    getCapacity() {
        return this.capacity;
    }

    getAllowMembers() {
        return this.allowMembers;
    }

    setMembers(enabled: boolean) {
        this.allowMembers = enabled;
    }

    getResourceProvider() {
        return this.js5ResourceProvider;
    }

    getVarTypeProvider() {
        return this.configProvider;
    }

    getVarValueProvider() {
        return this.varValueProvider;
    }

    getBodyModelCache() {
        return this.bodyModels;
    }

    getBodyJobCache() {
        return this.bodyJobs;
    }

    getHeadModelRT7Cache() {
        return this.headModelsRT7;
    }

    getHeadModelCache() {
        return this.headModels;
    }

    getModeGame() {
        return this.modeGame;
    }

    resetCache() {
        for (const cache of this.caches) {
            cache.reset();
        }
    }

    cleanCache(unusedCycles: number) {
        for (const cache of this.caches) {
            cache.clean(unusedCycles);
        }
    }
}
