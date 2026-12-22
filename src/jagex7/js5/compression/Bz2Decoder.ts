// 858 h.hec, bootstrap.zx (module 209)
import { Bz2State } from './Bz2State';
export class Bz2Decoder {
    static decompress(I, F, H, E, G) {
        a.member2636 = new Uint8Array(H);
        a.member2637 = G;
        a.member2641 = new Uint8Array(I);
        a.member2642 = 0;
        a.member2638 = E;
        a.member2643 = F;
        a.member2650 = 0;
        a.member2649 = 0;
        a.member2639 = 0;
        a.member2640 = 0;
        a.member2644 = 0;
        a.member2645 = 0;
        a.member2652 = 0;
        b(a);
        F -= a.member2643;
        a.member2636 = null;
        a.member2641 = null;
        return F;
    }
}
const y = 1;
const j = 2;
const n = 10;
const q = 14;
const D = 0;
const r = 4;
const h = 4096;
const x = 16;
const z = 258;
const m = 23;
const g = 0;
const d = 1;
const v = 6;
const o = 50;
const c = 4;
const A = 2 + 900000 / o;
var a = Bz2State();
const C = Bz2Decoder.decompress;
var b = function (H) {
    let ab;
    let aa, F;
    let an = 0;
    let ai = 0;
    let ac = 0;
    let M = 0;
    let ao = 0;
    let ad = 0;
    let U = 0;
    let K = 0;
    let aj = 0;
    let ak = 0;
    let ap = 0;
    let ag = 0;
    let ah = 0;
    let Z = 0;
    let E = 0;
    let R = 0;
    let G = 0;
    let V = 0;
    let ae = 0;
    let Q = null;
    let I = null;
    let W = null;
    H.member2651 = 1;
    if (H.member2660 === null) {
        H.member2660 = new Uint32Array(new ArrayBuffer(H.member2651 * 100000 * 4));
    }
    let L = true;
    while (L) {
        ab = B(H);
        if (ab == 23) {
            return;
        }
        ab = B(H);
        ab = B(H);
        ab = B(H);
        ab = B(H);
        ab = B(H);
        H.member2652++;
        ab = B(H);
        ab = B(H);
        ab = B(H);
        ab = B(H);
        ab = t(H);
        if (ab != 0) {
            H.member2648 = true;
        } else {
            H.member2648 = false;
        }
        H.member2653 = 0;
        ab = B(H);
        H.member2653 = (H.member2653 << 8) | (ab & 255);
        ab = B(H);
        H.member2653 = (H.member2653 << 8) | (ab & 255);
        ab = B(H);
        H.member2653 = (H.member2653 << 8) | (ab & 255);
        for (an = 0; an < 16; an++) {
            ab = t(H);
            if (ab == 1) {
                H.member2663[an] = true;
            } else {
                H.member2663[an] = false;
            }
        }
        for (an = 0; an < 256; an++) {
            H.member2662[an] = false;
        }
        for (an = 0; an < 16; an++) {
            if (H.member2663[an]) {
                for (ai = 0; ai < 16; ai++) {
                    ab = t(H);
                    if (ab == 1) {
                        H.member2662[an * 16 + ai] = true;
                    }
                }
            }
        }
        i(H);
        M = H.member2661 + 2;
        ao = k(3, H);
        ad = k(15, H);
        for (an = 0; an < ad; an++) {
            ai = 0;
            while (true) {
                ab = t(H);
                if (ab == 0) {
                    break;
                }
                ai++;
            }
            H.member2668[an] = ai & 255;
        }
        var J = new Uint8Array(new ArrayBuffer(v));
        var af, X;
        for (X = 0; X < ao; X++) {
            J[X] = X;
        }
        for (an = 0; an < ad; an++) {
            X = H.member2668[an];
            af = J[X];
            while (X > 0) {
                J[X] = J[X - 1];
                X--;
            }
            J[0] = af;
            H.member2667[an] = af;
        }
        for (ac = 0; ac < ao; ac++) {
            Z = k(5, H);
            for (an = 0; an < M; an++) {
                while (true) {
                    ab = t(H);
                    if (ab == 0) {
                        break;
                    }
                    ab = t(H);
                    if (ab == 0) {
                        Z++;
                    } else {
                        Z--;
                    }
                }
                H.member2669[ac][an] = Z;
            }
        }
        for (ac = 0; ac < ao; ac++) {
            aa = 32;
            F = 0;
            for (an = 0; an < M; an++) {
                if (H.member2669[ac][an] > F) {
                    F = H.member2669[ac][an];
                }
                if (H.member2669[ac][an] < aa) {
                    aa = H.member2669[ac][an];
                }
            }
            e(H.member2670[ac], H.base[ac], H.member2671[ac], H.member2669[ac], aa, F, M);
            H.member2672[ac] = aa;
        }
        U = H.member2661 + 1;
        K = -1;
        aj = 0;
        for (an = 0; an <= 255; an++) {
            H.member2656[an] = 0;
        }
        var Y, P, am;
        am = h - 1;
        for (Y = 256 / x - 1; Y >= 0; Y--) {
            for (P = x - 1; P >= 0; P--) {
                H.member2665[am] = (Y * x + P) & 255;
                am--;
            }
            H.member2666[Y] = am + 1;
        }
        ap = 0;
        if (aj == 0) {
            K++;
            aj = o;
            V = H.member2667[K];
            ae = H.member2672[V];
            Q = H.member2670[V];
            W = H.member2671[V];
            I = H.base[V];
        }
        aj--;
        E = ae;
        R = k(E, H);
        while (true) {
            if (R <= Q[E]) {
                break;
            }
            E++;
            G = t(H);
            R = (R << 1) | G;
        }
        ak = W[R - I[E]];
        while (true) {
            if (ak == U) {
                break;
            }
            if (ak == g || ak == d) {
                ag = -1;
                ah = 1;
                do {
                    if (ak == g) {
                        ag = ag + (0 + 1) * ah;
                    } else if (ak == d) {
                        ag = ag + (1 + 1) * ah;
                    }
                    ah = ah * 2;
                    if (aj == 0) {
                        K++;
                        aj = o;
                        V = H.member2667[K];
                        ae = H.member2672[V];
                        Q = H.member2670[V];
                        W = H.member2671[V];
                        I = H.base[V];
                    }
                    aj--;
                    E = ae;
                    R = k(E, H);
                    while (true) {
                        if (R <= Q[E]) {
                            break;
                        }
                        E++;
                        G = t(H);
                        R = (R << 1) | G;
                    }
                    ak = W[R - I[E]];
                } while (ak == g || ak == d);
                ag++;
                ab = H.member2664[H.member2665[H.member2666[0]] & 255];
                H.member2656[ab & 255] += ag;
                while (ag > 0) {
                    H.member2660[ap] = ab & 255;
                    ap++;
                    ag--;
                }
                continue;
            } else {
                var Y, P, am, N, S, O;
                var al;
                al = ak - 1;
                if (al < x) {
                    N = H.member2666[0];
                    ab = H.member2665[N + al];
                    while (al > 3) {
                        var T = N + al;
                        H.member2665[T] = H.member2665[T - 1];
                        H.member2665[T - 1] = H.member2665[T - 2];
                        H.member2665[T - 2] = H.member2665[T - 3];
                        H.member2665[T - 3] = H.member2665[T - 4];
                        al -= 4;
                    }
                    while (al > 0) {
                        H.member2665[N + al] = H.member2665[N + al - 1];
                        al--;
                    }
                    H.member2665[N] = ab;
                } else {
                    S = Math.floor(al / x);
                    O = al % x;
                    N = H.member2666[S] + O;
                    ab = H.member2665[N];
                    while (N > H.member2666[S]) {
                        H.member2665[N] = H.member2665[N - 1];
                        N--;
                    }
                    H.member2666[S]++;
                    while (S > 0) {
                        H.member2666[S]--;
                        H.member2665[H.member2666[S]] = H.member2665[H.member2666[S - 1] + x - 1];
                        S--;
                    }
                    H.member2666[0]--;
                    H.member2665[H.member2666[0]] = ab;
                    if (H.member2666[0] == 0) {
                        am = h - 1;
                        for (Y = 256 / x - 1; Y >= 0; Y--) {
                            for (P = x - 1; P >= 0; P--) {
                                H.member2665[am] = H.member2665[H.member2666[Y] + P];
                                am--;
                            }
                            H.member2666[Y] = am + 1;
                        }
                    }
                }
                H.member2656[H.member2664[ab & 255] & 255]++;
                H.member2660[ap] = H.member2664[ab & 255] & 255;
                ap++;
                if (aj == 0) {
                    K++;
                    aj = o;
                    V = H.member2667[K];
                    ae = H.member2672[V];
                    Q = H.member2670[V];
                    W = H.member2671[V];
                    I = H.base[V];
                }
                aj--;
                E = ae;
                R = k(E, H);
                while (true) {
                    if (R <= Q[E]) {
                        break;
                    }
                    E++;
                    G = t(H);
                    R = (R << 1) | G;
                }
                ak = W[R - I[E]];
                continue;
            }
        }
        H.member2647 = 0;
        H.member2646 = 0;
        H.member2658[0] = 0;
        for (an = 1; an <= 256; an++) {
            H.member2658[an] = H.member2656[an - 1];
        }
        for (an = 1; an <= 256; an++) {
            H.member2658[an] += H.member2658[an - 1];
        }
        for (an = 0; an < ap; an++) {
            ab = H.member2660[an] & 255;
            H.member2660[H.member2658[ab & 255]] |= an << 8;
            H.member2658[ab & 255]++;
        }
        H.member2654 = H.member2660[H.member2653] >> 8;
        H.member2657 = 0;
        H.member2654 = H.member2660[H.member2654];
        H.member2655 = H.member2654 & 255;
        H.member2654 >>= 8;
        H.member2657++;
        H.member2673 = ap;
        u(H);
        if (H.member2657 == H.member2673 + 1 && H.member2647 == 0) {
            L = true;
        } else {
            L = false;
        }
    }
    return;
};
var u = function (O) {
    let L;
    let J = O.member2646;
    let E = O.member2647;
    let G = O.member2657;
    let I = O.member2655;
    const H = O.member2660;
    let M = O.member2654;
    const Q = O.member2641;
    let N = O.member2642;
    let F = O.member2643;
    const P = F;
    const R = O.member2673 + 1;
    let K;
    member2675: while (true) {
        if (E > 0) {
            while (true) {
                if (F == 0) {
                    break member2675;
                }
                if (E == 1) {
                    break;
                }
                Q[N] = J;
                E--;
                N++;
                F--;
            }
            if (F == 0) {
                E = 1;
                break member2675;
            }
            Q[N] = J;
            N++;
            F--;
        }
        while (true) {
            if (G == R) {
                E = 0;
                break member2675;
            }
            J = I & 255;
            M = H[M];
            L = M & 255;
            M >>= 8;
            G++;
            if (L != I) {
                I = L;
                if (F == 0) {
                    E = 1;
                    break member2675;
                }
                Q[N] = J;
                N++;
                F--;
                continue;
            }
            if (G == R) {
                if (F == 0) {
                    E = 1;
                    break member2675;
                }
                Q[N] = J;
                N++;
                F--;
                continue;
            }
            break;
        }
        E = 2;
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        if (G == R) {
            continue;
        }
        if (L != I) {
            I = L;
            continue;
        }
        E = 3;
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        if (G == R) {
            continue;
        }
        if (L != I) {
            I = L;
            continue;
        }
        M = H[M];
        L = M & 255;
        M >>= 8;
        G++;
        E = (L & 255) + 4;
        M = H[M];
        I = M & 255;
        M >>= 8;
        G++;
    }
    K = O.member2644;
    O.member2644 += P - F;
    if (O.member2644 < K) {
        O.member2645++;
    }
    O.member2646 = J;
    O.member2647 = E;
    O.member2657 = G;
    O.member2655 = I;
    O.member2660 = H;
    O.member2654 = M;
    O.member2641 = Q;
    O.member2642 = N;
    O.member2643 = F;
};
var B = function (E) {
    return k(8, E);
};
var t = function (E) {
    return k(1, E);
};
var k = function (G, E) {
    while (true) {
        if (E.member2650 >= G) {
            var F;
            F = (E.member2649 >> (E.member2650 - G)) & ((1 << G) - 1);
            E.member2650 -= G;
            return F;
        }
        E.member2649 = (E.member2649 << 8) | (E.member2636[E.member2637] & 255);
        E.member2650 += 8;
        E.member2637++;
        E.member2638--;
        E.member2639++;
        if (E.member2639 == 0) {
            E.member2640++;
        }
    }
};
var i = function (F) {
    let E;
    F.member2661 = 0;
    for (E = 0; E < 256; E++) {
        if (F.member2662[E]) {
            F.member2664[F.member2661] = E & 255;
            F.member2661++;
        }
    }
};
var e = function (L, O, J, G, I, K, E) {
    let H, N, M, F;
    H = 0;
    for (N = I; N <= K; N++) {
        for (M = 0; M < E; M++) {
            if (G[M] == N) {
                J[H] = M;
                H++;
            }
        }
    }
    for (N = 0; N < m; N++) {
        O[N] = 0;
    }
    for (N = 0; N < E; N++) {
        O[G[N] + 1]++;
    }
    for (N = 1; N < m; N++) {
        O[N] += O[N - 1];
    }
    for (N = 0; N < m; N++) {
        L[N] = 0;
    }
    F = 0;
    for (N = I; N <= K; N++) {
        F += O[N + 1] - O[N];
        L[N] = F - 1;
        F <<= 1;
    }
    for (N = I + 1; N <= K; N++) {
        O[N] = ((L[N - 1] + 1) << 1) - O[N];
    }
};
