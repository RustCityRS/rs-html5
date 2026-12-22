// 858 bootstrap.rk (module 554)
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
export class LegacyCameraMovement {
    static member8748(k, j, h, m, i) {
        if (i >= 100) {
            vec3.set(h, j);
            return;
        }
        for (let g = 0; g < 3; g++) {
            const n = h[g] - j[g];
            if (n > 0) {
                j[g] += m + (n * i) / 1000;
                if (j[g] > h[g]) {
                    j[g] = h[g];
                }
            } else {
                j[g] -= m - (n * i) / 1000;
                if (j[g] < h[g]) {
                    j[g] = h[g];
                }
            }
        }
    }
    static member8749(t, j, k, h, s, i) {
        if (i >= 100) {
            vec3.set(h, k);
            return;
        }
        if (k[0] === h[0] && k[1] === h[1] && k[2] === h[2]) {
            return;
        }
        s = AngleConversion.member4656(s);
        vec3.subtract(k, j, e);
        vec3.subtract(h, j, a);
        vec3.normalize(e);
        vec3.normalize(a);
        const n = Math.acos(vec3.dot(e, a));
        const m = s + (n * i) / 1000;
        if (m > n || isNaN(m)) {
            vec3.set(h, k);
            return;
        }
        vec3.member328(k, h, d);
        vec3.cross(e, a, a);
        vec3.normalize(a);
        quat4.fromAngleAxis(a, m, c);
        quat4.multiplyVec3(c, e);
        let r, o;
        if (j[0] === k[0]) {
            r = 1;
            o = 2;
        } else {
            r = 0;
            if (j[1] === k[1]) {
                o = 2;
            } else {
                o = 1;
            }
        }
        let q = e[o] * k[r] - e[r] * k[o] + e[r] * j[o] - e[o] * j[r];
        const g = d[o] * e[r] - e[o] * d[r];
        if (g === 0) {
            vec3.set(h, k);
        } else {
            q = q / g;
            vec3.scale(d, q);
            vec3.add(k, d);
        }
    }
}
var e = vec3.create();
var a = vec3.create();
var d = vec3.create();
var c = quat4.create();
