import { mat3_ } from './mat3';
import { mat4_ } from './mat4';

// 780 mapped synthetic type
type NumericArray = Float32Array | number[];

// 780 obf: e.dqp.o
const method_6034 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(4);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
    }
    return var1;
};

// 780 obf: e.dqp.r
const method_6035 = (arg0?: NumericArray) => {
    if (!arg0) {
        arg0 = method_6034();
    }
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};

// 780 obf: e.dqp.t
const method_6036 = (arg0: NumericArray, arg1: number, arg2: NumericArray) => {
    const var1 = Math.sin(arg1 * 0.5);
    const var2 = Math.cos(arg1 * 0.5);
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = var2;
    return arg2;
};

// 780 obf: e.dqp.q
const method_6037 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 780 obf: e.dqp.s
const method_6038 = (arg0: NumericArray, arg1?: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    if (!arg1 || arg0 === arg1) {
        arg0[3] = -Math.sqrt(Math.abs(1 - var1 * var1 - var2 * var2 - var3 * var3));
        return arg0;
    }
    arg1[0] = var1;
    arg1[1] = var2;
    arg1[2] = var3;
    arg1[3] = -Math.sqrt(Math.abs(1 - var1 * var1 - var2 * var2 - var3 * var3));
    return arg1;
};

// 780 obf: e.dqp.k
const method_6039 = (arg0: NumericArray, arg1: NumericArray) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

// 780 obf: e.dqp.e
const method_6040 = (arg0: NumericArray, arg1?: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
    const var6 = var5 ? 1 / var5 : 0;
    if (!arg1 || arg0 === arg1) {
        arg0[0] *= -var6;
        arg0[1] *= -var6;
        arg0[2] *= -var6;
        arg0[3] *= var6;
        return arg0;
    }
    arg1[0] = -arg0[0] * var6;
    arg1[1] = -arg0[1] * var6;
    arg1[2] = -arg0[2] * var6;
    arg1[3] = arg0[3] * var6;
    return arg1;
};

// 780 obf: e.dqp.p
const method_6041 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        arg0[0] *= -1;
        arg0[1] *= -1;
        arg0[2] *= -1;
        return arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 780 obf: e.dqp.m
const method_6042 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        arg0[0] *= -1;
        arg0[1] *= -1;
        arg0[2] *= -1;
        arg0[3] *= -1;
        return arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    arg1[3] = -arg0[3];
    return arg1;
};

// 780 obf: e.dqp.h
const method_6043 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
};

// 780 obf: e.dqp.v
const method_6044 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = arg0[3];
    let var5 = Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
    if (var5 === 0) {
        arg1[0] = 0;
        arg1[1] = 0;
        arg1[2] = 0;
        arg1[3] = 0;
        return arg1;
    }
    var5 = 1 / var5;
    arg1[0] = var1 * var5;
    arg1[1] = var2 * var5;
    arg1[2] = var3 * var5;
    arg1[3] = var4 * var5;
    return arg1;
};

// 780 obf: e.dqp.n
const method_6045 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = arg1[0];
    const var6 = arg1[1];
    const var7 = arg1[2];
    const var8 = arg1[3];
    arg2[0] = var1 * var8 + var4 * var5 + var2 * var7 - var3 * var6;
    arg2[1] = var2 * var8 + var4 * var6 + var3 * var5 - var1 * var7;
    arg2[2] = var3 * var8 + var4 * var7 + var1 * var6 - var2 * var5;
    arg2[3] = var4 * var8 - var1 * var5 - var2 * var6 - var3 * var7;
    return arg2;
};

// 780 obf: e.dqp.l
const method_6046 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    const var4 = arg0[0];
    const var5 = arg0[1];
    const var6 = arg0[2];
    const var7 = arg0[3];
    const var8 = var7 * var1 + var5 * var3 - var6 * var2;
    const var9 = var7 * var2 + var6 * var1 - var4 * var3;
    const var10 = var7 * var3 + var4 * var2 - var5 * var1;
    const var11 = -var4 * var1 - var5 * var2 - var6 * var3;
    arg2[0] = var8 * var7 + var11 * -var4 + var9 * -var6 - var10 * -var5;
    arg2[1] = var9 * var7 + var11 * -var5 + var10 * -var4 - var8 * -var6;
    arg2[2] = var10 * var7 + var11 * -var6 + var8 * -var5 - var9 * -var4;
    return arg2;
};

// 780 obf: e.dqp.j
const method_6047 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = mat3_.create();
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = var1 + var1;
    const var6 = var2 + var2;
    const var7 = var3 + var3;
    const var8 = var1 * var5;
    const var9 = var1 * var6;
    const var10 = var1 * var7;
    const var11 = var2 * var6;
    const var12 = var2 * var7;
    const var13 = var3 * var7;
    const var14 = var4 * var5;
    const var15 = var4 * var6;
    const var16 = var4 * var7;
    arg1[0] = 1 - (var11 + var13);
    arg1[1] = var9 + var16;
    arg1[2] = var10 - var15;
    arg1[3] = var9 - var16;
    arg1[4] = 1 - (var8 + var13);
    arg1[5] = var12 + var14;
    arg1[6] = var10 + var15;
    arg1[7] = var12 - var14;
    arg1[8] = 1 - (var8 + var11);
    return arg1;
};

// 780 obf: e.dqp.i
const method_6048 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = mat4_.create();
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = var1 + var1;
    const var6 = var2 + var2;
    const var7 = var3 + var3;
    const var8 = var1 * var5;
    const var9 = var1 * var6;
    const var10 = var1 * var7;
    const var11 = var2 * var6;
    const var12 = var2 * var7;
    const var13 = var3 * var7;
    const var14 = var4 * var5;
    const var15 = var4 * var6;
    const var16 = var4 * var7;
    arg1[0] = 1 - (var11 + var13);
    arg1[1] = var9 + var16;
    arg1[2] = var10 - var15;
    arg1[3] = 0;
    arg1[4] = var9 - var16;
    arg1[5] = 1 - (var8 + var13);
    arg1[6] = var12 + var14;
    arg1[7] = 0;
    arg1[8] = var10 + var15;
    arg1[9] = var12 - var14;
    arg1[10] = 1 - (var8 + var11);
    arg1[11] = 0;
    arg1[12] = 0;
    arg1[13] = 0;
    arg1[14] = 0;
    arg1[15] = 1;
    return arg1;
};

// 780 obf: e.dqp.g
const method_6049 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    let var1 = arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

    if (Math.abs(var1) >= 1) {
        if (arg3 !== arg0) {
            arg3[0] = arg0[0];
            arg3[1] = arg0[1];
            arg3[2] = arg0[2];
            arg3[3] = arg0[3];
        }
        return arg3;
    }
    const var2 = Math.acos(var1);
    const var3 = Math.sqrt(1 - var1 * var1);
    if (Math.abs(var3) < 0.001) {
        arg3[0] = arg0[0] * 0.5 + arg1[0] * 0.5;
        arg3[1] = arg0[1] * 0.5 + arg1[1] * 0.5;
        arg3[2] = arg0[2] * 0.5 + arg1[2] * 0.5;
        arg3[3] = arg0[3] * 0.5 + arg1[3] * 0.5;
        return arg3;
    }
    const var4 = Math.sin((1 - arg2) * var2) / var3;
    const var5 = Math.sin(arg2 * var2) / var3;
    arg3[0] = arg0[0] * var4 + arg1[0] * var5;
    arg3[1] = arg0[1] * var4 + arg1[1] * var5;
    arg3[2] = arg0[2] * var4 + arg1[2] * var5;
    arg3[3] = arg0[3] * var4 + arg1[3] * var5;
    return arg3;
};

// 780 obf: e.dqp.d
const method_6050 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = [arg0[0], arg0[1], arg0[2], 1];
    const var2 = method_6035();
    method_6041(arg1, var2);
    const var3 = method_6035();
    method_6045(var2, var1, var3);
    method_6045(var3, arg1);
    arg0[0] = var3[0];
    arg0[1] = var3[1];
    arg0[2] = var3[2];
    return arg0;
};

// 780 obf: e.dqp.c
const method_6051 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    } else {
        method_6037(arg0, arg3);
    }
    if (method_6039(arg0, arg1) < 0) {
        method_6042(arg3);
    }
    arg3[0] *= 1 - arg2;
    arg3[1] *= 1 - arg2;
    arg3[2] *= 1 - arg2;
    arg3[3] *= 1 - arg2;
    arg3[0] += arg1[0] * arg2;
    arg3[1] += arg1[1] * arg2;
    arg3[2] += arg1[2] * arg2;
    arg3[3] += arg1[3] * arg2;
    method_6044(arg3);
    return arg3;
};

// 780 obf: e.dqp.a
const method_6052 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};

// 780 obf: e.dqp.b
const method_6053 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
};

// 780 obf: e.dqp.u
// 780 obf: e.dqp
export const quat4: {
    // 780 obf: e.create
    create: typeof method_6034;
    // 780 obf: e._eii
    identity: typeof method_6035;
    // 780 obf: e._gmx
    fromAngleAxis: typeof method_6036;
    // 780 obf: e.set
    set: typeof method_6037;
    // 780 obf: e._gmy
    calculateW: typeof method_6038;
    // 780 obf: e._eir
    dot: typeof method_6039;
    // 780 obf: e.inverse
    inverse: typeof method_6040;
    // 780 obf: e._gnb
    conjugate: typeof method_6041;
    // 780 obf: e._eim
    negate: typeof method_6042;
    // 780 obf: e.length
    length: typeof method_6043;
    // 780 obf: e.normalize
    normalize: typeof method_6044;
    // 780 obf: e._eil
    multiply: typeof method_6045;
    // 780 obf: e._gnd
    multiplyVec3: typeof method_6046;
    // 780 obf: e._gnl
    method_5209: typeof method_6047;
    // 780 obf: e._gnn
    toMat4: typeof method_6048;
    // 780 obf: e._gnp
    slerp: typeof method_6049;
    // 780 obf: e._gnr
    field_7210: typeof method_6050;
    // 780 obf: e._gnt
    field_7211: typeof method_6051;
    // 780 obf: e._eja
    str: typeof method_6052;
    // 780 obf: e._gnv
    field_7212: typeof method_6053;
} = {
    // 780 obf: e.dqp.create
    create: method_6034,
    // 780 obf: e.dqp._eii
    identity: method_6035,
    // 780 obf: e.dqp._gmx
    fromAngleAxis: method_6036,
    // 780 obf: e.dqp.set
    set: method_6037,
    // 780 obf: e.dqp._gmy
    calculateW: method_6038,
    // 780 obf: e.dqp._eir
    dot: method_6039,
    // 780 obf: e.dqp.inverse
    inverse: method_6040,
    // 780 obf: e.dqp._gnb
    conjugate: method_6041,
    // 780 obf: e.dqp._eim
    negate: method_6042,
    // 780 obf: e.dqp.length
    length: method_6043,
    // 780 obf: e.dqp.normalize
    normalize: method_6044,
    // 780 obf: e.dqp._eil
    multiply: method_6045,
    // 780 obf: e.dqp._gnd
    multiplyVec3: method_6046,
    // 780 obf: e.dqp._gnl
    method_5209: method_6047,
    // 780 obf: e.dqp._gnn
    toMat4: method_6048,
    // 780 obf: e.dqp._gnp
    slerp: method_6049,
    // 780 obf: e.dqp._gnr
    field_7210: method_6050,
    // 780 obf: e.dqp._gnt
    field_7211: method_6051,
    // 780 obf: e.dqp._eja
    str: method_6052,
    // 780 obf: e.dqp._gnv
    field_7212: method_6053
};
