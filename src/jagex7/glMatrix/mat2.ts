// 858 bootstrap.bdt (module 298)
import type { NumericArray } from './NumericArray';

export class mat2 {
    static create(mat?: ArrayLike<number>) {
        const dest = new Float32Array(4);
        if (mat) {
            dest[0] = mat[0];
            dest[1] = mat[1];
            dest[2] = mat[2];
            dest[3] = mat[3];
        }
        return dest;
    }

    static set<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T {
        dest[0] = mat[0];
        dest[1] = mat[1];
        dest[2] = mat[2];
        dest[3] = mat[3];
        return dest;
    }

    static identity(dest?: undefined): Float32Array<ArrayBuffer>;
    static identity<T extends NumericArray>(dest: T): T;
    static identity(dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = mat2.create();
        }
        dest[0] = 1;
        dest[1] = 0;
        dest[2] = 0;
        dest[3] = 1;
        return dest;
    }

    static transpose<T extends NumericArray>(mat: T, dest?: undefined): T;
    static transpose<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T;
    static transpose(mat: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest || mat === dest) {
            const a01 = mat[1];
            mat[1] = mat[2];
            mat[2] = a01;
            return mat;
        }
        dest[0] = mat[0];
        dest[1] = mat[2];
        dest[2] = mat[1];
        dest[3] = mat[3];
        return dest;
    }

    static str(mat: ArrayLike<number>): string {
        return '[' + mat[0] + ', ' + mat[1] + ', ' + mat[2] + ', ' + mat[3] + ']';
    }

    static inverse<T extends NumericArray>(mat: T, dest?: undefined): T | null;
    static inverse<T extends NumericArray>(mat: ArrayLike<number>, dest: T): T | null;
    static inverse(mat: NumericArray, dest?: NumericArray): NumericArray | null {
        if (!dest) {
            dest = mat;
        }
        const a00 = mat[0],
            a01 = mat[1],
            a10 = mat[2];
        const a11 = mat[3];
        let det = a00 * a11 - a10 * a01;
        if (det === 0) {
            return null;
        }
        det = 1 / det;
        dest[0] = a11 * det;
        dest[1] = -a01 * det;
        dest[2] = -a10 * det;
        dest[3] = a00 * det;
        return dest;
    }

    static member3659<T extends NumericArray>(mat: ArrayLike<number>, vec: T, dest?: undefined): T;
    static member3659<T extends NumericArray>(mat: ArrayLike<number>, vec: ArrayLike<number>, dest: T): T;
    static member3659(mat: ArrayLike<number>, vec: NumericArray, dest?: NumericArray): NumericArray {
        if (!dest) {
            dest = vec;
        }
        const x = vec[0],
            y = vec[1];
        dest[0] = x * mat[0] + y * mat[1];
        dest[1] = x * mat[2] + y * mat[3];
        return dest;
    }

    static determinant(mat: ArrayLike<number>): number {
        return mat[0] * mat[3] - mat[1] * mat[2];
    }
}
