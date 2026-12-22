// 858 bootstrap.ban (module 772)
import { LRUCache } from '../../../../../datastructure/LRUCache';
import { Js5Archive } from '../../Js5Archive';
import { Js5ConfigGroup } from '../../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../../constants/Js5FetchPriority';
import { VarBitType } from './VarBitType';
export function VarBitTypeList(client) {
    const d = {} as { getCapacity: () => number; BIT_RANGE: any[]; list: typeof h; resetCache: typeof g; cleanCache: typeof e };
    let k = null;
    let j = null;
    let js5ResourceProvider = null;
    let configProvider = null;
    let groupFileArrayLength = 0;
    d.getCapacity = function () {
        return groupFileArrayLength;
    };
    d.BIT_RANGE = new Array(32);
    let b = 2;
    for (let a = 0; a < 32; a++) {
        d.BIT_RANGE[a] = b - 1;
        b += b;
    }
    const lruCache = new LRUCache({
        cacheSize: 128
    });
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.js5ResourceProvider !== undefined &&
        client.configProvider !== undefined
    ) {
        k = client.modeGame;
        j = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        groupFileArrayLength = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG).getGroupFileArrayLength(Js5ConfigGroup.VAR_BIT.groupId);
    } else {
        throw new Error('1747 ');
    }
    const h = function (s) {
        let r = lruCache.find(s);
        if (r === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.VAR_BIT.groupId,
                s,
                Js5FetchPriority.member840,
                Js5ConfigGroup.VAR_BIT.priority
            );
            if (file === null) {
                return null;
            }
            r = VarBitType({
                myID: s,
                myList: d
            });
            if (file !== undefined) {
                if (!r.decode(file, configProvider)) {
                    return null;
                }
            }
            lruCache.put(r, 1, s);
        }
        return r;
    };
    d.list = h;
    const g = function () {
        lruCache.reset();
    };
    d.resetCache = g;
    const e = function (n) {
        lruCache.clean(n);
    };
    d.cleanCache = e;
    client = undefined;
    return d;
}
