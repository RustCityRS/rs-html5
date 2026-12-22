// 858 bootstrap.we (module 726)
const a = 10;
const b = 8;
const c = -1;
export function TelemetryGridGroup(v) {
    const z = {} as {
        id: any;
        member9176: () => any[];
        member9172: () => any[];
        member9173: (I?: any) => number;
        member9174: (I?: any) => any;
        member9177: (I?: any) => number;
        member9178: (I?: any) => any;
        member10069: (J?: any, I?: any) => void;
        member9175: (I?: any) => boolean;
        member10070: (L?: any, K?: any) => any;
        member10071: (K?: any) => void;
        member10072: (L?: any, K?: any) => void;
        member10073: (L?: any, K?: any) => any;
        member10074: (K?: any) => void;
        member10075: (K?: any, J?: any) => void;
        member9179: (J?: any, I?: any) => any;
        member10076: (K?: any, I?: any, J?: any) => void;
    };
    const i = [];
    const q = [];
    const h = [];
    const o = [];
    z.id = v;
    const D = function (J, I) {
        if (I < 0 || I >= J.length || I === undefined || I === null) {
            throw new Error('1649 ');
        }
    };
    z.member9176 = function () {
        return i;
    };
    const m = z.member9176;
    z.member9172 = function () {
        return q;
    };
    const k = z.member9172;
    z.member9173 = function (I) {
        return q.indexOf(I);
    };
    const j = z.member9173;
    z.member9174 = function (I) {
        D(q, I);
        return q[I];
    };
    const g = z.member9174;
    z.member9177 = function (I) {
        return i.indexOf(I);
    };
    const e = z.member9177;
    z.member9178 = function (I) {
        D(i, I);
        return i[I];
    };
    const H = z.member9178;
    z.member10069 = function (J, I) {
        D(q, J);
        h[J] = I ? J : c;
    };
    const G = z.member10069;
    z.member9175 = function (I) {
        D(q, I);
        return h[I] !== c;
    };
    const F = z.member9175;
    z.member10070 = function (L, K) {
        if (K < -1 || K > i.length) {
            throw new Error('1650 ');
        }
        if (i.length === b) {
            throw new Error('1651 ');
        }
        if (e(L) !== -1) {
            throw new Error('1652 ' + L + '1652 ' + v);
        }
        if (K === undefined || K === null || K === -1) {
            K = i.length;
        }
        i.splice(K, 0, L);
        for (let I = 0; I < o.length; I++) {
            const J = o[I];
            J.splice(K, 0, null);
        }
        return K;
    };
    const E = z.member10070;
    z.member10071 = function (K) {
        D(i, K);
        i.splice(K, 1);
        for (let I = 0; I < o.length; I++) {
            const J = o[I];
            J.splice(K, 1);
        }
    };
    const C = z.member10071;
    z.member10072 = function (L, K) {
        D(q, L);
        D(q, K);
        if (K === q.length) {
            throw new Error('1653 ');
        }
        A(L, K);
        for (let I = 0; I < h.length; I++) {
            const J = h[I];
            if (J === c) {
                continue;
            }
            if (J !== I) {
                h[I] = I;
            }
        }
    };
    const B = z.member10072;
    var A = function (J, I) {
        q.splice(I, 0, q.splice(J, 1)[0]);
        h.splice(I, 0, h.splice(J, 1)[0]);
        o.splice(I, 0, o.splice(J, 1)[0]);
    };
    z.member10073 = function (L, K) {
        if (K < -1 || K > q.length) {
            throw new Error('1654 ');
        }
        if (q.length === a) {
            throw new Error('1655 ');
        }
        if (j(L) !== -1) {
            throw new Error('1656 ' + L + '1656 ' + v);
        }
        if (K === undefined || K === -1) {
            K = q.length;
        }
        n(L, K);
        for (let I = K + 1; I < q.length; I++) {
            const J = h[I];
            if (J !== c && J < I) {
                A(I, I - 1);
            }
        }
        return j(L);
    };
    const y = z.member10073;
    var n = function (L, J) {
        q.splice(J, 0, L);
        h.splice(J, 0, c);
        const K = [];
        for (let I = 0; I < i.length; I++) {
            K[I] = null;
        }
        o.splice(J, 0, K);
    };
    z.member10074 = function (K) {
        D(q, K);
        u(K);
        let J = K;
        for (let I = K; I < q.length; I++) {
            if (!F(I)) {
                if (I !== J) {
                    A(I, J);
                }
                J = I + 1;
            }
        }
    };
    const x = z.member10074;
    var u = function (I) {
        q.splice(I, 1);
        h.splice(I, 1);
        o.splice(I, 1);
    };
    z.member10075 = function (K, J) {
        D(i, K);
        D(i, J);
        if (J === i.length) {
            throw new Error('1657 ');
        }
        i.splice(J, 0, i.splice(K, 1)[0]);
        for (let I = 0; I < o.length; I++) {
            const L = o[I];
            L.splice(J, 0, L.splice(K, 1)[0]);
        }
    };
    const t = z.member10075;
    z.member9179 = function (J, I) {
        D(q, J);
        D(i, I);
        return o[J][I];
    };
    const s = z.member9179;
    z.member10076 = function (K, I, J) {
        if (J === undefined) {
            throw new Error('1658 ');
        }
        D(q, K);
        D(i, I);
        o[K][I] = J;
    };
    const r = z.member10076;
    return z;
}
