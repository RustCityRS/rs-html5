// 858 f.ehx, g.evs, bootstrap.bmm (module 49)
import { mat3 } from './mat3';
import { vec3 } from './vec3';
export class mat4 {
    declare static create: typeof create;
    declare static set: typeof set;
    declare static identity: typeof identity;
    declare static transpose: typeof transpose;
    declare static determinant: typeof determinant;
    declare static member335: typeof E;
    declare static inverse: typeof inverse;
    declare static toRotationMat: typeof toRotationMat;
    declare static member334: typeof toMat3;
    declare static toInverseMat3: typeof toInverseMat3;
    declare static multiply: typeof multiply;
    declare static member338: typeof A;
    declare static member339: typeof z;
    declare static multiplyVec3: typeof multiplyVec3;
    declare static member340: typeof x;
    declare static member341: typeof v;
    declare static member342: typeof u;
    declare static member343: typeof s;
    declare static multiplyVec4: typeof multiplyVec4;
    declare static translate: typeof translate;
    declare static scale: typeof scale;
    declare static rotate: typeof rotate;
    declare static rotateX: typeof rotateX;
    declare static rotateY: typeof rotateY;
    declare static rotateZ: typeof rotateZ;
    declare static frustum: typeof frustum;
    declare static perspective: typeof perspective;
    declare static member350: typeof i;
    declare static ortho: typeof ortho;
    declare static lookAt: typeof lookAt;
    declare static member353: typeof e;
    declare static fromRotationTranslation: typeof fromRotationTranslation;
    declare static member355: typeof c;
    declare static str: typeof str;
    static getTranslation(mat, out) {
        if (out === undefined) {
            out = new Float32Array(3);
        }
        out[0] = mat[12];
        out[1] = mat[13];
        out[2] = mat[14];
        return out;
    }
    static member356(U, T, R, W, S, Q, P, O, V?: any) {
        if (!V) {
            V = create();
        }
        V[0] = (R * 2) / P;
        V[1] = 0;
        V[2] = 0;
        V[3] = 0;
        V[4] = 0;
        V[5] = (W * 2) / O;
        V[6] = 0;
        V[7] = 0;
        V[8] = -((U * 2) / P - 1);
        V[9] = (T * 2) / O - 1;
        V[10] = -(Q + S) / (Q - S);
        V[11] = -1;
        V[12] = 0;
        V[13] = 0;
        V[14] = (2 * Q * S) / (S - Q);
        V[15] = 0;
        return V;
    }
    static member357(Y, W, T, aa, U, R, Q, O, ab, Z) {
        const P = -(Y * ab) / T;
        const V = (ab * (Q - Y)) / T;
        const S = -(W * ab) / aa;
        const X = (ab * (O - W)) / aa;
        Z = ortho(P, V, S, X, U, R, Z);
        Z[13] = -Z[13];
        return Z;
    }
}
var create = function (mat?: any) {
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
};
mat4.create = create;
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
    dest[9] = mat[9];
    dest[10] = mat[10];
    dest[11] = mat[11];
    dest[12] = mat[12];
    dest[13] = mat[13];
    dest[14] = mat[14];
    dest[15] = mat[15];
    return dest;
};
mat4.set = set;
const identity = function (dest?: any) {
    if (!dest) {
        dest = create();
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
};
mat4.identity = identity;
const transpose = function (mat, dest) {
    if (!dest || mat === dest) {
        const a01 = mat[1],
            a02 = mat[2],
            a03 = mat[3],
            a12 = mat[6],
            a13 = mat[7],
            a23 = mat[11];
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
};
mat4.transpose = transpose;
const determinant = function (mat) {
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
        a33 = mat[15];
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
};
mat4.determinant = determinant;
const M = mat3.create();
const E = function (O, P) {
    if (!P) {
        P = vec3.create();
    }
    mat4.member334(O, M);
    mat3.transpose(M);
    P[0] = O[12];
    P[1] = O[13];
    P[2] = O[14];
    vec3.scale(P, -1);
    mat3.multiplyVec3(M, P);
    return P;
};
mat4.member335 = E;
const inverse = function (mat, dest?: any) {
    if (!dest) {
        dest = mat;
    }
    var a00 = mat[0],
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
        d = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06,
        invDet;
    if (!d) {
        return null;
    }
    invDet = 1 / d;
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
};
mat4.inverse = inverse;
const toRotationMat = function (mat, dest) {
    if (!dest) {
        dest = create();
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
};
mat4.toRotationMat = toRotationMat;
const toMat3 = function (mat, dest) {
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
};
mat4.member334 = toMat3;
const toInverseMat3 = function (mat, dest) {
    var a00 = mat[0],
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
        d = a00 * b01 + a01 * b11 + a02 * b21,
        id;
    if (!d) {
        return null;
    }
    id = 1 / d;
    if (!dest) {
        dest = mat3.create();
    }
    dest[0] = b01 * id;
    dest[1] = (-a22 * a01 + a02 * a21) * id;
    dest[2] = (a12 * a01 - a02 * a11) * id;
    dest[3] = b11 * id;
    dest[4] = (a22 * a00 - a02 * a20) * id;
    dest[5] = (-a12 * a00 + a02 * a10) * id;
    dest[6] = b21 * id;
    dest[7] = (-a21 * a00 + a01 * a20) * id;
    dest[8] = (a11 * a00 - a01 * a10) * id;
    return dest;
};
mat4.toInverseMat3 = toInverseMat3;
const multiply = function (a, b, dest) {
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
        b32 = b[14],
        b33 = b[15];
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
};
mat4.multiply = multiply;
const A = function (ag, Q, ab, af) {
    if (!ab) {
        ab = ag;
    }
    const am = ag[0],
        ak = ag[1],
        aj = ag[2],
        ai = ag[3],
        W = ag[4],
        V = ag[5],
        U = ag[6],
        T = ag[7],
        ay = ag[8],
        ax = ag[9],
        aw = ag[10],
        av = ag[11],
        ap = ag[12],
        ao = ag[13],
        an = ag[14],
        al = ag[15],
        ac = Q[af + 0],
        aa = Q[af + 1],
        Y = Q[af + 2],
        X = Q[af + 3],
        S = Q[af + 4],
        R = Q[af + 5],
        P = Q[af + 6],
        O = Q[af + 7],
        au = Q[af + 8],
        at = Q[af + 9],
        ar = Q[af + 10],
        aq = Q[af + 11],
        ah = Q[af + 12],
        ae = Q[af + 13],
        ad = Q[af + 14],
        Z = Q[af + 15];
    ab[af + 0] = ac * am + aa * W + Y * ay + X * ap;
    ab[af + 1] = ac * ak + aa * V + Y * ax + X * ao;
    ab[af + 2] = ac * aj + aa * U + Y * aw + X * an;
    ab[af + 3] = ac * ai + aa * T + Y * av + X * al;
    ab[af + 4] = S * am + R * W + P * ay + O * ap;
    ab[af + 5] = S * ak + R * V + P * ax + O * ao;
    ab[af + 6] = S * aj + R * U + P * aw + O * an;
    ab[af + 7] = S * ai + R * T + P * av + O * al;
    ab[af + 8] = au * am + at * W + ar * ay + aq * ap;
    ab[af + 9] = au * ak + at * V + ar * ax + aq * ao;
    ab[af + 10] = au * aj + at * U + ar * aw + aq * an;
    ab[af + 11] = au * ai + at * T + ar * av + aq * al;
    ab[af + 12] = ah * am + ae * W + ad * ay + Z * ap;
    ab[af + 13] = ah * ak + ae * V + ad * ax + Z * ao;
    ab[af + 14] = ah * aj + ae * U + ad * aw + Z * an;
    ab[af + 15] = ah * ai + ae * T + ad * av + Z * al;
    return ab;
};
mat4.member338 = A;
const z = function (ag, Q, ab, af) {
    if (!ab) {
        ab = ag;
    }
    const am = ag[0],
        ak = ag[1],
        aj = ag[2],
        ai = ag[3],
        W = ag[4],
        V = ag[5],
        U = ag[6],
        T = ag[7],
        ay = ag[8],
        ax = ag[9],
        aw = ag[10],
        av = ag[11],
        ap = ag[12],
        ao = ag[13],
        an = ag[14],
        al = ag[15],
        ac = Q[af + 0],
        aa = Q[af + 1],
        Y = Q[af + 2],
        X = 0,
        S = Q[af + 3],
        R = Q[af + 4],
        P = Q[af + 5],
        O = 0,
        au = Q[af + 6],
        at = Q[af + 7],
        ar = Q[af + 8],
        aq = 0,
        ah = Q[af + 9],
        ae = Q[af + 10],
        ad = Q[af + 11],
        Z = 1;
    ab[af + 0] = ac * am + aa * W + Y * ay + X * ap;
    ab[af + 1] = ac * ak + aa * V + Y * ax + X * ao;
    ab[af + 2] = ac * aj + aa * U + Y * aw + X * an;
    ab[af + 3] = S * am + R * W + P * ay + O * ap;
    ab[af + 4] = S * ak + R * V + P * ax + O * ao;
    ab[af + 5] = S * aj + R * U + P * aw + O * an;
    ab[af + 6] = au * am + at * W + ar * ay + aq * ap;
    ab[af + 7] = au * ak + at * V + ar * ax + aq * ao;
    ab[af + 8] = au * aj + at * U + ar * aw + aq * an;
    ab[af + 9] = ah * am + ae * W + ad * ay + Z * ap;
    ab[af + 10] = ah * ak + ae * V + ad * ax + Z * ao;
    ab[af + 11] = ah * aj + ae * U + ad * aw + Z * an;
    return ab;
};
mat4.member339 = z;
const multiplyVec3 = function (mat, vec, dest?: any) {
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
};
mat4.multiplyVec3 = multiplyVec3;
const x = function (mat, vec, dest) {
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
};
mat4.member340 = x;
const v = function (mat, vec, dest?: any) {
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
};
mat4.member341 = v;
const u = function (mat, vec, dest, R) {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
        y = vec[1],
        z = vec[2];
    dest[0] = mat[R + 0] * x + mat[R + 4] * y + mat[R + 8] * z + mat[R + 12];
    dest[1] = mat[R + 1] * x + mat[R + 5] * y + mat[R + 9] * z + mat[R + 13];
    dest[2] = mat[R + 2] * x + mat[R + 6] * y + mat[R + 10] * z + mat[R + 14];
    return dest;
};
mat4.member342 = u;
const s = function (mat, vec, dest, R) {
    if (!dest) {
        dest = vec;
    }
    const x = vec[0],
        y = vec[1],
        z = vec[2];
    dest[0] = mat[R + 0] * x + mat[R + 3] * y + mat[R + 6] * z + mat[R + 9];
    dest[1] = mat[R + 1] * x + mat[R + 4] * y + mat[R + 7] * z + mat[R + 10];
    dest[2] = mat[R + 2] * x + mat[R + 5] * y + mat[R + 8] * z + mat[R + 11];
    return dest;
};
mat4.member343 = s;
const multiplyVec4 = function (mat, vec, dest?: any) {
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
};
mat4.multiplyVec4 = multiplyVec4;
const translate = function (mat, vec, dest?: any) {
    let x = vec[0],
        y = vec[1],
        z = vec[2],
        a00,
        a01,
        a02,
        a03,
        a10,
        a11,
        a12,
        a13,
        a20,
        a21,
        a22,
        a23;
    if (!dest || mat === dest) {
        mat[12] = mat[0] * x + mat[4] * y + mat[8] * z + mat[12];
        mat[13] = mat[1] * x + mat[5] * y + mat[9] * z + mat[13];
        mat[14] = mat[2] * x + mat[6] * y + mat[10] * z + mat[14];
        mat[15] = mat[3] * x + mat[7] * y + mat[11] * z + mat[15];
        return mat;
    }
    a00 = mat[0];
    a01 = mat[1];
    a02 = mat[2];
    a03 = mat[3];
    a10 = mat[4];
    a11 = mat[5];
    a12 = mat[6];
    a13 = mat[7];
    a20 = mat[8];
    a21 = mat[9];
    a22 = mat[10];
    a23 = mat[11];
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
};
mat4.translate = translate;
const scale = function (mat, vec, dest?: any) {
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
};
mat4.scale = scale;
const rotate = function (mat, angle, axis, dest) {
    var x = axis[0],
        y = axis[1],
        z = axis[2],
        len = Math.sqrt(x * x + y * y + z * z),
        s,
        c,
        t,
        a00,
        a01,
        a02,
        a03,
        a10,
        a11,
        a12,
        a13,
        a20,
        a21,
        a22,
        a23,
        b00,
        b01,
        b02,
        b10,
        b11,
        b12,
        b20,
        b21,
        b22;
    if (!len) {
        return null;
    }
    if (len !== 1) {
        len = 1 / len;
        x *= len;
        y *= len;
        z *= len;
    }
    s = Math.sin(angle);
    c = Math.cos(angle);
    t = 1 - c;
    a00 = mat[0];
    a01 = mat[1];
    a02 = mat[2];
    a03 = mat[3];
    a10 = mat[4];
    a11 = mat[5];
    a12 = mat[6];
    a13 = mat[7];
    a20 = mat[8];
    a21 = mat[9];
    a22 = mat[10];
    a23 = mat[11];
    b00 = x * x * t + c;
    b01 = y * x * t + z * s;
    b02 = z * x * t - y * s;
    b10 = x * y * t - z * s;
    b11 = y * y * t + c;
    b12 = z * y * t + x * s;
    b20 = x * z * t + y * s;
    b21 = y * z * t - x * s;
    b22 = z * z * t + c;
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
};
mat4.rotate = rotate;
const rotateX = function (mat, angle, dest?: any) {
    const s = Math.sin(angle),
        c = Math.cos(angle),
        a10 = mat[4],
        a11 = mat[5],
        a12 = mat[6],
        a13 = mat[7],
        a20 = mat[8],
        a21 = mat[9],
        a22 = mat[10],
        a23 = mat[11];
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
};
mat4.rotateX = rotateX;
const rotateY = function (mat, X, dest?: any) {
    const s = Math.sin(X),
        c = Math.cos(X),
        a00 = mat[0],
        a01 = mat[1],
        a02 = mat[2],
        a03 = mat[3],
        a20 = mat[8],
        a21 = mat[9],
        a22 = mat[10],
        a23 = mat[11];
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
};
mat4.rotateY = rotateY;
const rotateZ = function (mat, T, dest?: any) {
    const s = Math.sin(T),
        c = Math.cos(T),
        a00 = mat[0],
        a01 = mat[1],
        a02 = mat[2],
        a03 = mat[3],
        a10 = mat[4],
        a11 = mat[5],
        a12 = mat[6],
        a13 = mat[7];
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
};
mat4.rotateZ = rotateZ;
const frustum = function (left, right, bottom, top, near, far, dest) {
    if (!dest) {
        dest = create();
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
};
mat4.frustum = frustum;
const perspective = function (fov, aspect, near, far, dest) {
    var height = near * Math.tan((fov * Math.PI) / 360),
        width = height * aspect;
    return frustum(-width, width, -height, height, near, far, dest);
};
mat4.perspective = perspective;
const i = function (Y, X, S, P, Q, O, near, far, dest) {
    const halfHeight = near * Math.tan((Q * Math.PI) / 360);
    const halfWidth = halfHeight * O;
    const centerX = (-2 * Y * halfWidth) / S;
    const centerY = (-2 * X * halfHeight) / P;
    return frustum(-halfWidth + centerX, halfWidth + centerX, -halfHeight + centerY, halfHeight + centerY, near, far, dest);
};
mat4.member350 = i;
var ortho = function (left, right, bottom, top, near, far, dest) {
    if (!dest) {
        dest = create();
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
};
mat4.ortho = ortho;
const lookAt = function (center, eye, up, dest) {
    if (!dest) {
        dest = create();
    }
    var x0: any,
        x1: any,
        x2: any,
        y0: any,
        y1: any,
        y2: any,
        z0: any,
        z1: any,
        z2: any,
        len: any,
        centerx = center[0],
        centery = center[1],
        centerz = center[2],
        upx = up[0],
        upy = up[1],
        upz = up[2],
        eyex = eye[0],
        eyey = eye[1],
        eyez = eye[2];
    if (centerx === eyex && centery === eyey && centerz === eyez) {
        return identity(dest);
    }
    var z0: any = eyex - centerx;
    var z1: any = eyey - centery;
    var z2: any = eyez - centerz;
    var len: any = Math.sqrt(z0 * z0 + z1 * z1 + z2 * z2);
    z0 /= len;
    z1 /= len;
    z2 /= len;
    var x0: any = z2 * upy - z1 * upz;
    var x1: any = z0 * upz - z2 * upx;
    var x2: any = z1 * upx - z0 * upy;
    var len: any = Math.sqrt(x0 * x0 + x1 * x1 + x2 * x2);
    x0 /= len;
    x1 /= len;
    x2 /= len;
    var y0: any = z1 * x2 - z2 * x1;
    var y1: any = z2 * x0 - z0 * x2;
    var y2: any = z0 * x1 - z1 * x0;
    var len: any = Math.sqrt(y0 * y0 + y1 * y1 + y2 * y2);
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
    dest[12] = centerx;
    dest[13] = centery;
    dest[14] = centerz;
    dest[15] = 1;
    return dest;
};
mat4.lookAt = lookAt;
const e = function (P, O) {
    if (P === undefined) {
        P = mat3.create();
    }
    P[0] = O[0];
    P[1] = O[4];
    P[2] = O[8];
    P[3] = O[1];
    P[4] = O[5];
    P[5] = O[9];
    P[6] = O[2];
    P[7] = O[6];
    P[8] = O[10];
    return P;
};
mat4.member353 = e;
const fromRotationTranslation = function (quat, vec, dest?: any) {
    if (!dest) {
        dest = create();
    }
    var x = quat[0],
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
};
mat4.fromRotationTranslation = fromRotationTranslation;
const c = function (O, P, Q?: any) {
    if (!Q) {
        Q = create();
    }
    Q[0] = -2 * O[0] * O[0] + 1;
    Q[1] = -2 * O[1] * O[0];
    Q[2] = -2 * O[2] * O[0];
    Q[3] = 0;
    Q[4] = -2 * O[0] * O[1];
    Q[5] = -2 * O[1] * O[1] + 1;
    Q[6] = -2 * O[2] * O[1];
    Q[7] = 0;
    Q[8] = -2 * O[0] * O[2];
    Q[9] = -2 * O[1] * O[2];
    Q[10] = -2 * O[2] * O[2] + 1;
    Q[11] = 0;
    Q[12] = -2 * O[0] * P;
    Q[13] = -2 * O[1] * P;
    Q[14] = -2 * O[2] * P;
    Q[15] = 1;
    return Q;
};
mat4.member355 = c;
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
};
mat4.str = str;
