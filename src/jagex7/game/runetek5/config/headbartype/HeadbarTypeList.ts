// 858 bootstrap.bjh (module 696)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { HeadbarType } from './HeadbarType';
export function HeadbarTypeList(client) {
    const d = {} as {
        getResourceProvider: () => any;
        list: (q?: any) => any;
        member8637: (n?: any, o?: any) => void;
        member8636: (n?: any) => any;
        resetCache: () => void;
        cleanCache: (n?: any) => void;
    };
    let js5ResourceProvider = null;
    d.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    const a = d.getResourceProvider;
    if (client.js5ResourceProvider !== undefined) {
        js5ResourceProvider = client.js5ResourceProvider;
    } else {
        throw new Error('1526 ');
    }
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    const b = new LRUCache({
        cacheSize: 20,
        cacheAddListener: function (n) {
            n.incRefCount();
        },
        cacheRemoveListener: function (n) {
            n.decRefCount();
        }
    });
    d.list = function (q) {
        let n = lruCache.find(q);
        if (n === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.HEADBARTYPE.groupId,
                q,
                Js5FetchPriority.member840,
                Js5ConfigGroup.HEADBARTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = HeadbarType({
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
    const j = d.list;
    d.member8637 = function (n, o) {
        b.put(n, 1, o);
    };
    const g = d.member8637;
    d.member8636 = function (n) {
        return b.find(n);
    };
    const e = d.member8636;
    d.resetCache = function () {
        lruCache.reset();
    };
    const i = d.resetCache;
    d.cleanCache = function (n) {
        lruCache.clean(n);
    };
    const h = d.cleanCache;
    client = undefined;
    return d;
}
