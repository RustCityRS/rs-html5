// 858 bootstrap.bef (module 783)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { LocType } from './LocType';
export function LocTypeList(client) {
    const s = {} as {
        getAllowMembers: typeof A;
        getCapacity: () => number;
        getVarTypeProvider: typeof z;
        getVarValueProvider: () => any;
        list: typeof y;
        setMembers: (B?: any) => void;
        getResourceProvider: typeof k;
        member10389: typeof h;
        member10390: typeof g;
        buildingCount: any;
        member10395: typeof c;
        resetCache: typeof b;
        cleanCache: typeof a;
    };
    let u = null;
    let t = null;
    let r;
    s.getAllowMembers = function () {
        return r;
    };
    let js5ResourceProvider = null;
    let e = 0;
    s.getCapacity = function () {
        return e;
    };
    let configProvider = null;
    s.getVarTypeProvider = function () {
        return configProvider;
    };
    let n = null;
    s.getVarValueProvider = function () {
        return n;
    };
    const lruCache = new LRUCache({
        cacheSize: 2048
    });
    const o = new LRUCache({
        cacheSize: 1000,
        cacheAddListener: function (B) {
            B.member2375.incRefCount();
        },
        cacheRemoveListener: function (B) {
            B.member2375.decRefCount();
        }
    });
    const j = new LRUCache({
        cacheSize: 100
    });
    let x;
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.member8576 !== undefined &&
        client.js5ResourceProvider !== null &&
        client.configProvider !== undefined &&
        client.member8577 !== undefined
    ) {
        u = client.modeGame;
        t = client.language;
        r = client.member8576;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        n = client.member8577;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_LOC).getHighestGroupId();
        e =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.LOCTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_LOC).getGroupFileArrayLength(highestGroupId);
        x = [null, null, null, null, null, LocalisedText.member6827[t.id]];
    } else {
        throw new Error('868 ');
    }
    const y = function (D) {
        let locType = lruCache.find(D);
        if (locType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_LOC,
                Js5ConfigGroup.getClientGroupID(D, Js5ConfigGroup.LOCTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(D, Js5ConfigGroup.LOCTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.LOCTYPE.priority
            );
            if (file === null) {
                return null;
            }
            locType = new LocType(D, s, x.slice(0));
            if (file !== undefined) {
                locType.decode(file);
            }
            locType.postDecode();
            if (locType.breakroutefinding) {
                locType.blockwalk = 0;
                locType.blockrange = false;
            }
            if (!r && locType.member8259) {
                locType.op.length = 0;
                locType.quest = null;
            }
            lruCache.put(locType, 1, D);
        }
        return locType;
    };
    s.list = y;
    const A = function () {
        return r;
    };
    s.setMembers = function (B) {
        r = B;
        b();
    };
    s.getAllowMembers = A;
    const k = function () {
        return js5ResourceProvider;
    };
    s.getResourceProvider = k;
    const z = function () {
        return configProvider;
    };
    s.getVarTypeProvider = z;
    const h = function () {
        return o;
    };
    s.member10389 = h;
    const g = function () {
        return j;
    };
    s.member10390 = g;
    const c = function (B) {
        s.buildingCount = B;
    };
    s.member10395 = c;
    var b = function () {
        lruCache.reset();
        o.reset();
        j.reset();
    };
    s.resetCache = b;
    const a = function (B) {
        lruCache.clean(B);
        o.clean(B);
        j.clean(B);
    };
    s.cleanCache = a;
    client = undefined;
    return s;
}
