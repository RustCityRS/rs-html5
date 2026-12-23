// 858 bootstrap.hm (module 745)
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { SeqGroupTypeList } from './SeqGroupTypeList';
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { SeqType } from './SeqType';
import { AnimFrameset } from '../../../../graphics/runetek5/AnimFrameset';

export class SeqTypeList {
    private readonly s: SeqGroupTypeList;
    private readonly js5ResourceProvider: typeof Js5ResourceProvider;
    private readonly k: number;

    private readonly lruCache: LRUCache<SeqType>;
    private readonly n: LRUCache<AnimFrameset>;

    constructor(resources: typeof Js5ResourceProvider, seqGroupTypeList: SeqGroupTypeList) {
        this.lruCache = new LRUCache<SeqType>({
            cacheSize: 512
        });
        this.n = new LRUCache<AnimFrameset>({
            cacheSize: 512
        });
        this.js5ResourceProvider = resources;
        this.s = seqGroupTypeList;
        const highestGroupId = this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ).getHighestGroupId();
        this.k =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.SEQTYPE.fileBits) +
            this.js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_SEQ).getGroupFileArrayLength(highestGroupId);
    }

    getSeqGroupTypeList() {
        return this.s;
    }

    getCapacity() {
        return this.k;
    }

    list(x: number) {
        let seqType = this.lruCache.find(x);
        if (seqType === null) {
            const file = this.js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_SEQ,
                Js5ConfigGroup.getClientGroupID(x, Js5ConfigGroup.SEQTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(x, Js5ConfigGroup.SEQTYPE.fileBits),
                Js5FetchPriority.SHARED,
                Js5ConfigGroup.SEQTYPE.priority
            );
            if (file === null) {
                return null;
            }
            seqType = new SeqType(x, this);
            if (file !== undefined) {
                const t = seqType.decode(file);
                if (t === null) {
                    return null;
                }
            }
            seqType.postDecode();
            this.lruCache.put(seqType, 1, x);
        }
        return seqType;
    }

    member2912(v: number) {
        const t = this.member2914(v >>> 16);
        if (t !== null) {
            const u = t.member2889();
            return u[v & 65535];
        } else {
            return null;
        }
    }

    resetCache() {
        this.lruCache.reset();
        this.n.reset();
    }

    cleanCache(t: number) {
        this.lruCache.clean(t * 10);
        this.n.clean(t * 10);
    }

    member2914(u: number) {
        let animFrameset = this.n.find(u);
        if (animFrameset === null) {
            animFrameset = new AnimFrameset(u, this.js5ResourceProvider, Js5Archive.JS5_BASES, Js5Archive.JS5_ANIMS);
            this.n.put(animFrameset, 1, u);
        }
        const v = Date.now();
        if (animFrameset.lastLoadAttempt === undefined || animFrameset.lastLoadAttempt < v - 5) {
            if (!animFrameset.member3224()) {
                animFrameset.lastLoadAttempt = v;
                return null;
            } else {
                animFrameset.lastLoadAttempt = undefined;
                return animFrameset;
            }
        } else {
            return null;
        }
    }
}
