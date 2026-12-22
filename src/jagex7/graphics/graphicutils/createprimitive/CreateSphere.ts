// 858 bootstrap.rj (module 311)
import { ModelRaw } from '../../runetek7/model/ModelRaw';
export function CreateSphere(v) {
    const i = {} as {
        member1881: () => any;
        member1882: () => any;
        member1883: () => any;
        member2005: (j?: any) => void;
        getRGBA: () => any;
        member1884: () => any;
        member1722: () => number;
        member2008: () => any;
    };
    let m;
    i.member1881 = function () {
        return m;
    };
    let u;
    i.member1882 = function () {
        return u;
    };
    let n;
    i.member1883 = function () {
        return n;
    };
    let s;
    i.member2005 = function (j) {
        s = j;
    };
    i.getRGBA = function () {
        return s;
    };
    i.member1884 = function () {
        return undefined;
    };
    const c = -1;
    i.member1722 = function () {
        return c;
    };
    let q = -1;
    let o = 4;
    if (v.member3735 !== undefined && v.rgba !== undefined) {
        o = v.member3735;
        s = v.rgba;
        if (v.member2007 !== undefined) {
            q = v.member2007;
        }
        m = new Array(o * o);
        u = new Array(o * o);
        for (var h = 0; h < o; h++) {
            const e = Math.sin((h * Math.PI) / (o - 1));
            let t = Math.cos((h * Math.PI) / (o - 1));
            for (var k = 0; k < o; k++) {
                const r = Math.cos((k * Math.PI * 2) / (o - 1));
                const b = Math.sin((k * Math.PI * 2) / (o - 1));
                m[h * o + k] = [e * r, t, e * b];
                u[h * o + k] = q;
            }
        }
        n = new Array(o * (o - 1) * 2);
        for (var h = 0; h < o - 1; h++) {
            for (var k = 0; k < o; k++) {
                let d = k + 1 + o * h;
                if (d > (h + 1) * o - 1) {
                    d = h * o;
                }
                n[k * 2 + 0 + o * 2 * h] = [k + (h + 1) * o, k + h * o, d];
                let g = k + (h + 1) * o + 1;
                if (g > o * 2 - 1 + h * o) {
                    g -= o;
                }
                n[k * 2 + 1 + o * 2 * h] = [d, g, k + (h + 1) * o];
            }
        }
    } else {
        throw new Error('1333 ');
    }
    i.member2008 = function () {
        return ModelRaw({
            member1880: i
        });
    };
    v = undefined;
    return i;
}
