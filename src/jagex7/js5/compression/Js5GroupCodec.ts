// 858 h.gcc, bootstrap.ew (module 206)
import { Packet } from '../../bytepacking/Packet';

const b = 1;

export class Js5GroupCodec {
    static member2620(r: Packet, e: number, g: number, o: number) {
        let k: number;
        let i: number;

        r.setPos(g - 1);
        const m = r.g1();
        const d = g - 1 - o * m * 4;
        r.setPos(d);
        const s = new Array<number>(o);
        let v: number;
        for (k = 0; k < m; k++) {
            v = 0;
            for (i = 0; i < o; i++) {
                v += r.g4s();
                if (s[i] === undefined) {
                    s[i] = v;
                } else {
                    s[i] += v;
                }
            }
        }
        let q = 1;
        q += 4 * o;
        q += 4;
        let t = q;
        for (k = 0; k < o; k++) {
            t += s[k];
        }
        const u = new Packet(t);
        const c = new Int32Array(o);
        u.p1(b);
        let n = q;
        for (k = 0; k < o; k++) {
            c[k] = n;
            u.p4(n);
            n += s[k];
        }
        u.p4(n);
        r.setPos(d);
        let h = e;
        for (k = 0; k < m; k++) {
            v = 0;
            for (i = 0; i < o; i++) {
                v += r.g4s();
                u.setPos(c[i]);
                u.pArrayBuffer(r.getData(), h, v);
                c[i] += v;
                h += v;
            }
        }
        return u.getData();
    }

    static member2621(g: Packet, k: number) {
        const j = g.getPos();
        const e = g.g1();
        if (e > b) {
            throw new Error('1282 ' + e);
        }
        g.setPos(j + 1 + 4 * k);
        const i = g.g4();
        const d = g.g4();
        const h = d - i;
        const c = new ArrayBuffer(h);
        g.setPos(j + i);
        g.gArrayBuffer(c, 0, h);
        return c;
    }
}
