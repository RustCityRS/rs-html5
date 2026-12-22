// 858 bootstrap.bxq (module 716)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { QuickChatCatType } from './QuickChatCatType';
export function QuickChatCatTypeList(client) {
    const d = {} as {
        getCapacity: () => number;
        member9764: () => number;
        member8612: () => number;
        list: typeof h;
        resetCache: typeof g;
        cleanCache: typeof e;
    };
    let m;
    let j;
    let js5ResourceProvider;
    let groupFileArrayLength = 0;
    d.getCapacity = function () {
        return groupFileArrayLength;
    };
    let a = 0;
    d.member9764 = function () {
        return a;
    };
    const lruCache = new LRUCache({
        cacheSize: 512
    });
    const k = 0;
    const c = 32768;
    d.member8612 = function () {
        return c;
    };
    const n = c - 1;
    if (client.modeGame !== undefined && client.language !== undefined && client.js5ResourceProvider !== undefined) {
        m = client.modeGame;
        j = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT).getGroupFileArrayLength(k);
        a = js5ResourceProvider.getIndex(Js5Archive.JS5_QUICKCHAT_GLOBAL).getGroupFileArrayLength(k);
    } else {
        throw new Error('1000 ');
    }
    const h = function (u) {
        let quickChatCatType = lruCache.find(u);
        if (quickChatCatType === null) {
            const r = u >= c;
            var file;
            if (r) {
                file = js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT_GLOBAL, k, u & n, Js5FetchPriority.member840);
            } else {
                file = js5ResourceProvider.getFile(Js5Archive.JS5_QUICKCHAT, k, u, Js5FetchPriority.member840);
            }
            if (file === null) {
                return null;
            }
            quickChatCatType = new QuickChatCatType(u, d);
            if (file !== undefined) {
                quickChatCatType.decode(file);
                quickChatCatType.postDecode();
            }
            lruCache.put(quickChatCatType, 1, u);
        }
        return quickChatCatType;
    };
    d.list = h;
    const g = function () {
        lruCache.reset();
    };
    d.resetCache = g;
    const e = function (r) {
        lruCache.clean(r * 10);
    };
    d.cleanCache = e;
    client = undefined;
    return d;
}
