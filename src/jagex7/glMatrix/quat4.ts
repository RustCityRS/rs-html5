import { mat3_ } from './mat3';
import { mat4 } from './mat4';

// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// 854 obf: bootstrap.bkq.m
const method_4274 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(4);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
    }
    return var1;
};

// 854 obf: bootstrap.bkq.k
const method_4275 = function method_4294(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4274();
    }
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};

// 854 obf: bootstrap.bkq.j
const method_4276 = (arg0: NumericArray | Float64Array, arg1: number, arg2: NumericArray) => {
    const var1 = Math.sin(arg1 * 0.5);
    const var2 = Math.cos(arg1 * 0.5);
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = var2;
    return arg2;
};

// 854 obf: bootstrap.bkq.n
const method_4277 = <T extends NumericArray>(arg0: NumericArray, arg1: T) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 854 obf: bootstrap.bkq.i
const method_4278 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.h
const method_4279 = (arg0: NumericArray, arg1: NumericArray) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

// 854 obf: bootstrap.bkq.b
const method_4280 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.g
const method_4281 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.e
const method_4282 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.d
const method_4283 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
};

// 854 obf: bootstrap.bkq.t
const method_4284 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.c
const method_4285 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.a
const method_4286 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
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

// 854 obf: bootstrap.bkq.y
const method_4287 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.x
const method_4288 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = mat4.create();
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

// 854 obf: bootstrap.bkq.v
const method_4289 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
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

// 854 obf: bootstrap.bkq.u
const method_4290 = (arg0: NumericArray | Float64Array, arg1: NumericArray) => {
    const var1 = [arg0[0], arg0[1], arg0[2], 1];
    const var2 = method_4275();
    method_4281(arg1, var2);
    const var3 = method_4275();
    method_4285(var2, var1, var3);
    method_4285(var3, arg1);
    arg0[0] = var3[0];
    arg0[1] = var3[1];
    arg0[2] = var3[2];
    return arg0;
};

// 854 obf: bootstrap.bkq.r
const method_4291 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    } else {
        method_4277(arg0, arg3);
    }
    if (method_4279(arg0, arg1) < 0) {
        method_4282(arg3);
    }
    arg3[0] *= 1 - arg2;
    arg3[1] *= 1 - arg2;
    arg3[2] *= 1 - arg2;
    arg3[3] *= 1 - arg2;
    arg3[0] += arg1[0] * arg2;
    arg3[1] += arg1[1] * arg2;
    arg3[2] += arg1[2] * arg2;
    arg3[3] += arg1[3] * arg2;
    method_4284(arg3);
    return arg3;
};

// 854 obf: bootstrap.bkq.q
const method_4292 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};

// 854 obf: bootstrap.bkq.o
const method_4293 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
};

// 854 obf: bootstrap.bkq.s
// 854 obf: bootstrap.bkq
export const quat4: {
    // 854 obf: bootstrap.create
    create: typeof method_4274;
    // 854 obf: bootstrap._elo
    method_22: typeof method_4275;
    // 854 obf: bootstrap._elq
    method_705: typeof method_4276;
    // 854 obf: bootstrap.set
    set: typeof method_4277;
    // 854 obf: bootstrap._elr
    method_706: typeof method_4278;
    // 854 obf: bootstrap._elt
    method_28: typeof method_4279;
    // 854 obf: bootstrap.inverse
    inverse: typeof method_4280;
    // 854 obf: bootstrap._elw
    method_707: typeof method_4281;
    // 854 obf: bootstrap._elx
    method_25: typeof method_4282;
    // 854 obf: bootstrap.length
    length: typeof method_4283;
    // 854 obf: bootstrap.normalize
    normalize: typeof method_4284;
    // 854 obf: bootstrap._elz
    method_24: typeof method_4285;
    // 854 obf: bootstrap._ema
    method_40: typeof method_4286;
    // 854 obf: bootstrap._emh
    method_43: typeof method_4287;
    // 854 obf: bootstrap._emj
    method_38: typeof method_4288;
    // 854 obf: bootstrap._emn
    method_708: typeof method_4289;
    // 854 obf: bootstrap._emp
    method_709: typeof method_4290;
    // 854 obf: bootstrap._emr
    method_710: typeof method_4291;
    // 854 obf: bootstrap._ems
    method_33: typeof method_4292;
    // 854 obf: bootstrap._emu
    method_711: typeof method_4293;
} = {
    // 854 obf: bootstrap.bkq.create
    create: method_4274,
    // 854 obf: bootstrap.bkq._elo
    method_22: method_4275,
    // 854 obf: bootstrap.bkq._elq
    method_705: method_4276,
    // 854 obf: bootstrap.bkq.set
    set: method_4277,
    // 854 obf: bootstrap.bkq._elr
    method_706: method_4278,
    // 854 obf: bootstrap.bkq._elt
    method_28: method_4279,
    // 854 obf: bootstrap.bkq.inverse
    inverse: method_4280,
    // 854 obf: bootstrap.bkq._elw
    method_707: method_4281,
    // 854 obf: bootstrap.bkq._elx
    method_25: method_4282,
    // 854 obf: bootstrap.bkq.length
    length: method_4283,
    // 854 obf: bootstrap.bkq.normalize
    normalize: method_4284,
    // 854 obf: bootstrap.bkq._elz
    method_24: method_4285,
    // 854 obf: bootstrap.bkq._ema
    method_40: method_4286,
    // 854 obf: bootstrap.bkq._emh
    method_43: method_4287,
    // 854 obf: bootstrap.bkq._emj
    method_38: method_4288,
    // 854 obf: bootstrap.bkq._emn
    method_708: method_4289,
    // 854 obf: bootstrap.bkq._emp
    method_709: method_4290,
    // 854 obf: bootstrap.bkq._emr
    method_710: method_4291,
    // 854 obf: bootstrap.bkq._ems
    method_33: method_4292,
    // 854 obf: bootstrap.bkq._emu
    method_711: method_4293
};
