// 858 bootstrap.pf (module 245)
import { VarContainerSparse } from '../config/vartype/VarContainerSparse';
import { PlayerStat } from '../player/PlayerStat';
const a = 1 << 0;
const b = 1 << 1;
export const PlayerGroupMember = function (d, s) {
    const h = {} as {
        member2981: (t?: any) => any;
        member2982: () => any;
        getDisplayName: () => any;
        member2984: (t?: any) => void;
        member2985: () => any;
        member2986: (t?: any) => void;
        member2987: () => any;
        member2988: (t?: any) => void;
        member2989: () => any;
        getRank: () => any;
        member2991: (t?: any) => void;
        getStatus: () => any;
        member2851: (t?: any) => void;
        getTeam: () => any;
        setTeam: (t?: any) => void;
        member2994: () => any;
        member2995: (x?: any) => void;
        member2997: () => void;
    };
    let k;
    h.member2981 = function (t) {
        return k[t];
    };
    let q;
    h.member2982 = function () {
        return q;
    };
    let r;
    h.getDisplayName = function () {
        return r;
    };
    h.member2984 = function (t) {
        r = t;
    };
    let i;
    h.member2985 = function () {
        return i;
    };
    h.member2986 = function (t) {
        i = t;
    };
    let j;
    h.member2987 = function () {
        return j;
    };
    h.member2988 = function (t) {
        j = t;
    };
    let o;
    h.member2989 = function () {
        return o;
    };
    let e;
    h.getRank = function () {
        return e;
    };
    h.member2991 = function (t) {
        e = t;
    };
    let g;
    h.getStatus = function () {
        return g;
    };
    h.member2851 = function (t) {
        g = t;
    };
    let n;
    h.getTeam = function () {
        return n;
    };
    h.setTeam = function (t) {
        n = t;
    };
    let m;
    h.member2994 = function () {
        return m;
    };
    h.member2995 = function (x) {
        for (let t = 0; t < k.length; t++) {
            k[t].member2976(x.xpAtJoin[t].member2974());
            k[t].member2979(k[t].member2980());
        }
        o.clear();
        const u = x.member2989().member2916();
        for (let v in u) {
            o.member2921(u[v].id, u[v].value);
        }
        q = x.member2996;
    };
    h.member2997 = function () {
        m = VarContainerSparse();
    };
    const c = function (packet, A) {
        r = packet.gjstr();
        const u = packet.g1();
        q = (u & a) !== 0;
        j = (u & b) !== 0;
        k = new Array(A.getSkillDefaults().member2969());
        const v = packet.g1();
        if (v > k.length) {
            throw new Error('1585 ' + v + '1585 ' + k.length);
        }
        for (var t = 0; t < k.length; t++) {
            const z = PlayerStat({
                member2972: A.getSkillDefaults().member2968(t),
                member2973: true
            });
            k[t] = z;
            if (t < v) {
                z.member2976(packet.g4());
            } else {
                z.member2976(0);
            }
            z.member2979(z.member2980());
        }
        o = VarContainerSparse();
        const B = packet.g2();
        if (B !== 0) {
            for (var t = 0; t < B; t++) {
                const x = A.getVarPlayerTypeList().member3000(packet);
                o.member2921(x.id, x.id);
            }
        }
        i = packet.g2();
        if (i === 65535) {
            i = -1;
        }
        e = packet.g1();
        g = packet.g1();
        n = packet.g1();
    };
    if (d !== undefined && s !== undefined) {
        c(d, s);
    } else {
        throw new Error('1586 ');
    }
    return h;
};
