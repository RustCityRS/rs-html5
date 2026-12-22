// 858 f.dkt, g.fcw, bootstrap.ot (module 165)
export const SortUtils = {} as { member1785: typeof n; member1786: typeof k; member1787: typeof i };
var n = function (v, o, r, x) {
    if (r < x) {
        const y = Math.floor((r + x) / 2);
        let u = r;
        const s = v[y];
        v[y] = v[x];
        v[x] = s;
        const q = o[y];
        o[y] = o[x];
        o[x] = q;
        const t = s === Number.MAX_VALUE ? 0 : 1;
        for (let A = r; A < x; A++) {
            if (v[A] < s + (A & t)) {
                const z = v[A];
                v[A] = v[u];
                v[u] = z;
                const j = o[A];
                o[A] = o[u];
                o[u++] = j;
                continue;
            }
        }
        v[x] = v[u];
        v[u] = s;
        o[x] = o[u];
        o[u] = q;
        n(v, o, r, u - 1);
        n(v, o, u + 1, x);
    }
};
SortUtils.member1785 = n;
var k = function (z, s, q, u, A) {
    if (u < A) {
        const B = Math.floor((u + A) / 2);
        let y = u;
        const v = z[B];
        z[B] = z[A];
        z[A] = v;
        const t = s[B];
        s[B] = s[A];
        s[A] = t;
        const r = q[B];
        q[B] = q[A];
        q[A] = r;
        const x = v === Number.MAX_VALUE ? 0 : 1;
        for (let D = u; D < A; D++) {
            if (z[D] < v + (D & x)) {
                const C = z[D];
                z[D] = z[y];
                z[y] = C;
                const o = s[D];
                s[D] = s[y];
                s[y] = o;
                const j = q[D];
                q[D] = q[y];
                q[y] = j;
                ++y;
                continue;
            }
        }
        z[A] = z[y];
        z[y] = v;
        s[A] = s[y];
        s[y] = t;
        q[A] = q[y];
        q[y] = r;
        k(z, s, q, u, y - 1);
        k(z, s, q, y + 1, A);
    }
};
SortUtils.member1786 = k;
const i = function (o, q, _arg2?: unknown) {
    h = 0;
    b = o;
    q.sort(d);
    for (let j = 2; j < arguments.length; j++) {
        arguments[j].sort(a());
    }
    g = [];
    b = undefined;
};
SortUtils.member1787 = i;
let g = [];
let h = 0;
let b;
var d = function (o, j) {
    return (g[h++] = b(o, j));
};
let c = 0;
var a = function () {
    c = 0;
    return m;
};
var m = function () {
    return g[c++];
};
