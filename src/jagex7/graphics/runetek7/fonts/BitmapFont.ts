// 858 bootstrap.bqf (module 551)
import { RGBAImage } from '../../../image/RGBAImage';
const a = 4294967295;
export function BitmapFont(m) {
    const v = {} as {
        member3593: (x?: any) => any;
        member3592: () => number;
        member3569: () => any;
        member3596: (y?: any, x?: any) => any;
        member3597: (x?: any) => any;
    };
    let s = false;
    let e = undefined;
    const E = {} as Record<string, any>;
    v.member3593 = function (x) {
        if (!s) {
            x = a;
        }
        j(x);
        if (E[x] === undefined) {
            return null;
        } else {
            return E[x];
        }
    };
    let F = -1;
    v.member3592 = function () {
        return F;
    };
    let D = -1;
    let C = null;
    v.member3569 = function () {
        return C;
    };
    let r = null;
    v.member3596 = function (y, x) {
        if (!s) {
            y = a;
        }
        return r[y][x];
    };
    let i = null;
    v.member3597 = function (x) {
        return i[x];
    };
    let d;
    var j = function (Q) {
        if (!s) {
            Q = a;
        }
        if (e[Q] === undefined) {
            const L = F * D;
            const M = new Uint8Array(L * L * 4);
            const H = new Uint8Array(d.buffer);
            const J = (Q >> 24) & 255;
            const U = (Q >> 16) & 255;
            const P = (Q >> 8) & 255;
            const R = Q & 255;
            for (let N = 0; N < H.length; N += 4) {
                M[N] = (H[N] * J) / 255;
                M[N + 1] = (H[N + 1] * U) / 255;
                M[N + 2] = (H[N + 2] * P) / 255;
                M[N + 3] = (H[N + 3] * R) / 255;
            }
            e[Q] = RGBAImage.member1495(M.buffer, L, L, 0);
        }
        if (e[Q].member1541(true)) {
            const y = e[Q].member1539();
            E[Q] = y.member1277();
            const x = y.member1285(e[Q].member1494());
            const T = x.member493;
            const S = x.member494;
            const K = x.member495 - T;
            const I = x.member496 - S;
            r[Q] = new Array(q);
            for (let O = 0; O < q; O++) {
                r[Q][O] = {
                    member493: T + K * ((O % D) / D),
                    member494: S + I * (Math.floor((q - O - 1) / D) / D),
                    member495: T + K * ((O % D) / D + 1 / D),
                    member496: S + I * (Math.floor((q - O - 1) / D) / D + 1 / D)
                };
            }
        }
    };
    if (m.member8735 !== undefined && m.member8736 !== undefined && m.member8737 !== undefined && m.member8738 !== undefined) {
        D = m.member8735;
        C = m.member8737;
        s = m.member8738;
        var q = D * D;
        for (var c = 0; c < q; c++) {
            var t = m.member8736[c];
            if (t.getWidth() > F) {
                F = t.getWidth();
            }
            if (t.getHeight() > F) {
                F = t.getHeight();
            }
        }
        const G = F * D;
        d = new Uint32Array(G * G);
        r = [];
        i = new Array(q);
        for (var c = 0; c < q; c++) {
            var t = m.member8736[c];
            const A = new Uint32Array(t.getRGBA());
            const width = t.getWidth();
            const height = t.getHeight();
            const B = (c % D) * F;
            const z = Math.floor(c / D) * F;
            for (let o = 0; o < width; o++) {
                for (let n = 0; n < height; n++) {
                    const u = A[n * width + o];
                    d[(z + n) * G + B + o] = u;
                }
            }
            const h = t.member595();
            i[c] = {
                top: h.top,
                bottom: h.bottom,
                left: h.left,
                right: h.right
            };
        }
        e = {};
        e[a] = RGBAImage.member1495(d.buffer, G, G, 0);
        j(a);
        if (!s) {
            d = undefined;
        }
    } else {
        throw new Error('1159 ');
    }
    m = undefined;
    return v;
}
