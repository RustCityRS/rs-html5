// 858 f.ehi, g.fqv, bootstrap.bwt (module 41)
import type { NumericArray } from './NumericArray';
import type { Packet } from '../bytepacking/Packet';
import { mat4 } from './mat4';

export const vec3 = {
    create(source?: ArrayLike<number>) {
        const dest = new Float32Array(3);
        if (source) {
            dest[0] = source[0];
            dest[1] = source[1];
            dest[2] = source[2];
        } else {
            dest[0] = dest[1] = dest[2] = 0;
        }
        return dest;
    },
    member321(packet: Pick<Packet, 'gFloat'>) {
        const dest = new Float32Array(3);
        dest[0] = packet.gFloat();
        dest[1] = packet.gFloat();
        dest[2] = packet.gFloat();
        return dest;
    },
    identity<T extends NumericArray>(dest: T): T {
        dest[0] = 0;
        dest[1] = 0;
        dest[2] = 0;
        return dest;
    },
    set<T extends NumericArray>(vec: ArrayLike<number>, dest: T): T {
        dest[0] = vec[0];
        dest[1] = vec[1];
        dest[2] = vec[2];
        return dest;
    },
    add,
    subtract,
    multiply,
    negate,
    scale,
    normalize,
    cross,
    length(vec: ArrayLike<number>): number {
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        return Math.sqrt(x * x + y * y + z * z);
    },
    squaredLength(vec: ArrayLike<number>): number {
        const x = vec[0],
            y = vec[1],
            z = vec[2];
        return x * x + y * y + z * z;
    },
    dot(a: ArrayLike<number>, b: ArrayLike<number>): number {
        return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    },
    member328: direction,
    lerp,
    distance(a: ArrayLike<number>, b: ArrayLike<number>): number {
        const dx = b[0] - a[0],
            dy = b[1] - a[1],
            dz = b[2] - a[2];
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    },
    member332: unproject,
    str(vec: ArrayLike<number>): string {
        return '[' + vec[0] + ', ' + vec[1] + ', ' + vec[2] + ']';
    },
    member333: divide
};

function add<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function add<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function add(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] += b[0];
        a[1] += b[1];
        a[2] += b[2];
        return a;
    }
    dest[0] = a[0] + b[0];
    dest[1] = a[1] + b[1];
    dest[2] = a[2] + b[2];
    return dest;
}

function subtract<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function subtract<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function subtract(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] -= b[0];
        a[1] -= b[1];
        a[2] -= b[2];
        return a;
    }
    dest[0] = a[0] - b[0];
    dest[1] = a[1] - b[1];
    dest[2] = a[2] - b[2];
    return dest;
}

function multiply<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function multiply<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function multiply(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] *= b[0];
        a[1] *= b[1];
        a[2] *= b[2];
        return a;
    }
    dest[0] = a[0] * b[0];
    dest[1] = a[1] * b[1];
    dest[2] = a[2] * b[2];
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
    dest[2] = -vec[2];
    return dest;
}

function scale<T extends NumericArray>(vec: T, scalar: number, dest?: undefined): T;
function scale<T extends NumericArray>(vec: ArrayLike<number>, scalar: number, dest: T): T;
function scale(vec: NumericArray, scalar: number, dest?: NumericArray): NumericArray {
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
}

function normalize<T extends NumericArray>(vec: T, dest?: undefined): T;
function normalize<T extends NumericArray>(vec: ArrayLike<number>, dest: T): T;
function normalize(vec: NumericArray, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
        y = vec[1],
        z = vec[2],
        length = Math.sqrt(x * x + y * y + z * z);
    if (!length) {
        dest[0] = 0;
        dest[1] = 0;
        dest[2] = 0;
        return dest;
    } else if (length === 1) {
        dest[0] = x;
        dest[1] = y;
        dest[2] = z;
        return dest;
    }
    const invLength = 1 / length;
    dest[0] = x * invLength;
    dest[1] = y * invLength;
    dest[2] = z * invLength;
    return dest;
}

function cross<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function cross<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function cross(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = a;
    }
    const ax = a[0],
        ay = a[1],
        az = a[2],
        bx = b[0],
        by = b[1],
        bz = b[2];
    dest[0] = ay * bz - az * by;
    dest[1] = az * bx - ax * bz;
    dest[2] = ax * by - ay * bx;
    return dest;
}

function direction<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function direction<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function direction(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = a;
    }
    const x = a[0] - b[0],
        y = a[1] - b[1],
        z = a[2] - b[2],
        length = Math.sqrt(x * x + y * y + z * z);
    if (!length) {
        dest[0] = 0;
        dest[1] = 0;
        dest[2] = 0;
        return dest;
    }
    const invLength = 1 / length;
    dest[0] = x * invLength;
    dest[1] = y * invLength;
    dest[2] = z * invLength;
    return dest;
}

function lerp<T extends NumericArray>(a: T, b: ArrayLike<number>, amount: number, dest?: undefined): T;
function lerp<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, amount: number, dest: T): T;
function lerp(a: NumericArray, b: ArrayLike<number>, amount: number, dest?: NumericArray): NumericArray {
    if (!dest) {
        dest = a;
    }
    dest[0] = a[0] + amount * (b[0] - a[0]);
    dest[1] = a[1] + amount * (b[1] - a[1]);
    dest[2] = a[2] + amount * (b[2] - a[2]);
    return dest;
}

function unproject<T extends NumericArray>(
    point: T,
    view: ArrayLike<number>,
    projection: ArrayLike<number>,
    viewport: ArrayLike<number>,
    dest?: undefined
): T | null;
function unproject<T extends NumericArray>(
    point: ArrayLike<number>,
    view: ArrayLike<number>,
    projection: ArrayLike<number>,
    viewport: ArrayLike<number>,
    dest: T
): T | null;
function unproject(
    point: NumericArray,
    view: ArrayLike<number>,
    projection: ArrayLike<number>,
    viewport: ArrayLike<number>,
    dest?: NumericArray
): NumericArray | null {
    if (!dest) {
        dest = point;
    }
    const inverse = mat4.create();
    const clip = new Float32Array(4);
    clip[0] = ((point[0] - viewport[0]) * 2) / viewport[2] - 1;
    clip[1] = ((point[1] - viewport[1]) * 2) / viewport[3] - 1;
    clip[2] = 2 * point[2] - 1;
    clip[3] = 1;
    mat4.multiply(projection, view, inverse);
    if (!mat4.inverse(inverse)) {
        return null;
    }
    mat4.multiplyVec4(inverse, clip);
    if (clip[3] === 0) {
        return null;
    }
    dest[0] = clip[0] / clip[3];
    dest[1] = clip[1] / clip[3];
    dest[2] = clip[2] / clip[3];
    return dest;
}

function divide<T extends NumericArray>(a: T, b: ArrayLike<number>, dest?: undefined): T;
function divide<T extends NumericArray>(a: ArrayLike<number>, b: ArrayLike<number>, dest: T): T;
function divide(a: NumericArray, b: ArrayLike<number>, dest?: NumericArray): NumericArray {
    if (!dest || a === dest) {
        a[0] /= b[0];
        a[1] /= b[1];
        a[2] /= b[2];
        return a;
    }
    dest[0] = a[0] / b[0];
    dest[1] = a[1] / b[1];
    dest[2] = a[2] / b[2];
    return dest;
}
