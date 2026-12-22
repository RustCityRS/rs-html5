// 858 bootstrap.bmb (module 310)
import { ModelRaw } from '../../runetek7/model/ModelRaw';
export function CreateCylinder(u) {
    const h = {} as {
        member1881: () => any;
        member1882: () => any;
        member1883: () => any;
        member2005: (v?: any) => void;
        getRGBA: () => any;
        member1884: () => any;
        member1722: () => number;
        member2008: () => any;
    };
    let j;
    h.member1881 = function () {
        return j;
    };
    let t;
    h.member1882 = function () {
        return t;
    };
    let k;
    h.member1883 = function () {
        return k;
    };
    let r;
    h.member2005 = function (v) {
        r = v;
    };
    h.getRGBA = function () {
        return r;
    };
    h.member1884 = function () {
        return undefined;
    };
    const c = -1;
    h.member1722 = function () {
        return c;
    };
    let o = -1;
    let n = 1;
    let g, s;
    const m = function (y, z, x) {
        for (let v = 0; v < x; v++) {
            z[v] = Math.cos((v * Math.PI * 2) / x);
            y[v] = Math.sin((v * Math.PI * 2) / x);
        }
    };
    if (u.member3735 !== undefined && u.rgba !== undefined) {
        n = u.member3735;
        r = u.rgba;
        if (u.member2007 !== undefined) {
            o = u.member2007;
        }
        g = new Array(n);
        s = new Array(n);
        m(s, g, n);
        j = new Array(n * 2);
        t = new Array(n * 2);
        for (var i = 0; i < n; i++) {
            var q = g[i];
            var b = s[i];
            j[i] = [q, +0.5, b];
            t[i] = o;
        }
        for (var i = 0; i < n; i++) {
            var q = g[i];
            var b = s[i];
            j[i + n] = [q, -0.5, b];
            t[i + n] = o;
        }
        k = new Array(n * 2);
        for (var i = 0; i < n; i++) {
            let d = i + 1;
            if (d > n - 1) {
                d = 0;
            }
            k[i * 2 + 0] = [i + n, i, d];
            let e = i + n + 1;
            if (e > n * 2 - 1) {
                e *= 0.5;
            }
            k[i * 2 + 1] = [d, e, i + n];
        }
    } else {
        throw new Error('1084 ');
    }
    h.member2008 = function () {
        return ModelRaw({
            member1880: h
        });
    };
    u = undefined;
    return h;
}
