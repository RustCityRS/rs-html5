// 858 bootstrap.bmv (module 443)
export function Isaac(options) {
    const r = {} as { next: () => any; peek: () => any };
    const t = 8;
    const z = 1 << t;
    const d = (z - 1) << 2;
    let remaining = 0;
    let results = null;
    let mm = null;
    let aa = 0;
    let bb = 0;
    let cc = 0;
    r.next = function () {
        if (remaining === 0) {
            generate();
            remaining = z;
        }
        return results[--remaining];
    };
    const h = r.next;
    r.peek = function () {
        if (remaining === 0) {
            generate();
            remaining = z;
        }
        return results[remaining - 1];
    };
    const g = r.peek;
    var generate = function () {
        let c, b, e;
        bb = (bb + ++cc) | 0;
        for (c = 0; c < z; ++c) {
            b = mm[c];
            if ((c & 2) === 0) {
                if ((c & 1) === 0) {
                    aa ^= aa << 13;
                } else {
                    aa ^= aa >>> 6;
                }
            } else if ((c & 1) === 0) {
                aa ^= aa << 2;
            } else {
                aa ^= aa >>> 16;
            }
            aa = (aa + mm[(c + z / 2) & (z - 1)]) | 0;
            mm[c] = e = (mm[(b & d) >> 2] + aa + bb) | 0;
            results[c] = bb = (mm[((e >> t) & d) >> 2] + b) | 0;
        }
    };
    if (options.key !== undefined) {
        mm = new Array(z);
        results = new Array(z);
        for (var E: any = 0; E < z; E++) {
            mm[E] = 0;
            results[E] = 0;
        }
        for (var E: any = 0; E < options.key.length; E++) {
            results[E] = options.key[E];
        }
        var E: any;
        var C, A, y, o, x, v, i, u;
        C = A = y = o = x = v = i = u = 2654435769 | 0;
        for (E = 0; E < 4; ++E) {
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
        }
        for (E = 0; E < z; E += 8) {
            C = (C + results[E]) | 0;
            A = (A + results[E + 1]) | 0;
            y = (y + results[E + 2]) | 0;
            o = (o + results[E + 3]) | 0;
            x = (x + results[E + 4]) | 0;
            v = (v + results[E + 5]) | 0;
            i = (i + results[E + 6]) | 0;
            u = (u + results[E + 7]) | 0;
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
            mm[E] = C;
            mm[E + 1] = A;
            mm[E + 2] = y;
            mm[E + 3] = o;
            mm[E + 4] = x;
            mm[E + 5] = v;
            mm[E + 6] = i;
            mm[E + 7] = u;
        }
        for (E = 0; E < z; E += 8) {
            C = (C + mm[E]) | 0;
            A = (A + mm[E + 1]) | 0;
            y = (y + mm[E + 2]) | 0;
            o = (o + mm[E + 3]) | 0;
            x = (x + mm[E + 4]) | 0;
            v = (v + mm[E + 5]) | 0;
            i = (i + mm[E + 6]) | 0;
            u = (u + mm[E + 7]) | 0;
            C ^= A << 11;
            o = (o + C) | 0;
            A = (A + y) | 0;
            A ^= y >>> 2;
            x = (x + A) | 0;
            y = (y + o) | 0;
            y ^= o << 8;
            v = (v + y) | 0;
            o = (o + x) | 0;
            o ^= x >>> 16;
            i = (i + o) | 0;
            x = (x + v) | 0;
            x ^= v << 10;
            u = (u + x) | 0;
            v = (v + i) | 0;
            v ^= i >>> 4;
            C = (C + v) | 0;
            i = (i + u) | 0;
            i ^= u << 8;
            A = (A + i) | 0;
            u = (u + C) | 0;
            u ^= C >>> 9;
            y = (y + u) | 0;
            C = (C + A) | 0;
            mm[E] = C;
            mm[E + 1] = A;
            mm[E + 2] = y;
            mm[E + 3] = o;
            mm[E + 4] = x;
            mm[E + 5] = v;
            mm[E + 6] = i;
            mm[E + 7] = u;
        }
        generate();
        remaining = z;
    } else {
        throw new Error('1283 ');
    }
    options = undefined;
    return r;
}
