// 858 bootstrap.ma (module 668)
import { ClanChannelUser } from './ClanChannelUser';
const d = 3;
const e = 1;
const c = 1;
const j = 2;
const h = 3;
const m = 4;
const b = 5;
const g = 6;
const i = 7;
const n = 8;
const a = 100;
const k = 60 * 60 * 1000;
export const ClanChannel = function (u) {
    const y = {} as {
        getUser: (F?: any) => any;
        getUserCount: () => number;
        getSortedUserSlot: (G?: any) => any;
        member8408: () => any;
        member8409: () => void;
        getClanName: () => any;
        getAllowUnaffined: () => boolean;
        getRankTalk: () => any;
        getRankKick: () => any;
        getUserSlot: typeof D;
        member9757: typeof C;
        member9758: typeof z;
        member8439: typeof x;
    };
    let v = [];
    y.getUser = function (F) {
        return v[F];
    };
    let s = 0;
    y.getUserCount = function () {
        return s;
    };
    let t = undefined;
    y.getSortedUserSlot = function (G) {
        if (t === undefined) {
            t = new Array(s);
            for (let F = 0; F < s; F++) {
                t[F] = {
                    name: v[F].getDisplayName(),
                    member8421: F
                };
            }
            t.sort(function (I, H) {
                return I.name.localeCompare(H.name);
            });
        }
        return t[G].member8421;
    };
    let B;
    y.member8408 = function () {
        return B;
    };
    y.member8409 = function () {
        B++;
    };
    let A;
    y.getClanName = function () {
        return A;
    };
    let r = false;
    y.getAllowUnaffined = function () {
        return r;
    };
    let q;
    y.getRankTalk = function () {
        return q;
    };
    let E;
    y.getRankKick = function () {
        return E;
    };
    const D = function (G) {
        if (G === undefined || G === '') {
            return -1;
        }
        for (let F = 0; F < s; F++) {
            if (v[F].getDisplayName() === G) {
                return F;
            }
        }
        return -1;
    };
    y.getUserSlot = D;
    const C = function (I, J, H, F) {
        const clanChannelUser = new ClanChannelUser(I, J, H, F);
        v[s++] = clanChannelUser;
        t = undefined;
    };
    y.member9757 = C;
    const z = function (F) {
        s--;
        v.splice(F, 1);
        t = undefined;
    };
    y.member9758 = z;
    const x = function (I, H, G, F) {
        A = I;
        r = H;
        q = G;
        E = F;
    };
    y.member8439 = x;
    const o = function (packet) {
        const H = packet.g1();
        if ((H & 1) !== 0) {
            throw new Error();
        }
        if ((H & 2) === 0) {
            throw new Error();
        }
        let K = 2;
        if ((H & 4) !== 0) {
            K = packet.g1();
        }
        packet.g8();
        const N = packet.g8();
        B = N.high * Math.pow(2, 32) + N.low;
        A = packet.gjstr();
        r = packet.g1() === 1;
        E = packet.g1s();
        q = packet.g1s();
        s = packet.g2();
        v = [];
        for (let I = 0; I < s; I++) {
            const L = packet.gjstr();
            const J = packet.g1s();
            const M = packet.g2();
            var F;
            if (K >= 3) {
                F = packet.g1() === 1;
            } else {
                F = false;
            }
            v[I] = new ClanChannelUser(L, J, M, 0, F);
        }
    };
    if (u !== undefined) {
        o(u);
    } else {
        throw new Error('1699 ');
    }
    return y;
};
