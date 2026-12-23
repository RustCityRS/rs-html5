// 858 bootstrap.zi (module 691)
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Priority } from '../../../../constants/Priority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { LRUCache } from '../../../../datastructure/LRUCache';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import type { ParamType } from '../paramtype/ParamType';
import { DerivedObjType } from './DerivedObjType';
import { ObjType } from './ObjType';

interface ObjTypeListOptions {
    language: { id: number };
    allowMembers: boolean;
    js5ResourceProvider: typeof Js5ResourceProvider;
    configProvider: typeof ConfigProvider;
}

export interface ObjSearchEntry {
    id: number;
    name: string;
    stockmarket: boolean;
}

const archive = Js5Archive.JS5_CONFIG_OBJ;
const { fileBits, priority } = Js5ConfigGroup.OBJTYPE;

export class ObjTypeList {
    private readonly cache = new LRUCache<ObjType>({ cacheSize: 64 });

    readonly modelCache = new LRUCache<Model>({ cacheSize: 1000 });
    readonly modelRT7Cache = new LRUCache<ModelRT7>({
        cacheSize: 1000,
        cacheAddListener(model: ModelRT7) {
            model.incRefCount();
        },
        cacheRemoveListener(model: ModelRT7) {
            model.decRefCount();
        }
    });

    private readonly resources: typeof Js5ResourceProvider;
    private readonly configProvider: typeof ConfigProvider;
    private readonly languageId: number;
    private readonly capacity: number;
    private readonly defaultGroundOps: (string | null)[];
    private readonly defaultInventoryOps: (string | null)[];

    private allowMembers: boolean;
    private searchIndex: ObjSearchEntry[] | undefined;
    private searchStage: 'groups' | 'objects' | 'ready' = 'groups';
    private searchCursor = 0;

    constructor({ language, allowMembers, js5ResourceProvider, configProvider }: ObjTypeListOptions) {
        this.languageId = language.id;
        this.allowMembers = allowMembers;
        this.resources = js5ResourceProvider;
        this.configProvider = configProvider;
        const index = this.resources.getIndex(archive);
        const highestGroup = index.getHighestGroupId();
        this.capacity = highestGroup * Js5ConfigGroup.getGroupSize(fileBits) + index.getGroupFileArrayLength(highestGroup);
        this.defaultGroundOps = [null, null, LocalisedText.TAKE[language.id], null, null, LocalisedText.EXAMINE[language.id]];
        this.defaultInventoryOps = [null, null, null, null, LocalisedText.DROP[language.id]];
    }

    getResourceProvider() {
        return this.resources;
    }

    getVarTypeProvider() {
        return this.configProvider;
    }

    getCapacity(): number {
        return this.capacity;
    }

    getAllowMembers(): boolean {
        return this.allowMembers;
    }

    setMembers(enabled: boolean): void {
        this.allowMembers = enabled;
        this.resetCache();
        this.searchIndex = undefined;
        this.searchStage = 'groups';
        this.searchCursor = 0;
    }

    list(id: number): ObjType | null {
        const cached: ObjType | null = this.cache.find(id);
        if (cached !== null) {
            return cached;
        }
        const file = this.resources.getFile(
            archive,
            Js5ConfigGroup.getClientGroupID(id, fileBits),
            Js5ConfigGroup.getClientFileID(id, fileBits),
            Js5FetchPriority.SHARED,
            priority
        );
        if (file === null) {
            return null;
        }
        const obj = new ObjType(id, this, this.defaultGroundOps.slice(), this.defaultInventoryOps.slice(), this.languageId);
        if (file !== undefined) {
            obj.decode(file);
        }

        if (obj.certTemplate !== -1 && !this.derive(obj, DerivedObjType.CERT, obj.certTemplate, obj.certLink)) {
            return null;
        }
        if (
            obj.shardTemplate !== -1 &&
            !this.derive(obj, DerivedObjType.SHARD, obj.shardTemplate, obj.shardLink, LocalisedText.DROP[this.languageId])
        ) {
            return null;
        }
        if (
            obj.lentTemplate !== -1 &&
            !this.derive(obj, DerivedObjType.LENT, obj.lentTemplate, obj.lentLink, LocalisedText.DISCARD_LENT[this.languageId])
        ) {
            return null;
        }
        if (
            obj.boughtTemplate !== -1 &&
            !this.derive(obj, DerivedObjType.BOUGHT, obj.boughtTemplate, obj.boughtLink, LocalisedText.DISCARD_BOUGHT[this.languageId])
        ) {
            return null;
        }
        if (!this.allowMembers && obj.members && !this.stripMembersFeatures(obj)) {
            return null;
        }
        this.cache.put(obj, 1, id);
        return obj;
    }

    private derive(obj: ObjType, kind: DerivedObjType, templateId: number, linkId: number, action?: string): boolean {
        const template = this.list(templateId);
        const link = this.list(linkId);
        if (template === null || link === null) {
            return false;
        }
        obj.setupDerivedObject(kind, template, link, action);
        return true;
    }

    private stripMembersFeatures(obj: ObjType): boolean {
        obj.team = 0;
        obj.groundOps = this.defaultGroundOps;
        obj.inventoryOps = this.defaultInventoryOps;
        obj.stockmarket = false;
        obj.quests = null;
        if (obj.params !== null) {
            let empty = true;
            for (const key in obj.params) {
                const id = Number(key);
                if (obj.params[id] === undefined) {
                    continue;
                }
                const param: ParamType | null = this.configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, id);
                if (param === null) {
                    return false;
                }
                if (param.shouldAutoDisable()) {
                    delete obj.params[id];
                } else {
                    empty = false;
                }
            }
            if (empty) {
                obj.params = null;
            }
        }
        return true;
    }

    isSearchReady(): boolean {
        return this.searchStage === 'ready' && this.capacity !== 0;
    }

    getSearchIndex(): readonly ObjSearchEntry[] {
        return this.searchIndex;
    }

    // Budget one archive group or 200 definitions per tick. Retry the first
    // pending definition even when later ones in the same batch are ready.
    updateSearchIndex(): void {
        this.searchIndex ??= new Array(this.capacity);
        if (this.searchStage === 'ready') {
            return;
        }
        if (this.searchStage === 'groups') {
            const groups = this.resources.getIndex(archive).getHighestGroupId() + 1;
            if (this.searchCursor < groups && this.resources.groupReady(archive, this.searchCursor, Priority.HIGH)) {
                this.searchCursor++;
            }
            if (this.searchCursor < groups) {
                return;
            }
            this.searchStage = 'objects';
            this.searchCursor = 0;
        }
        const end = Math.min(this.searchCursor + 200, this.capacity);
        for (let id = this.searchCursor; id < end; id++) {
            if (this.searchIndex[id] === undefined) {
                const obj = this.list(id);
                if (obj === null) {
                    continue;
                }
                if (obj.certTemplate === -1 && obj.lentTemplate === -1 && obj.boughtTemplate === -1 && obj.dummyItem === 0) {
                    this.searchIndex[id] = { id: obj.id, name: obj.name, stockmarket: obj.stockmarket };
                }
            }
            if (id === this.searchCursor) {
                this.searchCursor++;
            }
        }
        if (this.searchCursor >= this.capacity) {
            this.searchStage = 'ready';
        }
    }

    resetCache(): void {
        this.cache.reset();
        this.modelRT7Cache.reset();
        this.modelCache.reset();
    }

    cleanCache(age: number): void {
        this.cache.clean(age);
        this.modelRT7Cache.clean(age);
        this.modelCache.clean(age);
    }
}
