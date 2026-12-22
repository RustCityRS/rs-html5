// 858 bootstrap.bkk (module 661)
import { MiniMenuRenderer } from './MiniMenuRenderer';
import { HardCodedSprites } from '../draw/HardCodedSprites';
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../graphics/runetek7/fonts/TextAlignment';
import { Mouse } from '../../game/shared/framework/input/Mouse';
interface GroupMenuStyle {
    member9430(value: number): void;
    member9431(value: number): void;
    member9432(value: number): void;
    member9433(value: number): void;
    member9434(value: number): void;
    member9435(value: number): void;
    member9436(value: number): void;
    member9437(value: number): void;
    member9438(value: number): void;
    member9439(value: number): void;
    member9440(value: number): void;
}
export function MiniMenuGroupRenderer(q) {
    if (q === undefined || q === null) {
        throw new Error('1142 ');
    }
    const A = q;
    const x = A.rt7Core.member3611;
    const n = A.miniMenu;
    const y = MiniMenuRenderer(A) as ReturnType<typeof MiniMenuRenderer> & GroupMenuStyle;
    const r = 20;
    let b = 0;
    y.member9430 = function (F) {
        b = F;
    };
    let z = 0;
    y.member9431 = function (F) {
        z = F;
    };
    let h = 0;
    y.member9432 = function (F) {
        h = F;
    };
    let C = 0;
    y.member9433 = function (F) {
        C = F;
    };
    let m = -1;
    y.member9435 = function (F) {
        m = F;
    };
    let o = null;
    let D = -1;
    y.member9434 = function (F) {
        D = F;
    };
    let j = null;
    let c = -1;
    y.member9437 = function (F) {
        c = F;
    };
    let u = null;
    let s = -1;
    y.member9436 = function (F) {
        s = F;
    };
    let B = null;
    let d = -1;
    y.member9438 = function (F) {
        d = F;
    };
    let g = null;
    let e = 0;
    y.member9439 = function (F) {
        e = F;
    };
    let v = 0;
    y.member9440 = function (F) {
        v = F;
    };
    y.member9680 = function () {
        return r + y.member9672();
    };
    y.member9679(26);
    const i = y.member9681;
    y.member9681 = function () {
        i();
        y.member9673(y.member3569().member3570() + 1);
        y.member9675(y.member3569().member3574());
        y.member9677(20 + y.member9672());
        n.member9698();
    };
    const E = function (G) {
        const spriteFromGroupID = HardCodedSprites.getSpriteFromGroupID(G, false);
        if (spriteFromGroupID === null) {
            return null;
        } else {
            return spriteFromGroupID[0];
        }
    };
    const t = function (O, L, H, Q, I, P) {
        let R = 255 - z;
        if (R < 0) {
            R = 0;
        }
        const K = R | (b << 8);
        const N = I.member3569();
        if (j === null) {
            j = E(D);
        }
        if (o === null) {
            o = E(m);
        }
        if (j === null || o === null) {
            x.member3767(O, L, H, r, K, R === 255);
        } else {
            const M = (H - o.width * 2) / j.width;
            let G = j.member3577.member1539();
            let F = G.member1285(j.member3577.member1494());
            for (let J = 0; J < M; J++) {
                x.member3594(
                    O + o.width + J * j.width,
                    L,
                    j.width,
                    j.height,
                    4294967295,
                    F.member493,
                    F.member494,
                    F.member495,
                    F.member496,
                    G.member1277(),
                    false
                );
            }
            G = o.member3577.member1539();
            F = G.member1285(o.member3577.member1494());
            x.member3594(O, L, o.width, o.height, 4294967295, F.member493, F.member494, F.member495, F.member496, G.member1277(), false);
            x.member3594(
                O + H - o.width,
                L,
                o.width,
                o.height,
                4294967295,
                F.member495,
                F.member494,
                F.member493,
                F.member496,
                G.member1277(),
                false
            );
        }
        FontRenderer.member3572(P, O + 3, L + 4, I, undefined, TextAlignment.member3565, (e << 8) | 255);
        x.member3767(O, L + r, H, Q - r, K, R === 255);
    };
    const k = function (M, K, I, N) {
        if (B === null) {
            B = E(s);
        }
        if (u === null) {
            u = E(c);
        }
        if (g === null) {
            g = E(d);
        }
        if (B !== null && u !== null && g !== null) {
            const L = (I - g.width * 2) / B.width;
            let H = B.member3577.member1539();
            let G = H.member1285(B.member3577.member1494());
            for (var J = 0; J < L; J++) {
                x.member3594(
                    M + g.width + J * B.width,
                    K + N - B.height,
                    B.width,
                    B.height,
                    4294967295,
                    G.member493,
                    G.member494,
                    G.member495,
                    G.member496,
                    H.member1277(),
                    false
                );
            }
            const F = (N - r - g.height) / u.height;
            H = u.member3577.member1539();
            G = H.member1285(u.member3577.member1494());
            for (var J = 0; J < F; J++) {
                x.member3594(
                    M,
                    K + r + J * u.height,
                    u.width,
                    u.height,
                    4294967295,
                    G.member493,
                    G.member494,
                    G.member495,
                    G.member496,
                    H.member1277(),
                    false
                );
                x.member3594(
                    M + I - u.width,
                    K + r + J * u.height,
                    u.width,
                    u.height,
                    4294967295,
                    G.member495,
                    G.member494,
                    G.member493,
                    G.member496,
                    H.member1277(),
                    false
                );
            }
            H = g.member3577.member1539();
            G = H.member1285(g.member3577.member1494());
            x.member3594(
                M,
                K + N - g.height,
                g.width,
                g.height,
                4294967295,
                G.member493,
                G.member494,
                G.member495,
                G.member496,
                H.member1277(),
                false
            );
            x.member3594(
                M + I - g.width,
                K + N - g.height,
                g.width,
                g.height,
                4294967295,
                G.member495,
                G.member494,
                G.member493,
                G.member496,
                H.member1277(),
                false
            );
        }
    };
    y.member9689 = function (H, G, F, S, Q, M, K, V, U, N, O, aa, I, ad) {
        const R = y.member3610();
        if (R === null) {
            return;
        }
        const P = R.member3569();
        t(H, G, F, S, R, n.member6829);
        let L = 255 - C;
        if (L < 0) {
            L = 0;
        }
        const Y = L | (h << 8);
        const Z = Mouse.member3529();
        if (!K) {
            if (Z.x > H && Z.x < H + F) {
                var J = n.member9699(Z, M, G);
                if (J != -1 && Q[J].member9683()) {
                    var T = G + y.member9680() + (M - 1 - J) * y.member9671();
                    x.member3767(H, T, F, y.member9671(), Y, L === 255);
                }
            }
        } else {
            if (Z.x > H && Z.x < H + F) {
                var J = n.member9699(Z, ad, G);
                var T = G + y.member9680() + (ad - 1 - J) * y.member9671();
                if (J !== -1) {
                    x.member3767(H, T, F, y.member9671(), Y, L === 255);
                }
            }
            if (aa !== undefined) {
                t(V, U, N, O, R, aa.member9691());
                if (Z.x > V && Z.x < V + N) {
                    var J = n.member9699(Z, aa.member9696(), U);
                    var T = U + y.member9680() + (aa.member9696() - 1 - J) * y.member9671();
                    if (J !== -1) {
                        x.member3767(V, T, N, y.member9671(), Y, L === 255);
                    }
                }
            }
        }
        k(H, G, F, S);
        if (!K) {
            for (let ac = 0; ac < M; ac++) {
                var T = G + y.member9680() + (M - 1 - ac) * y.member9671();
                y.member9682(Z, H, G, F, S - 3, T, Q[ac], (e << 8) | 255, (v << 8) | 255);
            }
        } else {
            let ab = 0;
            for (let W = I.getFirst(); W !== null; W = I.getNext()) {
                var T = G + y.member9680() + ab++ * y.member9671();
                if (W.member9696() === 1) {
                    y.member9682(Z, H, G, F, S - 3, T, W.member9694.getFirst(), (e << 8) | 255, (v << 8) | 255);
                } else {
                    y.member9690(Z, H, G, F, S - 3, T, W, (e << 8) | 255, (v << 8) | 255);
                }
            }
            if (aa !== undefined) {
                k(V, U, N, O);
                ab = 0;
                for (let X = aa.member9694.getFirst(); X !== null; X = aa.member9694.getNext()) {
                    var T = U + y.member9680() + ab++ * y.member9671();
                    y.member9682(Z, V, U, N, O - 3, T, X, (e << 8) | 255, (v << 8) | 255);
                }
            }
        }
    };
    return y;
}
