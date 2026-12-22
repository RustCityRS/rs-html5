// 858 bootstrap.ri (module 288)
import { Js5Archive } from '../config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';
export class MessageBox {
    declare static member3601: any;
    declare static member3602: any;
    declare static member3603: any;
    declare static member3604: any;
    declare static member3605: any;
    declare static init: typeof B;
    declare static member3614: typeof z;
    static member3606(J, K) {
        if (n !== undefined && J.priority > n.priority) {
            return;
        }
        n = J;
        m = K;
    }
    static member3607(J) {
        if (n === J) {
            n = undefined;
            m = undefined;
        }
    }
    static member3608() {
        return m;
    }
    static member3609(Q, T, O, M, L, J, K, S, P, N, R) {
        D = Q;
        G = T;
        I = O;
        g = M;
        r = L;
        c = J;
        q = K;
        C = S;
        H = P;
        j = null;
        F = null;
        o = null;
        i = N;
        b = R;
        A();
        k = true;
    }
    static mainDraw() {
        if (!k || m === undefined || !A()) {
            return;
        }
        const P = 250;
        const O = s.member3569();
        let N = FontRenderer.member3584(m, P, s, null);
        let L = FontRenderer.member3583(m, P, O.member3573(), s, null);
        const width = F.getWidth();
        const M = width + 4;
        N += M * 2;
        L += M * 2;
        if (N < r) {
            N = r;
        }
        if (L < c) {
            L = c;
        }
        let J = I;
        let Q = g;
        if (D === d) {
            J += renderer.getCanvasWidth() - N;
        } else if (D === a) {
            J += (renderer.getCanvasWidth() - N) / 2;
        }
        if (G === d) {
            Q = renderer.getCanvasHeight() - Q - L;
        } else if (G === a) {
            Q += (renderer.getCanvasHeight() + L) / 2;
        }
        renderer.pushViewportClipping();
        renderer.setClipping(J, Q, J + N - F.getWidth(), Q + L - F.getWidth());
        z(J, Q, N, L);
        FontRenderer.member3575(
            m,
            J + M,
            Q + M,
            s,
            N - M * 2,
            L - M * 2,
            TextAlignment.member3566,
            TextAlignment.member3566,
            O.member3573(),
            -1,
            (i << 8) | 255,
            255,
            null,
            null
        );
        renderer.member3611.member1630();
        renderer.popViewportClipping();
    }
}
MessageBox.member3601 = {
    priority: 10
};
MessageBox.member3602 = {
    priority: 15
};
MessageBox.member3603 = {
    priority: 20
};
MessageBox.member3604 = {
    priority: 30
};
MessageBox.member3605 = {
    priority: 4
};
var renderer;
let v;
let E;
const e = 0;
var a = 1;
var d = 2;
var D;
var G;
var I;
var g;
var r;
var c;
let q;
let C;
let H;
let b;
let j;
let texture2D;
var F;
let u;
let o;
let h;
var s;
var i;
var k = false;
var n = undefined,
    m = undefined;
const B = function (J, L, K) {
    renderer = J;
    v = L;
    E = K;
};
MessageBox.init = B;
var A = function () {
    let K = true;
    let file;
    if (j === undefined || j === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, q, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file !== null && file !== undefined) {
            j = RAWDecoder.loadSprite(file);
            texture2D = new Texture2D(renderer, j.getWidth(), j.getHeight(), j.getRGBA(), false);
            texture2D.uploadState();
        } else {
            K = false;
        }
    }
    if (F === undefined || F === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, C, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file !== null && file !== undefined) {
            F = RAWDecoder.loadSprite(file);
            u = new Texture2D(renderer, F.getWidth(), F.getHeight(), F.getRGBA(), false);
            u.uploadState();
        } else {
            K = false;
        }
    }
    if (o === undefined || o === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, H, 0, Js5FetchPriority.member840, Priority.HIGH);
        if (file !== null && file !== undefined) {
            o = RAWDecoder.loadSprite(file);
            h = new Texture2D(renderer, o.getWidth(), o.getHeight(), o.getRGBA(), false);
            h.uploadState();
        } else {
            K = false;
        }
    }
    if (s === undefined || s === null) {
        s = E.member3610(b);
        if (s === null) {
            K = false;
        }
    }
    return K;
};
var z = function (L, N, M, K) {
    const width = F.getWidth();
    renderer.member3611.member3612(L + width, N + width, L + M - width * 2, N + K - width * 2, 4294967295, 0, 0, 1, 1, h, false);
    renderer.member3611.member3598(L, N, L + j.getWidth(), N + j.getHeight(), 4294967295, 0, 0, 1, 1, texture2D, false);
    renderer.member3611.member3598(L + M - j.getWidth(), N, L + M, N + j.getHeight(), 4294967295, 1, 0, 0, 1, texture2D, false);
    renderer.member3611.member3598(L, N + K - j.getHeight(), L + j.getWidth(), N + K, 4294967295, 0, 1, 1, 0, texture2D, false);
    renderer.member3611.member3598(L + M - j.getWidth(), N + K - j.getHeight(), L + M, N + K, 4294967295, 1, 1, 0, 0, texture2D, false);
    renderer.member3611.member3612(
        L,
        N + j.getHeight(),
        L + width,
        N + j.getHeight() + K - 2 * j.getHeight(),
        4294967295,
        0,
        0,
        1,
        1,
        u,
        false
    );
    renderer.member3611.member3613(
        L + j.getWidth(),
        N,
        L + j.getWidth() + M - 2 * j.getWidth(),
        N + width,
        4294967295,
        0,
        0,
        1,
        1,
        u,
        false,
        Math.PI / 2
    );
    renderer.member3611.member3613(
        L + M - width,
        N + j.getHeight(),
        L + M,
        N + K - j.getHeight(),
        4294967295,
        0,
        0,
        1,
        1,
        u,
        false,
        Math.PI
    );
    renderer.member3611.member3613(
        L + j.getWidth(),
        N + K - width,
        L + j.getWidth() + M - 2 * j.getWidth(),
        N + K,
        4294967295,
        0,
        0,
        1,
        1,
        u,
        false,
        (3 * Math.PI) / 2
    );
};
MessageBox.member3614 = z;
