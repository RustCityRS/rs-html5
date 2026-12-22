// 858 bootstrap.bej (module 506)
import { PlayerGroupMemberStatus } from './PlayerGroupMemberStatus';
import { PlayerGroupMember } from './PlayerGroupMember';
import { PlayerGroupBanned } from './PlayerGroupBanned';
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
const b = 1;
const c = 1 << 0;
const a = 1 << 1;
const d = 1 << 2;
export const PlayerGroup = function () {
    const h = {} as {
        member8293: () => any;
        getDisplayName: () => any;
        member2955: () => any;
        member8294: () => any;
        member8295: () => any;
        member8296: () => any;
        member8297: () => any;
        member8298: () => number;
        member8299: () => any;
        member8300: () => void;
        member8301: () => any;
        member8302: (u?: any) => any;
        member8303: (u?: any) => any;
        member8304: (u?: any) => void;
        member8305: (u?: any) => void;
        member8306: (u?: any) => void;
        member8307: (u?: any) => void;
        member8308: (u?: any, v?: any) => void;
        member8309: (v?: any, u?: any) => void;
        member8310: (u?: any) => void;
        member8311: (u?: any, x?: any) => void;
        member8312: (v?: any, u?: any) => void;
        member8313: () => void;
        member8314: () => void;
        member8315: (u?: any, x?: any) => void;
        decode: (x?: any, D?: any) => boolean;
    };
    let s;
    h.member8293 = function () {
        return s;
    };
    let t;
    h.getDisplayName = function () {
        return t;
    };
    let o;
    h.member2955 = function () {
        return o;
    };
    let r;
    h.member8294 = function () {
        return r;
    };
    let i;
    h.member8295 = function () {
        return i;
    };
    let e;
    h.member8296 = function () {
        return e;
    };
    let g;
    h.member8297 = function () {
        return g;
    };
    let n = -1;
    h.member8298 = function () {
        return n;
    };
    let q;
    h.member8299 = function () {
        return q;
    };
    h.member8300 = function () {
        q++;
    };
    let m;
    let k;
    const j = function () {
        let v = -1;
        let x = -1;
        for (let u = 0; u < e.length; u++) {
            const y = e[u];
            const rank = y.getRank();
            if (rank > v) {
                v = rank;
                x = u;
            }
        }
        n = x;
    };
    h.member8301 = function () {
        if (e.length === 0) {
            return PlayerGroupMemberStatus.member8289;
        }
        const status = e[0].getStatus();
        switch (status) {
            case PlayerGroupMemberStatus.member8291:
            case PlayerGroupMemberStatus.member8292:
                return status;
            default:
                for (let u = 0; u < e.length; u++) {
                    const v = e[u];
                    if (v.getStatus() === PlayerGroupMemberStatus.member8289) {
                        return PlayerGroupMemberStatus.member8289;
                    }
                }
                return PlayerGroupMemberStatus.member8290;
        }
    };
    h.member8302 = function (u) {
        if (u === -1) {
            return undefined;
        }
        return e[u];
    };
    h.member8303 = function (u) {
        if (u === -1) {
            return undefined;
        }
        return g[u];
    };
    h.member8304 = function (u) {
        e.push(u);
        j();
    };
    h.member8305 = function (u) {
        e.splice(u, 1);
        j();
    };
    h.member8306 = function (u) {
        g.push(u);
    };
    h.member8307 = function (u) {
        g.splice(u, 1);
    };
    h.member8308 = function (u, v) {
        e[u].member2991(v);
        j();
    };
    h.member8309 = function (v, u) {
        const x = e[v];
        x.member2986(u);
        x.member2988(true);
    };
    h.member8310 = function (u) {
        const v = e[u];
        v.member2988(false);
    };
    h.member8311 = function (u, x) {
        const v = e[u];
        v.member2851(x ? PlayerGroupMemberStatus.member8290 : PlayerGroupMemberStatus.member8289);
    };
    h.member8312 = function (v, u) {
        e[v].setTeam(u);
    };
    h.member8313 = function () {
        for (let u = 0; u < e.length; u++) {
            const v = e[u];
            v.member2851(PlayerGroupMemberStatus.member8291);
        }
    };
    h.member8314 = function () {
        for (let u = 0; u < e.length; u++) {
            const v = e[u];
            v.member2851(PlayerGroupMemberStatus.member8292);
        }
    };
    h.member8315 = function (u, x) {
        const v = e[u];
        v.member2995(x);
    };
    h.decode = function (packet, D) {
        const B = packet.g1();
        if (B <= 0 || B > b) {
            throw new Error('1328 ' + B + '1328 ' + b + '1328 ');
        }
        const u = packet.g1();
        o = (u & c) !== 0;
        q = packet.g4();
        packet.g2();
        s = packet.g6();
        t = packet.gjstr();
        r = packet.g2s();
        m = packet.g4();
        packet.g2();
        k = packet.g6();
        const z = packet.g2();
        e = new Array(z);
        for (var A = 0; A < z; A++) {
            e[A] = PlayerGroupMember(packet, D);
        }
        const v = packet.g2();
        g = new Array(v);
        for (var A = 0; A < v; A++) {
            g[A] = PlayerGroupBanned(packet);
        }
        i = VarContainerSparse();
        const C = packet.g2();
        for (var A = 0; A < C; A++) {
            const y = D.getVarPlayerGroupTypeList().member3000(packet);
            if (y === null) {
                return false;
            }
            i.member2921(y.id, y.value);
        }
        j();
        return true;
    };
    return h;
};
