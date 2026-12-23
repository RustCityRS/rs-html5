// 858 f.dbe, bootstrap.ccc (module 156)
import { vec3 } from '../glMatrix/vec3';

interface Point {
    x: number;
    y: number;
}

interface RaySphereIntersections {
    near: Float32Array;
    far: Float32Array | undefined;
}

export class IntersectionTests {
    static intersectRaySphere(i: Float64Array, o: Float64Array, m: Float64Array, h: number) {
        const r = e;
        vec3.subtract(i, m, r);
        const k = vec3.dot(r, r) - h * h;
        const j = vec3.dot(o, r);
        const n = j * j - k;
        if (n < 0) {
            return undefined;
        } else if (n >= c) {
            const s: RaySphereIntersections = {
                near: vec3.set(i, a),
                far: vec3.set(i, b)
            };
            const q = Math.sqrt(n);
            vec3.scale(o, -j - q, e);
            vec3.add(s.near, e);
            vec3.scale(o, -j + q, e);
            vec3.add(s.far, e);
            return s;
        } else {
            const s: RaySphereIntersections = {
                near: vec3.set(i, a),
                far: undefined
            };
            vec3.scale(o, -j, e);
            vec3.add(s.near, e);
            return s;
        }
    }

    static isPointInTriangle(p: Point, a: Point, b: Point, c: Point) {
        const signAB = sign(p, a, b) < 0;
        const signBC = sign(p, b, c) < 0;
        const signCA = sign(p, c, a) < 0;
        return signAB === signBC && signAB === signCA;
    }
}
const e = vec3.create();
const a = vec3.create();
const b = vec3.create();
const c = 1 / 1024;

function sign(a: Point, b: Point, c: Point) {
    return (a.x - c.x) * (b.y - c.y) - (b.x - c.x) * (a.y - c.y);
}
