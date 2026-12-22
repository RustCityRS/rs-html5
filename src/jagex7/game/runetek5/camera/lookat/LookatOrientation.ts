// 858 bootstrap.fj (module 414)
import { quat4 } from '../../../../glMatrix/quat4';
import { mat4 } from '../../../../glMatrix/mat4';
import { mat3 } from '../../../../glMatrix/mat3';
import { vec3 } from '../../../../glMatrix/vec3';
import { AngleConversion } from '../../../../math/conversion/AngleConversion';
import { MapConstants } from '../../../../constants/MapConstants';
export function LookatOrientation() {
    const z = {} as {
        member6088: () => any;
        member6089: (B?: any) => void;
        member6090: (B?: any) => void;
        member6091: (B?: any) => void;
        member6092: (B?: any) => void;
        member6093: (B?: any) => void;
        member6094: (B?: any) => void;
        member6095: (B?: any, D?: any, C?: any) => void;
        service: () => boolean;
        member6096: (C?: any, H?: any, E?: any, G?: any, D?: any, B?: any, F?: any) => void;
        member6097: () => any;
        member6098: (B?: any) => void;
        member6099: (B?: any) => void;
        member6100: (B?: any) => void;
        member6101: () => number;
        ready: () => boolean;
        member6102: (C?: any, B?: any) => void;
    };
    const c = quat4.create();
    const v = quat4.create();
    const b = quat4.identity();
    z.member6088 = function () {
        return b;
    };
    let i = false;
    let m = 0;
    let e = 0;
    let A = 0;
    z.member6089 = function (B) {
        A = B;
    };
    let k = 0;
    z.member6090 = function (B) {
        k = B;
    };
    let u = -1;
    let r = -1;
    let q = -1;
    let o = -1;
    let n = -1;
    let h = -1;
    const y = new Float64Array(3);
    const s = mat4.identity();
    const t = mat3.identity();
    const j = vec3.create();
    z.member6091 = function (B) {
        vec3.set(j, B);
    };
    z.member6092 = function (B) {
        vec3.set(B, j);
    };
    const g = vec3.create();
    z.member6093 = function (B) {
        e = B;
    };
    z.member6094 = function (B) {
        m = B;
    };
    z.member6095 = function (B, D, C) {
        quat4.identity(b);
        mat3.member315(B, D, C, 0, 1, 0, t);
        mat3.member317(v, t);
        quat4.conjugate(v);
        quat4.multiply(b, v);
        i = true;
    };
    z.service = function () {
        if (m !== 0 || e !== 0) {
            y[0] = 1;
            y[1] = 0;
            y[2] = 0;
            quat4.fromAngleAxis(y, AngleConversion.member4655(m), v);
            quat4.multiply(b, v);
            y[0] = 0;
            y[1] = 1;
            y[2] = 0;
            quat4.member1357(y, b);
            vec3.normalize(y);
            quat4.fromAngleAxis(y, -AngleConversion.member4655(e), v);
            quat4.multiply(b, v);
            m = 0;
            e = 0;
        }
        if (k !== 0 || A !== 0) {
            const B = vec3.create();
            y[0] = 0;
            y[1] = 0;
            y[2] = k;
            quat4.conjugate(b);
            quat4.member1357(y, b);
            vec3.add(B, y);
            y[0] = A;
            y[1] = 0;
            y[2] = 0;
            quat4.member1357(y, b);
            quat4.conjugate(b);
            y[1] *= -1;
            vec3.add(B, y);
            vec3.set(j, g);
            vec3.add(g, B);
            x(g);
            k = 0;
            A = 0;
            return true;
        }
        return false;
    };
    var x = function (B) {
        if (u != -1 && B[0] < u) {
            B[0] = u;
        }
        if (r != -1 && B[0] > r) {
            B[0] = r;
        }
        if (q != -1 && B[1] < q) {
            B[1] = q;
        }
        if (o != -1 && B[1] > o) {
            B[1] = o;
        }
        if (n != -1 && B[2] < n) {
            B[2] = n;
        }
        if (h != -1 && B[2] > h) {
            B[2] = h;
        }
    };
    z.member6096 = function (C, H, E, G, D, B, F) {
        u = H == -1 ? -1 : C[0] - H * MapConstants.FINE_PER_TILE;
        r = E == -1 ? -1 : C[0] + E * MapConstants.FINE_PER_TILE;
        q = B == -1 ? -1 : C[1] - B * MapConstants.FINE_PER_TILE;
        o = F == -1 ? -1 : C[1] + F * MapConstants.FINE_PER_TILE;
        n = G == -1 ? -1 : C[2] - G * MapConstants.FINE_PER_TILE;
        h = D == -1 ? -1 : C[2] + D * MapConstants.FINE_PER_TILE;
    };
    z.member6097 = function () {
        return undefined;
    };
    z.member6098 = function (B) {
        vec3.set(j, B);
    };
    z.member6099 = function (B) {
        vec3.set(g, B);
    };
    z.member6100 = function (B) {
        z.member6091(B.position);
    };
    z.member6101 = function () {
        return 0;
    };
    z.ready = function () {
        return i;
    };
    const d = z.ready;
    z.member6102 = function (C, B) {
        C.gFloatArray(b);
        i = true;
    };
    return z;
}
