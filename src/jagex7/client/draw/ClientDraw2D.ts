// 858 bootstrap.brg (module 520)
import { FontRenderer } from '../../graphics/runetek7/fonts/FontRenderer';
export class ClientDraw2D {
    static init(d) {
        b = d;
        a = b.rt7Core.member3611;
    }
    static member3767(e, j, h, d, i, g) {
        b.rt7Core.member3611.member3767(e, b.rt7Core.getCanvasHeight() - j - d, h, d, i, g);
    }
    static member3594(j, h, d, o, i, q, n, m, g, e, k) {
        b.rt7Core.member3611.member3594(j, b.rt7Core.getCanvasHeight() - h - o, d, o, i, q, n, m, g, e, k);
    }
    static member3771(e, k, i, d, g, j, h) {
        b.rt7Core.member3611.member3771(e, b.rt7Core.getCanvasHeight() - k - d, i, d, g, j, h);
    }
    static member3772(d, j, h, e, i, g) {
        b.rt7Core.member3611.member3772(d, b.rt7Core.getCanvasHeight() - j - h, h, e, i, g);
    }
    static member3595(d, j, h, e, i, g) {
        b.rt7Core.member3611.member3595(d, b.rt7Core.getCanvasHeight() - j, h, e, i, g);
    }
    static member3572(g, m, i, e, n, h, k, d, q, o) {
        const j = e.member3569();
        FontRenderer.member3572(g, m, b.rt7Core.getCanvasHeight() - i, e, n, h, k, d, q, o);
    }
}
var b;
let a;
