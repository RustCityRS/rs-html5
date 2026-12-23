// 858 bootstrap.bxo (module 771)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { Model } from '../../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { EffectAnimType } from './EffectAnimType';

export class EffectAnimTypeList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly capacity: number;
    private readonly lruCache: LRUCache<EffectAnimType>;
    private readonly modelRT7Cache: LRUCache<ModelRT7>;
    private readonly modelCache: LRUCache<Model>;

    constructor(resources: typeof Js5ResourceProvider) {
        this.js5ResourceProvider = resources;
        const highestGroupId = this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT).getHighestGroupId();
        this.capacity =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.SPOTTYPE.fileBits) +
            this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT).getGroupFileArrayLength(highestGroupId);
        this.lruCache = new LRUCache<EffectAnimType>({
            cacheSize: 64
        });
        this.modelRT7Cache = new LRUCache<ModelRT7>({
            cacheSize: 50,
            cacheAddListener(n) {
                n.incRefCount();
            },
            cacheRemoveListener(n) {
                n.decRefCount();
            }
        });
        this.modelCache = new LRUCache<Model>({
            cacheSize: 5
        });
    }

    getResourceProvider() {
        return this.js5ResourceProvider;
    }

    getCapacity() {
        return this.capacity;
    }

    getModelRT7Cache() {
        return this.modelRT7Cache;
    }

    getModelCache() {
        return this.modelCache;
    }

    list(q: number) {
        let n = this.lruCache.find(q);
        if (n === null) {
            const file = this.js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_SPOT,
                Js5ConfigGroup.getClientGroupID(q, Js5ConfigGroup.SPOTTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(q, Js5ConfigGroup.SPOTTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup.SPOTTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = new EffectAnimType(q, this);
            if (file !== undefined) {
                n.decode(file);
            }
            this.lruCache.put(n, 1, q);
        }
        return n;
    }

    resetCache() {
        this.lruCache.reset();
    }

    cleanCache(n: number) {
        this.lruCache.clean(n);
    }
}
