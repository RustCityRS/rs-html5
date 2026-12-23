// 858 f.dqp, g.fqr, bootstrap.uu (module 140)
import type { NumericArray } from './NumericArray';
import { mat3 } from './mat3';
import { mat4 } from './mat4';

export const quat4 = {
    create,
    identity,
    fromAngleAxis<T extends NumericArray>(axis: ArrayLike<number>, angle: number, dest: T): T {
        const s = Math.sin(angle * 0.5);
        const c = Math.cos(angle * 0.5);
        dest[0] = axis[0] * s;
        dest[1] = axis[1] * s;
        dest[2] = axis[2] * s;
        dest[3] = c;
        return dest;
    },
    set,
    calculateW,
    dot,
    inverse,
    conjugate,
    negate,
    length(quat: ArrayLike<number>): number {
        const x = quat[0],
            y = quat[1],
            z = quat[2],
            w = quat[3];
        return Math.sqrt(x * x + y * y + z * z + w * w);
    },
    normalize,
    multiply,
    multiplyVec3,
    member334: toMat3,
    toMat4,
    slerp,
    member1357<T extends NumericArray>(dest: T, quat: ArrayLike<number>): T {
        const vector = [dest[0], dest[1], dest[2], 1];
        const inverse = identity();
        conjugate(quat, inverse);
        const result = identity();
        multiply(inverse, vector, result);
        multiply(result, quat);
        dest[0] = result[0];
        dest[1] = result[1];
        dest[2] = result[2];
        return dest;
    },
    member1358: nlerp,
    str(quat: ArrayLike<number>): string {
        return '[' + quat[0] + ', ' + quat[1] + ', ' + quat[2] + ', ' + quat[3] + ']';
    },
    member1359(quat: ArrayLike<number>): number {
        const x = quat[0],
            y = quat[1],
            z = quat[2],
            w = quat[3];
        return x * x + y * y + z * z + w * w;
    }
};

function create(quat?: ArrayLike<number>) {
    const dest = new Float32Array(4);
    if (quat) {
        dest[0] = quat[0];
        dest[1] = quat[1];
        dest[2] = quat[2];
        dest[3] = quat[3];
    }
    return dest;
}

function identity(dest?: undefined): Float32Array<ArrayBuffer>;
function identity<T extends NumericArray>(dest: T): T;
function identity(dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = create();
    }
    dest[0] = 0;
    dest[1] = 0;
    dest[2] = 0;
    dest[3] = 1;
    return dest;
}

function set<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T {
    dest[0] = quat[0];
    dest[1] = quat[1];
    dest[2] = quat[2];
    dest[3] = quat[3];
    return dest;
}

function calculateW<T extends NumericArray>(quat: T, dest?: undefined): T;
function calculateW<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function calculateW(quat: NumericArray, dest?: NumericArray): NumericArray {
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
}

function dot(quat: ArrayLike<number>, quat2: ArrayLike<number>): number {
    return quat[0] * quat2[0] + quat[1] * quat2[1] + quat[2] * quat2[2] + quat[3] * quat2[3];
}

function inverse<T extends NumericArray>(quat: T, dest?: undefined): T;
function inverse<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function inverse(quat: NumericArray, dest?: NumericArray): NumericArray {
    const q0 = quat[0],
        q1 = quat[1],
        q2 = quat[2],
        q3 = quat[3],
        dot = q0 * q0 + q1 * q1 + q2 * q2 + q3 * q3,
        invDot = dot ? 1 / dot : 0;
    if (!dest || quat === dest) {
        quat[0] *= -invDot;
        quat[1] *= -invDot;
        quat[2] *= -invDot;
        quat[3] *= invDot;
        return quat;
    }
    dest[0] = -quat[0] * invDot;
    dest[1] = -quat[1] * invDot;
    dest[2] = -quat[2] * invDot;
    dest[3] = quat[3] * invDot;
    return dest;
}

function conjugate<T extends NumericArray>(quat: T, dest?: undefined): T;
function conjugate<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function conjugate(quat: NumericArray, dest?: NumericArray): NumericArray {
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
}

function negate<T extends NumericArray>(quat: T, dest?: undefined): T;
function negate<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function negate(quat: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest || quat === dest) {
        quat[0] *= -1;
        quat[1] *= -1;
        quat[2] *= -1;
        quat[3] *= -1;
        return quat;
    }
    dest[0] = -quat[0];
    dest[1] = -quat[1];
    dest[2] = -quat[2];
    dest[3] = -quat[3];
    return dest;
}

function normalize<T extends NumericArray>(quat: T, dest?: undefined): T;
function normalize<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function normalize(quat: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = quat;
    }
    const x = quat[0],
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
    const invLength = 1 / len;
    dest[0] = x * invLength;
    dest[1] = y * invLength;
    dest[2] = z * invLength;
    dest[3] = w * invLength;
    return dest;
}

function multiply<T extends NumericArray>(quat: T, quat2: ArrayLike<number>, dest?: undefined): T;
function multiply<T extends NumericArray>(quat: ArrayLike<number>, quat2: ArrayLike<number>, dest: T): T;
function multiply(quat: NumericArray, quat2: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = quat;
    }
    const qax = quat[0],
        qay = quat[1],
        qaz = quat[2],
        qaw = quat[3],
        qbx = quat2[0],
        qby = quat2[1],
        qbz = quat2[2],
        qbw = quat2[3];
    dest[0] = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
    dest[1] = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
    dest[2] = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
    dest[3] = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
    return dest;
}

function multiplyVec3<T extends NumericArray>(quat: ArrayLike<number>, vec: T, dest?: undefined): T;
function multiplyVec3<T extends NumericArray>(quat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
function multiplyVec3(quat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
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
}

function toMat3(quat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
function toMat3<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function toMat3(quat: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = mat3.create();
    }
    const x = quat[0],
        y = quat[1],
        z = quat[2],
        w = quat[3],
        x2 = x + x,
        y2 = y + y,
        z2 = z + z,
        xx = x * x2,
        xy = x * y2,
        xz = x * z2,
        yy = y * y2,
        yz = y * z2,
        zz = z * z2,
        wx = w * x2,
        wy = w * y2,
        wz = w * z2;
    dest[0] = 1 - (yy + zz);
    dest[1] = xy + wz;
    dest[2] = xz - wy;
    dest[3] = xy - wz;
    dest[4] = 1 - (xx + zz);
    dest[5] = yz + wx;
    dest[6] = xz + wy;
    dest[7] = yz - wx;
    dest[8] = 1 - (xx + yy);
    return dest;
}

function toMat4(quat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
function toMat4<T extends NumericArray>(quat: ArrayLike<number>, dest: T): T;
function toMat4(quat: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = mat4.create();
    }
    const x = quat[0],
        y = quat[1],
        z = quat[2],
        w = quat[3],
        x2 = x + x,
        y2 = y + y,
        z2 = z + z,
        xx = x * x2,
        xy = x * y2,
        xz = x * z2,
        yy = y * y2,
        yz = y * z2,
        zz = z * z2,
        wx = w * x2,
        wy = w * y2,
        wz = w * z2;
    dest[0] = 1 - (yy + zz);
    dest[1] = xy + wz;
    dest[2] = xz - wy;
    dest[3] = 0;
    dest[4] = xy - wz;
    dest[5] = 1 - (xx + zz);
    dest[6] = yz + wx;
    dest[7] = 0;
    dest[8] = xz + wy;
    dest[9] = yz - wx;
    dest[10] = 1 - (xx + yy);
    dest[11] = 0;
    dest[12] = 0;
    dest[13] = 0;
    dest[14] = 0;
    dest[15] = 1;
    return dest;
}

function slerp<T extends NumericArray>(quat: T, quat2: ArrayLike<number>, amount: number, dest?: undefined): T;
function slerp<T extends NumericArray>(quat: ArrayLike<number>, quat2: ArrayLike<number>, amount: number, dest: T): T;
function slerp(quat: NumericArray, quat2: ArrayLike<number>, amount: number, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = quat;
    }
    const cosHalfTheta = quat[0] * quat2[0] + quat[1] * quat2[1] + quat[2] * quat2[2] + quat[3] * quat2[3];
    if (Math.abs(cosHalfTheta) >= 1) {
        if (dest !== quat) {
            dest[0] = quat[0];
            dest[1] = quat[1];
            dest[2] = quat[2];
            dest[3] = quat[3];
        }
        return dest;
    }
    const halfTheta = Math.acos(cosHalfTheta);
    const sinHalfTheta = Math.sqrt(1 - cosHalfTheta * cosHalfTheta);
    if (Math.abs(sinHalfTheta) < 0.001) {
        dest[0] = quat[0] * 0.5 + quat2[0] * 0.5;
        dest[1] = quat[1] * 0.5 + quat2[1] * 0.5;
        dest[2] = quat[2] * 0.5 + quat2[2] * 0.5;
        dest[3] = quat[3] * 0.5 + quat2[3] * 0.5;
        return dest;
    }
    const ratioA = Math.sin((1 - amount) * halfTheta) / sinHalfTheta;
    const ratioB = Math.sin(amount * halfTheta) / sinHalfTheta;
    dest[0] = quat[0] * ratioA + quat2[0] * ratioB;
    dest[1] = quat[1] * ratioA + quat2[1] * ratioB;
    dest[2] = quat[2] * ratioA + quat2[2] * ratioB;
    dest[3] = quat[3] * ratioA + quat2[3] * ratioB;
    return dest;
}

function nlerp<T extends NumericArray>(quat: T, quat2: ArrayLike<number>, amount: number, dest?: undefined): T;
function nlerp<T extends NumericArray>(quat: ArrayLike<number>, quat2: ArrayLike<number>, amount: number, dest: T): T;
function nlerp(quat: NumericArray, quat2: ArrayLike<number>, amount: number, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = quat;
    } else {
        set(quat, dest);
    }
    if (dot(quat, quat2) < 0) {
        negate(dest);
    }
    dest[0] *= 1 - amount;
    dest[1] *= 1 - amount;
    dest[2] *= 1 - amount;
    dest[3] *= 1 - amount;
    dest[0] += quat2[0] * amount;
    dest[1] += quat2[1] * amount;
    dest[2] += quat2[2] * amount;
    dest[3] += quat2[3] * amount;
    normalize(dest);
    return dest;
}
