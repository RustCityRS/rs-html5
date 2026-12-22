// 858 bootstrap.nj (module 584)
import { ColourUtils } from '../../../math/colour/ColourUtils';
export class ColourChooser {
    static member8972() {
        return a;
    }
    static member8973(o, m, k, h) {
        const q = c;
        const s = b;
        for (let r = a - 1; r >= 0; r--) {
            const j = (r << 10) + (q << 7) + s;
            const i = ColourUtils.member1442(j);
            const n = (i << 8) + 255;
            h.member3767(o, m + (((a - 1 - r) * k.getCurrentHeight()) >> 6), k.getCurrentWidth(), (k.getCurrentHeight() >> 6) + 1, n, true);
        }
    }
    static member8974(q, n, m, k, h) {
        for (let r = g - 1; r >= 0; r--) {
            for (let s = e - 1; s >= 0; s--) {
                const j = ((k & (a - 1)) << 10) + (r << 7) + s;
                const i = ColourUtils.member1442(j);
                const o = (i << 8) + 255;
                h.member3767(
                    q + ((s * m.getCurrentWidth()) >> 7),
                    n + (((g - 1 - r) * m.getCurrentHeight()) >> 3),
                    (m.getCurrentWidth() >> 7) + 1,
                    (m.getCurrentHeight() >> 3) + 1,
                    o,
                    true
                );
            }
        }
    }
}
var c = 7;
var b = 127;
var a = 64;
var g = 8;
var e = 128;
