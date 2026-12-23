// 858 bootstrap.cz (module 322)
import type { NumericArray } from './NumericArray';

export const vec2 = {
    create(source?: ArrayLike<number>) {
        const dest = new Float32Array(2);
        if (source) {
            dest[0] = source[0];
            dest[1] = source[1];
        } else {
            dest[0] = dest[1] = 0;
        }
        return dest;
    },
    set<T extends NumericArray>(source: ArrayLike<number>, dest: T): T {
        dest[0] = source[0];
        dest[1] = source[1];
        return dest;
    },
    add,
    subtract,
    multiply,
    negate,
    scale,
    normalize,
    length(vec: ArrayLike<number>): number {
        const x = vec[0],
            y = vec[1];
        return Math.sqrt(x * x + y * y);
    },
    distance(a: ArrayLike<number>, b: ArrayLike<number>): number {
        const dx = b[0] - a[0],
            dy = b[1] - a[1];
        return Math.sqrt(dx * dx + dy * dy);
    },
    str(vec: ArrayLike<number>): string {
        return '[' + vec[0] + ', ' + vec[1] + ']';
    },
    dot(a: ArrayLike<number>, b: ArrayLike<number>): number {
        return a[0] * b[0] + a[1] * b[1];
    }
};

function add<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function add<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function add(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] += b[0];
        a[1] += b[1];
        return a;
    }
    dest[0] = a[0] + b[0];
    dest[1] = a[1] + b[1];
    return dest;
}

function subtract<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function subtract<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function subtract(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] -= b[0];
        a[1] -= b[1];
        return a;
    }
    dest[0] = a[0] - b[0];
    dest[1] = a[1] - b[1];
    return dest;
}

function multiply<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function multiply<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function multiply(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] *= b[0];
        a[1] *= b[1];
        return a;
    }
    dest[0] = a[0] * b[0];
    dest[1] = a[1] * b[1];
    return dest;
}

function negate<T extends NumericArray>(vec: T, dest?: undefined): T;
function negate<T extends NumericArray>(vec: ArrayLike<number>, dest: T): T;
function negate(vec: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = vec;
    }
    dest[0] = -vec[0];
    dest[1] = -vec[1];
    return dest;
}

function scale<T extends NumericArray>(vec: T, scalar: number, dest?: undefined): T;
function scale<T extends NumericArray>(vec: ArrayLike<number>, scalar: number, dest: T): T;
function scale(vec: NumericArray, scalar: number, dest?: NumericArray): NumericArray {
    if (!dest || vec === dest) {
        vec[0] *= scalar;
        vec[1] *= scalar;
        return vec;
    }
    dest[0] = vec[0] * scalar;
    dest[1] = vec[1] * scalar;
    return dest;
}

function normalize<T extends NumericArray>(vec: T, dest?: undefined): T;
function normalize<T extends NumericArray>(vec: ArrayLike<number>, dest: T): T;
function normalize(vec: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
        y = vec[1],
        length = Math.sqrt(x * x + y * y);
    if (!length) {
        dest[0] = 0;
        dest[1] = 0;
        return dest;
    } else if (length === 1) {
        dest[0] = x;
        dest[1] = y;
        return dest;
    }
    const invLength = 1 / length;
    dest[0] = x * invLength;
    dest[1] = y * invLength;
    return dest;
}
