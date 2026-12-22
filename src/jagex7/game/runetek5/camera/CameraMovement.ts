// 858 bootstrap.bqu (module 404)
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { GameShell } from '../../../framework/baseapp/GameShell';
const g = vec3.create();
const k = vec3.create();
const n = vec3.create();
let j = vec3.create();
const h = vec3.create();
const m = vec3.create();
const e = vec3.create();
const i = vec3.create();
const a = quat4.create();
const CameraMovementEntries = {
    member4742: 0,
    member4743: 1,
    member4744: 2
};
export const CameraMovement = CameraMovementEntries as typeof CameraMovementEntries & {
    member4745: (o?: any) => boolean;
    member4746: (o?: any) => boolean;
    member4747: any;
    member4748: (v?: any, s?: any, q?: any, t?: any, A?: any, B?: any, y?: any, u?: any, z?: any, x?: any) => void;
    member4749: (y?: any, s?: any, u?: any, q?: any, B?: any, v?: any, t?: any, A?: any, x?: any, C?: any, z?: any) => void;
    member4750: (z?: any, s?: any, t?: any, q?: any, A?: any, u?: any, y?: any, B?: any, x?: any) => void;
};
CameraMovement.member4745 = function (o) {
    return o === CameraMovement.member4742 || o === CameraMovement.member4743;
};
CameraMovement.member4746 = function (o) {
    return o === CameraMovement.member4742 || o === CameraMovement.member4743 || o === CameraMovement.member4744;
};
const b = 0.8;
CameraMovement.member4747 = Number.POSITIVE_INFINITY;
CameraMovement.member4748 = function (v, s, q, t, A, B, y, u, z, x) {
    vec3.subtract(q, s, g);
    const o = vec3.length(g);
    if (o === 0) {
        return;
    }
    if (A[0] === CameraMovement.member4747 || (z > 0 && o > z)) {
        vec3.set(q, s);
        vec3.identity(t);
        return;
    }
    const r = v / GameShell.member3542;
    vec3.set(A, k);
    if (y > 0) {
        vec3.scale(k, (o / y) * u);
    }
    j = d(r, t, A, B, g);
    vec3.lerp(t, j, b);
    if (o < x && vec3.length(t) < x) {
        vec3.set(q, s);
        vec3.identity(t);
    } else {
        vec3.scale(t, r, g);
        vec3.add(s, g);
    }
};
CameraMovement.member4749 = function (y, s, u, q, B, v, t, A, x, C, z) {
    vec3.subtract(q, s, g);
    quat4.multiplyVec3(u, g);
    const o = vec3.length(g);
    if (o === 0) {
        return;
    }
    if (v[0] === CameraMovement.member4747 || (C > 0 && o > C) || o < z) {
        vec3.set(q, s);
        vec3.identity(B);
        return;
    }
    const r = y / GameShell.member3542;
    vec3.set(v, k);
    if (A > 0) {
        vec3.scale(k, (o / A) * x);
    }
    quat4.multiplyVec3(u, B, m);
    j = d(r, m, k, t, g);
    quat4.conjugate(u, a);
    quat4.multiplyVec3(a, j);
    vec3.lerp(B, j, b);
    vec3.scale(B, r, g);
    vec3.add(s, g);
};
CameraMovement.member4750 = function (z, s, t, q, A, u, y, B, x) {
    vec3.subtract(q, s, g);
    quat4.multiplyVec3(t, g);
    const o = vec3.length(g);
    if (o === 0) {
        return;
    }
    if (u[0] === CameraMovement.member4747 || (B > 0 && o > B) || o < x) {
        vec3.set(q, s);
        vec3.identity(A);
        return;
    }
    const r = z / GameShell.member3542;
    quat4.multiplyVec3(t, A, m);
    for (let v = 0; v < 3; v++) {
        k[v] = u[v] * g[v];
    }
    vec3.set(m, j);
    vec3.add(j, vec3.scale(k, r));
    vec3.scale(j, 1 / y);
    quat4.conjugate(t, a);
    quat4.multiplyVec3(a, j);
    vec3.set(j, A);
    vec3.scale(A, r, g);
    vec3.add(s, g);
};
var d = function (u, r, s, t, q) {
    vec3.set(r, j);
    vec3.multiply(r, r, n);
    vec3.scale(s, 2, e);
    vec3.member333(n, e);
    for (let o = 0; o < 3; o++) {
        if (n[o] > Math.abs(q[o])) {
            if (q[o] < 0) {
                j[o] += s[o] * u;
                if (j[o] > 0) {
                    j[o] = 0;
                }
            } else {
                j[o] -= s[o] * u;
                if (j[o] < 0) {
                    j[o] = 0;
                }
            }
        } else if (Math.abs(r[o]) < t[o]) {
            if (q[o] < 0) {
                j[o] -= s[o] * u;
                if (j[o] < -t[o]) {
                    j[o] = -t[o];
                }
            } else {
                j[o] += s[o] * u;
                if (j[o] > t[o]) {
                    j[o] = t[o];
                }
            }
        }
    }
    return j;
};
