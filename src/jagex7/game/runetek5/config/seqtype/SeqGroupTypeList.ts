// 858 bootstrap.bgm (module 777)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { SeqGroupType } from './SeqGroupType';
export function SeqGroupTypeList(client) {
    const b = {} as { getCapacity: () => number; list: typeof e; resetCache: typeof d; cleanCache: typeof c };
    let i = null;
    let h = null;
    let js5ResourceProvider = null;
    let highestGroupId = 0;
    b.getCapacity = function () {
        return highestGroupId;
    };
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    if (client.modeGame !== undefined && client.language !== undefined && client.js5ResourceProvider !== null) {
        i = client.modeGame;
        h = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG, Js5ConfigGroup.SEQGROUPTYPE.groupId).getHighestGroupId();
    } else {
        throw new Error('1394 ');
    }
    const e = function (o) {
        let seqGroupType = lruCache.find(o);
        if (seqGroupType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG,
                Js5ConfigGroup.SEQGROUPTYPE.groupId,
                o,
                Js5FetchPriority.member840
            );
            if (file === null) {
                return null;
            }
            seqGroupType = new SeqGroupType(o, b);
            if (file !== undefined) {
                seqGroupType.decode(file);
            }
            lruCache.put(seqGroupType, 1, o);
        }
        return seqGroupType;
    };
    b.list = e;
    const d = function () {
        lruCache.reset();
    };
    b.resetCache = d;
    const c = function (m) {
        lruCache.clean(m * 10);
    };
    b.cleanCache = c;
    client = undefined;
    return b;
}
