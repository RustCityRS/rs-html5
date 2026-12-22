// 858 h.gsr, bootstrap.le (module 220)
export function PriorityList(h) {
    const t = {} as {
        add: typeof o;
        reset: typeof u;
        getLength: typeof g;
        member2736: () => boolean;
        member2737: (y?: any) => boolean;
        getFirst: typeof e;
        getNext: typeof b;
        getPrevious: typeof a;
    };
    let j = 1;
    if (h !== undefined && h.member2733 !== undefined) {
        j = h.member2733;
    }
    let k = 'next';
    let v = 'prev';
    let s = 'unlink';
    if (j !== 1) {
        k = k + j;
        v = v + j;
        s = s + j;
    }
    const n = {} as Record<string, any>;
    n[v] = n;
    n[k] = n;
    let m = n;
    let c = 0;
    let i = -1;
    if (h !== undefined && h.member2734 !== undefined) {
        i = h.member2734;
    }
    const o = function (A, z) {
        const x = n;
        for (let B = e(); B !== null; B = b()) {
            if (z > B.priority) {
                d(A, B, z);
                if (i !== -1 && c > i) {
                    const y = a();
                    if (y.member2735 !== undefined) {
                        y.member2735();
                    }
                    y[s]();
                }
                return true;
            }
        }
        if (i === -1 || c < i) {
            d(A, n, z);
            return true;
        } else {
            return false;
        }
    };
    t.add = o;
    var d = function (x, z, y) {
        z[v][k] = x;
        x[v] = z[v];
        z[v] = x;
        x[k] = z;
        x.priority = y;
        r(x);
        c++;
    };
    const u = function () {
        for (let x = e(); x !== null; x = b()) {
            x[s]();
        }
        n[k] = n;
        n[v] = n;
        c = 0;
    };
    t.reset = u;
    const g = function () {
        return c;
    };
    t.getLength = g;
    t.member2736 = function () {
        return c === i;
    };
    t.member2737 = function (y) {
        if (c === i) {
            const x = a();
            if (x !== null) {
                return y > x.priority;
            }
        } else {
            return true;
        }
    };
    var e = function () {
        if (n[k] === n) {
            return null;
        } else {
            m = n[k][k];
            return n[k];
        }
    };
    t.getFirst = e;
    var b = function () {
        if (m === n) {
            return null;
        } else {
            const x = m;
            m = m[k];
            return x;
        }
    };
    t.getNext = b;
    var a = function () {
        if (n[v] === n) {
            return null;
        } else {
            return n[v];
        }
    };
    t.getPrevious = a;
    var r = function (x) {
        if (x[s] !== undefined) {
            throw new Error('891 ');
        }
        x[s] = q;
    };
    var q = function () {
        this[v][k] = this[k];
        this[k][v] = this[v];
        this[v] = undefined;
        this[k] = undefined;
        c--;
        this[s] = undefined;
    };
    h = undefined;
    return t;
}
