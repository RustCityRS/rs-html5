// 858 bootstrap.bwa (module 479)
import { PlayerGender } from './PlayerGender';
import { PlayerModelCache } from './PlayerModelCache';
import { LRUCache } from '../../../datastructure/LRUCache';
import { Js5ConfigGroup } from '../config/Js5ConfigGroup';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { Model } from '../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
const a = -1;
export function PlayerModel(client) {
    const P = {} as {
        member7792: () => number;
        member7793: (aa?: any) => boolean;
        member7795: (af?: any, ae?: any, ad?: any, ab?: any, ag?: any, ac?: any, aa?: any) => void;
        member7796: (aa?: any, ab?: any) => boolean;
        member7797: (aa?: any, ab?: any) => void;
        member7798: (aa?: any, ab?: any) => void;
        member7799: (aa?: any) => void;
        member7800: () => number;
        member7801: (ab?: any, aa?: any) => void;
        member7429: (af?: any) => any;
        member7428: (ab?: any) => any;
        member7427: (aa?: any) => any;
        member7426: (ab?: any) => any;
        member7802: (ae?: any) => void;
        member7805: (ab?: any) => void;
        member7431: (aa?: any) => void;
        member7432: () => void;
        destroy: () => void;
        member7812: (aa?: any) => any;
        member7813: (aa?: any, ab?: any) => void;
    };
    let js5ResourceProvider;
    let configProvider;
    let V;
    let B;
    let X;
    let c = null;
    let Z = undefined;
    let Y = null;
    let W = null;
    let d = PlayerGender.member7780;
    let N = -1;
    P.member7792 = function () {
        return N;
    };
    let F = false;
    P.member7793 = function (aa) {
        if (!F || !aa) {
            return F;
        }
        F = false;
        return true;
    };
    let H = a;
    let g = a;
    let y = a;
    let Q = a;
    const O = [8, 11, 4, 6, 9, 7, 10, 0];
    const r = PlayerModelCache();
    const L = PlayerModelCache();
    const T = null;
    const lruCache = new LRUCache({
        cacheSize: 100,
        cacheAddListener: function (aa) {
            aa.incRefCount();
        },
        cacheRemoveListener: function (aa) {
            aa.decRefCount();
        }
    });
    let model = null;
    let modelRT7 = null;
    let u = null;
    let t = null;
    if (
        client.js5ResourceProvider !== undefined &&
        client.configProvider !== undefined &&
        client.member7794 !== undefined &&
        client.assetBuilder !== undefined
    ) {
        js5ResourceProvider = client.js5ResourceProvider;
        configProvider = client.configProvider;
        V = client.assetBuilder;
        B = client.member7794;
    } else {
        throw new Error('1568 ');
    }
    const K = function () {
        modelRT7 = model = null;
        t = u = null;
        F = true;
    };
    const I = function () {
        lruCache.reset();
    };
    P.member7795 = function (af, ae, ad, ab, ag, ac, aa) {
        X = af;
        c = ae;
        Z = ad;
        Y = ab;
        W = ag;
        d = ac ? PlayerGender.FEMALE : PlayerGender.MALE;
        N = aa;
        H = a;
        g = a;
        y = a;
        Q = a;
        K();
        I();
    };
    P.member7796 = function (aa, ab) {
        const ac = O[aa];
        if (c[ac] !== undefined && c[ac].member7353 !== undefined && c[ac].member7790 === undefined && c[ac].member7353 === ab) {
            return;
        }
        c[ac] = {
            member7353: ab
        };
        K();
        return true;
    };
    const v = P.member7796;
    P.member7797 = function (aa, ab) {
        if (Y[aa] === ab) {
            return;
        }
        Y[aa] = ab;
        K();
        I();
    };
    const s = P.member7797;
    P.member7798 = function (aa, ab) {
        if (W[aa] === ab) {
            return;
        }
        W[aa] = ab;
        K();
        I();
    };
    const q = P.member7798;
    P.member7799 = function (aa) {
        d = aa;
        K();
    };
    const n = P.member7799;
    P.member7800 = function () {
        return d;
    };
    const m = P.member7799;
    P.member7801 = function (ab, aa) {
        if (aa === -1 && c[ab] === undefined) {
            return;
        }
        if (c[ab] !== undefined && c[ab].member7790 !== undefined && c[ab].member7353 === undefined && c[ab].member7790 === aa) {
            return;
        }
        if (aa === -1) {
            c[ab] = undefined;
        } else {
            c[ab] = {
                member7790: aa
            };
        }
        K();
    };
    const k = P.member7801;
    const D = function () {
        const aa = r.member7784(z());
        if (aa === null) {
            return false;
        }
        model = aa.member2603;
        modelRT7 = aa.member2375;
        return true;
    };
    const o = function () {
        const aa = L.member7784(z());
        if (aa === null) {
            return false;
        }
        u = aa.member2603;
        t = aa.member2375;
        return true;
    };
    P.member7429 = function (af) {
        if (N !== -1) {
            const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, N);
            if (configType === null) {
                return null;
            }
            return configType.member7429(af, V, AssetPriority.member4282, undefined);
        }
        if (model !== null) {
            return model;
        }
        if (D() && model !== null) {
            return model;
        }
        let ad = true;
        for (var ae = 0; ae < c.length; ae++) {
            if (c[ae] === undefined) {
                continue;
            } else if (c[ae].member7353 !== undefined) {
                var ab = configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, c[ae].member7353);
                if (ab === null) {
                    ad = false;
                } else if (!ab.member7545()) {
                    ad = false;
                }
            } else if (c[ae].member7790 !== undefined) {
                var aa = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, c[ae].member7790);
                var ah;
                if (Z !== undefined) {
                    ah = Z[ae];
                }
                if (aa === null) {
                    ad = false;
                } else if (!aa.member7545(d === PlayerGender.FEMALE, ah)) {
                    ad = false;
                }
            }
        }
        if (!ad) {
            return null;
        }
        const ag = new Array(c.length);
        for (var ae = 0; ae < c.length; ae++) {
            if (c[ae] === undefined) {
                continue;
            } else if (c[ae].member7353 !== undefined) {
                var ab = configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, c[ae].member7353);
                ag[ae] = ab.member7429();
            } else if (c[ae].member7790 !== undefined) {
                var aa = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, c[ae].member7790);
                var ah;
                if (Z !== undefined) {
                    ah = Z[ae];
                }
                ag[ae] = aa.member7429(d === PlayerGender.FEMALE, ah);
            }
        }
        model = new Model(undefined, ag);
        j(model);
        i(model);
        model.member2232(64);
        return model;
    };
    const S = P.member7429;
    P.member7428 = function (ab) {
        if (N !== -1) {
            const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, N);
            if (configType === null) {
                return null;
            }
            return configType.member7428(ab, V, AssetPriority.member4282, undefined);
        }
        if (modelRT7 !== null) {
            return modelRT7;
        }
        if (D() && modelRT7 !== null) {
            return modelRT7;
        }
        S();
        if (model === null) {
            return null;
        }
        if (model === undefined) {
            return undefined;
        }
        modelRT7 = new ModelRT7(model, undefined, ab);
        if (modelRT7 !== null && model !== null) {
            r.member7783(modelRT7, model, z());
        }
        F = true;
        return modelRT7;
    };
    P.member7427 = function (aa) {
        if (N !== -1) {
            const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, N);
            if (configType === null) {
                return null;
            }
            return configType.member7427(undefined);
        }
        if (u !== null) {
            return u;
        }
        if (o() && u !== null) {
            return u;
        }
        let aj = aa;
        if (aj === undefined) {
            aj = c;
        }
        let ai = true;
        for (var ac = 0; ac < aj.length; ac++) {
            if (aj[ac] === undefined) {
                continue;
            } else if (aj[ac].member7353 !== undefined) {
                var ae = configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, aj[ac].member7353);
                if (ae === null) {
                    ai = false;
                } else if (!ae.member7546()) {
                    ai = false;
                }
            } else if (aj[ac].member7790 !== undefined) {
                var ad = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, aj[ac].member7790);
                var ah;
                if (aa === undefined && Z !== undefined) {
                    ah = Z[ac];
                }
                if (ad === null) {
                    ai = false;
                } else if (!ad.member7546(d === PlayerGender.FEMALE, ah)) {
                    ai = false;
                }
            }
        }
        if (!ai) {
            return null;
        }
        const ag = new Array(aj.length);
        for (var ac = 0; ac < aj.length; ac++) {
            if (aj[ac] === undefined) {
                continue;
            } else if (aj[ac].member7353 !== undefined) {
                var ae = configProvider.getConfigType(Js5ConfigGroup.IDKTYPE.groupId, aj[ac].member7353);
                ag[ac] = ae.member7427();
            } else if (aj[ac].member7790 !== undefined) {
                var ad = configProvider.getConfigType(Js5ConfigGroup.OBJTYPE.groupId, aj[ac].member7790);
                var ah;
                if (aa === undefined && Z !== undefined) {
                    ah = Z[ac];
                }
                ag[ac] = ad.member7427(d === PlayerGender.FEMALE, ah);
            }
        }
        const ab = new Model(undefined, ag);
        j(ab);
        i(model);
        ab.member2232(64);
        if (aa === undefined) {
            u = ab;
        }
        return ab;
    };
    const R = P.member7427;
    P.member7426 = function (ab) {
        if (N !== -1) {
            const configType = configProvider.getConfigType(Js5ConfigGroup.NPCTYPE.groupId, N);
            if (configType === null) {
                return null;
            }
            return configType.member7426(ab, undefined);
        }
        if (t !== null) {
            return t;
        }
        if (o() && t !== null) {
            return t;
        }
        R();
        if (u === null) {
            return null;
        }
        if (u === undefined) {
            return undefined;
        }
        t = new ModelRT7(u, undefined, ab);
        if (t !== null && u !== null) {
            L.member7783(t, u, z());
        }
        return t;
    };
    P.member7802 = function (ae) {
        const ab = B.member7803();
        const ad = B.member7804();
        for (let ac = 0; ac < 10; ac++) {
            for (let aa = 0; aa < ab[ac].length; aa++) {
                if (Y[ac] < ad[ac][aa].length) {
                    ae.member2229(ab[ac][aa], ad[ac][aa][Y[ac]]);
                }
            }
        }
    };
    var j = P.member7802;
    P.member7805 = function (ab) {
        const ae = B.member7806();
        const ad = B.member7807();
        for (let ac = 0; ac < 10; ac++) {
            for (let aa = 0; aa < ae[ac].length; aa++) {
                if (W[ac] < ad[ac][aa].length) {
                    ab.member2231(ae[ac][aa], ad[ac][aa][W[ac]]);
                }
            }
        }
    };
    var i = P.member7805;
    const C = function (af, ac) {
        if (af < 0) {
            return false;
        }
        let ae = false;
        let ad;
        let ab;
        if (ac) {
            ad = X.member7808();
            ab = X.member7809();
        } else {
            ad = X.member7810();
            ab = X.member7811();
        }
        if (ad === -1) {
            return false;
        }
        if (ac) {
            if (H === a) {
                H = c[ad];
                g = Z[ad];
            }
        } else if (y === a) {
            y = c[ad];
            Q = Z[ad];
        }
        if (af === 65535) {
            if (c[ad] !== undefined) {
                ae = true;
            }
            c[ad] = undefined;
        } else {
            if (c[ad] === undefined || c[ad].member7790 !== af || Z[ad] !== undefined) {
                ae = true;
            }
            c[ad] = {
                member7790: af
            };
        }
        Z[ad] = undefined;
        if (ab !== null && ab.length > 0) {
            for (let aa = 0; aa < ab.length; aa++) {
                if (c[ab[aa]] !== undefined) {
                    ae = true;
                }
                c[ab[aa]] = undefined;
            }
        }
        if (ae) {
            K();
        }
        return ae;
    };
    const J = function (aa) {
        if ((aa && H === a) || (!aa && y === a)) {
            return false;
        }
        let ac = false;
        let ab;
        if (aa) {
            ab = X.member7808();
            if (c[ab] !== H || g !== a) {
                if (c[ab] !== H) {
                    c[ab] = H;
                }
                if (g !== a) {
                    Z[ab] = g;
                }
                H = a;
                g = a;
                ac = true;
            }
        } else {
            ab = X.member7810();
            if (c[ab] !== y || Q !== a) {
                if (c[ab] !== y) {
                    c[ab] = y;
                }
                if (Q !== a) {
                    Z[ab] = Q;
                }
                y = a;
                Q = a;
                ac = true;
            }
        }
        if (ac) {
            K();
        }
        return ac;
    };
    P.member7431 = function (aa) {
        if (aa === null) {
            return;
        }
        aa.member4270(configProvider);
        const ab = aa.member4262();
        if (ab === null) {
            return;
        }
        if (ab.member2898() !== -1) {
            C(ab.member2898(), true);
        } else {
            J(true);
        }
        if (ab.member2899() !== -1) {
            C(ab.member2899(), false);
        } else {
            J(false);
        }
    };
    const h = P.member7431;
    P.member7432 = function () {
        J(true);
        J(false);
    };
    const e = P.member7432;
    var z = function () {
        const ab = new Array(c.length);
        for (let aa = 0; aa < c.length; aa++) {
            if (c[aa] !== undefined) {
                if (c[aa].member7790 !== undefined && c[aa].member7790 !== -1) {
                    ab[aa] = {
                        member7790: c[aa].member7790
                    };
                } else if (c[aa].member7353 !== undefined && c[aa].member7353 !== -1) {
                    ab[aa] = {
                        member7353: c[aa].member7353
                    };
                }
            }
        }
        return {
            member7785: d,
            member7786: ab,
            member7787: Z.slice(0),
            member7788: Y.slice(0),
            member7789: W.slice(0)
        };
    };
    P.destroy = function () {
        r.destroy();
        L.destroy();
        lruCache.reset();
    };
    P.member7812 = function (aa) {
        return lruCache.find(aa);
    };
    P.member7813 = function (aa, ab) {
        lruCache.put(ab, 1, aa);
    };
    client = undefined;
    return P;
}
