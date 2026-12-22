// 858 bootstrap.yt (module 503)
export function StockmarketListing(k) {
    const e = {} as {
        member8279: () => any;
        member8280: (n?: any) => void;
        member8281: () => any;
        member8282: (n?: any) => void;
        member8283: () => any;
        member8284: () => any;
        member8285: () => any;
        member8286: () => any;
        member8287: () => any;
    };
    let g;
    e.member8279 = function () {
        return g;
    };
    e.member8280 = function (n) {
        g = n;
    };
    let i;
    e.member8281 = function () {
        return i;
    };
    e.member8282 = function (n) {
        i = n;
    };
    let c;
    e.member8283 = function () {
        return c;
    };
    let h;
    e.member8284 = function () {
        return h;
    };
    let b;
    e.member8285 = function () {
        return b;
    };
    let j;
    e.member8286 = function () {
        return j;
    };
    let d;
    e.member8287 = function () {
        return d;
    };
    if (k.member8288 === true) {
        g = 0;
        i = 0;
        c = 0;
        h = 0;
        b = 0;
        j = 0;
        d = 0;
    } else if (k.data !== undefined) {
        const m = k.data.g1s();
        g = m & 7;
        i = m >> 3;
        c = k.data.g2();
        h = k.data.g4();
        b = k.data.g4();
        j = k.data.g4();
        d = k.data.g4();
    } else {
        throw new Error('1407 ');
    }
    k = undefined;
    return e;
}
