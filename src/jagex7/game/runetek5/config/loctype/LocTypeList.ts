// 858 bootstrap.bef (module 783)
import type { Js5ArchiveSettings } from '../../../../js5/Js5ArchiveSettings';
import type { BuiltModel, BuildModelMain } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import type { Language } from '../../../../constants/Language';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import type { PlayerVarDomain } from '../vartype/PlayerVarDomain';
import { LocType, type LocModel } from './LocType';

type LocVarTypes = Pick<typeof ConfigProvider, 'getVarType' | 'getVarBitType'>;
type LocVarValues = Pick<PlayerVarDomain, 'getVarValue' | 'getVarBitValue'> | null;

interface LocTypeListOptions {
    language: Language;
    allowMembers: boolean;
    js5ResourceProvider: typeof Js5ResourceProvider;
    configProvider: LocVarTypes;
    varValueProvider: LocVarValues;
}

export class LocTypeList {
    buildingCount?: number;

    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly configProvider: LocVarTypes;
    private readonly varValueProvider: LocVarValues;

    private allowMembers: boolean;

    private readonly archive: Js5ArchiveSettings;
    private readonly fileBits: 8;
    private readonly priority: 1;
    private readonly capacity: number;
    private readonly defaultOps: (string | null)[];
    private readonly cache: LRUCache<LocType>;
    private readonly modelCache: LRUCache<BuiltModel>;
    private readonly pendingModels: LRUCache<BuildModelMain>;

    constructor(options: LocTypeListOptions) {
        const { language, js5ResourceProvider, configProvider, varValueProvider } = options;
        this.js5ResourceProvider = js5ResourceProvider;
        this.configProvider = configProvider;
        this.varValueProvider = varValueProvider;
        this.allowMembers = options.allowMembers;
        this.archive = Js5Archive.JS5_CONFIG_LOC;
        const { fileBits, priority } = Js5ConfigGroup.LOCTYPE;
        this.fileBits = fileBits;
        this.priority = priority;
        const index = this.js5ResourceProvider.getIndex(this.archive);
        const highestGroupId = index.getHighestGroupId();
        this.capacity = highestGroupId * Js5ConfigGroup.getGroupSize(this.fileBits) + index.getGroupFileArrayLength(highestGroupId);
        this.defaultOps = [null, null, null, null, null, LocalisedText.EXAMINE[language.id]];
        this.cache = new LRUCache<LocType>({ cacheSize: 2048 });
        this.modelCache = new LRUCache<LocModel>({
            cacheSize: 1000,
            cacheAddListener(model: LocModel) {
                model.renderModel.incRefCount();
            },
            cacheRemoveListener(model: LocModel) {
                model.renderModel.decRefCount();
            }
        });
        this.pendingModels = new LRUCache<BuildModelMain>({ cacheSize: 100 });
    }

    getAllowMembers(): boolean {
        return this.allowMembers;
    }

    getCapacity(): number {
        return this.capacity;
    }

    getVarTypeProvider(): LocVarTypes {
        return this.configProvider;
    }

    getVarValueProvider(): LocVarValues {
        return this.varValueProvider;
    }

    getResourceProvider(): typeof Js5ResourceProvider {
        return this.js5ResourceProvider;
    }

    getModelCache(): LRUCache<LocModel> {
        return this.modelCache;
    }

    getPendingModels(): LRUCache<BuildModelMain> {
        return this.pendingModels;
    }

    list(id: number): LocType | null {
        const cached: LocType | null = this.cache.find(id);
        if (cached !== null) {
            return cached;
        }

        const file = this.js5ResourceProvider.getFile(
            this.archive,
            Js5ConfigGroup.getClientGroupID(id, this.fileBits),
            Js5ConfigGroup.getClientFileID(id, this.fileBits),
            Js5FetchPriority.SHARED,
            this.priority
        );
        // A pending file can be retried. An absent file gets the default definition.
        if (file === null) {
            return null;
        }
        const loc = new LocType(id, this, this.defaultOps.slice());
        if (file !== undefined) {
            loc.decode(file);
        }
        loc.postDecode();
        if (loc.breakRoutefinding) {
            loc.blockwalk = 0;
            loc.blockrange = false;
        }
        if (!this.allowMembers && loc.members) {
            loc.ops.length = 0;
            loc.quests = null;
        }
        this.cache.put(loc, 1, id);
        return loc;
    }

    setMembers(enabled: boolean): void {
        this.allowMembers = enabled;
        this.resetCache();
    }

    setBuildingCount(count: number): void {
        this.buildingCount = count;
    }

    cleanCache(maxAge: number): void {
        this.cache.clean(maxAge);
        this.modelCache.clean(maxAge);
        this.pendingModels.clean(maxAge);
    }

    resetCache(): void {
        this.cache.reset();
        this.modelCache.reset();
        this.pendingModels.reset();
    }
}
