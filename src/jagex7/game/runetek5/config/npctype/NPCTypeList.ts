// 858 bootstrap.bru (module 529)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { NPCType } from './NPCType';
export function NPCTypeList(client) {
    const s = {} as {
        getCapacity: () => number;
        list: (I?: any) => any;
        getAllowMembers: () => any;
        setMembers: (G?: any) => void;
        getResourceProvider: () => any;
        getVarTypeProvider: () => any;
        getVarValueProvider: () => any;
        member8572: () => any;
        member8573: () => any;
        member8575: () => any;
        member8574: () => any;
        member8566: () => any;
        resetCache: () => void;
        cleanCache: (G?: any) => void;
    };
    let x = null;
    let v = null;
    let r;
    let js5ResourceProvider = null;
    let e = 0;
    s.getCapacity = function () {
        return e;
    };
    let configProvider = null;
    let m = null;
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    const F = new LRUCache({
        cacheSize: 50,
        cacheAddListener: function (G) {
            G.member2375.incRefCount();
        },
        cacheRemoveListener: function (G) {
            G.member2375.decRefCount();
        }
    });
    const q = new LRUCache({
        cacheSize: 100
    });
    const y = new LRUCache({
        cacheSize: 5,
        cacheAddListener: function (G) {
            G.incRefCount();
        },
        cacheRemoveListener: function (G) {
            G.decRefCount();
        }
    });
    const A = new LRUCache({
        cacheSize: 5
    });
    let B;
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.member8576 !== undefined &&
        client.js5ResourceProvider !== null &&
        client.configProvider !== undefined &&
        client.member8577 !== undefined
    ) {
        x = client.modeGame;
        v = client.language;
        r = client.member8576;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        m = client.member8577;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_NPC).getHighestGroupId();
        e =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.NPCTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_NPC).getGroupFileArrayLength(highestGroupId);
        B = [null, null, null, null, null, LocalisedText.member6827[v.id]];
    } else {
        throw new Error('1783 ');
    }
    s.list = function (I) {
        let npcType = lruCache.find(I);
        if (npcType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_NPC,
                Js5ConfigGroup.getClientGroupID(I, Js5ConfigGroup.NPCTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(I, Js5ConfigGroup.NPCTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.NPCTYPE.priority
            );
            if (file === null) {
                return null;
            }
            npcType = new NPCType(I, s, B.slice(0));
            if (file !== undefined) {
                npcType.decode(file);
            }
            npcType.postDecode();
            lruCache.put(npcType, 1, I);
        }
        return npcType;
    };
    const C = s.list;
    s.getAllowMembers = function () {
        return r;
    };
    s.setMembers = function (G) {
        r = G;
    };
    const E = s.getAllowMembers;
    s.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    const i = s.getResourceProvider;
    s.getVarTypeProvider = function () {
        return configProvider;
    };
    const D = s.getVarTypeProvider;
    s.getVarValueProvider = function () {
        return m;
    };
    s.member8572 = function () {
        return F;
    };
    const u = s.member8572;
    s.member8573 = function () {
        return q;
    };
    const t = s.member8573;
    s.member8575 = function () {
        return y;
    };
    const n = s.member8575;
    s.member8574 = function () {
        return A;
    };
    const k = s.member8574;
    s.member8566 = function () {
        return x;
    };
    const h = s.member8566;
    s.resetCache = function () {
        lruCache.reset();
        F.reset();
        q.reset();
        y.reset();
        A.reset();
    };
    const c = s.resetCache;
    s.cleanCache = function (G) {
        lruCache.clean(G);
        F.clean(G);
        q.clean(G);
        y.clean(G);
        A.clean(G);
    };
    const b = s.cleanCache;
    client = undefined;
    return s;
}
