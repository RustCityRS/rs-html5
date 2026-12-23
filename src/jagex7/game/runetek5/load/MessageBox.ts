// 858 bootstrap.ri (module 288)
import type { Packet } from '../../../bytepacking/Packet';
import type { SpriteData } from '../../../image/SpriteData';
import type { PalettedSpriteData } from '../../../image/PalettedSpriteData';
import type { RT7Core } from '../../../graphics/runetek7/RT7Core';
import type { Js5ResourceProvider } from '../../../js5/Js5ResourceProvider';
import type { FontProvider } from '../../../client/draw/FontProvider';
import type { BitmapFont } from '../../../graphics/runetek7/fonts/BitmapFont';
import { Js5Archive } from '../config/Js5Archive';
import { Js5FetchPriority } from '../../../constants/Js5FetchPriority';
import { Priority } from '../../../constants/Priority';
import { RAWDecoder } from '../../../image/RAWDecoder';
import { Texture2D } from '../../../hal/render/textures/Texture2D';
import { FontRenderer } from '../../../graphics/runetek7/fonts/FontRenderer';
import { TextAlignment } from '../../../graphics/runetek7/fonts/TextAlignment';

export class MessageBox {
    static readonly member3601 = {
        priority: 10
    };
    static readonly member3602 = {
        priority: 15
    };
    static readonly member3603 = {
        priority: 20
    };
    static readonly member3604 = {
        priority: 30
    };
    static readonly member3605 = {
        priority: 4
    };

    static init(J: typeof RT7Core, L: typeof Js5ResourceProvider, K: typeof FontProvider) {
        renderer = J;
        v = L;
        E = K;
    }

    static member3614(L: number, N: number, M: number, K: number) {
        const width = F.getWidth();
        renderer.guiManager.member3612(L + width, N + width, L + M - width * 2, N + K - width * 2, 4294967295, 0, 0, 1, 1, h, false);
        renderer.guiManager.member3598(L, N, L + j.getWidth(), N + j.getHeight(), 4294967295, 0, 0, 1, 1, texture2D, false);
        renderer.guiManager.member3598(L + M - j.getWidth(), N, L + M, N + j.getHeight(), 4294967295, 1, 0, 0, 1, texture2D, false);
        renderer.guiManager.member3598(L, N + K - j.getHeight(), L + j.getWidth(), N + K, 4294967295, 0, 1, 1, 0, texture2D, false);
        renderer.guiManager.member3598(L + M - j.getWidth(), N + K - j.getHeight(), L + M, N + K, 4294967295, 1, 1, 0, 0, texture2D, false);
        renderer.guiManager.member3612(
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
        renderer.guiManager.member3613(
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
        renderer.guiManager.member3613(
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
        renderer.guiManager.member3613(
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
    }

    static member3606(J: { priority: number }, K: string) {
        if (n !== undefined && J.priority > n.priority) {
            return;
        }
        n = J;
        m = K;
    }

    static member3607(J: { priority: number }) {
        if (n === J) {
            n = undefined;
            m = undefined;
        }
    }

    static member3608() {
        return m;
    }

    static member3609(
        Q: number,
        T: number,
        O: number,
        M: number,
        L: number,
        J: number,
        K: number,
        S: number,
        P: number,
        N: number,
        R: number
    ) {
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
        let L = FontRenderer.member3583(m, P, O.getBaseline(), s, null);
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
        MessageBox.member3614(J, Q, N, L);
        FontRenderer.member3575(
            m,
            J + M,
            Q + M,
            s,
            N - M * 2,
            L - M * 2,
            TextAlignment.member3566,
            TextAlignment.member3566,
            O.getBaseline(),
            -1,
            (i << 8) | 255,
            255,
            null,
            null
        );
        renderer.guiManager.member1630();
        renderer.popViewportClipping();
    }
}

let renderer: typeof RT7Core;
let v: typeof Js5ResourceProvider;
let E: typeof FontProvider;

const a = 1;
const d = 2;
let D: number;
let G: number;
let I: number;
let g: number;
let r: number;
let c: number;
let q: number;
let C: number;
let H: number;
let b: number;
let j: SpriteData | PalettedSpriteData | null;
let texture2D: Texture2D;
let F: SpriteData | PalettedSpriteData | null;
let u: Texture2D;
let o: SpriteData | PalettedSpriteData | null;
let h: Texture2D;
let s: BitmapFont;
let i: number;
let k = false;
let n: { priority: number } | undefined;
let m: string | undefined = undefined;

function A() {
    let K = true;
    let file: Packet | undefined | null;
    if (j === undefined || j === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, q, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (file !== null && file !== undefined) {
            j = RAWDecoder.loadSprite(file);
            texture2D = new Texture2D(renderer, j.getWidth(), j.getHeight(), j.getRGBA(), false);
            texture2D.uploadState();
        } else {
            K = false;
        }
    }
    if (F === undefined || F === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, C, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (file !== null && file !== undefined) {
            F = RAWDecoder.loadSprite(file);
            u = new Texture2D(renderer, F.getWidth(), F.getHeight(), F.getRGBA(), false);
            u.uploadState();
        } else {
            K = false;
        }
    }
    if (o === undefined || o === null) {
        file = v.getFile(Js5Archive.JS5_SPRITES, H, 0, Js5FetchPriority.SHARED, Priority.HIGH);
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
}
