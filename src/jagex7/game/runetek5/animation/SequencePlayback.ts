// 858 bootstrap.boe (module 369)
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
export function SequencePlayback(s) {
    const i = {} as {
        member4229: () => boolean;
        member1999: () => boolean;
        member4230: () => number;
        member4231: (u?: any) => void;
        member2000: () => boolean;
        member2001: () => any;
        member2003: () => any;
        reset: (v?: any, u?: any) => void;
        member4240: () => void;
        member4241: (u?: any) => void;
        update: (y?: any) => void;
        member2002: () => number;
    };
    let k = null;
    let o = AnimationConstants.member368;
    let d = 0;
    let r = false;
    i.member4229 = function () {
        return r;
    };
    let q = 0;
    let c = 0;
    let t = false;
    i.member1999 = function () {
        return t;
    };
    let n = 0;
    i.member4230 = function () {
        return n;
    };
    i.member4231 = function (u) {
        n = u;
    };
    i.member2000 = function () {
        return n !== 0;
    };
    const g = -1;
    let b = 0;
    let h = 0;
    let m;
    i.member2001 = function () {
        return m;
    };
    let j;
    i.member2003 = function () {
        return j;
    };
    if (
        s.member4232 === undefined ||
        s.member4233 === undefined ||
        s.member4234 === undefined ||
        s.member4235 === undefined ||
        s.member4236 === undefined ||
        s.member4237 === undefined ||
        s.member4238 === undefined ||
        s.member4239 === undefined
    ) {
        throw new Error('1754 ');
    }
    k = s.member4232;
    o = s.member4233;
    n = s.member4234;
    h = s.member4235;
    b = h;
    d = s.member4237;
    c = s.member4238;
    r = s.member4239;
    if (s.member4236) {
        m = Math.floor(Math.random() * k.length);
        b -= Math.floor(Math.random() * k[m]);
    } else {
        m = 0;
    }
    j = m + 1;
    if (j >= k.length) {
        j = m;
    }
    i.reset = function (v, u) {
        m = 0;
        j = k.length > 1 ? 1 : 0;
        b = v;
        q = 0;
        t = false;
        n = u === undefined ? 0 : u;
    };
    i.member4240 = function () {
        q = 0;
    };
    i.member4241 = function (u) {
        n = u - b;
    };
    i.update = function (y) {
        if (y === h) {
            return;
        }
        if (t) {
            return;
        }
        h = y;
        let x = h - b;
        if (n > 0) {
            if (n >= x) {
                n -= x;
                b = h;
                return;
            }
            x -= n;
            n = 0;
        }
        if (x > 100 && d > 0) {
            const v = k.length - d;
            while (m < v && x > k[m]) {
                x -= k[m];
                m++;
            }
            if (m >= v) {
                let u = 0;
                for (let z = v; z < k.length; z++) {
                    u += k[z];
                }
                if (o === AnimationConstants.member368) {
                    q += Math.floor(x / u);
                }
                x %= u;
            }
            e();
        }
        while (x > k[m]) {
            x -= k[m];
            m++;
            if (m >= k.length) {
                if (d !== -1 && o !== AnimationConstants.member370) {
                    m -= d;
                    if (o === AnimationConstants.member368) {
                        q++;
                    }
                }
                if (q >= c || m < 0 || m >= k.length) {
                    t = true;
                    return;
                }
            }
            e();
        }
        b = h - x;
    };
    var e = function () {
        j = m + 1;
        if (j >= k.length) {
            if (d === -1 && r) {
                j = 0;
            } else {
                j -= d;
            }
            if (j < 0 || j >= k.length) {
                j = m;
            }
        }
    };
    i.member2002 = function () {
        return h - b;
    };
    s = undefined;
    return i;
}
