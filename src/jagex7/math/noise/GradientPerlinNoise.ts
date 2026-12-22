// 858 bootstrap.bdr (module 394)
export const GradientPerlinNoise = {} as { member4587: typeof g; member4588: typeof e };
let j;
const g = function (o, r, q) {
    const n = new Array(o);
    a();
    for (let m = 0; m < o; m++) {
        n[m] = i((m / o) * q, 0.6, 0.8);
    }
    return n;
};
GradientPerlinNoise.member4587 = g;
const e = function (m, n, o) {};
GradientPerlinNoise.member4588 = e;
var a = function () {
    j = new Array(512);
    for (var m = 0; m < 255; m++) {
        j[m] = m;
    }
    for (var m = 0; m < 255; m++) {
        const q = 255 - m;
        const r = Math.floor(Math.random() * q);
        const o = j[r];
        j[r] = j[q];
        j[q] = j[511 - m] = o;
    }
};
var i = function (E, D, t) {
    const s = Math.floor(E) & 255;
    const o = Math.floor(D) & 255;
    const m = Math.floor(t) & 255;
    E -= Math.floor(E);
    D -= Math.floor(D);
    t -= Math.floor(t);
    const G = d(E);
    const H = d(D);
    const F = d(t);
    const r = j[s] + o,
        C = j[r] + m,
        z = j[r + 1] + m,
        n = j[s + 1] + o,
        v = j[n] + m,
        q = j[n + 1] + m;
    return c(
        b(
            F,
            b(H, b(G, k(j[C], E, D, t), k(j[v], E - 1, D, t)), b(G, k(j[z], E, D - 1, t), k(j[q], E - 1, D - 1, t))),
            b(
                H,
                b(G, k(j[C + 1], E, D, t - 1), k(j[v + 1], E - 1, D, t - 1)),
                b(G, k(j[z + 1], E, D - 1, t - 1), k(j[q + 1], E - 1, D - 1, t - 1))
            )
        )
    );
};
var d = function (m) {
    return m * m * m * (m * (m * 6 - 15) + 10);
};
var b = function (o, n, m) {
    return n + o * (m - n);
};
var k = function (r, n, t, q) {
    const m = r & 15;
    const o = m < 8 ? n : t,
        s = m < 4 ? t : m == 12 || m == 14 ? n : q;
    return ((m & 1) == 0 ? o : -o) + ((m & 2) == 0 ? s : -s);
};
var c = function (m) {
    return (1 + m) / 2;
};
