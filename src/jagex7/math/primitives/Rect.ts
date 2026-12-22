// 858 bootstrap.vx (module 432)
import { vec2 } from '../../glMatrix/vec2';
export function Rect(o) {
    const h = {} as {
        serialize: typeof n;
        translate: typeof e;
        getMinPoint: typeof k;
        getMaxPoint: typeof i;
        getWidth: typeof d;
        getHeight: typeof b;
        getCenter: typeof g;
        member6986: typeof q;
        member6987: typeof c;
        constrainPoint: typeof a;
    };
    let m;
    let j;
    if (o.minPoint !== undefined && o.maxPoint !== undefined) {
        m = o.minPoint;
        j = o.maxPoint;
    } else if (o.rectangle !== undefined) {
        m = vec2.create(o.rectangle.getMinPoint());
        j = vec2.create(o.rectangle.getMaxPoint());
    } else if (o.member680 !== undefined) {
        m = o.member680.minPoint;
        j = o.member680.maxPoint;
    } else {
        throw new Error('1592 ');
    }
    const n = function () {
        return {
            minPoint: m,
            maxPoint: j
        };
    };
    h.serialize = n;
    const e = function (r) {
        m[0] += r[0];
        m[1] += r[1];
        j[0] += r[0];
        j[1] += r[1];
    };
    h.translate = e;
    const k = function () {
        return m;
    };
    h.getMinPoint = k;
    const i = function () {
        return j;
    };
    h.getMaxPoint = i;
    const d = function () {
        return j[0] - m[0];
    };
    h.getWidth = d;
    const b = function () {
        return j[1] - m[1];
    };
    h.getHeight = b;
    const g = function () {
        return new Array([m[0] + (j[0] - m[0]) / 2, m[1] + (j[1] - m[1]) / 2]);
    };
    h.getCenter = g;
    const q = function (r) {
        if (r[0] >= m[0] && r[0] <= j[0] && r[1] >= m[1] && r[1] <= j[1]) {
            return true;
        } else {
            return false;
        }
    };
    h.member6986 = q;
    const c = function (r) {
        return !(r.getMinPoint()[0] > j[0] || r.getMaxPoint()[0] < m[0] || r.getMinPoint()[1] > j[1] || r.getMaxPoint()[1] < m[1]);
    };
    h.member6987 = c;
    const a = function (t, s) {
        let r = t[0];
        if (r < m[0]) {
            r = m[0];
        } else if (r > j[0]) {
            r = j[0];
        }
        s[0] = r;
        let u = t[1];
        if (u < m[1]) {
            u = m[1];
        } else if (u > j[1]) {
            u = j[1];
        }
        s[1] = u;
    };
    h.constrainPoint = a;
    o = undefined;
    return h;
}
