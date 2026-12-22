// 858 bootstrap.gi (module 784)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { BASType } from './BASType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
export function BASTypeList(client) {
    const b = {} as { getCapacity: () => number; list: typeof g; resetCache: typeof e; cleanCache: typeof c };
    let j = null;
    let i = null;
    let js5ResourceProvider = null;
    let groupFileArrayLength = 0;
    b.getCapacity = function () {
        return groupFileArrayLength;
    };
    let basType = null;
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    if (client.modeGame !== undefined && client.language !== undefined && client.js5ResourceProvider !== null) {
        j = client.modeGame;
        i = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(Js5ConfigGroup.BASTYPE.groupId);
        basType = new BASType(-1, b);
    } else {
        throw new Error('1058 ');
    }
    const g = function (q) {
        let n = lruCache.find(q);
        if (n === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.BASTYPE.groupId,
                q,
                Js5FetchPriority.member840,
                Js5ConfigGroup.BASTYPE.priority
            );
            if (file === null) {
                return null;
            }
            n = new BASType(q, b);
            if (file !== undefined) {
                n.decode(file);
            }
            lruCache.put(n, 1, q);
        }
        return n;
    };
    b.list = g;
    const e = function () {
        lruCache.reset();
    };
    b.resetCache = e;
    const c = function (n) {
        lruCache.clean(n);
    };
    b.cleanCache = c;
    client = undefined;
    return b;
}
