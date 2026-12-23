// 858 bootstrap.bxq (module 716)
import type { Packet } from '../../../../bytepacking/Packet';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { QuickChatCatType } from './QuickChatCatType';

export class QuickChatCatTypeList {
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly groupFileArrayLength: number;
    private readonly a: number;

    private readonly lruCache: LRUCache<QuickChatCatType>;
    private readonly k: number = 0;
    private readonly c: number = 32768;
    private readonly n: number;

    constructor(resources: typeof Js5ResourceProvider) {
        this.lruCache = new LRUCache<QuickChatCatType>({
            cacheSize: 512
        });
        this.n = this.c - 1;
        this.js5ResourceProvider = resources;
        this.groupFileArrayLength = this.js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(this.k);
        this.a = this.js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(this.k);
    }

    getCapacity() {
        return this.groupFileArrayLength;
    }

    member9764() {
        return this.a;
    }

    member8612() {
        return this.c;
    }

    list(u: number) {
        let quickChatCatType = this.lruCache.find(u);
        if (quickChatCatType === null) {
            const r = u >= this.c;
            let file: Packet | undefined | null;
            if (r) {
                file = this.js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT_GLOBAL, this.k, u & this.n, Js5FetchPriority.SHARED);
            } else {
                file = this.js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT, this.k, u, Js5FetchPriority.SHARED);
            }
            if (file === null) {
                return null;
            }
            quickChatCatType = new QuickChatCatType(u, this);
            if (file !== undefined) {
                quickChatCatType.decode(file);
                quickChatCatType.postDecode();
            }
            this.lruCache.put(quickChatCatType, 1, u);
        }
        return quickChatCatType;
    }

    resetCache() {
        this.lruCache.reset();
    }

    cleanCache(r: number) {
        this.lruCache.clean(r * 10);
    }
}
