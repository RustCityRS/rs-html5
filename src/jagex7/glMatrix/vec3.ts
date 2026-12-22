// 858 f.ehi, g.fqv, bootstrap.bwt (module 41)
import { mat4 } from './mat4';
export const vec3 = {} as {
    create: typeof e;
    member321: typeof q;
    identity: typeof v;
    set: typeof set;
    add: typeof add;
    subtract: typeof subtract;
    multiply: typeof multiply;
    negate: typeof negate;
    scale: typeof scale;
    normalize: typeof normalize;
    cross: typeof cross;
    length: typeof length;
    squaredLength: typeof squaredLength;
    dot: typeof dot;
    member328: typeof b;
    lerp: typeof r;
    distance: typeof h;
    member332: typeof d;
    str: typeof y;
    member333: typeof c;
};
const e = function (z?: any) {
    const A = new Float32Array(3);
    if (z) {
        A[0] = z[0];
        A[1] = z[1];
        A[2] = z[2];
    } else {
        A[0] = A[1] = A[2] = 0;
    }
    return A;
};
vec3.create = e;
const q = function (z) {
    const A = new Float32Array(3);
    A[0] = z.gFloat();
    A[1] = z.gFloat();
    A[2] = z.gFloat();
    return A;
};
vec3.member321 = q;
const v = function (z) {
    z[0] = 0;
    z[1] = 0;
    z[2] = 0;
    return z;
};
vec3.identity = v;
const set = function (vec, dest) {
    dest[0] = vec[0];
    dest[1] = vec[1];
    dest[2] = vec[2];
    return dest;
};
vec3.set = set;
const add = function (z, A, B?: any) {
    if (!B || z === B) {
        z[0] += A[0];
        z[1] += A[1];
        z[2] += A[2];
        return z;
    }
    B[0] = z[0] + A[0];
    B[1] = z[1] + A[1];
    B[2] = z[2] + A[2];
    return B;
};
vec3.add = add;
const subtract = function (a, b, out?: any) {
    if (!out || a === out) {
        a[0] -= b[0];
        a[1] -= b[1];
        a[2] -= b[2];
        return a;
    }
    out[0] = a[0] - b[0];
    out[1] = a[1] - b[1];
    out[2] = a[2] - b[2];
    return out;
};
vec3.subtract = subtract;
const multiply = function (z, A, B?: any) {
    if (!B || z === B) {
        z[0] *= A[0];
        z[1] *= A[1];
        z[2] *= A[2];
        return z;
    }
    B[0] = z[0] * A[0];
    B[1] = z[1] * A[1];
    B[2] = z[2] * A[2];
    return B;
};
vec3.multiply = multiply;
const negate = function (z, A?: any) {
    if (!A) {
        A = z;
    }
    A[0] = -z[0];
    A[1] = -z[1];
    A[2] = -z[2];
    return A;
};
vec3.negate = negate;
const scale = function (vec, scalar, dest?: any) {
    if (!dest || vec === dest) {
        vec[0] *= scalar;
        vec[1] *= scalar;
        vec[2] *= scalar;
        return vec;
    }
    dest[0] = vec[0] * scalar;
    dest[1] = vec[1] * scalar;
    dest[2] = vec[2] * scalar;
    return dest;
};
vec3.scale = scale;
const normalize = function (A, E?: any) {
    if (!E) {
        E = A;
    }
    var z = A[0],
        D = A[1],
        C = A[2],
        B = Math.sqrt(z * z + D * D + C * C);
    if (!B) {
        E[0] = 0;
        E[1] = 0;
        E[2] = 0;
        return E;
    } else if (B === 1) {
        E[0] = z;
        E[1] = D;
        E[2] = C;
        return E;
    }
    B = 1 / B;
    E[0] = z * B;
    E[1] = D * B;
    E[2] = C * B;
    return E;
};
vec3.normalize = normalize;
const cross = function (a, b, out?: any) {
    if (!out) {
        out = a;
    }
    const ax = a[0],
        ay = a[1],
        az = a[2],
        bx = b[0],
        by = b[1],
        bz = b[2];
    out[0] = ay * bz - az * by;
    out[1] = az * bx - ax * bz;
    out[2] = ax * by - ay * bx;
    return out;
};
vec3.cross = cross;
const length = function (A) {
    const z = A[0],
        C = A[1],
        B = A[2];
    return Math.sqrt(z * z + C * C + B * B);
};
vec3.length = length;
const squaredLength = function (A) {
    const z = A[0],
        C = A[1],
        B = A[2];
    return z * z + C * C + B * B;
};
vec3.squaredLength = squaredLength;
const dot = function (z, A) {
    return z[0] * A[0] + z[1] * A[1] + z[2] * A[2];
};
vec3.dot = dot;
const b = function (A, C, F) {
    if (!F) {
        F = A;
    }
    var z = A[0] - C[0],
        E = A[1] - C[1],
        D = A[2] - C[2],
        B = Math.sqrt(z * z + E * E + D * D);
    if (!B) {
        F[0] = 0;
        F[1] = 0;
        F[2] = 0;
        return F;
    }
    B = 1 / B;
    F[0] = z * B;
    F[1] = E * B;
    F[2] = D * B;
    return F;
};
vec3.member328 = b;
const r = function (z, B, A, C?: any) {
    if (!C) {
        C = z;
    }
    C[0] = z[0] + A * (B[0] - z[0]);
    C[1] = z[1] + A * (B[1] - z[1]);
    C[2] = z[2] + A * (B[2] - z[2]);
    return C;
};
vec3.lerp = r;
const h = function (A, B) {
    const z = B[0] - A[0],
        D = B[1] - A[1],
        C = B[2] - A[2];
    return Math.sqrt(z * z + D * D + C * C);
};
vec3.distance = h;
const d = function (B, D, C, A, F) {
    if (!F) {
        F = B;
    }
    const z = mat4.create();
    const E = new Float32Array(4);
    E[0] = ((B[0] - A[0]) * 2) / A[2] - 1;
    E[1] = ((B[1] - A[1]) * 2) / A[3] - 1;
    E[2] = 2 * B[2] - 1;
    E[3] = 1;
    mat4.multiply(C, D, z);
    if (!mat4.inverse(z)) {
        return null;
    }
    mat4.multiplyVec4(z, E);
    if (E[3] === 0) {
        return null;
    }
    F[0] = E[0] / E[3];
    F[1] = E[1] / E[3];
    F[2] = E[2] / E[3];
    return F;
};
vec3.member332 = d;
const y = function (z) {
    return '[' + z[0] + ', ' + z[1] + ', ' + z[2] + ']';
};
vec3.str = y;
const c = function (z, A, B?: any) {
    if (!B || z === B) {
        z[0] /= A[0];
        z[1] /= A[1];
        z[2] /= A[2];
        return z;
    }
    B[0] = z[0] / A[0];
    B[1] = z[1] / A[1];
    B[2] = z[2] / A[2];
    return B;
};
vec3.member333 = c;
