// 858 bootstrap.bqf (module 551)
import type { SpriteAtlasReference } from '../materials/sprites/SpriteAtlasReference';
import type { FontMetrics } from './FontMetrics';
import type { Texture2D } from '../../../hal/render/textures/Texture2D';
import { RGBAImage } from '../../../image/RGBAImage';

const a = 4294967295;
interface GlyphInsets {
    top: number;
    bottom: number;
    left: number;
    right: number;
}
interface Glyph {
    getWidth(): number;
    getHeight(): number;
    getRGBA(): ArrayBuffer;
    member595(): GlyphInsets;
}
interface GlyphUV {
    member493: number;
    member494: number;
    member495: number;
    member496: number;
}

export class BitmapFont {
    private readonly q: number;
    private readonly s: boolean;
    private readonly e: Record<number, SpriteAtlasReference> | undefined;
    private readonly E: Record<number, Texture2D> = {};
    private readonly F: number = -1;
    private readonly D: number;
    private readonly C: FontMetrics | null;
    private readonly r: GlyphUV[][] | null;
    private readonly i: GlyphInsets[] | null;
    private readonly d: Uint32Array<ArrayBuffer> | undefined;

    constructor(options: { member9185: number; member8735: number; member8736: Glyph[]; member8737: FontMetrics; member8738: boolean }) {
        let t: Glyph;
        this.D = options.member8735;
        this.C = options.member8737;
        this.s = options.member8738;
        this.q = this.D * this.D;
        for (let c = 0; c < this.q; c++) {
            t = options.member8736[c];
            if (t.getWidth() > this.F) {
                this.F = t.getWidth();
            }
            if (t.getHeight() > this.F) {
                this.F = t.getHeight();
            }
        }
        const G = this.F * this.D;
        this.d = new Uint32Array(G * G);
        this.r = [];
        this.i = new Array(this.q);
        for (let c = 0; c < this.q; c++) {
            t = options.member8736[c];
            const A = new Uint32Array(t.getRGBA());
            const width = t.getWidth();
            const height = t.getHeight();
            const B = (c % this.D) * this.F;
            const z = Math.floor(c / this.D) * this.F;
            for (let o = 0; o < width; o++) {
                for (let n = 0; n < height; n++) {
                    const u = A[n * width + o];
                    this.d[(z + n) * G + B + o] = u;
                }
            }
            const h = t.member595();
            this.i[c] = {
                top: h.top,
                bottom: h.bottom,
                left: h.left,
                right: h.right
            };
        }
        this.e = {};
        this.e[a] = RGBAImage.member1495(this.d.buffer, G, G, 0);
        this.j(a);
        if (!this.s) {
            this.d = undefined;
        }
    }

    member3593(x: number) {
        if (!this.s) {
            x = a;
        }
        this.j(x);
        if (this.E[x] === undefined) {
            return null;
        } else {
            return this.E[x];
        }
    }

    member3592() {
        return this.F;
    }

    member3569() {
        return this.C;
    }

    member3596(y: number, x: number) {
        if (!this.s) {
            y = a;
        }
        return this.r[y][x];
    }

    member3597(x: number) {
        return this.i[x];
    }

    private j(Q: number) {
        if (!this.s) {
            Q = a;
        }
        if (this.e[Q] === undefined) {
            const L = this.F * this.D;
            const M = new Uint8Array(L * L * 4);
            const H = new Uint8Array(this.d.buffer);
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
            this.e[Q] = RGBAImage.member1495(M.buffer, L, L, 0);
        }
        if (this.e[Q].member1541(true)) {
            const y = this.e[Q].member1539();
            this.E[Q] = y.getTexture2D();
            const x = y.member1285(this.e[Q].member1494());
            const T = x.member493;
            const S = x.member494;
            const K = x.member495 - T;
            const I = x.member496 - S;
            this.r[Q] = new Array(this.q);
            for (let O = 0; O < this.q; O++) {
                this.r[Q][O] = {
                    member493: T + K * ((O % this.D) / this.D),
                    member494: S + I * (Math.floor((this.q - O - 1) / this.D) / this.D),
                    member495: T + K * ((O % this.D) / this.D + 1 / this.D),
                    member496: S + I * (Math.floor((this.q - O - 1) / this.D) / this.D + 1 / this.D)
                };
            }
        }
    }
}
