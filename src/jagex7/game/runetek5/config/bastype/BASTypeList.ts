// 858 bootstrap.gi (module 784)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { BASType } from './BASType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';

export class BASTypeList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly groupFileArrayLength: number;

    private readonly lruCache: LRUCache<BASType>;

    constructor(resources: typeof Js5ResourceProvider) {
        this.lruCache = new LRUCache<BASType>({
            cacheSize: 64
        });
        this.js5ResourceProvider = resources;
        this.groupFileArrayLength = this.js5ResourceProvider
            .getIndex(Js5Archive.JS5_CONFIG)
            .getGroupFileArrayLength(Js5ConfigGroup.BASTYPE.groupId);
    }

    getCapacity() {
        return this.groupFileArrayLength;
    }

    list(q: number) {
        let n = this.lruCache.find(q);
        if (n === null) {
            const file = this.js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.BASTYPE.groupId,
                q,
                Js5FetchPriority.SHARED,
                Js5ConfigGroup.BASTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = new BASType(q, this);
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
