// 858 f.dmf, g.fqk, bootstrap.bhu (module 100)
import { Effect } from '../Effect';
import { EffectId } from '../EffectId';
import { ShaderElement } from '../../materials/shaders/ShaderElement';
export function LightScatteringEffect(g) {
    let n = null;
    let rt7Core;
    let b = null;
    if (g.rt7Core !== undefined) {
        n = Effect({
            member526: EffectId.LIGHT_SCATTERING
        });
        rt7Core = g.rt7Core;
    } else {
        throw new Error('1015 ');
    }
    const v = new Float32Array([0.4, 0.6588, 0.747]);
    let o = v;
    const m = 1.5;
    let u = m;
    const x = 0.3;
    let i = x;
    const y = 0.0008;
    let c = y;
    const d = 0.0001;
    let k = d;
    let t = false;
    const e = new Float32Array(4);
    const r = new Float32Array(3);
    const q = new Float32Array(3);
    const j = new Float32Array(3);
    const h = new Float32Array(4);
    n.enableInner = function () {
        t = false;
    };
    n.disableInner = function () {
        t = false;
    };
    n.clearInner = function () {
        n.member868(v);
        n.member869(m);
        n.member872(x);
        n.member870(y);
        n.member871(d);
        b = null;
    };
    n.member583 = function () {
        t = false;
        b = null;
    };
    n.member868 = function (z) {
        if (o != z) {
            o = z;
            t = false;
        }
    };
    n.member869 = function (z) {
        if (u != z) {
            u = z;
            t = false;
        }
    };
    n.member872 = function (z) {
        if (i !== z) {
            i = z;
            t = false;
        }
    };
    n.member870 = function (z) {
        if (c !== z) {
            c = Math.max(0, z);
            t = false;
        }
    };
    n.member871 = function (z) {
        if (k !== z) {
            k = Math.max(0, z);
            t = false;
        }
    };
    n.bind = function (B) {
        if (n.isEnabled() && b !== B) {
            const E = Math.max(0, c / 256);
            const z = Math.max(0, k / 256);
            const D = E + z;
            const C = 1 / D;
            const F = E * ((3 / (16 * Math.PI)) * C);
            const A = z * ((1 / (4 * Math.PI)) * C);
            e[0] = o[0];
            e[1] = o[1];
            e[2] = o[2];
            e[3] = u;
            B.setUniform(ShaderElement.member182, e);
            r[0] = F;
            r[1] = F;
            r[2] = F;
            B.setUniform(ShaderElement.member183, r);
            q[0] = A;
            q[1] = A;
            q[2] = A;
            B.setUniform(ShaderElement.member184, q);
            j[0] = D;
            j[1] = D;
            j[2] = D;
            B.setUniform(ShaderElement.member185, j);
            h[0] = i;
            h[1] = 1 - i * i;
            h[2] = 1 + i * i;
            h[3] = 2 * i;
            B.setUniform(ShaderElement.member186, h);
            b = B;
        }
    };
    g = undefined;
    return n;
}
