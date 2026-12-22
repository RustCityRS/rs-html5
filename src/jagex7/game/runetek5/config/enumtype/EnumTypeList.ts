// 858 bootstrap.bbi (module 770)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { EnumType } from './EnumType';
export function EnumTypeList(client) {
    const c = {} as { getCapacity: () => number; list: typeof g; resetCache: typeof e; cleanCache: typeof d };
    let j = null;
    let i = null;
    let js5ResourceProvider = null;
    let h = 0;
    c.getCapacity = function () {
        return h;
    };
    const lruCache = new LRUCache({
        cacheSize: 128
    });
    if (client.modeGame !== undefined && client.language !== undefined && client.js5ResourceProvider !== null) {
        j = client.modeGame;
        i = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_ENUM).getHighestGroupId();
        h =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.ENUMTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_ENUM).getGroupFileArrayLength(highestGroupId);
    } else {
        throw new Error('986 ');
    }
    const g = function (q) {
        let n = lruCache.find(q);
        if (n === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_ENUM,
                Js5ConfigGroup.getClientGroupID(q, Js5ConfigGroup.ENUMTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(q, Js5ConfigGroup.ENUMTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.ENUMTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = EnumType({
                myID: q,
                myList: c
            });
            if (file !== undefined) {
                n.decode(file);
            }
            lruCache.put(n, 1, q);
        }
        return n;
    };
    c.list = g;
    const e = function () {
        lruCache.reset();
    };
    c.resetCache = e;
    const d = function (n) {
        lruCache.clean(n);
    };
    c.cleanCache = d;
    client = undefined;
    return c;
}
