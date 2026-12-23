// 858 bootstrap.lv (module 782)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { QuestType } from './QuestType';

export class QuestTypeList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly highestGroupId: number;
    private readonly configProvider: typeof ConfigProvider;
    private readonly lruCache: LRUCache<QuestType>;

    constructor(resources: typeof Js5ResourceProvider, configProvider: typeof ConfigProvider) {
        this.js5ResourceProvider = resources;
        this.configProvider = configProvider;
        this.highestGroupId = this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG).getHighestGroupId();
        this.lruCache = new LRUCache<QuestType>({
            cacheSize: this.highestGroupId
        });
    }

    getResourceProvider() {
        return this.js5ResourceProvider;
    }

    getCapacity() {
        return this.highestGroupId;
    }

    getVarTypeProvider() {
        return this.configProvider;
    }

    list(r: number) {
        let questType = this.lruCache.find(r);
        if (questType === null) {
            const file = this.js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.QUESTTYPE.groupId,
                r,
                Js5FetchPriority.SHARED,
                Js5ConfigGroup.QUESTTYPE.priority
            );
            if (file === null) {
                return null;
            }
            questType = new QuestType(r, this);
            if (file !== undefined) {
                questType.decode(file);
            }
            questType.postDecode();
            this.lruCache.put(questType, 1, r);
        }
        return questType;
    }

    getAllowMembers() {
        return this.configProvider.getObjTypeList().getAllowMembers();
    }

    resetCache() {
        this.lruCache.reset();
    }

    cleanCache(o: number) {
        this.lruCache.clean(o);
    }
}
