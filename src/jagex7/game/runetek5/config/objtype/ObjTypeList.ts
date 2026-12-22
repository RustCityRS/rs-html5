// 858 bootstrap.zi (module 691)
import { LRUCache } from '../../../../datastructure/LRUCache';
import { Js5Archive } from '../Js5Archive';
import { Priority } from '../../../../constants/Priority';
import { Js5ConfigGroup } from '../Js5ConfigGroup';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { ObjType } from './ObjType';
import { DerivedObjType } from './DerivedObjType';
export function ObjTypeList(client) {
    const q = {} as {
        setMembers: (E?: any) => void;
        getResourceProvider: () => any;
        getCapacity: () => number;
        getVarTypeProvider: () => any;
        member9477: () => any;
        member9478: (E?: any) => any;
        member9476: typeof A;
        member9866: typeof x;
        member6705: any;
        member6704: any;
        member6710: any;
        list: typeof B;
        getAllowMembers: typeof D;
        member9861: () => any;
        member9862: () => any;
        resetCache: typeof d;
        cleanCache: typeof c;
    };
    let t = null;
    let r = null;
    let m;
    q.setMembers = function (E) {
        m = E;
        d();
        C();
    };
    let js5ResourceProvider = null;
    q.getResourceProvider = function () {
        return js5ResourceProvider;
    };
    let g = 0;
    q.getCapacity = function () {
        return g;
    };
    let configProvider = null;
    q.getVarTypeProvider = function () {
        return configProvider;
    };
    const lruCache = new LRUCache({
        cacheSize: 64
    });
    const n = new LRUCache({
        cacheSize: 1000,
        cacheAddListener: function (E) {
            E.incRefCount();
        },
        cacheRemoveListener: function (E) {
            E.decRefCount();
        }
    });
    const h = new LRUCache({
        cacheSize: 1000
    });
    let i = undefined;
    q.member9477 = function () {
        return i.length;
    };
    q.member9478 = function (E) {
        return i[E];
    };
    let s = 0;
    let a = 0;
    const A = function () {
        return s >= g && g !== 0;
    };
    q.member9476 = A;
    const x = function () {
        if (i === undefined) {
            i = new Array(g);
        }
        if (a === 2) {
            return;
        }
        if (a === 0) {
            const H = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ).getHighestGroupId() + 1;
            for (var F = s, G = 0; F < H && G++ < 1; F++) {
                if (js5ResourceProvider.groupReady(Js5Archive.JS5_CONFIG_OBJ, F, Priority.HIGH)) {
                    if (F === s) {
                        s++;
                    }
                }
            }
            if (s < H) {
                return;
            }
            a = 1;
            s = 0;
        }
        if (a === 1) {
            for (var F = s, G = 0; F < g && G++ < 200; F++) {
                if (i[F] === undefined) {
                    const E = B(F);
                    if (E === null) {
                        continue;
                    }
                    if (E !== undefined) {
                        if (
                            E.getCertTemplate() === -1 &&
                            E.getLentTemplate() === -1 &&
                            E.getBoughtTemplate() === -1 &&
                            E.getDummyItem() === 0
                        ) {
                            i[F] = {
                                id: E.getID(),
                                name: E.getName(),
                                getStockMarket: E.getStockMarket()
                            };
                        }
                    }
                }
                if (F === s) {
                    s++;
                }
            }
            if (s < g) {
                return;
            }
            a = 2;
        }
    };
    q.member9866 = x;
    var C = function () {
        i = undefined;
        a = 0;
        s = 0;
    };
    let z;
    let b;
    q.member6705 = undefined;
    q.member6704 = undefined;
    q.member6710 = undefined;
    if (
        client.modeGame !== undefined &&
        client.language !== undefined &&
        client.member9867 !== undefined &&
        client.js5ResourceProvider !== null &&
        client.configProvider !== undefined
    ) {
        t = client.modeGame;
        r = client.language;
        m = client.member9867;
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        const highestGroupId = js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ).getHighestGroupId();
        g =
            highestGroupId * Js5ConfigGroup.getGroupSize(Js5ConfigGroup.OBJTYPE.fileBits) +
            js5ResourceProvider.getIndex(Js5Archive.JS5_CONFIG_OBJ).getGroupFileArrayLength(highestGroupId);
        z = [null, null, LocalisedText.member6709[r.id], null, null, LocalisedText.member6827[r.id]];
        b = [null, null, null, null, LocalisedText.member6710[r.id]];
        q.member6705 = LocalisedText.member6705[r.id];
        q.member6704 = LocalisedText.member6704[r.id];
        q.member6710 = LocalisedText.member6710[r.id];
    } else {
        throw new Error('1320 ');
    }
    var B = function (F) {
        let objType = lruCache.find(F);
        if (objType === null) {
            const file = js5ResourceProvider.getFile(
                Js5Archive.JS5_CONFIG_OBJ,
                Js5ConfigGroup.getClientGroupID(F, Js5ConfigGroup.OBJTYPE.fileBits),
                Js5ConfigGroup.getClientFileID(F, Js5ConfigGroup.OBJTYPE.fileBits),
                Js5FetchPriority.member840,
                Js5ConfigGroup.OBJTYPE.priority
            );
            if (file === null) {
                return null;
            }
            objType = new ObjType(F, q, z.slice(0), b.slice(0), r.id);
            if (file !== undefined) {
                objType.decode(file);
            }
            objType.postDecode();
            if (objType.getCertTemplate() !== -1) {
                var L = B(objType.getCertTemplate());
                var M = B(objType.getCertLink());
                if (L === null || M === null) {
                    return null;
                }
                objType.member9865(DerivedObjType.member9814, L, M, undefined);
            }
            if (objType.getShardTemplate() !== -1) {
                var L = B(objType.getShardTemplate());
                var M = B(objType.getShardLink());
                if (L === null || M === null) {
                    return null;
                }
                objType.member9865(DerivedObjType.member9817, L, M, q.member6710);
            }
            if (objType.getLentTemplate() !== -1) {
                var L = B(objType.getLentTemplate());
                var M = B(objType.getLentLink());
                if (L === null || M === null) {
                    return null;
                }
                objType.member9865(DerivedObjType.member9815, L, M, q.member6704);
            }
            if (objType.getBoughtTemplate() !== -1) {
                var L = B(objType.getBoughtTemplate());
                var M = B(objType.getBoughtLink());
                if (L === null || M === null) {
                    return null;
                }
                objType.member9865(DerivedObjType.member9816, L, M, q.member6705);
            }
            if (!m && objType.member8259) {
                objType.setTeam(0);
                objType.member9851(z);
                objType.member9852(b);
                objType.setStockMarket(false);
                objType.setQuests(null);
                const params = objType.getParams();
                if (params !== null) {
                    let G = true;
                    for (let J in params) {
                        if (params[J] === undefined) {
                            continue;
                        }
                        const configType = configProvider.getConfigType(Js5ConfigGroup.PARAMTYPE.groupId, parseInt(J));
                        if (configType === null) {
                            return null;
                        }
                        if (configType.shouldAutoDisable()) {
                            delete params[J];
                        } else {
                            G = false;
                        }
                    }
                    if (G) {
                        objType.setParams(null);
                    }
                }
            }
            lruCache.put(objType, 1, F);
        }
        return objType;
    };
    q.list = B;
    const D = function () {
        return m;
    };
    q.getAllowMembers = D;
    q.member9861 = function () {
        return n;
    };
    const y = q.member9861;
    q.member9862 = function () {
        return h;
    };
    const u = q.member9862;
    var d = function () {
        lruCache.reset();
        n.reset();
        h.reset();
    };
    q.resetCache = d;
    const c = function (E) {
        lruCache.clean(E);
        n.clean(E);
        h.clean(E);
    };
    q.cleanCache = c;
    client = undefined;
    return q;
}
