// 858 d.ckn, f.drz, g.fjp, h.hcv, bootstrap.buk (module 0)
export class Profiler {
    static startTimer(k, m) {
        if (e && console.time) {
            console.time(d(k, m));
        }
        const n = g(k, m);
        if (n.member2) {
            throw new Error('1402 ' + k + '1402 ');
        }
        n.member2 = true;
        n.member3 = a();
    }
    static endTimer(k, n) {
        if (e && console.timeEnd) {
            console.timeEnd(d(k, n));
        }
        const o = i[k];
        if (o === undefined) {
            throw new Error('1403 ' + k + '1403 ');
        }
        let q = o;
        if (n !== undefined) {
            q = o[n];
        }
        if (q === undefined) {
            throw new Error('1404 ' + k + '1404 ' + n + '1404 ');
        }
        if (!q.member2) {
            throw new Error('1405 ' + k + (n !== undefined ? '1405 ' + n : '1405 ') + '1405 ');
        }
        q.member2 = false;
        const r = a() - q.member3;
        o.member0 += r;
        o.member1++;
        if (c) {
            const m = 10 * Math.floor(r / 10);
            if (o.member4[m] === undefined) {
                o.member4[m] = 1;
            } else {
                o.member4[m]++;
            }
        }
        if (n !== undefined) {
            delete o[n];
        }
    }
    static member7(k, m) {
        const n = i[k];
        if (n === undefined) {
            return false;
        }
        let o = n;
        if (m !== undefined) {
            o = n[m];
        }
        if (o === undefined) {
            return false;
        }
        return o.member2;
    }
    static member8(k, o) {
        const n = g(k);
        n.member1++;
        n.member0 += o;
        if (c) {
            const m = 10 * Math.floor(o / 10);
            if (n.member4[m] === undefined) {
                n.member4[m] = 1;
            } else {
                n.member4[m]++;
            }
        }
    }
    static member9() {}
}
const j = false;
var i = {} as Record<string, any>;
let h = false;
var c = false;
var a = function () {
    let k = self;
    if (k === undefined) {
        k = window;
    }
    if (k.performance !== undefined) {
        if (k.performance.now !== undefined && k.performance.timing !== undefined) {
            return k.performance.now() + k.performance.timing.navigationStart;
        }
    }
    if (!h) {
        h = true;
    }
    return Date.now();
};
var e = false;
var d = function (k, m) {
    return k + (m !== undefined ? '(' + m + ')' : '');
};
var g = function (k, m?: any) {
    let n = i[k];
    if (n === undefined) {
        n = i[k] = {
            name: k,
            member0: 0,
            member1: 0,
            member2: false,
            member3: 0,
            member4: {}
        };
    }
    let o = n;
    if (m !== undefined) {
        if (n[m] !== undefined) {
            o = n[m];
        } else {
            o = n[m] = {
                member2: false,
                member3: 0
            };
        }
    }
    return o;
};
