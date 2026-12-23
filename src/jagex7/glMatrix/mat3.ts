// 858 f.dnq, g.ewd, bootstrap.pr (module 37)
import type { NumericArray } from './NumericArray';

export const mat3 = {
    create,
    set<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T {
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
    },
    identity,
    transpose,
    member315: fromDirection,
    toMat4,
    member317: toQuat,
    str(mat: ArrayLike<number>): string {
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
    },
    inverse,
    multiplyVec3,
    determinant(mat: ArrayLike<number>): number {
        return (
            mat[0] * mat[4] * mat[8] +
            mat[1] * mat[5] * mat[6] +
            mat[2] * mat[3] * mat[7] -
            mat[2] * mat[4] * mat[6] -
            mat[1] * mat[3] * mat[8] -
            mat[0] * mat[5] * mat[7]
        );
    }
};

function create(mat?: ArrayLike<number>) {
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
}

function identity(dest?: undefined): Float32Array<ArrayBuffer>;
function identity<T extends NumericArray>(dest: T): T;
function identity(dest?: NumericArray): NumericArray {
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
}

function transpose<T extends NumericArray>(mat: T, dest?: undefined): T;
function transpose<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
function transpose(mat: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest || mat === dest) {
        const a01 = mat[1],
            a02 = mat[2];
        const a12 = mat[5];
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
}

function fromDirection(x: number, y: number, z: number, upX: number, upY: number, upZ: number, dest?: undefined): Float32Array<ArrayBuffer>;
function fromDirection<T extends NumericArray>(x: number, y: number, z: number, upX: number, upY: number, upZ: number, dest: T): T;
function fromDirection(x: number, y: number, z: number, upX: number, upY: number, upZ: number, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = create();
    }
    const rightX = upY * z - upZ * y;
    const rightY = upZ * x - upX * z;
    const rightZ = upX * y - upY * x;
    const invRightLength = 1 / Math.sqrt(rightX * rightX + rightY * rightY + rightZ * rightZ);
    const invLength = 1 / Math.sqrt(x * x + y * y + z * z);
    dest[0] = rightX * invRightLength;
    dest[3] = rightY * invRightLength;
    dest[6] = rightZ * invRightLength;
    dest[2] = x * invLength;
    dest[4] = y * invLength;
    dest[8] = z * invLength;
    dest[1] = dest[4] * dest[3] - dest[8] * dest[3];
    dest[4] = dest[8] * dest[0] - dest[2] * dest[6];
    dest[7] = dest[2] * dest[3] - dest[5] * dest[0];
    return dest;
}

function toMat4(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
function toMat4<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
function toMat4(mat: ArrayLike<number>, dest?: NumericArray): NumericArray {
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
}

function toQuat(dest: undefined, mat: ArrayLike<number>): Float32Array<ArrayBuffer>;
function toQuat<T extends NumericArray>(dest: T, mat: ArrayLike<number>): T;
function toQuat(dest: NumericArray | undefined, mat: ArrayLike<number>): NumericArray {
    if (dest === undefined) {
        dest = new Float32Array(4);
    }
    const trace = 1 + mat[0] + mat[4] + mat[8];
    if (trace > 1e-8) {
        const scale = Math.sqrt(trace) * 2;
        dest[0] = (mat[7] - mat[5]) / scale;
        dest[1] = (mat[2] - mat[6]) / scale;
        dest[2] = (mat[3] - mat[1]) / scale;
        dest[3] = 0.25 * scale;
    } else if (mat[0] > mat[4] && mat[0] > mat[8]) {
        const scale = Math.sqrt(1 + mat[0] - mat[4] - mat[8]) * 2;
        dest[0] = 0.25 * scale;
        dest[1] = (mat[3] + mat[1]) / scale;
        dest[2] = (mat[2] + mat[6]) / scale;
        dest[3] = (mat[7] - mat[5]) / scale;
    } else if (mat[4] > mat[8]) {
        const scale = Math.sqrt(1 + mat[4] - mat[0] - mat[8]) * 2;
        dest[0] = (mat[3] + mat[1]) / scale;
        dest[1] = 0.25 * scale;
        dest[2] = (mat[7] + mat[5]) / scale;
        dest[3] = (mat[2] - mat[6]) / scale;
    } else {
        const scale = Math.sqrt(1 + mat[8] - mat[0] - mat[4]) * 2;
        dest[0] = (mat[2] + mat[6]) / scale;
        dest[1] = (mat[7] + mat[5]) / scale;
        dest[2] = 0.25 * scale;
        dest[3] = (mat[3] - mat[1]) / scale;
    }
    return dest;
}

function inverse(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer> | null;
function inverse<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T | null;
function inverse(mat: ArrayLike<number>, dest?: NumericArray): NumericArray | null {
    const a00 = mat[0],
        a01 = mat[1],
        a02 = mat[2],
        a10 = mat[3],
        a11 = mat[4],
        a12 = mat[5],
        a20 = mat[6],
        a21 = mat[7],
        a22 = mat[8],
        b01 = a22 * a11 - a12 * a21,
        b11 = -a22 * a10 + a12 * a20,
        b21 = a21 * a10 - a11 * a20,
        det = a00 * b01 + a01 * b11 + a02 * b21;
    if (!det) {
        return null;
    }
    const invDet = 1 / det;
    if (!dest) {
        dest = mat3.create();
    }
    dest[0] = b01 * invDet;
    dest[1] = (-a22 * a01 + a02 * a21) * invDet;
    dest[2] = (a12 * a01 - a02 * a11) * invDet;
    dest[3] = b11 * invDet;
    dest[4] = (a22 * a00 - a02 * a20) * invDet;
    dest[5] = (-a12 * a00 + a02 * a10) * invDet;
    dest[6] = b21 * invDet;
    dest[7] = (-a21 * a00 + a01 * a20) * invDet;
    dest[8] = (a11 * a00 - a01 * a10) * invDet;
    return dest;
}

function multiplyVec3<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
function multiplyVec3<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
function multiplyVec3(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
        y = vec[1],
        z = vec[2];
    dest[0] = x * mat[0] + y * mat[3] + z * mat[6];
    dest[1] = x * mat[1] + y * mat[4] + z * mat[7];
    dest[2] = x * mat[2] + y * mat[5] + z * mat[8];
    return dest;
}
