// 858 bootstrap.hr (module 521)
const b = 8;
export function NPCHeadIconCustomisation(o) {
    const e = {} as {
        getGraphic$1: () => any;
        getIndex: () => any;
        member8445: () => boolean;
        member8360: typeof d;
        member8446: typeof n;
        member8449: typeof k;
    };
    let i = undefined;
    e.getGraphic$1 = function () {
        return i;
    };
    let g = undefined;
    e.getIndex = function () {
        return g;
    };
    let j = false;
    e.member8445 = function () {
        return j;
    };
    const d = function (q, r, s) {
        i[q] = r;
        g[q] = s;
    };
    e.member8360 = d;
    const n = function (r, q) {
        if (j) {
            m(r, q);
        } else {
            i = r;
            g = q;
        }
    };
    e.member8446 = n;
    const k = function (r) {
        if (r.getHeadIconIDs() != undefined) {
            m(r.getHeadIconIDs().slice(0), r.getHeadIconSubIDs().slice(0));
        } else if (j) {
            for (let q = 0; q < i.length; q++) {
                if (i[q] === null) {
                    i[q] = -1;
                    g[q] = -1;
                }
            }
            j = false;
        }
    };
    e.member8449 = k;
    var m = function (t, s) {
        const r = Math.min(i.length, t.length);
        for (let q = 0; q < r; q++) {
            if (i[q] !== null) {
                t[q] = i[q];
                s[q] = g[q];
            }
        }
        i = t;
        g = s;
        j = false;
    };
    if (o.member8450 !== undefined && o.member8451 !== undefined) {
        i = o.member8450;
        g = o.member8451;
    } else if (o.member7496 !== undefined) {
        let c = 0;
        if (o.member7496.getHeadIconIDs() === undefined) {
            i = new Array(b);
            g = new Array(b);
        } else {
            c = o.member7496.getHeadIconIDs().length;
            i = o.member7496.getHeadIconIDs().concat(new Array(b - c));
            g = o.member7496.getHeadIconSubIDs().concat(new Array(b - c));
        }
        for (var h = c; h < b; h++) {
            i[h] = -1;
            g[h] = -1;
        }
    } else if (o.member8452) {
        i = new Array(b);
        g = new Array(b);
        for (var h = 0; h < i.length; h++) {
            i[h] = null;
            g[h] = null;
        }
        j = true;
    } else {
        throw new Error('1581 ');
    }
    o = undefined;
    return e;
}
