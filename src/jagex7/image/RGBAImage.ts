// 858 f.ekj, g.fra, bootstrap.bup (module 148)
import { Js5Archive } from '../game/runetek5/config/Js5Archive';
import { Js5FetchPriority } from '../constants/Js5FetchPriority';
import { Priority } from '../constants/Priority';
import { RAWDecoder } from './RAWDecoder';
import { SpriteAtlasManager } from '../graphics/runetek7/materials/sprites/SpriteAtlasManager';
export class RGBAImage {
    static member1485() {
        return j.length;
    }
    static member1486() {
        return z;
    }
    static member1487(E) {
        z = E;
    }
    static member1488() {
        return t;
    }
    static member1489(E) {
        t = E;
    }
    static init(client) {
        rt7Core = client.rt7Core;
        b = client.textureManager;
        js5ResourceProvider = client.js5ResourceProvider;
        D = client.member1490;
    }
    static member1491(F) {
        let E = A(F);
        if (E === null) {
            E = o(F);
        }
        const G = D(E, F);
        if (E === null) {
            i(F, G);
        }
        return G;
    }
    static member1493(G) {
        const H = G.member1494();
        const F = n.indexOf(G);
        n.splice(F, 1);
        for (let E = 0; E < k.length; E++) {
            if (k[E].member1280 === H) {
                if (--k[E].member1492 === 0) {
                    k.splice(E, 1);
                }
                return;
            }
        }
    }
    static member1495(J, width, height, H) {
        const K = {
            width: width,
            height: height,
            rgba: J,
            member1295: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },
            member1294: H
        };
        const G = -++r;
        const F = h(K, G);
        return D(F, G);
    }
    static getTextureAtlas(E) {
        return j[E];
    }
    static member1498(E) {
        return j[E].member1297();
    }
    static mainLogic() {
        const F = Date.now();
        for (let E = 0; E < j.length; E++) {
            j[E].mainLogic(F);
        }
        if (F - C > q) {
            C = F;
            v();
        }
    }
    static mainDraw() {
        g(js5ResourceProvider);
    }
    static member1499() {
        C = Date.now();
        v();
    }
    static member1500(E) {
        d.push(E);
    }
    static member1501(E) {
        e.push(E);
    }
}
const a = 1;
var q = 300000;
var C = Date.now();
let rt7Core;
let b;
var js5ResourceProvider;
var D;
let x = 0;
var j = new Array(0);
var k = new Array(0);
var n = new Array(0);
var r = 0;
var d = new Array(0);
var e = new Array(0);
var z = false;
var t = false;
var i = function (G, F) {
    n.push(F);
    for (let E = 0; E < k.length; E++) {
        if (k[E].member1280 === G) {
            k[E].member1492++;
            return;
        }
    }
    k.push({
        member1280: G,
        member1492: 1
    });
};
var A = function (F) {
    for (let E = 0; E < j.length; E++) {
        if (j[E].member1283(F)) {
            return j[E];
        }
    }
    return null;
};
const padImage = function (L, I) {
    const S = new Uint32Array(L.rgba);
    const T = L.member1294;
    const width = L.width;
    const height = L.height;
    const P = width + T + T;
    const K = height + T + T;
    const X = width * height;
    const J = P * K;
    L.rgba = new ArrayBuffer(J * 4);
    const O = new Uint32Array(L.rgba);
    L.width = P;
    L.height = K;
    for (var W: any = P * T + T, E = 0; E < X; W += P, E += width) {
        for (var U = 0; U < width; U++) {
            O[W + U] = S[E + U];
        }
    }
    if (I) {
        return;
    }
    for (var W: any = 0; W < T; W++) {
        for (U = 0; U < width; U++) {
            O[T + P * W + U] = S[U];
            O[T + (T + height + W) * P + U] = S[(height - 1) * width + U];
        }
        for (U = 0; U < height; U++) {
            O[(T + U) * P + W] = S[U * width];
            O[T + width + (T + U) * P + W] = S[(U + 1) * width - 1];
        }
    }
    const H = S[0];
    const F = S[width - 1];
    const G = S[width * (height - 1)];
    const R = S[width * height - 1];
    for (let M = 0; M < T; M++) {
        for (let N = 0; N < T; N++) {
            O[M * P + N] = H;
            O[(M + 1) * P - T + N] = F;
            O[P * (K - M - 1) + N] = G;
            O[P * (K - M) - T + N] = R;
        }
    }
};
const addOutline = function (K, E) {
    padImage(K, 1);
    let H = 0;
    const N = new Uint8Array(K.rgba);
    const I = new Uint8Array(N);
    let P;
    const G = E >>> 24;
    const O = (E >>> 16) & 255;
    const J = (E >>> 8) & 255;
    const M = E & 255;
    for (let F = 0; F < K.height; F++) {
        for (let L = 0; L < K.width; L++) {
            P = false;
            if (I[H + 3] === 0) {
                if (L > 0 && I[H - 1] !== 0) {
                    P = true;
                } else if (F > 0 && I[H - K.width * 4 + 3] !== 0) {
                    P = true;
                } else if (L < K.width - 1 && I[H + 7] !== 0) {
                    P = true;
                } else if (F < K.height - 1 && I[H + K.width * 4 + 3] !== 0) {
                    P = true;
                }
            }
            if (P) {
                N[H++] = G;
                N[H++] = O;
                N[H++] = J;
                N[H++] = M;
            } else {
                H += 4;
            }
        }
    }
};
const B = function (I, E) {
    padImage(I, 1);
    const L = new Uint8Array(I.rgba);
    const G = (E >>> 16) & 255;
    const N = (E >>> 8) & 255;
    const J = E & 255;
    const M = 255;
    let H;
    for (let F = I.height - 1; F > 0; F--) {
        for (let K = I.width - 1; K > 0; K--) {
            H = (K + F * I.width) * 4;
            if (L[H + 3] === 0 && L[H - 4 - 4 * I.width + 3] !== 0) {
                L[H] = G;
                L[H + 1] = N;
                L[H + 2] = J;
                L[H + 3] = M;
            }
        }
    }
};
var o = function (E) {
    const G = E & 65535;
    const file = js5ResourceProvider.getFile(Js5Archive.JS5_SPRITES, G, 0, Js5FetchPriority.member841, Priority.HIGH);
    if (file === null) {
        return null;
    }
    const H = RAWDecoder.loadSprite(file);
    const J = {
        width: H.getWidth(),
        height: H.getHeight(),
        rgba: H.getRGBA(),
        member1295: H.member595(),
        member1294: a
    };
    padImage(J, false);
    const F = (E >> 17) & 3;
    if (F > 0) {
        addOutline(J, 255);
        if (F === 2) {
            addOutline(J, 4294967295);
        }
    }
    const K = Math.floor(E / Math.pow(2, 19));
    if (K > 0) {
        B(J, K);
    }
    return h(J, E);
};
var h = function (I, H) {
    let G = null;
    let E;
    for (var F = 0; F < j.length && G === null; F++) {
        E = j[F];
        G = E.member1284(I.width, I.height);
    }
    if (G === null) {
        var F = x++;
        E = SpriteAtlasManager({
            rt7Core: rt7Core,
            textureManager: b,
            id: F
        });
        j.push(E);
        G = E.member1284(I.width, I.height);
        if (G === null) {
            throw new Error('893 ' + I.width + '893 ' + I.height + '893 ');
        }
    }
    E.member1289(G, H, I);
    return E;
};
var g = function (I) {
    for (let E = 0; E < k.length; E++) {
        const H = k[E].member1280;
        let F = A(H);
        if (F === null) {
            F = o(H);
        }
        if (F !== null) {
            for (let G = 0; G < n.length; G++) {
                if (n[G].member1494() === H) {
                    n[G].member1496(F);
                    n.splice(G, 1);
                    G--;
                }
            }
            k.splice(E, 1);
            E--;
        }
    }
};
var v = function () {
    const H = true;
    for (var Y = 0; Y < e.length; Y++) {
        if (e[Y]() === false) {
            return;
        }
    }
    for (var Y = 0; Y < d.length; Y++) {
        d[Y]();
    }
    const I = j;
    const R = new Array(0);
    const G = new Array(0);
    for (var Y = 0; Y < I.length; Y++) {
        const E = I[Y].member1286();
        const P = I[Y].member1277();
        const L = rt7Core.createTexture(P.getWidth(), P.getHeight(), false, false, false);
        L.incRefCount();
        rt7Core.bindOnscreenFramebuffer(L);
        L.setColorRenderbufferTexture(I[Y].member1277());
        rt7Core.bindOnscreenFramebuffer(null);
        rt7Core.gl.bindFramebuffer(rt7Core.gl.FRAMEBUFFER, L.getFramebufferID());
        rt7Core.gl.framebufferTexture2D(
            rt7Core.gl.FRAMEBUFFER,
            rt7Core.gl.COLOR_ATTACHMENT0,
            rt7Core.gl.TEXTURE_2D,
            I[Y].member1277().getTextureId(),
            0
        );
        rt7Core.setViewport(0, 0, P.getWidth(), P.getHeight());
        var S = new Uint8Array(P.getWidth() * P.getHeight() * 4);
        rt7Core.gl.readPixels(0, 0, P.getWidth(), P.getHeight(), rt7Core.gl.RGBA, rt7Core.gl.UNSIGNED_BYTE, S);
        rt7Core.gl.bindFramebuffer(rt7Core.gl.FRAMEBUFFER, null);
        R.push({
            rgba: S,
            width: P.getWidth(),
            height: P.getHeight()
        });
        L.decRefCount();
        for (var U = 0; U < E.length; U++) {
            E[U].member1503 = Y;
            G.push(E[U]);
        }
    }
    G.sort(function (aa, Z) {
        return Math.max(Z.member1287.member1292, Z.member1287.member1293) - Math.max(aa.member1287.member1292, aa.member1287.member1293);
    });
    j = new Array(0);
    x = 0;
    for (var Y = 0; Y < G.length; Y++) {
        const W = G[Y].member1280;
        const F = G[Y].member1503;
        const M = G[Y].member1287;
        const X = R[F].rgba;
        const width = R[F].width;
        var S = new Uint8Array(M.member1292 * M.member1293 * 4);
        let V = 0;
        for (let K = M.member1291 + M.member1293 - 1; K >= M.member1291; K--) {
            for (let O = M.member1290; O < M.member1290 + M.member1292; O++) {
                const Q = (K * width + O) * 4;
                S[V++] = X[Q];
                S[V++] = X[Q + 1];
                S[V++] = X[Q + 2];
                S[V++] = X[Q + 3];
            }
        }
        const J = {
            width: M.member1292,
            height: M.member1293,
            rgba: S.buffer,
            member1295: M.member1295,
            member1294: M.member1294
        };
        const N = h(J, W);
        if (G[Y].member1288 !== undefined) {
            for (var U = 0; U < G[Y].member1288.length; U++) {
                G[Y].member1288[U].member1496(N, true);
            }
        }
    }
};
