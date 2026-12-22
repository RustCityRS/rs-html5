// 858 bootstrap.ws (module 478)
export function PlayerModelCache() {
    const g = {} as {
        member7783: (s?: any, o?: any, q?: any) => void;
        member7784: (o?: any) => any;
        member7791: () => void;
        destroy: () => void;
    };
    const i = 4;
    const b = new Array(i);
    g.member7783 = function (s, o, q) {
        if (s === null || o === null) {
            return;
        }
        for (let n = 0; n < b.length; n++) {
            if (b[n] !== undefined && j(b[n].settings, q)) {
                k(n);
                return;
            }
        }
        let r = b.length;
        if (r < i) {
            r++;
        } else if (b[r - 1] !== undefined) {
            b[r - 1].member2375.decRefCount();
        }
        m(r - 1);
        s.incRefCount();
        b[0] = {
            member2375: s,
            member2603: o,
            settings: q
        };
    };
    g.member7784 = function (o) {
        for (let n = 0; n < b.length; n++) {
            if (b[n] !== undefined) {
                if (j(b[n].settings, o)) {
                    k(n);
                    return b[0];
                }
            }
        }
        return null;
    };
    var j = function (o, n) {
        if (o.member7785 !== n.member7785) {
            return false;
        }
        if (!c(o.member7786, n.member7786)) {
            return false;
        }
        if (!d(o.member7787, n.member7787)) {
            return false;
        }
        if (!h(o.member7788, n.member7788)) {
            return false;
        }
        if (!h(o.member7789, n.member7789)) {
            return false;
        }
        return true;
    };
    var k = function (o) {
        if (o === 0) {
            return;
        }
        const n = b[o];
        m(o);
        b[0] = n;
    };
    var m = function (o) {
        for (let n = o; n > 0; n--) {
            b[n] = b[n - 1];
        }
    };
    var d = function (q, o) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] === undefined || q[n] === null || o[n] === undefined || o[n] === null) {
                if (q[n] !== o[n]) {
                    return false;
                }
            } else if (!q[n].equals(o[n])) {
                return false;
            }
        }
        return true;
    };
    var h = function (q, o) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] !== o[n]) {
                return false;
            }
        }
        return true;
    };
    var c = function (q, o) {
        if (q === undefined) {
            return o === undefined;
        }
        if (o === undefined) {
            return false;
        }
        if (q === null) {
            return o === null;
        }
        if (o === null) {
            return false;
        }
        if (q.length !== o.length) {
            return false;
        }
        for (let n = 0; n < q.length; n++) {
            if (q[n] === undefined) {
                if (o[n] !== undefined) {
                    return false;
                } else {
                    continue;
                }
            }
            if (o[n] === undefined) {
                return false;
            }
            if (q[n].member7790 !== o[n].member7790) {
                return false;
            }
            if (q[n].member7353 !== o[n].member7353) {
                return false;
            }
        }
        return true;
    };
    g.member7791 = function () {
        for (let n = 0; n < b.length; n++) {
            if (b[n] !== undefined) {
                b[n].member2375.decRefCount();
            }
        }
        b.length = 0;
    };
    const e = g.member7791;
    g.destroy = function () {
        e();
    };
    return g;
}
