// 858 bootstrap.bxo (module 771)
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { EffectAnimType } from './EffectAnimType';
export function EffectAnimTypeList(client) {
    const d = {} as {
        getResourceProvider: () => any;
        getCapacity: () => number;
        member9861: () => any;
        member9862: () => any;
        list: (q?: any) => any;
        resetCache: () => void;
        cleanCache: (n?: any) => void;
    };
    let js5ResourceProvider = null;
    d.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    const a = d.getResourceProvider;
    let i = 0;
    d.getCapacity = function () {
        return i;
    };
    if (client.js5ResourceProvider !== undefined) {
        js5ResourceProvider = client.js5ResourceProvider;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT).getHighestGroupId();
        i =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.SPOTTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SPOT).getGroupFileArrayLength(highestGroupId);
    } else {
        throw new Error('979 ');
    }
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    const e = new LRUCache({
        cacheSize: 50,
        cacheAddListener: function (n) {
            n.incRefCount();
        },
        cacheRemoveListener: function (n) {
            n.decRefCount();
        }
    });
    d.member9861 = function () {
        return e;
    };
    const j = new LRUCache({
        cacheSize: 5
    });
    d.member9862 = function () {
        return j;
    };
    d.list = function (q) {
        let n = lruCache.find(q);
        if (n === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_SPOT,
                Js5ConfigGroup.getClientGroupID(q, Js5ConfigGroup.SPOTTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(q, Js5ConfigGroup.SPOTTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.SPOTTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = EffectAnimType({
                myID: q,
                myList: d
            });
            if (file !== undefined) {
                n.decode(file);
            }
            lruCache.put(n, 1, q);
        }
        return n;
    };
    d.resetCache = function () {
        lruCache.reset();
    };
    const h = d.resetCache;
    d.cleanCache = function (n) {
        lruCache.clean(n);
    };
    const g = d.cleanCache;
    client = undefined;
    return d;
}
