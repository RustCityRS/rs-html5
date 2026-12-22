// 858 f.dbe, bootstrap.ccc (module 156)
import { vec3 } from '../glMatrix/vec3';
export class IntersectionTests {
    static member1555(i, o, m, h) {
        const r = e;
        vec3.subtract(i, m, r);
        const k = vec3.dot(r, r) - h * h;
        const j = vec3.dot(o, r);
        const n = j * j - k;
        if (n < 0) {
            return undefined;
        } else if (n >= c) {
            var s = {
                member1556: vec3.set(i, a),
                member1557: vec3.set(i, b)
            };
            const q = Math.sqrt(n);
            vec3.scale(o, -j - q, e);
            vec3.add(s.member1556, e);
            vec3.scale(o, -j + q, e);
            vec3.add(s.member1557, e);
            return s;
        } else {
            var s = {
                member1556: vec3.set(i, a),
                member1557: undefined
            };
            s[0] = vec3.create(i);
            vec3.scale(o, -j, e);
            vec3.add(s[0], e);
            return s;
        }
    }
    static isPointInTriangle(p, a, b, c) {
        const signAB = sign(p, a, b) < 0;
        const signBC = sign(p, b, c) < 0;
        const signCA = sign(p, c, a) < 0;
        return signAB === signBC && signAB === signCA;
    }
}
var e = vec3.create();
var a = vec3.create();
var b = vec3.create();
var c = 1 / 1024;
var sign = function (a, b, c) {
    return (a.x - c.x) * (b.y - c.y) - (b.x - c.x) * (a.y - c.y);
};
