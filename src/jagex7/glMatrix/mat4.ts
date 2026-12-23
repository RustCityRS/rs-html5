// 858 f.ehx, g.evs, bootstrap.bmm (module 49)
import type { NumericArray } from './NumericArray';
import { mat3 } from './mat3';
import { vec3 } from './vec3';

export class mat4 {
    static create(mat?: ArrayLike<number>) {
        const dest = new Float32Array(16);
        if (mat) {
            dest[0] = mat[0];
            dest[1] = mat[1];
            dest[2] = mat[2];
            dest[3] = mat[3];
            dest[4] = mat[4];
            dest[5] = mat[5];
            dest[6] = mat[6];
            dest[7] = mat[7];
            dest[8] = mat[8];
            dest[9] = mat[9];
            dest[10] = mat[10];
            dest[11] = mat[11];
            dest[12] = mat[12];
            dest[13] = mat[13];
            dest[14] = mat[14];
            dest[15] = mat[15];
        }
        return dest;
    }

    static set<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T {
        dest[0] = mat[0];
        dest[1] = mat[1];
        dest[2] = mat[2];
        dest[3] = mat[3];
        dest[4] = mat[4];
        dest[5] = mat[5];
        dest[6] = mat[6];
        dest[7] = mat[7];
        dest[8] = mat[8];
        dest[9] = mat[9];
        dest[10] = mat[10];
        dest[11] = mat[11];
        dest[12] = mat[12];
        dest[13] = mat[13];
        dest[14] = mat[14];
        dest[15] = mat[15];
        return dest;
    }

    static identity(dest?: undefined): Float32Array<ArrayBuffer>;
    static identity<T extends NumericArray>(dest: T): T;
    static identity(dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        dest[0] = 1;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 0;
        dest[4] = 0;
        dest[5] = 1;
        dest[6] = 0;
        dest[7] = 0;
        dest[8] = 0;
        dest[9] = 0;
        dest[10] = 1;
        dest[11] = 0;
        dest[12] = 0;
        dest[13] = 0;
        dest[14] = 0;
        dest[15] = 1;
        return dest;
    }

    static transpose<T extends NumericArray>(mat: T, dest?: undefined): T;
    static transpose<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static transpose(mat: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest || mat === dest) {
            const a01 = mat[1],
                a02 = mat[2],
                a03 = mat[3],
                a12 = mat[6],
                a13 = mat[7];
            const a23 = mat[11];
            mat[1] = mat[4];
            mat[2] = mat[8];
            mat[3] = mat[12];
            mat[4] = a01;
            mat[6] = mat[9];
            mat[7] = mat[13];
            mat[8] = a02;
            mat[9] = a12;
            mat[11] = mat[14];
            mat[12] = a03;
            mat[13] = a13;
            mat[14] = a23;
            return mat;
        }
        dest[0] = mat[0];
        dest[1] = mat[4];
        dest[2] = mat[8];
        dest[3] = mat[12];
        dest[4] = mat[1];
        dest[5] = mat[5];
        dest[6] = mat[9];
        dest[7] = mat[13];
        dest[8] = mat[2];
        dest[9] = mat[6];
        dest[10] = mat[10];
        dest[11] = mat[14];
        dest[12] = mat[3];
        dest[13] = mat[7];
        dest[14] = mat[11];
        dest[15] = mat[15];
        return dest;
    }

    static determinant(mat: ArrayLike<number>): number {
        const a00 = mat[0],
            a01 = mat[1],
            a02 = mat[2],
            a03 = mat[3],
            a10 = mat[4],
            a11 = mat[5],
            a12 = mat[6],
            a13 = mat[7],
            a20 = mat[8],
            a21 = mat[9],
            a22 = mat[10],
            a23 = mat[11],
            a30 = mat[12],
            a31 = mat[13],
            a32 = mat[14];
        const a33 = mat[15];
        return (
            a30 * a21 * a12 * a03 -
            a20 * a31 * a12 * a03 -
            a30 * a11 * a22 * a03 +
            a10 * a31 * a22 * a03 +
            a20 * a11 * a32 * a03 -
            a10 * a21 * a32 * a03 -
            a30 * a21 * a02 * a13 +
            a20 * a31 * a02 * a13 +
            a30 * a01 * a22 * a13 -
            a00 * a31 * a22 * a13 -
            a20 * a01 * a32 * a13 +
            a00 * a21 * a32 * a13 +
            a30 * a11 * a02 * a23 -
            a10 * a31 * a02 * a23 -
            a30 * a01 * a12 * a23 +
            a00 * a31 * a12 * a23 +
            a10 * a01 * a32 * a23 -
            a00 * a11 * a32 * a23 -
            a20 * a11 * a02 * a33 +
            a10 * a21 * a02 * a33 +
            a20 * a01 * a12 * a33 -
            a00 * a21 * a12 * a33 -
            a10 * a01 * a22 * a33 +
            a00 * a11 * a22 * a33
        );
    }

    static member335(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static member335<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static member335(mat: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec3.create();
        }
        mat4.member334(mat, rotationScratch);
        mat3.transpose(rotationScratch);
        dest[0] = mat[12];
        dest[1] = mat[13];
        dest[2] = mat[14];
        vec3.scale(dest, -1);
        mat3.multiplyVec3(rotationScratch, dest);
        return dest;
    }

    static inverse<T extends NumericArray>(mat: T, dest?: undefined): T | null;
    static inverse<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T | null;
    static inverse(mat: NumericArray, dest?: NumericArray): NumericArray | null {
        if (!dest) {
            dest = mat;
        }
        const a00 = mat[0],
            a01 = mat[1],
            a02 = mat[2],
            a03 = mat[3],
            a10 = mat[4],
            a11 = mat[5],
            a12 = mat[6],
            a13 = mat[7],
            a20 = mat[8],
            a21 = mat[9],
            a22 = mat[10],
            a23 = mat[11],
            a30 = mat[12],
            a31 = mat[13],
            a32 = mat[14],
            a33 = mat[15],
            b00 = a00 * a11 - a01 * a10,
            b01 = a00 * a12 - a02 * a10,
            b02 = a00 * a13 - a03 * a10,
            b03 = a01 * a12 - a02 * a11,
            b04 = a01 * a13 - a03 * a11,
            b05 = a02 * a13 - a03 * a12,
            b06 = a20 * a31 - a21 * a30,
            b07 = a20 * a32 - a22 * a30,
            b08 = a20 * a33 - a23 * a30,
            b09 = a21 * a32 - a22 * a31,
            b10 = a21 * a33 - a23 * a31,
            b11 = a22 * a33 - a23 * a32,
            det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
        if (!det) {
            return null;
        }
        const invDet = 1 / det;
        dest[0] = (a11 * b11 - a12 * b10 + a13 * b09) * invDet;
        dest[1] = (-a01 * b11 + a02 * b10 - a03 * b09) * invDet;
        dest[2] = (a31 * b05 - a32 * b04 + a33 * b03) * invDet;
        dest[3] = (-a21 * b05 + a22 * b04 - a23 * b03) * invDet;
        dest[4] = (-a10 * b11 + a12 * b08 - a13 * b07) * invDet;
        dest[5] = (a00 * b11 - a02 * b08 + a03 * b07) * invDet;
        dest[6] = (-a30 * b05 + a32 * b02 - a33 * b01) * invDet;
        dest[7] = (a20 * b05 - a22 * b02 + a23 * b01) * invDet;
        dest[8] = (a10 * b10 - a11 * b08 + a13 * b06) * invDet;
        dest[9] = (-a00 * b10 + a01 * b08 - a03 * b06) * invDet;
        dest[10] = (a30 * b04 - a31 * b02 + a33 * b00) * invDet;
        dest[11] = (-a20 * b04 + a21 * b02 - a23 * b00) * invDet;
        dest[12] = (-a10 * b09 + a11 * b07 - a12 * b06) * invDet;
        dest[13] = (a00 * b09 - a01 * b07 + a02 * b06) * invDet;
        dest[14] = (-a30 * b03 + a31 * b01 - a32 * b00) * invDet;
        dest[15] = (a20 * b03 - a21 * b01 + a22 * b00) * invDet;
        return dest;
    }

    static toRotationMat(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static toRotationMat<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static toRotationMat(mat: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        dest[0] = mat[0];
        dest[1] = mat[1];
        dest[2] = mat[2];
        dest[3] = mat[3];
        dest[4] = mat[4];
        dest[5] = mat[5];
        dest[6] = mat[6];
        dest[7] = mat[7];
        dest[8] = mat[8];
        dest[9] = mat[9];
        dest[10] = mat[10];
        dest[11] = mat[11];
        dest[12] = 0;
        dest[13] = 0;
        dest[14] = 0;
        dest[15] = 1;
        return dest;
    }

    static member334(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static member334<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static member334(mat: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat3.create();
        }
        dest[0] = mat[0];
        dest[1] = mat[1];
        dest[2] = mat[2];
        dest[3] = mat[4];
        dest[4] = mat[5];
        dest[5] = mat[6];
        dest[6] = mat[8];
        dest[7] = mat[9];
        dest[8] = mat[10];
        return dest;
    }

    static toInverseMat3(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer> | null;
    static toInverseMat3<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T | null;
    static toInverseMat3(mat: ArrayLike<number>, dest?: NumericArray): NumericArray | null {
        const a00 = mat[0],
            a01 = mat[1],
            a02 = mat[2],
            a10 = mat[4],
            a11 = mat[5],
            a12 = mat[6],
            a20 = mat[8],
            a21 = mat[9],
            a22 = mat[10],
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

    static multiply<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
    static multiply<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
    static multiply(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = a;
        }
        const a00 = a[0],
            a01 = a[1],
            a02 = a[2],
            a03 = a[3],
            a10 = a[4],
            a11 = a[5],
            a12 = a[6],
            a13 = a[7],
            a20 = a[8],
            a21 = a[9],
            a22 = a[10],
            a23 = a[11],
            a30 = a[12],
            a31 = a[13],
            a32 = a[14],
            a33 = a[15],
            b00 = b[0],
            b01 = b[1],
            b02 = b[2],
            b03 = b[3],
            b10 = b[4],
            b11 = b[5],
            b12 = b[6],
            b13 = b[7],
            b20 = b[8],
            b21 = b[9],
            b22 = b[10],
            b23 = b[11],
            b30 = b[12],
            b31 = b[13],
            b32 = b[14];
        const b33 = b[15];
        dest[0] = b00 * a00 + b01 * a10 + b02 * a20 + b03 * a30;
        dest[1] = b00 * a01 + b01 * a11 + b02 * a21 + b03 * a31;
        dest[2] = b00 * a02 + b01 * a12 + b02 * a22 + b03 * a32;
        dest[3] = b00 * a03 + b01 * a13 + b02 * a23 + b03 * a33;
        dest[4] = b10 * a00 + b11 * a10 + b12 * a20 + b13 * a30;
        dest[5] = b10 * a01 + b11 * a11 + b12 * a21 + b13 * a31;
        dest[6] = b10 * a02 + b11 * a12 + b12 * a22 + b13 * a32;
        dest[7] = b10 * a03 + b11 * a13 + b12 * a23 + b13 * a33;
        dest[8] = b20 * a00 + b21 * a10 + b22 * a20 + b23 * a30;
        dest[9] = b20 * a01 + b21 * a11 + b22 * a21 + b23 * a31;
        dest[10] = b20 * a02 + b21 * a12 + b22 * a22 + b23 * a32;
        dest[11] = b20 * a03 + b21 * a13 + b22 * a23 + b23 * a33;
        dest[12] = b30 * a00 + b31 * a10 + b32 * a20 + b33 * a30;
        dest[13] = b30 * a01 + b31 * a11 + b32 * a21 + b33 * a31;
        dest[14] = b30 * a02 + b31 * a12 + b32 * a22 + b33 * a32;
        dest[15] = b30 * a03 + b31 * a13 + b32 * a23 + b33 * a33;
        return dest;
    }

    static member338<T extends NumericArray>(a: T, b: ArrayLike<number>, dest: undefined, offset: number): T;
    static member338<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T, offset: number): T;
    static member338(a: NumericArray, b: ArrayLike<number>, dest: NumericArray | undefined, offset: number): NumericArray {
        if (!dest) {
            dest = a;
        }
        const a00 = a[0],
            a01 = a[1],
            a02 = a[2],
            a03 = a[3],
            a10 = a[4],
            a11 = a[5],
            a12 = a[6],
            a13 = a[7],
            a20 = a[8],
            a21 = a[9],
            a22 = a[10],
            a23 = a[11],
            a30 = a[12],
            a31 = a[13],
            a32 = a[14],
            a33 = a[15],
            b00 = b[offset + 0],
            b01 = b[offset + 1],
            b02 = b[offset + 2],
            b03 = b[offset + 3],
            b10 = b[offset + 4],
            b11 = b[offset + 5],
            b12 = b[offset + 6],
            b13 = b[offset + 7],
            b20 = b[offset + 8],
            b21 = b[offset + 9],
            b22 = b[offset + 10],
            b23 = b[offset + 11],
            b30 = b[offset + 12],
            b31 = b[offset + 13],
            b32 = b[offset + 14];
        const b33 = b[offset + 15];
        dest[offset + 0] = b00 * a00 + b01 * a10 + b02 * a20 + b03 * a30;
        dest[offset + 1] = b00 * a01 + b01 * a11 + b02 * a21 + b03 * a31;
        dest[offset + 2] = b00 * a02 + b01 * a12 + b02 * a22 + b03 * a32;
        dest[offset + 3] = b00 * a03 + b01 * a13 + b02 * a23 + b03 * a33;
        dest[offset + 4] = b10 * a00 + b11 * a10 + b12 * a20 + b13 * a30;
        dest[offset + 5] = b10 * a01 + b11 * a11 + b12 * a21 + b13 * a31;
        dest[offset + 6] = b10 * a02 + b11 * a12 + b12 * a22 + b13 * a32;
        dest[offset + 7] = b10 * a03 + b11 * a13 + b12 * a23 + b13 * a33;
        dest[offset + 8] = b20 * a00 + b21 * a10 + b22 * a20 + b23 * a30;
        dest[offset + 9] = b20 * a01 + b21 * a11 + b22 * a21 + b23 * a31;
        dest[offset + 10] = b20 * a02 + b21 * a12 + b22 * a22 + b23 * a32;
        dest[offset + 11] = b20 * a03 + b21 * a13 + b22 * a23 + b23 * a33;
        dest[offset + 12] = b30 * a00 + b31 * a10 + b32 * a20 + b33 * a30;
        dest[offset + 13] = b30 * a01 + b31 * a11 + b32 * a21 + b33 * a31;
        dest[offset + 14] = b30 * a02 + b31 * a12 + b32 * a22 + b33 * a32;
        dest[offset + 15] = b30 * a03 + b31 * a13 + b32 * a23 + b33 * a33;
        return dest;
    }

    static member339<T extends NumericArray>(a: T, b: ArrayLike<number>, dest: undefined, offset: number): T;
    static member339<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T, offset: number): T;
    static member339(a: NumericArray, b: ArrayLike<number>, dest: NumericArray | undefined, offset: number): NumericArray {
        if (!dest) {
            dest = a;
        }
        const a00 = a[0];
        const a01 = a[1];
        const a02 = a[2];
        const a10 = a[4];
        const a11 = a[5];
        const a12 = a[6];
        const a20 = a[8];
        const a21 = a[9];
        const a22 = a[10];
        const a30 = a[12];
        const a31 = a[13];
        const a32 = a[14];
        const b00 = b[offset + 0];
        const b01 = b[offset + 1];
        const b02 = b[offset + 2];
        const b03 = 0;
        const b10 = b[offset + 3];
        const b11 = b[offset + 4];
        const b12 = b[offset + 5];
        const b13 = 0;
        const b20 = b[offset + 6];
        const b21 = b[offset + 7];
        const b22 = b[offset + 8];
        const b23 = 0;
        const b30 = b[offset + 9];
        const b31 = b[offset + 10];
        const b32 = b[offset + 11];
        const b33 = 1;
        dest[offset + 0] = b00 * a00 + b01 * a10 + b02 * a20 + b03 * a30;
        dest[offset + 1] = b00 * a01 + b01 * a11 + b02 * a21 + b03 * a31;
        dest[offset + 2] = b00 * a02 + b01 * a12 + b02 * a22 + b03 * a32;
        dest[offset + 3] = b10 * a00 + b11 * a10 + b12 * a20 + b13 * a30;
        dest[offset + 4] = b10 * a01 + b11 * a11 + b12 * a21 + b13 * a31;
        dest[offset + 5] = b10 * a02 + b11 * a12 + b12 * a22 + b13 * a32;
        dest[offset + 6] = b20 * a00 + b21 * a10 + b22 * a20 + b23 * a30;
        dest[offset + 7] = b20 * a01 + b21 * a11 + b22 * a21 + b23 * a31;
        dest[offset + 8] = b20 * a02 + b21 * a12 + b22 * a22 + b23 * a32;
        dest[offset + 9] = b30 * a00 + b31 * a10 + b32 * a20 + b33 * a30;
        dest[offset + 10] = b30 * a01 + b31 * a11 + b32 * a21 + b33 * a31;
        dest[offset + 11] = b30 * a02 + b31 * a12 + b32 * a22 + b33 * a32;
        return dest;
    }

    static multiplyVec3<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
    static multiplyVec3<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static multiplyVec3(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        dest[0] = mat[0] * x + mat[4] * y + mat[8] * z + mat[12];
        dest[1] = mat[1] * x + mat[5] * y + mat[9] * z + mat[13];
        dest[2] = mat[2] * x + mat[6] * y + mat[10] * z + mat[14];
        return dest;
    }

    static member340<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
    static member340<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static member340(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        dest[0] = mat[0] * x + mat[4] * y + mat[8] * z;
        dest[1] = mat[1] * x + mat[5] * y + mat[9] * z;
        dest[2] = mat[2] * x + mat[6] * y + mat[10] * z;
        return dest;
    }

    static member341<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
    static member341<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static member341(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        dest[0] = mat[0] * x + mat[3] * y + mat[6] * z + mat[9];
        dest[1] = mat[1] * x + mat[4] * y + mat[7] * z + mat[10];
        dest[2] = mat[2] * x + mat[5] * y + mat[8] * z + mat[11];
        return dest;
    }

    static member342<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest: undefined, offset: number): T;
    static member342<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T, offset: number): T;
    static member342(mat: ArrayLike<number>, vec: NumericArray, dest: NumericArray | undefined, offset: number): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        dest[0] = mat[offset + 0] * x + mat[offset + 4] * y + mat[offset + 8] * z + mat[offset + 12];
        dest[1] = mat[offset + 1] * x + mat[offset + 5] * y + mat[offset + 9] * z + mat[offset + 13];
        dest[2] = mat[offset + 2] * x + mat[offset + 6] * y + mat[offset + 10] * z + mat[offset + 14];
        return dest;
    }

    static member343<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest: undefined, offset: number): T;
    static member343<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T, offset: number): T;
    static member343(mat: ArrayLike<number>, vec: NumericArray, dest: NumericArray | undefined, offset: number): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        dest[0] = mat[offset + 0] * x + mat[offset + 3] * y + mat[offset + 6] * z + mat[offset + 9];
        dest[1] = mat[offset + 1] * x + mat[offset + 4] * y + mat[offset + 7] * z + mat[offset + 10];
        dest[2] = mat[offset + 2] * x + mat[offset + 5] * y + mat[offset + 8] * z + mat[offset + 11];
        return dest;
    }

    static multiplyVec4<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
    static multiplyVec4<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static multiplyVec4(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1],
            z = vec[2],
            w = vec[3];
        dest[0] = mat[0] * x + mat[4] * y + mat[8] * z + mat[12] * w;
        dest[1] = mat[1] * x + mat[5] * y + mat[9] * z + mat[13] * w;
        dest[2] = mat[2] * x + mat[6] * y + mat[10] * z + mat[14] * w;
        dest[3] = mat[3] * x + mat[7] * y + mat[11] * z + mat[15] * w;
        return dest;
    }

    static translate<T extends NumericArray>(mat: T, vec: ArrayLike<number>, dest?: undefined): T;
    static translate<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static translate(mat: NumericArray, vec: ArrayLike<number>, dest?: NumericArray): NumericArray {
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        if (!dest || mat === dest) {
            mat[12] = mat[0] * x + mat[4] * y + mat[8] * z + mat[12];
            mat[13] = mat[1] * x + mat[5] * y + mat[9] * z + mat[13];
            mat[14] = mat[2] * x + mat[6] * y + mat[10] * z + mat[14];
            mat[15] = mat[3] * x + mat[7] * y + mat[11] * z + mat[15];
            return mat;
        }
        const a00 = mat[0];
        const a01 = mat[1];
        const a02 = mat[2];
        const a03 = mat[3];
        const a10 = mat[4];
        const a11 = mat[5];
        const a12 = mat[6];
        const a13 = mat[7];
        const a20 = mat[8];
        const a21 = mat[9];
        const a22 = mat[10];
        const a23 = mat[11];
        dest[0] = a00;
        dest[1] = a01;
        dest[2] = a02;
        dest[3] = a03;
        dest[4] = a10;
        dest[5] = a11;
        dest[6] = a12;
        dest[7] = a13;
        dest[8] = a20;
        dest[9] = a21;
        dest[10] = a22;
        dest[11] = a23;
        dest[12] = a00 * x + a10 * y + a20 * z + mat[12];
        dest[13] = a01 * x + a11 * y + a21 * z + mat[13];
        dest[14] = a02 * x + a12 * y + a22 * z + mat[14];
        dest[15] = a03 * x + a13 * y + a23 * z + mat[15];
        return dest;
    }

    static scale<T extends NumericArray>(mat: T, vec: ArrayLike<number>, dest?: undefined): T;
    static scale<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static scale(mat: NumericArray, vec: ArrayLike<number>, dest?: NumericArray): NumericArray {
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        if (!dest || mat === dest) {
            mat[0] *= x;
            mat[1] *= x;
            mat[2] *= x;
            mat[3] *= x;
            mat[4] *= y;
            mat[5] *= y;
            mat[6] *= y;
            mat[7] *= y;
            mat[8] *= z;
            mat[9] *= z;
            mat[10] *= z;
            mat[11] *= z;
            return mat;
        }
        dest[0] = mat[0] * x;
        dest[1] = mat[1] * x;
        dest[2] = mat[2] * x;
        dest[3] = mat[3] * x;
        dest[4] = mat[4] * y;
        dest[5] = mat[5] * y;
        dest[6] = mat[6] * y;
        dest[7] = mat[7] * y;
        dest[8] = mat[8] * z;
        dest[9] = mat[9] * z;
        dest[10] = mat[10] * z;
        dest[11] = mat[11] * z;
        dest[12] = mat[12];
        dest[13] = mat[13];
        dest[14] = mat[14];
        dest[15] = mat[15];
        return dest;
    }

    static rotate<T extends NumericArray>(mat: T, angle: number, axis: ArrayLike<number>, dest?: undefined): T | null;
    static rotate<T extends NumericArray>(mat: ArrayLike<number>, angle: number, axis: ArrayLike<number>, dest: T): T | null;
    static rotate(mat: NumericArray, angle: number, axis: ArrayLike<number>, dest?: NumericArray): NumericArray | null {
        let x = axis[0],
            y = axis[1],
            z = axis[2],
            len = Math.sqrt(x * x + y * y + z * z);
        if (!len) {
            return null;
        }
        if (len !== 1) {
            len = 1 / len;
            x *= len;
            y *= len;
            z *= len;
        }
        const s = Math.sin(angle);
        const c = Math.cos(angle);
        const t = 1 - c;
        const a00 = mat[0];
        const a01 = mat[1];
        const a02 = mat[2];
        const a03 = mat[3];
        const a10 = mat[4];
        const a11 = mat[5];
        const a12 = mat[6];
        const a13 = mat[7];
        const a20 = mat[8];
        const a21 = mat[9];
        const a22 = mat[10];
        const a23 = mat[11];
        const b00 = x * x * t + c;
        const b01 = y * x * t + z * s;
        const b02 = z * x * t - y * s;
        const b10 = x * y * t - z * s;
        const b11 = y * y * t + c;
        const b12 = z * y * t + x * s;
        const b20 = x * z * t + y * s;
        const b21 = y * z * t - x * s;
        const b22 = z * z * t + c;
        if (!dest) {
            dest = mat;
        } else if (mat !== dest) {
            dest[12] = mat[12];
            dest[13] = mat[13];
            dest[14] = mat[14];
            dest[15] = mat[15];
        }
        dest[0] = a00 * b00 + a10 * b01 + a20 * b02;
        dest[1] = a01 * b00 + a11 * b01 + a21 * b02;
        dest[2] = a02 * b00 + a12 * b01 + a22 * b02;
        dest[3] = a03 * b00 + a13 * b01 + a23 * b02;
        dest[4] = a00 * b10 + a10 * b11 + a20 * b12;
        dest[5] = a01 * b10 + a11 * b11 + a21 * b12;
        dest[6] = a02 * b10 + a12 * b11 + a22 * b12;
        dest[7] = a03 * b10 + a13 * b11 + a23 * b12;
        dest[8] = a00 * b20 + a10 * b21 + a20 * b22;
        dest[9] = a01 * b20 + a11 * b21 + a21 * b22;
        dest[10] = a02 * b20 + a12 * b21 + a22 * b22;
        dest[11] = a03 * b20 + a13 * b21 + a23 * b22;
        return dest;
    }

    static rotateX<T extends NumericArray>(mat: T, angle: number, dest?: undefined): T;
    static rotateX<T extends NumericArray>(mat: ArrayLike<number>, angle: number, dest: T): T;
    static rotateX(mat: NumericArray, angle: number, dest?: NumericArray): NumericArray {
        const s = Math.sin(angle),
            c = Math.cos(angle),
            a10 = mat[4],
            a11 = mat[5],
            a12 = mat[6],
            a13 = mat[7],
            a20 = mat[8],
            a21 = mat[9],
            a22 = mat[10];
        const a23 = mat[11];
        if (!dest) {
            dest = mat;
        } else if (mat !== dest) {
            dest[0] = mat[0];
            dest[1] = mat[1];
            dest[2] = mat[2];
            dest[3] = mat[3];
            dest[12] = mat[12];
            dest[13] = mat[13];
            dest[14] = mat[14];
            dest[15] = mat[15];
        }
        dest[4] = a10 * c + a20 * s;
        dest[5] = a11 * c + a21 * s;
        dest[6] = a12 * c + a22 * s;
        dest[7] = a13 * c + a23 * s;
        dest[8] = a10 * -s + a20 * c;
        dest[9] = a11 * -s + a21 * c;
        dest[10] = a12 * -s + a22 * c;
        dest[11] = a13 * -s + a23 * c;
        return dest;
    }

    static rotateY<T extends NumericArray>(mat: T, angle: number, dest?: undefined): T;
    static rotateY<T extends NumericArray>(mat: ArrayLike<number>, angle: number, dest: T): T;
    static rotateY(mat: NumericArray, angle: number, dest?: NumericArray): NumericArray {
        const s = Math.sin(angle),
            c = Math.cos(angle),
            a00 = mat[0],
            a01 = mat[1],
            a02 = mat[2],
            a03 = mat[3],
            a20 = mat[8],
            a21 = mat[9],
            a22 = mat[10];
        const a23 = mat[11];
        if (!dest) {
            dest = mat;
        } else if (mat !== dest) {
            dest[4] = mat[4];
            dest[5] = mat[5];
            dest[6] = mat[6];
            dest[7] = mat[7];
            dest[12] = mat[12];
            dest[13] = mat[13];
            dest[14] = mat[14];
            dest[15] = mat[15];
        }
        dest[0] = a00 * c + a20 * -s;
        dest[1] = a01 * c + a21 * -s;
        dest[2] = a02 * c + a22 * -s;
        dest[3] = a03 * c + a23 * -s;
        dest[8] = a00 * s + a20 * c;
        dest[9] = a01 * s + a21 * c;
        dest[10] = a02 * s + a22 * c;
        dest[11] = a03 * s + a23 * c;
        return dest;
    }

    static rotateZ<T extends NumericArray>(mat: T, angle: number, dest?: undefined): T;
    static rotateZ<T extends NumericArray>(mat: ArrayLike<number>, angle: number, dest: T): T;
    static rotateZ(mat: NumericArray, angle: number, dest?: NumericArray): NumericArray {
        const s = Math.sin(angle),
            c = Math.cos(angle),
            a00 = mat[0],
            a01 = mat[1],
            a02 = mat[2],
            a03 = mat[3],
            a10 = mat[4],
            a11 = mat[5],
            a12 = mat[6];
        const a13 = mat[7];
        if (!dest) {
            dest = mat;
        } else if (mat !== dest) {
            dest[8] = mat[8];
            dest[9] = mat[9];
            dest[10] = mat[10];
            dest[11] = mat[11];
            dest[12] = mat[12];
            dest[13] = mat[13];
            dest[14] = mat[14];
            dest[15] = mat[15];
        }
        dest[0] = a00 * c + a10 * s;
        dest[1] = a01 * c + a11 * s;
        dest[2] = a02 * c + a12 * s;
        dest[3] = a03 * c + a13 * s;
        dest[4] = a00 * -s + a10 * c;
        dest[5] = a01 * -s + a11 * c;
        dest[6] = a02 * -s + a12 * c;
        dest[7] = a03 * -s + a13 * c;
        return dest;
    }

    static frustum(
        left: number,
        right: number,
        bottom: number,
        top: number,
        near: number,
        far: number,
        dest?: undefined
    ): Float32Array<ArrayBuffer>;
    static frustum<T extends NumericArray>(left: number, right: number, bottom: number, top: number, near: number, far: number, dest: T): T;
    static frustum(left: number, right: number, bottom: number, top: number, near: number, far: number, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        const rl = right - left,
            tb = top - bottom,
            fn = far - near;
        dest[0] = (near * 2) / rl;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 0;
        dest[4] = 0;
        dest[5] = (near * 2) / tb;
        dest[6] = 0;
        dest[7] = 0;
        dest[8] = (right + left) / rl;
        dest[9] = (top + bottom) / tb;
        dest[10] = -(far + near) / fn;
        dest[11] = -1;
        dest[12] = 0;
        dest[13] = 0;
        dest[14] = -(far * near * 2) / fn;
        dest[15] = 0;
        return dest;
    }

    static perspective(fov: number, aspect: number, near: number, far: number, dest?: undefined): Float32Array<ArrayBuffer>;
    static perspective<T extends NumericArray>(fov: number, aspect: number, near: number, far: number, dest: T): T;
    static perspective(fov: number, aspect: number, near: number, far: number, dest?: NumericArray): NumericArray {
        const height = near * Math.tan((fov * Math.PI) / 360),
            width = height * aspect;
        return mat4.frustum(-width, width, -height, height, near, far, dest ?? mat4.create());
    }

    static member350(
        x: number,
        y: number,
        width: number,
        height: number,
        fov: number,
        aspect: number,
        near: number,
        far: number,
        dest?: undefined
    ): Float32Array<ArrayBuffer>;
    static member350<T extends NumericArray>(
        x: number,
        y: number,
        width: number,
        height: number,
        fov: number,
        aspect: number,
        near: number,
        far: number,
        dest: T
    ): T;
    static member350(
        x: number,
        y: number,
        width: number,
        height: number,
        fov: number,
        aspect: number,
        near: number,
        far: number,
        dest?: NumericArray
    ): NumericArray {
        const halfHeight = near * Math.tan((fov * Math.PI) / 360);
        const halfWidth = halfHeight * aspect;
        const centerX = (-2 * x * halfWidth) / width;
        const centerY = (-2 * y * halfHeight) / height;
        return mat4.frustum(
            -halfWidth + centerX,
            halfWidth + centerX,
            -halfHeight + centerY,
            halfHeight + centerY,
            near,
            far,
            dest ?? mat4.create()
        );
    }

    static ortho(
        left: number,
        right: number,
        bottom: number,
        top: number,
        near: number,
        far: number,
        dest?: undefined
    ): Float32Array<ArrayBuffer>;
    static ortho<T extends NumericArray>(left: number, right: number, bottom: number, top: number, near: number, far: number, dest: T): T;
    static ortho(left: number, right: number, bottom: number, top: number, near: number, far: number, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        const rl = right - left,
            tb = top - bottom,
            fn = far - near;
        dest[0] = 2 / rl;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 0;
        dest[4] = 0;
        dest[5] = 2 / tb;
        dest[6] = 0;
        dest[7] = 0;
        dest[8] = 0;
        dest[9] = 0;
        dest[10] = -2 / fn;
        dest[11] = 0;
        dest[12] = -(left + right) / rl;
        dest[13] = -(top + bottom) / tb;
        dest[14] = -(far + near) / fn;
        dest[15] = 1;
        return dest;
    }

    static lookAt(center: ArrayLike<number>, eye: ArrayLike<number>, up: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static lookAt<T extends NumericArray>(center: ArrayLike<number>, eye: ArrayLike<number>, up: ArrayLike<number>, dest: T): T;
    static lookAt(center: ArrayLike<number>, eye: ArrayLike<number>, up: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        const centerX = center[0],
            centerY = center[1],
            centerZ = center[2],
            upX = up[0],
            upY = up[1],
            upZ = up[2],
            eyeX = eye[0],
            eyeY = eye[1],
            eyeZ = eye[2];
        if (centerX === eyeX && centerY === eyeY && centerZ === eyeZ) {
            return mat4.identity(dest);
        }
        let z0 = eyeX - centerX;
        let z1 = eyeY - centerY;
        let z2 = eyeZ - centerZ;
        let len = Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
        z0 /= len;
        z1 /= len;
        z2 /= len;
        let x0 = z2 * upY - z1 * upZ;
        let x1 = z0 * upZ - z2 * upX;
        let x2 = z1 * upX - z0 * upY;
        len = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
        x0 /= len;
        x1 /= len;
        x2 /= len;
        let y0 = z1 * x2 - z2 * x1;
        let y1 = z2 * x0 - z0 * x2;
        let y2 = z0 * x1 - z1 * x0;
        len = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
        y0 /= len;
        y1 /= len;
        y2 /= len;
        dest[0] = x0;
        dest[1] = x1;
        dest[2] = x2;
        dest[3] = 0;
        dest[4] = y0;
        dest[5] = y1;
        dest[6] = y2;
        dest[7] = 0;
        dest[8] = z0;
        dest[9] = z1;
        dest[10] = z2;
        dest[11] = 0;
        dest[12] = centerX;
        dest[13] = centerY;
        dest[14] = centerZ;
        dest[15] = 1;
        return dest;
    }

    static member353(dest: undefined, mat: ArrayLike<number>): Float32Array<ArrayBuffer>;
    static member353<T extends NumericArray>(dest: T, mat: ArrayLike<number>): T;
    static member353(dest: NumericArray | undefined, mat: ArrayLike<number>): NumericArray {
        if (dest === undefined) {
            dest = mat3.create();
        }
        dest[0] = mat[0];
        dest[1] = mat[4];
        dest[2] = mat[8];
        dest[3] = mat[1];
        dest[4] = mat[5];
        dest[5] = mat[9];
        dest[6] = mat[2];
        dest[7] = mat[6];
        dest[8] = mat[10];
        return dest;
    }

    static fromRotationTranslation(quat: ArrayLike<number>, vec: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static fromRotationTranslation<T extends NumericArray>(quat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static fromRotationTranslation(quat: ArrayLike<number>, vec: ArrayLike<number>, dest?: NumericArray): NumericArray {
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
        dest[12] = vec[0];
        dest[13] = vec[1];
        dest[14] = vec[2];
        dest[15] = 1;
        return dest;
    }

    static member355(normal: ArrayLike<number>, distance: number, dest?: undefined): Float32Array<ArrayBuffer>;
    static member355<T extends NumericArray>(normal: ArrayLike<number>, distance: number, dest: T): T;
    static member355(normal: ArrayLike<number>, distance: number, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        dest[0] = -2 * normal[0] * normal[0] + 1;
        dest[1] = -2 * normal[1] * normal[0];
        dest[2] = -2 * normal[2] * normal[0];
        dest[3] = 0;
        dest[4] = -2 * normal[0] * normal[1];
        dest[5] = -2 * normal[1] * normal[1] + 1;
        dest[6] = -2 * normal[2] * normal[1];
        dest[7] = 0;
        dest[8] = -2 * normal[0] * normal[2];
        dest[9] = -2 * normal[1] * normal[2];
        dest[10] = -2 * normal[2] * normal[2] + 1;
        dest[11] = 0;
        dest[12] = -2 * normal[0] * distance;
        dest[13] = -2 * normal[1] * distance;
        dest[14] = -2 * normal[2] * distance;
        dest[15] = 1;
        return dest;
    }

    static str(mat: ArrayLike<number>): string {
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
            ', ' +
            mat[9] +
            ', ' +
            mat[10] +
            ', ' +
            mat[11] +
            ', ' +
            mat[12] +
            ', ' +
            mat[13] +
            ', ' +
            mat[14] +
            ', ' +
            mat[15] +
            ']'
        );
    }

    static getTranslation(mat: ArrayLike<number>, dest?: undefined): Float32Array<ArrayBuffer>;
    static getTranslation<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static getTranslation(mat: ArrayLike<number>, dest?: NumericArray): NumericArray {
        if (dest === undefined) {
            dest = new Float32Array(3);
        }
        dest[0] = mat[12];
        dest[1] = mat[13];
        dest[2] = mat[14];
        return dest;
    }

    static member356(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        dest?: undefined
    ): Float32Array<ArrayBuffer>;
    static member356<T extends NumericArray>(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        dest: T
    ): T;
    static member356(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        dest?: NumericArray
    ): NumericArray {
        if (!dest) {
            dest = mat4.create();
        }
        dest[0] = (scaleX * 2) / width;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 0;
        dest[4] = 0;
        dest[5] = (scaleY * 2) / height;
        dest[6] = 0;
        dest[7] = 0;
        dest[8] = -((centerX * 2) / width - 1);
        dest[9] = (centerY * 2) / height - 1;
        dest[10] = -(far + near) / (far - near);
        dest[11] = -1;
        dest[12] = 0;
        dest[13] = 0;
        dest[14] = (2 * far * near) / (near - far);
        dest[15] = 0;
        return dest;
    }

    static member357(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        zoom: number,
        dest?: undefined
    ): Float32Array<ArrayBuffer>;
    static member357<T extends NumericArray>(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        zoom: number,
        dest: T
    ): T;
    static member357(
        centerX: number,
        centerY: number,
        scaleX: number,
        scaleY: number,
        near: number,
        far: number,
        width: number,
        height: number,
        zoom: number,
        dest?: NumericArray
    ): NumericArray {
        const left = -(centerX * zoom) / scaleX;
        const right = (zoom * (width - centerX)) / scaleX;
        const bottom = -(centerY * zoom) / scaleY;
        const top = (zoom * (height - centerY)) / scaleY;
        const result = mat4.ortho(left, right, bottom, top, near, far, dest ?? mat4.create());
        result[13] = -result[13];
        return result;
    }
}

const rotationScratch = mat3.create();
