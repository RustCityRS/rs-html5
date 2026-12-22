// 858 bootstrap.bax (module 464)
import { Js5Archive } from '../Js5Archive';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { Model } from '../../../../graphics/runetek5/model/Model';
export function IDKType(k) {
    const u = {} as {
        getRetexS: () => any;
        getRetexD: () => any;
        serialize: typeof j;
        decode: typeof s;
        member7545: typeof h;
        member7429: typeof g;
        member7546: typeof d;
        member7427: typeof c;
    };
    let x;
    let b = -1;
    if (k.myID !== undefined && k.myList !== undefined) {
        b = k.myID;
        x = k.myList;
    } else {
        throw new Error('1214 ');
    }
    let i = null;
    const q = [-1, -1, -1, -1, -1];
    let v = null;
    let e = null;
    let t = null;
    let r = null;
    u.getRetexS = function () {
        return r;
    };
    let n = null;
    u.getRetexD = function () {
        return n;
    };
    let m = null;
    const j = function () {
        return {
            myID: b,
            models: i,
            headModels: q,
            recol_s: v,
            recol_d: e,
            recolindex: t,
            retex_s: r,
            retex_d: n,
            retexindex: m
        };
    };
    u.serialize = j;
    const s = function (packet) {
        while (true) {
            const y = packet.g1();
            if (y === undefined) {
                throw new Error('1215 ');
                break;
            }
            if (y === 0) {
                break;
            }
            o(packet, y);
        }
    };
    u.decode = s;
    var o = function (packet, H) {
        if (H === 1) {
            packet.g1();
        } else if (H === 2) {
            const F = packet.g1();
            i = new Array(F);
            for (var B: any = 0; B < F; B++) {
                i[B] = packet.gSmart2or4null();
            }
        } else if (H === 40) {
            const z = packet.g1();
            v = new Array(z);
            e = new Array(z);
            for (let y = 0; y < z; y++) {
                v[y] = packet.g2();
                e[y] = packet.g2();
            }
        } else if (H === 41) {
            const I = packet.g1();
            r = new Array(I);
            n = new Array(I);
            for (let E = 0; E < I; E++) {
                r[E] = packet.g2s();
                n[E] = packet.g2s();
            }
        } else if (H === 44) {
            const G = packet.g2();
            let J = 0;
            for (var B: any = G; B > 0; B = B >> 1) {
                J++;
            }
            t = new Array(J);
            var C = 0;
            for (var B: any = 0; B < J; B++) {
                if ((G & (1 << B)) > 0) {
                    t[B] = C++;
                } else {
                    t[B] = -1;
                }
            }
        } else if (H === 45) {
            const K = packet.g2();
            let D = 0;
            for (var B: any = K; B > 0; B = B >> 1) {
                D++;
            }
            m = new Array(D);
            var C = 0;
            for (var B: any = 0; B < D; B++) {
                if ((K & (1 << B)) > 0) {
                    m[B] = C++;
                } else {
                    m[B] = -1;
                }
            }
        } else if (H >= 60 && H < 65) {
            q[H - 60] = packet.gSmart2or4null();
        }
    };
    const h = function () {
        if (i === null) {
            return true;
        }
        let z = true;
        const y = x.getResourceProvider();
        for (let A = 0; A < i.length; A++) {
            if (y.getFile(Js5Archive.JS5_MODELS, i[A], 0, Js5FetchPriority.member840) === null) {
                z = false;
            }
        }
        return z;
    };
    u.member7545 = h;
    const g = function () {
        if (i == null) {
            return null;
        }
        const z = x.getResourceProvider();
        const C = new Array(i.length);
        for (var B = 0; B < i.length; B++) {
            const file = z.getFile(Js5Archive.JS5_MODELS, i[B], 0, Js5FetchPriority.member840);
            if (file === null) {
                return null;
            }
            C[B] = new Model(file);
        }
        for (var B = 0; B < i.length; B++) {
            if (C[B].member2197() < 13) {
                C[B].member2226(2);
            }
        }
        let model = null;
        if (C.length === 1) {
            model = C[0];
        } else {
            model = new Model(undefined, C);
        }
        if (model === null) {
            return null;
        }
        if (v !== undefined && v !== null) {
            model.member2228(v, e);
        }
        if (r !== null) {
            model.member2230(r, n);
        }
        return model;
    };
    u.member7429 = g;
    const d = function () {
        const z = x.getResourceProvider();
        let y = true;
        for (let A = 0; A < q.length; A++) {
            if (q[A] != -1 && z.getFile(Js5Archive.JS5_MODELS, q[A], 0, Js5FetchPriority.member840) === null) {
                y = false;
            }
        }
        return y;
    };
    u.member7546 = d;
    const c = function () {
        const z = x.getResourceProvider();
        const C = new Array(0);
        for (var B = 0; B < q.length; B++) {
            if (q[B] === -1) {
                continue;
            }
            const file = z.getFile(Js5Archive.JS5_MODELS, q[B], 0, Js5FetchPriority.member840);
            if (file === null) {
                return null;
            }
            C[C.length] = new Model(file);
        }
        for (var B = 0; B < C.length; B++) {
            if (C[B].member2197() < 13) {
                C[B].member2226(2);
            }
        }
        let model = null;
        if (C.length === 1) {
            model = C[0];
        } else {
            model = new Model(undefined, C);
        }
        if (model === null) {
            return null;
        }
        if (v !== undefined && v !== null) {
            model.member2228(v, e);
        }
        if (r !== null) {
            model.member2230(r, n);
        }
        return model;
    };
    u.member7427 = c;
    k = undefined;
    return u;
}
IDKType.member7547 = [0, 1, 2, 3, 4, 5, 6, 14];
IDKType.member7548 = [7, 8, 9, 10, 11, 12, 13, 15];
