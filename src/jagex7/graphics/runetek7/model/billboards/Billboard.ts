// 858 f.dvk, g.fvh, bootstrap.oy (module 187)
import { vec3 } from '../../../../glMatrix/vec3';
import { BillboardManager } from './BillboardManager';
export function Billboard(r) {
    const e = {} as {
        member1719: () => any;
        member1720: () => any;
        member1722: () => any;
        member1723: () => any;
        member1724: () => any;
        member1721: () => number;
        getRGBA: () => number;
        serialize: () => any;
    };
    let d = null;
    e.member1719 = function () {
        return d;
    };
    let g = null;
    e.member1720 = function () {
        return g;
    };
    let c = undefined;
    e.member1722 = function () {
        return c;
    };
    let b = 4294967295;
    let s = undefined;
    e.member1723 = function () {
        return s;
    };
    let q = undefined;
    e.member1724 = function () {
        return q;
    };
    let n = 0;
    e.member1721 = function () {
        return n;
    };
    let j = 4294967295;
    e.getRGBA = function () {
        return j;
    };
    const o = 1,
        m = 1;
    const k = 0,
        i = 0;
    const h = 0;
    if (
        r.member2070 !== undefined &&
        r.vertexA !== undefined &&
        r.vertexB !== undefined &&
        r.vertexC !== undefined &&
        r.member1924 !== undefined &&
        r.member2071 !== undefined
    ) {
        d = r.member2070;
        g = new Float32Array(3);
        vec3.add(r.vertexA, r.vertexB, g);
        vec3.add(g, r.vertexC, g);
        vec3.scale(g, 1 / 3);
        c = r.member2011;
        b = r.member1924;
        s = r.member2072;
        q = r.member2073;
        n = r.member2071;
        j = b;
    } else if (r.member680 !== undefined) {
        d = BillboardManager.member1719(r.member680.member2074);
        g = r.member680.member2075;
        c = r.member680.member2011 === -1 ? undefined : r.member680.member2011;
        b = r.member680.member1924;
        s = r.member680.member2072;
        q = r.member680.member2073;
        j = b;
    } else {
        throw new Error('881 ');
    }
    e.serialize = function () {
        return {
            member2074: d.member682(),
            member2075: g,
            member2011: c === undefined ? -1 : c,
            member1924: b,
            member2072: s,
            member2073: q
        };
    };
    r = undefined;
    return e;
}
