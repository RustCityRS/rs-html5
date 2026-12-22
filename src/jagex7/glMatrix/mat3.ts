// 858 f.dnq, g.ewd, bootstrap.pr (module 37)
export const mat3 = {} as {
    create: typeof create;
    set: typeof set;
    identity: typeof identity;
    transpose: typeof transpose;
    member315: typeof d;
    toMat4: typeof toMat4;
    member317: typeof a;
    str: typeof str;
    inverse: typeof b;
    multiplyVec3: typeof j;
    determinant: typeof h;
};
const create = function (mat?: any) {
    const out = new Float32Array(9);
    if (mat) {
        out[0] = mat[0];
        out[1] = mat[1];
        out[2] = mat[2];
        out[3] = mat[3];
        out[4] = mat[4];
        out[5] = mat[5];
        out[6] = mat[6];
        out[7] = mat[7];
        out[8] = mat[8];
    }
    return out;
};
mat3.create = create;
const set = function (mat, dest) {
    dest[0] = mat[0];
    dest[1] = mat[1];
    dest[2] = mat[2];
    dest[3] = mat[3];
    dest[4] = mat[4];
    dest[5] = mat[5];
    dest[6] = mat[6];
    dest[7] = mat[7];
    dest[8] = mat[8];
    return dest;
};
mat3.set = set;
const identity = function (dest?: any) {
    if (!dest) {
        dest = create();
    }
    dest[0] = 1;
    dest[1] = 0;
    dest[2] = 0;
    dest[3] = 0;
    dest[4] = 1;
    dest[5] = 0;
    dest[6] = 0;
    dest[7] = 0;
    dest[8] = 1;
    return dest;
};
mat3.identity = identity;
const transpose = function (mat, dest?: any) {
    if (!dest || mat === dest) {
        const a01 = mat[1],
            a02 = mat[2],
            a12 = mat[5];
        mat[1] = mat[3];
        mat[2] = mat[6];
        mat[3] = a01;
        mat[5] = mat[7];
        mat[6] = a02;
        mat[7] = a12;
        return mat;
    }
    dest[0] = mat[0];
    dest[1] = mat[3];
    dest[2] = mat[6];
    dest[3] = mat[1];
    dest[4] = mat[4];
    dest[5] = mat[7];
    dest[6] = mat[2];
    dest[7] = mat[5];
    dest[8] = mat[8];
    return dest;
};
mat3.transpose = transpose;
const d = function (u, t, s, r, q, B, y) {
    if (!y) {
        y = create();
    }
    const o = q * s - B * t;
    const A = B * u - r * s;
    const z = r * t - q * u;
    const x = 1 / Math.sqrt(o * o + A * A + z * z);
    const v = 1 / Math.sqrt(u * u + t * t + s * s);
    y[0] = o * x;
    y[3] = A * x;
    y[6] = z * x;
    y[2] = u * v;
    y[4] = t * v;
    y[8] = s * v;
    y[1] = y[4] * y[3] - y[8] * y[3];
    y[4] = y[8] * y[0] - y[2] * y[6];
    y[7] = y[2] * y[3] - y[5] * y[0];
    return y;
};
mat3.member315 = d;
const toMat4 = function (mat, dest?: any) {
    if (!dest) {
        dest = new Float32Array(16);
    }
    dest[15] = 1;
    dest[14] = 0;
    dest[13] = 0;
    dest[12] = 0;
    dest[11] = 0;
    dest[10] = mat[8];
    dest[9] = mat[7];
    dest[8] = mat[6];
    dest[7] = 0;
    dest[6] = mat[5];
    dest[5] = mat[4];
    dest[4] = mat[3];
    dest[3] = 0;
    dest[2] = mat[2];
    dest[1] = mat[1];
    dest[0] = mat[0];
    return dest;
};
mat3.toMat4 = toMat4;
const a = function (s, q) {
    if (s === undefined) {
        s = new Float32Array(4);
    }
    const o = 1 + q[0] + q[4] + q[8];
    if (o > 1e-8) {
        var r = Math.sqrt(o) * 2;
        s[0] = (q[7] - q[5]) / r;
        s[1] = (q[2] - q[6]) / r;
        s[2] = (q[3] - q[1]) / r;
        s[3] = 0.25 * r;
    } else if (q[0] > q[4] && q[0] > q[8]) {
        var r = Math.sqrt(1 + q[0] - q[4] - q[8]) * 2;
        s[0] = 0.25 * r;
        s[1] = (q[3] + q[1]) / r;
        s[2] = (q[2] + q[6]) / r;
        s[3] = (q[7] - q[5]) / r;
    } else if (q[4] > q[8]) {
        var r = Math.sqrt(1 + q[4] - q[0] - q[8]) * 2;
        s[0] = (q[3] + q[1]) / r;
        s[1] = 0.25 * r;
        s[2] = (q[7] + q[5]) / r;
        s[3] = (q[2] - q[6]) / r;
    } else {
        var r = Math.sqrt(1 + q[8] - q[0] - q[4]) * 2;
        s[0] = (q[2] + q[6]) / r;
        s[1] = (q[7] + q[5]) / r;
        s[2] = 0.25 * r;
        s[3] = (q[3] - q[1]) / r;
    }
    return s;
};
mat3.member317 = a;
const str = function (mat) {
    return (
        '[' +
        mat[0] +
        ', ' +
        mat[1] +
        ', ' +
        mat[2] +
        ', ' +
        mat[3] +
        ', ' +
        mat[4] +
        ', ' +
        mat[5] +
        ', ' +
        mat[6] +
        ', ' +
        mat[7] +
        ', ' +
        mat[8] +
        ']'
    );
};
mat3.str = str;
const b = function (D, B) {
    var u = D[0],
        s = D[1],
        r = D[2],
        F = D[3],
        E = D[4],
        C = D[5],
        z = D[6],
        y = D[7],
        x = D[8],
        v = x * E - C * y,
        q = -x * F + C * z,
        A = y * F - E * z,
        t = u * v + s * q + r * A,
        o;
    if (!t) {
        return null;
    }
    o = 1 / t;
    if (!B) {
        B = mat3.create();
    }
    B[0] = v * o;
    B[1] = (-x * s + r * y) * o;
    B[2] = (C * s - r * E) * o;
    B[3] = q * o;
    B[4] = (x * u - r * z) * o;
    B[5] = (-C * u + r * F) * o;
    B[6] = A * o;
    B[7] = (-y * u + s * z) * o;
    B[8] = (E * u - s * F) * o;
    return B;
};
mat3.inverse = b;
const j = function (r, q, u?: any) {
    if (!u) {
        u = q;
    }
    const o = q[0],
        t = q[1],
        s = q[2];
    u[0] = o * r[0] + t * r[3] + s * r[6];
    u[1] = o * r[1] + t * r[4] + s * r[7];
    u[2] = o * r[2] + t * r[5] + s * r[8];
    return u;
};
mat3.multiplyVec3 = j;
const h = function (o) {
    return o[0] * o[4] * o[8] + o[1] * o[5] * o[6] + o[2] * o[3] * o[7] - o[2] * o[4] * o[6] - o[1] * o[3] * o[8] - o[0] * o[5] * o[7];
};
mat3.determinant = h;
