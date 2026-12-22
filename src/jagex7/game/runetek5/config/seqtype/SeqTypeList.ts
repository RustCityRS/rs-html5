// 858 bootstrap.hm (module 745)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { SeqType } from './SeqType';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';
export function SeqTypeList(client) {
    const e = {} as {
        getSeqGroupTypeList: () => any;
        getCapacity: () => number;
        list: typeof i;
        member2914: typeof d;
        member2912: typeof b;
        resetCache: typeof h;
        cleanCache: typeof g;
    };
    let o = undefined;
    let m = undefined;
    let s = undefined;
    e.getSeqGroupTypeList = function () {
        return s;
    };
    let js5ResourceProvider = null;
    const j = null;
    let k = 0;
    e.getCapacity = function () {
        return k;
    };
    const lruCache = new LRUCache({
        cacheSize: 512
    });
    const n = new LRUCache({
        cacheSize: 512
    });
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.js5ResourceProvider !== undefined &&
        client.seqGroupTypeList !== undefined
    ) {
        o = client.modeGame;
        m = client.language;
        js5ResourceProvider = client.js5ResourceProvider;
        s = client.seqGroupTypeList;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ).getHighestGroupId();
        k =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.SEQTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ).getGroupFileArrayLength(highestGroupId);
    } else {
        throw new Error('1758 ');
    }
    const i = function (x) {
        let seqType = lruCache.find(x);
        if (seqType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_SEQ,
                Js5ConfigGroup.getClientGroupID(x, Js5ConfigGroup.SEQTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(x, Js5ConfigGroup.SEQTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.SEQTYPE.priority
            );
            if (file === null) {
                return null;
            }
            seqType = new SeqType(x, e);
            if (file !== undefined) {
                const t = seqType.decode(file);
                if (t === null) {
                    return null;
                }
            }
            seqType.postDecode();
            lruCache.put(seqType, 1, x);
        }
        return seqType;
    };
    e.list = i;
    const d = function (u) {
        let animFrameset = n.find(u);
        if (animFrameset === null) {
            animFrameset = new AnimFrameset(u, js5ResourceProvider, Js5Archive.JS5_BASES, Js5Archive.JS5_ANIMS);
            n.put(animFrameset, 1, u);
        }
        const v = Date.now();
        if (animFrameset.member10146 === undefined || animFrameset.member10146 < v - 5) {
            if (!animFrameset.member3224()) {
                animFrameset.member10146 = v;
                return null;
            } else {
                animFrameset.member10146 = undefined;
                return animFrameset;
            }
        } else {
            return null;
        }
    };
    e.member2914 = d;
    const b = function (v) {
        const t = d(v >>> 16);
        if (t !== null) {
            const u = t.member2889();
            return u[v & 65535];
        } else {
            return null;
        }
    };
    e.member2912 = b;
    const h = function () {
        lruCache.reset();
        n.reset();
    };
    e.resetCache = h;
    const g = function (t) {
        lruCache.clean(t * 10);
        n.clean(t * 10);
    };
    e.cleanCache = g;
    client = undefined;
    return e;
}
