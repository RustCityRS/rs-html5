// 858 bootstrap.bgm (module 777)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { SeqGroupType } from './SeqGroupType';

export class SeqGroupTypeList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly highestGroupId: number;

    private readonly lruCache: LRUCache<SeqGroupType>;

    constructor(resources: typeof Js5ResourceProvider) {
        this.lruCache = new LRUCache<SeqGroupType>({
            cacheSize: 64
        });
        this.js5ResourceProvider = resources;
        this.highestGroupId = this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG).getHighestGroupId();
    }

    getCapacity() {
        return this.highestGroupId;
    }

    list(o: number) {
        let seqGroupType = this.lruCache.find(o);
        if (seqGroupType === null) {
            const file = this.js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.SEQGROUPTYPE.groupId,
                o,
                Js5FetchPriority.SHARED
            );
            if (file === null) {
                return null;
            }
            seqGroupType = new SeqGroupType(o, this);
            if (file !== undefined) {
                seqGroupType.decode(file);
            }
            this.lruCache.put(seqGroupType, 1, o);
        }
        return seqGroupType;
    }

    resetCache() {
        this.lruCache.reset();
    }

    cleanCache(m: number) {
        this.lruCache.clean(m * 10);
    }
}
