// 858 bootstrap.bjf (module 262)
import { AudioNodeType } from './AudioNodeType';
export function AudioBuss() {
    const e = {} as {
        hasResourceAllocator: () => boolean;
        getID: () => number;
        member3252: (s?: any) => void;
        member3255: () => number;
        member3256: () => any;
        init: (s?: any, t?: any, v?: any, u?: any, y?: any, x?: any) => boolean;
        member3257: () => any;
        member3258: () => any;
        member3259: () => any;
        member3260: (v?: any, s?: any, u?: any, t?: any) => void;
        member3264: () => number;
        member3265: () => any;
        member3266: () => any;
        member3262: () => any;
        updateData: () => void;
    };
    let i = false;
    e.hasResourceAllocator = function () {
        return i;
    };
    let g = -1;
    let j = 1;
    e.getID = function () {
        if (!i) {
            return undefined;
        }
        return g;
    };
    let n = 1;
    e.member3252 = function (s) {
        if (o == undefined) {
            r = s;
            k = n;
            q = c.member3253().member3254();
            d = q + 0.1;
        }
    };
    e.member3255 = function () {
        if (!i) {
            return undefined;
        }
        return n;
    };
    let b = -1;
    let m;
    e.member3256 = function () {
        if (!i) {
            return undefined;
        }
        return m;
    };
    var c;
    var o;
    let h;
    let r;
    let k;
    var q;
    let d;
    e.init = function (s, t, v, u, y, x) {
        if (v === undefined || u === undefined) {
            return false;
        }
        g = s;
        m = v;
        o = y;
        c = u;
        i = true;
        j = t;
        h = x;
        r = -1;
        k = -1;
        q = -1;
        d = -1;
        return true;
    };
    e.member3257 = function () {
        return m !== undefined && m.length > 0 ? m[0] : undefined;
    };
    e.member3258 = function () {
        if (!i) {
            return undefined;
        }
        for (let s = 0; s < m.length; s++) {
            if (m[s].member2776() === AudioNodeType.member3241) {
                return m[s];
            }
        }
        return undefined;
    };
    e.member3259 = function () {
        if (!i) {
            return undefined;
        }
        for (let s = 0; s < m.length; s++) {
            if (m[s].member2776() === AudioNodeType.member3245) {
                return m[s];
            }
        }
        return undefined;
    };
    e.member3260 = function (v, s, u, t) {
        let x = e.member3259();
        if (v === true) {
            if (x === undefined) {
                c.member3253().member3261(m, e.member3262());
                x = e.member3259();
            }
            if (x !== undefined) {
                c.member3253().member3263(x, s, u, t);
            }
        } else if (x !== undefined) {
            c.member3253().member3263(x, 22000, 1, 1);
        }
    };
    e.member3264 = function () {
        return j;
    };
    e.member3265 = function () {
        let s = e.member3264();
        let t = e.member3262();
        while (t != undefined) {
            s *= t.member3264();
            t = t.member3262();
        }
        return s;
    };
    e.member3266 = function () {
        let t = e.member3255();
        let s = e.member3262();
        while (s != undefined) {
            t *= s.member3255();
            s = s.member3262();
        }
        return t;
    };
    e.member3262 = function () {
        return h;
    };
    e.updateData = function () {
        if (!i) {
            return;
        }
        if (o !== undefined) {
            var v;
            if (o.member3268() !== undefined) {
                v = o.member3268();
            } else {
                v = o.member3269.value;
            }
            if (o.member3270 !== undefined) {
                v /= o.member3270;
            }
            if (n !== v && r < 0) {
                r = v;
                k = n;
                q = c.member3253().member3254();
                d = q + 0.1;
            }
        }
        if (r >= 0) {
            const x = c.member3253().member3254();
            if (x > d) {
                n = r;
                r = -1;
            } else {
                const s = r - k;
                const t = d - q;
                const u = s / t;
                n = k + u * (x - q);
                if (n == r) {
                    r = -1;
                }
            }
        }
        if (n !== b) {
            c.member3253().member3271(m, n);
            b = n;
        }
    };
    return e;
}
