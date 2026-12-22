// 858 f.dqp, g.fqr, bootstrap.uu (module 140)
import { mat3 } from './mat3';
import { mat4 } from './mat4';
export const quat4 = {} as {
    create: typeof create;
    identity: typeof identity;
    fromAngleAxis: typeof fromAngleAxis;
    set: typeof set;
    calculateW: typeof calculateW;
    dot: typeof dot;
    inverse: typeof inverse;
    conjugate: typeof conjugate;
    negate: typeof m;
    length: typeof length;
    normalize: typeof normalize;
    multiply: typeof multiply;
    multiplyVec3: typeof multiplyVec3;
    member334: typeof h;
    toMat4: typeof toMat4;
    slerp: typeof slerp;
    member1357: typeof b;
    member1358: typeof a;
    str: typeof str;
    member1359: typeof x;
};
const create = function (quat?: any) {
    const dest = new Float32Array(4);
    if (quat) {
        dest[0] = quat[0];
        dest[1] = quat[1];
        dest[2] = quat[2];
        dest[3] = quat[3];
    }
    return dest;
};
quat4.create = create;
const identity = function (dest?: any) {
    if (!dest) {
        dest = create();
    }
    dest[0] = 0;
    dest[1] = 0;
    dest[2] = 0;
    dest[3] = 1;
    return dest;
};
quat4.identity = identity;
const fromAngleAxis = function (axis, angle, dest) {
    const s = Math.sin(angle * 0.5);
    const c = Math.cos(angle * 0.5);
    dest[0] = axis[0] * s;
    dest[1] = axis[1] * s;
    dest[2] = axis[2] * s;
    dest[3] = c;
    return dest;
};
quat4.fromAngleAxis = fromAngleAxis;
const set = function (quat, dest) {
    dest[0] = quat[0];
    dest[1] = quat[1];
    dest[2] = quat[2];
    dest[3] = quat[3];
    return dest;
};
quat4.set = set;
const calculateW = function (quat, dest?: any) {
    const x = quat[0],
        y = quat[1],
        z = quat[2];
    if (!dest || quat === dest) {
        quat[3] = -Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
        return quat;
    }
    dest[0] = x;
    dest[1] = y;
    dest[2] = z;
    dest[3] = -Math.sqrt(Math.abs(1 - x * x - y * y - z * z));
    return dest;
};
quat4.calculateW = calculateW;
const dot = function (quat, quat2) {
    return quat[0] * quat2[0] + quat[1] * quat2[1] + quat[2] * quat2[2] + quat[3] * quat2[3];
};
quat4.dot = dot;
const inverse = function (quat, G) {
    var q0 = quat[0],
        q1 = quat[1],
        q2 = quat[2],
        q3 = quat[3],
        dot = q0 * q0 + q1 * q1 + q2 * q2 + q3 * q3,
        invDot = dot ? 1 / dot : 0;
    if (!G || quat === G) {
        quat[0] *= -invDot;
        quat[1] *= -invDot;
        quat[2] *= -invDot;
        quat[3] *= invDot;
        return quat;
    }
    G[0] = -quat[0] * invDot;
    G[1] = -quat[1] * invDot;
    G[2] = -quat[2] * invDot;
    G[3] = quat[3] * invDot;
    return G;
};
quat4.inverse = inverse;
const conjugate = function (quat, dest?: any) {
    if (!dest || quat === dest) {
        quat[0] *= -1;
        quat[1] *= -1;
        quat[2] *= -1;
        return quat;
    }
    dest[0] = -quat[0];
    dest[1] = -quat[1];
    dest[2] = -quat[2];
    dest[3] = quat[3];
    return dest;
};
quat4.conjugate = conjugate;
const m = function (z, A?: any) {
    if (!A || z === A) {
        z[0] *= -1;
        z[1] *= -1;
        z[2] *= -1;
        z[3] *= -1;
        return z;
    }
    A[0] = -z[0];
    A[1] = -z[1];
    A[2] = -z[2];
    A[3] = -z[3];
    return A;
};
quat4.negate = m;
const length = function (quat) {
    const x = quat[0],
        y = quat[1],
        z = quat[2],
        w = quat[3];
    return Math.sqrt(x * x + y * y + z * z + w * w);
};
quat4.length = length;
const normalize = function (quat, dest?: any) {
    if (!dest) {
        dest = quat;
    }
    var x = quat[0],
        y = quat[1],
        z = quat[2],
        w = quat[3],
        len = Math.sqrt(x * x + y * y + z * z + w * w);
    if (len === 0) {
        dest[0] = 0;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 0;
        return dest;
    }
    len = 1 / len;
    dest[0] = x * len;
    dest[1] = y * len;
    dest[2] = z * len;
    dest[3] = w * len;
    return dest;
};
quat4.normalize = normalize;
const multiply = function (quat, quat2, dest?: any) {
    if (!dest) {
        dest = quat;
    }
    const qax = quat[0],
        qay = quat[1],
        qaz = quat[2],
        qaw = quat[3],
        qbx = quat2[0],
        wby = quat2[1],
        qbz = quat2[2],
        qbw = quat2[3];
    dest[0] = qax * qbw + qaw * qbx + qay * qbz - qaz * wby;
    dest[1] = qay * qbw + qaw * wby + qaz * qbx - qax * qbz;
    dest[2] = qaz * qbw + qaw * qbz + qax * wby - qay * qbx;
    dest[3] = qaw * qbw - qax * qbx - qay * wby - qaz * qbz;
    return dest;
};
quat4.multiply = multiply;
const multiplyVec3 = function (quat, vec, dest?: any) {
    if (!dest) {
        dest = vec;
    }
    var x = vec[0],
        y = vec[1],
        z = vec[2],
        qx = quat[0],
        qy = quat[1],
        qz = quat[2],
        qw = quat[3],
        ix = qw * x + qy * z - qz * y,
        iy = qw * y + qz * x - qx * z,
        iz = qw * z + qx * y - qy * x,
        iw = -qx * x - qy * y - qz * z;
    dest[0] = ix * qw + iw * -qx + iy * -qz - iz * -qy;
    dest[1] = iy * qw + iw * -qy + iz * -qx - ix * -qz;
    dest[2] = iz * qw + iw * -qz + ix * -qy - iy * -qx;
    return dest;
};
quat4.multiplyVec3 = multiplyVec3;
const h = function (z, O) {
    if (!O) {
        O = mat3.create();
    }
    var J = z[0],
        I = z[1],
        F = z[2],
        K = z[3],
        P = J + J,
        C = I + I,
        L = F + F,
        D = J * P,
        B = J * C,
        A = J * L,
        N = I * C,
        M = I * L,
        Q = F * L,
        E = K * P,
        G = K * C,
        H = K * L;
    O[0] = 1 - (N + Q);
    O[1] = B + H;
    O[2] = A - G;
    O[3] = B - H;
    O[4] = 1 - (D + Q);
    O[5] = M + E;
    O[6] = A + G;
    O[7] = M - E;
    O[8] = 1 - (D + N);
    return O;
};
quat4.member334 = h;
const toMat4 = function (z, O) {
    if (!O) {
        O = mat4.create();
    }
    var J = z[0],
        I = z[1],
        F = z[2],
        K = z[3],
        P = J + J,
        C = I + I,
        L = F + F,
        D = J * P,
        B = J * C,
        A = J * L,
        N = I * C,
        M = I * L,
        Q = F * L,
        E = K * P,
        G = K * C,
        H = K * L;
    O[0] = 1 - (N + Q);
    O[1] = B + H;
    O[2] = A - G;
    O[3] = 0;
    O[4] = B - H;
    O[5] = 1 - (D + Q);
    O[6] = M + E;
    O[7] = 0;
    O[8] = A + G;
    O[9] = M - E;
    O[10] = 1 - (D + N);
    O[11] = 0;
    O[12] = 0;
    O[13] = 0;
    O[14] = 0;
    O[15] = 1;
    return O;
};
quat4.toMat4 = toMat4;
const slerp = function (quat, quat2, slerp, dest) {
    if (!dest) {
        dest = quat;
    }
    let cosHalfTheta = quat[0] * quat2[0] + quat[1] * quat2[1] + quat[2] * quat2[2] + quat[3] * quat2[3],
        halfTheta,
        sinHalfTheta,
        ratioA,
        ratioB;
    if (Math.abs(cosHalfTheta) >= 1) {
        if (dest !== quat) {
            dest[0] = quat[0];
            dest[1] = quat[1];
            dest[2] = quat[2];
            dest[3] = quat[3];
        }
        return dest;
    }
    halfTheta = Math.acos(cosHalfTheta);
    sinHalfTheta = Math.sqrt(1 - cosHalfTheta * cosHalfTheta);
    if (Math.abs(sinHalfTheta) < 0.001) {
        dest[0] = quat[0] * 0.5 + quat2[0] * 0.5;
        dest[1] = quat[1] * 0.5 + quat2[1] * 0.5;
        dest[2] = quat[2] * 0.5 + quat2[2] * 0.5;
        dest[3] = quat[3] * 0.5 + quat2[3] * 0.5;
        return dest;
    }
    ratioA = Math.sin((1 - slerp) * halfTheta) / sinHalfTheta;
    ratioB = Math.sin(slerp * halfTheta) / sinHalfTheta;
    dest[0] = quat[0] * ratioA + quat2[0] * ratioB;
    dest[1] = quat[1] * ratioA + quat2[1] * ratioB;
    dest[2] = quat[2] * ratioA + quat2[2] * ratioB;
    dest[3] = quat[3] * ratioA + quat2[3] * ratioB;
    return dest;
};
quat4.slerp = slerp;
const b = function (z, C) {
    const A = [z[0], z[1], z[2], 1];
    const B = identity();
    conjugate(C, B);
    const D = identity();
    multiply(B, A, D);
    multiply(D, C);
    z[0] = D[0];
    z[1] = D[1];
    z[2] = D[2];
    return z;
};
quat4.member1357 = b;
const a = function (A, C, z, B?: any) {
    if (!B) {
        B = A;
    } else {
        set(A, B);
    }
    if (dot(A, C) < 0) {
        m(B);
    }
    B[0] *= 1 - z;
    B[1] *= 1 - z;
    B[2] *= 1 - z;
    B[3] *= 1 - z;
    B[0] += C[0] * z;
    B[1] += C[1] * z;
    B[2] += C[2] * z;
    B[3] += C[3] * z;
    normalize(B);
    return B;
};
quat4.member1358 = a;
const str = function (z) {
    return '[' + z[0] + ', ' + z[1] + ', ' + z[2] + ', ' + z[3] + ']';
};
quat4.str = str;
const x = function (B) {
    const z = B[0],
        D = B[1],
        C = B[2],
        A = B[3];
    return z * z + D * D + C * C + A * A;
};
quat4.member1359 = x;
