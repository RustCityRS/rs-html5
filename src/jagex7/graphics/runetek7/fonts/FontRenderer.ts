// 858 bootstrap.oj (module 287)
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import type { BitmapFont } from './BitmapFont';
import type { GuiRenderer } from '../gui/GUIBase';
import type { SpriteAtlasReference } from '../materials/sprites/SpriteAtlasReference';
import { TextAlignment } from './TextAlignment';
import { CP1252 } from '../../../core/stringtools/CP1252';

interface GlyphOffsets {
    x?: ArrayLike<number>;
    y?: ArrayLike<number>;
}
interface TextImage {
    height?: number;
    width: number;
    member3577?: SpriteAtlasReference | null;
}

export class FontRenderer {
    static member3572(
        N: string,
        R: number,
        P: number,
        L: BitmapFont,
        S: number,
        O: number,
        Q: number,
        K?: number,
        U?: TextImage[] | null,
        T?: number
    ) {
        let M: number;

        if (N.length === 0) {
            return;
        }
        F(Q, K);
        P += L.member3569().member3570();
        if (O === TextAlignment.member3565) {
            E(N, R, P, L, U, undefined);
        } else if (O === TextAlignment.member3566) {
            M = FontRenderer.member3580(N, L, U);
            E(N, R - Math.floor(M / 2), P, L, U, undefined);
        } else if (O === TextAlignment.member3567) {
            M = FontRenderer.member3580(N, L, U);
            E(N, R - M, P, L, U, undefined);
        } else if (O === TextAlignment.member3568) {
            M = FontRenderer.member3580(N, L, U);
            x.member3571 = J(N, M, S);
            E(N, R, P, L, U, undefined);
        } else {
            throw new Error('1539 ' + O);
        }
    }

    static member3575(
        K: string,
        aa: number,
        Z: number,
        ac: BitmapFont,
        X: number,
        Q: number,
        V: number,
        U: number,
        T: number,
        S: number,
        ad: number,
        R: number,
        N: TextImage[] | null | undefined,
        W?: number
    ) {
        let O: number;

        if (K.length === 0) {
            return;
        }
        F(ad, R);
        const ae = ac.member3569();
        if (T === 0) {
            T = ae.member3573();
        }
        let L: number | undefined;
        if (Q < ae.member3570() + ae.member3574() + T && Q < T + T) {
            L = undefined;
        } else {
            L = X;
        }
        let M = e(K, ac, L, N, true);
        if (S === undefined) {
            S = Math.floor(Q / T);
            if (S <= 0) {
                S = 1;
            }
        }
        if (S > 0 && M.length > S) {
            M = M.slice(0, S);
            M[M.length - 1] = y(M[M.length - 1], X, N);
        }
        let Y = 0;
        if (U === TextAlignment.member3568 && M.length === 1) {
            U = TextAlignment.member3566;
        }
        if (U === TextAlignment.member3565) {
            Y = Z + ae.member3570();
        } else if (U === TextAlignment.member3566) {
            Y = Z + ae.member3570() + Math.floor((Q - ae.member3570() - ae.member3574() - (M.length - 1) * T) / 2);
        } else if (U === TextAlignment.member3567) {
            Y = Z + Q - ae.member3574() - (M.length - 1) * T;
        } else if (U === TextAlignment.member3568) {
            let ab = Math.floor((Q - ae.member3570() - ae.member3574() - (M.length - 1) * T) / (M.length + 1));
            if (ab < 0) {
                ab = 0;
            }
            Y = Z + ae.member3570() + ab;
            T += ab;
        }
        for (let P = 0; P < M.length; P++) {
            if (V === TextAlignment.member3565) {
                E(M[P], aa, Y, ac, N, undefined);
            } else if (V === TextAlignment.member3566) {
                O = FontRenderer.member3580(M[P], ac, N);
                E(M[P], aa + Math.floor((X - O) / 2), Y, ac, N, undefined);
            } else if (V === TextAlignment.member3567) {
                O = FontRenderer.member3580(M[P], ac, N);
                E(M[P], aa + (X - O), Y, ac, N, undefined);
            } else if (V === TextAlignment.member3568) {
                if (P === M.length - 1) {
                    x.member3571 = 0;
                    E(M[P], aa, Y, ac, N, undefined);
                } else {
                    O = FontRenderer.member3580(M[P], ac, N);
                    x.member3571 = J(M[P], O, X);
                    E(M[P], aa, Y, ac, N, undefined);
                }
            } else {
                throw new Error('1540 ');
            }
            Y += T;
        }
    }

    static member3576(
        O: string,
        S: number,
        Q: number,
        L: BitmapFont,
        U: number,
        P: number,
        R: number,
        K: number,
        W: TextImage[] | null | undefined,
        V: number,
        N: GlyphOffsets | undefined
    ) {
        let M: number;

        if (O.length === 0) {
            return;
        }
        F(R, K);
        if (P === TextAlignment.member3565) {
            E(O, S, Q, L, W, N);
        } else if (P === TextAlignment.member3566) {
            L.member3569();
            M = FontRenderer.member3580(O, L, W);
            E(O, S - Math.floor(M / 2), Q, L, W, N);
        } else if (P === TextAlignment.member3567) {
            L.member3569();
            M = FontRenderer.member3580(O, L, W);
            E(O, S - M, Q, L, W, N);
        } else if (P === TextAlignment.member3568) {
            L.member3569();
            M = FontRenderer.member3580(O, L, W);
            x.member3571 = J(O, M, U);
            E(O, S, Q, L, W, N);
        } else {
            throw new Error('1541 ' + P);
        }
    }

    static member3580(Q: string, N: BitmapFont, U?: TextImage[] | null) {
        const S = N.member3569();
        let K = -1;
        let R = -1;
        let O = 0;
        const V = Q.length;
        for (let M = 0; M < V; M++) {
            let T = CP1252.member1035(Q.charCodeAt(M));
            if (T === B) {
                K = M;
                continue;
            }
            if (T === A && K != -1) {
                const W = Q.substring(K + 1, M);
                K = -1;
                T = b(W);
                if (T !== -1) {
                } else if (W.substring(0, 4) === 'img=' && U !== undefined && U !== null) {
                    const P = W.substring(4);
                    if (Number(P) > U.length) {
                        continue;
                    }
                    const L = U[P as `${number}`];
                    if (L === undefined || L.member3577 === undefined || L.member3577 === null) {
                        continue;
                    }
                    O += L.width;
                    R = -1;
                    continue;
                } else {
                    continue;
                }
            }
            if (K == -1) {
                O += S.member3578(T);
                O += S.member3579(T, R);
                R = T;
            }
        }
        return O;
    }

    static member3581(M: string, N: number, L: BitmapFont, K: TextImage[] | null | undefined) {
        return e(M, L, N, K, true).length;
    }

    static member3582(N: string, O: number, M: BitmapFont, L: TextImage[] | null | undefined, P: number) {
        const K = e(N, M, O, L, true);
        if (P >= 0 && P < K.length) {
            return K[P];
        }
        return undefined;
    }

    static member3583(O: string, P: number, R: number, N: BitmapFont, M: TextImage[] | null | undefined) {
        const Q = N.member3569();
        if (R === 0) {
            R = Q.member3573();
        }
        const L = e(O, N, P, M, true).length;
        const K = (L - 1) * R;
        return Q.member3570() + K + Q.member3574();
    }

    static member3584(O: string, P: number, N: BitmapFont, M: TextImage[] | null | undefined) {
        const K = e(O, N, P, M, true);
        let Q = 0;
        for (let R = 0; R < K.length; R++) {
            const L = FontRenderer.member3580(K[R], N, M);
            if (L > Q) {
                Q = L;
            }
        }
        return Q;
    }

    static member3585(L: string) {
        let M = '';
        for (let K = 0; K < L.length; K++) {
            const N = L.charCodeAt(K);
            if (N === B) {
                M += '<lt>';
            } else if (N === A) {
                M += '<gt>';
            } else {
                M += L.charAt(K);
            }
        }
        return M;
    }

    static member3599(U: string, M: number, R: number, O: BitmapFont, K: number, X: TextImage[] | null | undefined) {
        const T = O.member3569();
        if (K <= 0) {
            return [0, T.member3570() + R];
        }
        if (K > U.length) {
            K = U.length;
        }
        if (R === 0) {
            R = T.member3573();
        }
        const Y = e(U, O, M, X, false);
        const P = Y.length;
        let W = 0;
        let V = 0;
        while (V < P) {
            const L = Y[V].length;
            if (L + W > K || (V === P - 1 && K === U.length)) {
                let S = U.substring(W, K);
                if (S.endsWith('<br>')) {
                    S = '';
                    W += L;
                    V++;
                }
                const Q = FontRenderer.member3580(S, O, X);
                const N = T.member3570() + V * R;
                return [Q, N];
            }
            W += L;
            V++;
        }
    }

    static member3600(W: string, L: number, R: number, M: BitmapFont, U: number, T: number, X: TextImage[] | null | undefined) {
        const V = M.member3569();
        if (R === 0) {
            R = V.member3573();
        }
        const Y = e(W, M, L, X, false);
        const O = Y.length;
        if (O === 0) {
            return 0;
        }
        if (T < 0) {
            T = 0;
        }
        T = Math.round(T / R);
        if (T >= O) {
            T = O - 1;
        }
        const S = Y[T];
        let N = 0;
        let K = 0;
        let P = 0;
        while (P < U && N < S.length) {
            K = P;
            P = FontRenderer.member3580(S.substring(0, ++N), M, X);
        }
        if (N == S.length && S.endsWith('<br>')) {
            N -= 4;
        }
        if (U - K < P - U) {
            N--;
        }
        for (let Q = 0; Q < T; Q++) {
            N += Y[Q].length;
        }
        return N;
    }

    static init(renderer: GuiRenderer): void {
        guiRenderer = renderer;
    }
}
let guiRenderer: GuiRenderer;
const B = '<'.charCodeAt(0);
const A = '>'.charCodeAt(0);
const c = ' '.charCodeAt(0);
const n = '\xA0'.charCodeAt(0);
const q = '\xAD'.charCodeAt(0);
const m = '\xD7'.charCodeAt(0);
const I = '\u20AC'.charCodeAt(0);
const v = '\xA9'.charCodeAt(0);
const G = '\xAE'.charCodeAt(0);
const h = '-'.charCodeAt(0);

function b(K: string) {
    let L = -1;
    if (K === 'lt') {
        L = B;
    } else if (K === 'gt') {
        L = A;
    } else if (K === 'nbsp') {
        L = n;
    } else if (K === 'shy') {
        L = q;
    } else if (K === 'times') {
        L = m;
    } else if (K === 'euro') {
        L = I;
    } else if (K === 'copy') {
        L = v;
    } else if (K === 'reg') {
        L = G;
    }
    return L;
}
function J(N: string, O: number, M: number) {
    let L = 0;
    let Q = false;
    for (let P = 0; P < N.length; P++) {
        const K = N.charCodeAt(P);
        if (K === B) {
            Q = true;
        } else if (K === A) {
            Q = false;
        } else if (!Q && K === c) {
            L++;
        }
    }
    if (L > 0) {
        return (M - O) / L;
    } else {
        return 0;
    }
}
function e(K: string, W: BitmapFont, M: number, P: TextImage[] | null | undefined, Z: boolean) {
    let V: number;

    const aa = W.member3569();
    let L = 0,
        X = 0;
    let U = -1,
        ac = 0,
        S = 0;
    let N = -1;
    let T = -1;
    let R = 0;
    const O = new Array<string>(0);
    for (let Y = 0; Y < K.length; Y++) {
        let Q = CP1252.member1035(K.charCodeAt(Y));
        let ad = 0;

        if (Q === B) {
            N = Y;
            continue;
        }
        if (N !== -1) {
            if (Q !== A) {
                continue;
            }
            V = N;
            const af = K.substring(N + 1, Y);
            N = -1;
            if (af === 'br') {
                O[R] = K.substring(X, Y + 1);
                R++;
                X = Y + 1;
                L = 0;
                U = -1;
                T = -1;
                continue;
            } else if (af === 'lt') {
                ad += aa.member3578(B);
                ad += aa.member3579(B, T);
                T = B;
            } else if (af === 'gt') {
                ad += aa.member3578(A);
                ad += aa.member3579(A, T);
                T = A;
            } else if (af === 'nbsp') {
                ad += aa.member3578(n);
                ad += aa.member3579(n, T);
                T = n;
            } else if (af === 'shy') {
                ad += aa.member3578(q);
                ad += aa.member3579(q, T);
                T = q;
            } else if (af === 'times') {
                ad += aa.member3578(m);
                ad += aa.member3579(m, T);
                T = m;
            } else if (af === 'euro') {
                ad += aa.member3578(I);
                ad += aa.member3579(I, T);
                T = I;
            } else if (af === 'copy') {
                ad += aa.member3578(v);
                ad += aa.member3579(v, T);
                T = v;
            } else if (af === 'reg') {
                ad += aa.member3578(G);
                ad += aa.member3579(G, T);
                T = G;
            } else if (af.startsWith('img=') && P !== undefined && P !== null) {
                const imageTag = af.substring(4);
                const imageIndex = Number(imageTag);
                if (String(imageIndex) !== imageTag || imageIndex > P.length) {
                    continue;
                }
                const ab = P[imageIndex];
                if (ab === undefined || ab.member3577 === undefined || ab.member3577 === null) {
                    continue;
                }
                ad += ab.width;
                T = -1;
            }
            Q = -1;
        } else {
            V = Y;
            ad += aa.member3578(Q);
            ad += aa.member3579(Q, T);
            T = Q;
        }
        if (ad > 0) {
            L += ad;
            if (M !== undefined) {
                if (Q === c) {
                    U = Y;
                    ac = L;
                    if (Z) {
                        S = 1;
                    } else {
                        S = 0;
                    }
                }
                if (L > M) {
                    if (U >= 0) {
                        O[R] = K.substring(X, U + 1 - S);
                        R++;
                        X = U + 1;
                        U = -1;
                        L -= ac;
                        T = -1;
                    } else {
                        O[R] = K.substring(X, V);
                        R++;
                        X = V;
                        U = -1;
                        L = ad;
                        T = -1;
                    }
                }
                if (Q === h) {
                    U = Y;
                    ac = L;
                    S = 0;
                }
            }
        }
    }
    if (K.length > X) {
        O[R] = K.substring(X, K.length);
        R++;
    }
    return O;
}
function y(M: string, L: number, K: TextImage[] | null | undefined) {
    return M;
}
const x = {} as {
    member3571: number;
    member3587: number;
    member3588: number;
    rgba: number;
    member3589: number;
    member3590: number;
    member3591: number | undefined;
};

function F(K: number, L: number) {
    x.member3587 = -1;
    x.member3588 = -1;
    x.rgba = x.member3589 = K;
    x.member3571 = 0;
    if (L === -1) {
        L = 0;
    }
    x.member3590 = x.member3591 = L;
}
function g(K: string) {
    try {
        if (K.indexOf('col=') === 0) {
            x.rgba = (x.rgba & 255) | ((parseInt(K.substr(4), 16) & 16777215) << 8);
        } else if (K === '/col') {
            x.rgba = (x.rgba & 255) | (x.member3589 & 4294967040);
        } else if (K.indexOf('argb=') === 0) {
            const M = parseInt(K.substr(5), 16);
            x.rgba = ((M & 16777215) << 8) | ((M & 4278190080) >> 24);
        } else if (K === '/argb') {
            x.rgba = x.member3589;
        } else if (K.indexOf('str=') === 0) {
            x.member3587 = (x.rgba & 255) | ((parseInt(K.substr(4), 16) & 16777215) << 8);
        } else if (K === 'str') {
            x.member3587 = (x.rgba & 255) | 2147483648;
        } else if (K === '/str') {
            x.member3587 = -1;
        } else if (K.indexOf('u=') === 0) {
            x.member3588 = (x.rgba & 255) | ((parseInt(K.substr(2), 16) & 16777215) << 8);
        } else if (K === 'u') {
            x.member3588 = x.rgba & 255;
        } else if (K === '/u') {
            x.member3588 = -1;
        }
        if (K.toLowerCase() === 'shad=-1') {
            x.member3590 = 0;
        } else if (K.indexOf('shad=') === 0) {
            x.member3590 = (x.rgba & 255) | ((parseInt(K.substr(5), 16) & 16777215) << 8);
        } else if (K === 'shad') {
            x.member3590 = x.rgba & 255;
        } else if (K === '/shad') {
            x.member3590 = x.member3591;
        }
        if (K === 'br') {
            F(x.member3589, x.member3591);
        }
    } catch (L) {}
}
function E(K: string, V: number, T: number, X: BitmapFont, N: TextImage[] | null | undefined, P: GlyphOffsets | undefined) {
    const Z = X.member3569();
    T -= Z.member3573();
    X.member3592();
    let af = X.member3593(x.rgba);
    let M: Texture2D | null;
    if (x.member3590 !== undefined) {
        M = X.member3593(x.member3590);
    }
    let L = -1;
    let Q = -1;
    if (P !== undefined) {
        if (P.x === undefined || P.y === undefined) {
            P = undefined;
        } else if (P.x.length < K.length) {
            P = undefined;
        } else if (P.y.length < K.length) {
            P = undefined;
        }
    }
    for (let Y = 0; Y < K.length; Y++) {
        let O = CP1252.member1035(K.charCodeAt(Y));
        let ad = V;
        let aa = T;
        if (O === B) {
            L = Y;
            continue;
        }
        if (O === A && L != -1) {
            const ag = K.substring(L + 1, Y);
            L = -1;
            O = b(ag);
            if (O !== -1) {
            } else if (ag.substring(0, 4) === 'img=' && N !== null && N !== undefined) {
                const imageTag = ag.substring(4);
                const imageIndex = Number(imageTag);
                if (String(imageIndex) !== imageTag || imageIndex > N.length) {
                    continue;
                }
                const ab = N[imageIndex];
                if (ab === undefined || ab.member3577 === undefined || ab.member3577 === null) {
                    continue;
                }
                if (P !== undefined) {
                    ad += P.x[Y];
                    aa += P.y[Y];
                }
                const U = ab.member3577.member1539();
                const S = U.member1285(ab.member3577.member1494());
                guiRenderer.member3594(
                    ad,
                    aa + X.member3569().member3570() - ab.height,
                    ab.width,
                    ab.height,
                    4294967295,
                    S.member493,
                    S.member494,
                    S.member495,
                    S.member496,
                    U.member1277(),
                    false
                );
                V += ab.width;
                continue;
            } else {
                g(ag);
                af = X.member3593(x.rgba);
                if (x.member3590 !== undefined) {
                    M = X.member3593(x.member3590);
                }
                continue;
            }
        }
        if (L === -1) {
            const W = Z.member3579(O, Q);
            V += W;
            ad += W;
            if (P !== undefined) {
                ad += P.x[Y];
                aa += P.y[Y];
            }
            if (O !== c) {
                if (x.member3590 !== undefined) {
                    H(O, ad + 1, aa + 1, x.member3590, X, M);
                }
                H(O, ad, aa, x.rgba, X, af);
            } else if (x.member3571 > 0) {
                V += x.member3571;
            }
            const R = Z.member3578(O);
            if (x.member3587 !== -1) {
                guiRenderer.member3595(ad, aa + Math.floor(Z.member3573() * 0.6), R, 1, x.member3587, (x.member3587 & 255) !== 255);
            }
            if (x.member3588 !== -1) {
                guiRenderer.member3595(ad, aa + Z.member3573() + 1, R, 1, x.member3588, (x.member3588 & 255) !== 255);
            }
            V += R;
            Q = O;
        }
    }
}
function H(R: number, Q: number, O: number, P: number, L: BitmapFont, S: Texture2D | null) {
    const N = L.member3596(P, R);
    const M = L.member3597(R);
    const K = L.member3592();
    guiRenderer.member3598(
        Q + M.left,
        O + M.top,
        Q + M.left + K,
        O + M.top + K,
        P,
        N.member493,
        N.member494,
        N.member495,
        N.member496,
        S,
        false
    );
}
