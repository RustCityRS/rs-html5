// 858 bootstrap.cbl (module 746)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapElementType } from './MapElementType';
export function MapElementTypeList(client) {
    const d = {} as {
        getResourceProvider: () => any;
        getVarTypeProvider: () => any;
        getVarValueProvider: () => any;
        list: (s?: any) => any;
        member8637: (q?: any, r?: any) => void;
        member8636: (q?: any) => any;
        resetCache: () => void;
        cleanCache: (q?: any) => void;
    };
    let js5ResourceProvider = null;
    d.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    const a = d.getResourceProvider;
    let configProvider = null;
    d.getVarTypeProvider = function () {
        return configProvider;
    };
    let i = null;
    d.getVarValueProvider = function () {
        return i;
    };
    if (client.js5ResourceProvider !== undefined && client.configProvider !== undefined && client.member8577 !== undefined) {
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        i = client.member8577;
    } else {
        throw new Error('1711 ');
    }
    const lruCache = new LRUCache({
        cacheSize: 2048
    });
    const b = new LRUCache({
        cacheSize: 256,
        cacheAddListener: function (q) {
            q.incRefCount();
        },
        cacheRemoveListener: function (q) {
            q.decRefCount();
        }
    });
    d.list = function (s) {
        let q = lruCache.find(s);
        if (q === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.MELTYPE.groupId,
                s,
                Js5FetchPriority.member840,
                Js5ConfigGroup.MELTYPE.priority
            );
            if (file === null) {
                return null;
            }
            q = new MapElementType({
                myID: s,
                myList: d
            });
            if (file !== undefined) {
                q.decode(file);
            }
            q.postDecode();
            lruCache.put(q, 1, s);
        }
        return q;
    };
    const k = d.list;
    d.member8637 = function (q, r) {
        b.put(q, 1, r);
    };
    const g = d.member8637;
    d.member8636 = function (q) {
        return b.find(q);
    };
    const e = d.member8636;
    d.resetCache = function () {
        lruCache.reset();
    };
    const j = d.resetCache;
    d.cleanCache = function (q) {
        lruCache.clean(q);
    };
    const h = d.cleanCache;
    client = undefined;
    return d;
}
