// 858 f.ddj, g.ftv, bootstrap.wl (module 101)
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { mat4 } from '../../../../glMatrix/mat4';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
const a = new Float32Array(3);
export function FogEffect(m) {
    let h = null;
    let rt7Core;
    let e = 0;
    const i = new Float32Array([100000, 100000]);
    const d = {
        member466: i,
        member873: -1,
        member874: i,
        member875: -1,
        member876: i
    };
    const j = new Float32Array([0, 0, 0, 1]);
    const g = {
        member466: j,
        member873: -1,
        member874: j,
        member875: -1,
        member876: j
    };
    if (m.rt7Core !== undefined) {
        h = Effect({
            member526: EffectId.member500
        });
        rt7Core = m.rt7Core;
    } else {
        throw new Error('1782 ');
    }
    h.clearInner = function () {
        o(i, 0);
    };
    h.member583 = function () {};
    h.member877 = function () {
        return d.member466;
    };
    h.member878 = function (q, r) {
        k(d, new Float32Array(q), r);
    };
    var o = h.member878;
    h.member879 = function (q, r) {
        k(g, new Float32Array(q), r);
    };
    h.member880 = function (r, q, s) {
        a[0] = r[12];
        a[1] = r[13];
        a[2] = r[14];
        mat4.multiplyVec3(s, a);
        if (-a[2] > d.member466[0] - q) {
            return true;
        } else {
            return false;
        }
    };
    var k = function (r, s, q) {
        if (q < 1) {
            r.member466 = s;
        } else {
            r.member874 = new Float32Array(r.member466);
            r.member873 = e;
            r.member876 = s;
            r.member875 = e + q;
        }
    };
    h.bind = function (q) {
        if (h.isEnabled()) {
            q.setUniform(ShaderElement.uFogColour, g.member466);
            q.setUniform(ShaderElement.uFogNear, d.member466[0]);
            q.setUniform(ShaderElement.uFogFar, d.member466[1]);
        } else {
            q.setUniform(ShaderElement.uFogColour, j);
            q.setUniform(ShaderElement.uFogNear, i[0]);
            q.setUniform(ShaderElement.uFogFar, i[1]);
        }
    };
    h.mainLogic = function (q) {
        e = q;
        n(d, e);
        n(g, e);
    };
    var n = function (s, t) {
        if (s.member875 >= t) {
            const r = (t - s.member873) / (s.member875 - s.member873);
            for (let q = 0; q < s.member874.length; q++) {
                s.member466[q] = s.member874[q] + r * (s.member876[q] - s.member874[q]);
            }
            return true;
        } else {
            return false;
        }
    };
    m = undefined;
    return h;
}
