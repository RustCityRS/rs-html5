import { mat3_ } from './mat3';
import { mat4 } from './mat4';

// 780 mapped synthetic type
type NumericArray = Float32Array | number[];

// 780 obf: bootstrap.yo.i
const method_4238 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(4);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
    }
    return var1;
};

// 780 obf: bootstrap.yo.t
const method_4239 = (arg0: NumericArray | Float64Array, arg1: number, arg2: NumericArray) => {
    const var1 = Math.sin(arg1 * 0.5);
    const var2 = Math.cos(arg1 * 0.5);
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = var2;
    return arg2;
};

// 780 obf: bootstrap.yo.j
const method_4240 = <T extends NumericArray>(arg0: NumericArray, arg1: T) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 780 obf: bootstrap.yo.s
const method_4241 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.r
const method_4242 = (arg0: NumericArray, arg1: NumericArray) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

// 780 obf: bootstrap.yo.a
const method_4243 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.q
const method_4244 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.o
const method_4245 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.c
const method_4246 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
};

// 780 obf: bootstrap.yo.p
const method_4247 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.m
const method_4248 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 780 obf: bootstrap.yo.k
const method_4249 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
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

// 780 obf: bootstrap.yo.h
const method_4250 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.g
const method_4251 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 780 obf: bootstrap.yo.f
const method_4252 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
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

// 780 obf: bootstrap.yo.e
const method_4253 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    } else {
        method_4240(arg0, arg3);
    }
    if (method_4242(arg0, arg1) < 0) {
        method_4245(arg3);
    }
    arg3[0] *= 1 - arg2;
    arg3[1] *= 1 - arg2;
    arg3[2] *= 1 - arg2;
    arg3[3] *= 1 - arg2;
    arg3[0] += arg1[0] * arg2;
    arg3[1] += arg1[1] * arg2;
    arg3[2] += arg1[2] * arg2;
    arg3[3] += arg1[3] * arg2;
    method_4247(arg3);
    return arg3;
};

// 780 obf: bootstrap.yo.d
const method_4254 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};

// 780 obf: bootstrap.yo.b
const method_4255 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
};

// 780 obf: bootstrap.yo.n
// 780 obf: bootstrap.yo
export const quat4: {
    // 780 obf: bootstrap.create
    create: typeof method_4238;
    // 780 obf: bootstrap._ejj
    method_957: typeof method_4239;
    // 780 obf: bootstrap.set
    set: typeof method_4240;
    // 780 obf: bootstrap._ejl
    method_958: typeof method_4241;
    // 780 obf: bootstrap._ejm
    method_28: typeof method_4242;
    // 780 obf: bootstrap.inverse
    inverse: typeof method_4243;
    // 780 obf: bootstrap._ejo
    method_959: typeof method_4244;
    // 780 obf: bootstrap._ejq
    method_25: typeof method_4245;
    // 780 obf: bootstrap.length
    length: typeof method_4246;
    // 780 obf: bootstrap.normalize
    normalize: typeof method_4247;
    // 780 obf: bootstrap._eju
    method_24: typeof method_4248;
    // 780 obf: bootstrap._ejv
    method_38: typeof method_4249;
    // 780 obf: bootstrap._eka
    method_41: typeof method_4250;
    // 780 obf: bootstrap._ekc
    method_37: typeof method_4251;
    // 780 obf: bootstrap._eke
    method_960: typeof method_4252;
    // 780 obf: bootstrap._ekg
    method_961: typeof method_4253;
    // 780 obf: bootstrap._eki
    method_33: typeof method_4254;
    // 780 obf: bootstrap._ekk
    method_962: typeof method_4255;
} = {
    // 780 obf: bootstrap.yo.create
    create: method_4238,
    // 780 obf: bootstrap.yo._ejj
    method_957: method_4239,
    // 780 obf: bootstrap.yo.set
    set: method_4240,
    // 780 obf: bootstrap.yo._ejl
    method_958: method_4241,
    // 780 obf: bootstrap.yo._ejm
    method_28: method_4242,
    // 780 obf: bootstrap.yo.inverse
    inverse: method_4243,
    // 780 obf: bootstrap.yo._ejo
    method_959: method_4244,
    // 780 obf: bootstrap.yo._ejq
    method_25: method_4245,
    // 780 obf: bootstrap.yo.length
    length: method_4246,
    // 780 obf: bootstrap.yo.normalize
    normalize: method_4247,
    // 780 obf: bootstrap.yo._eju
    method_24: method_4248,
    // 780 obf: bootstrap.yo._ejv
    method_38: method_4249,
    // 780 obf: bootstrap.yo._eka
    method_41: method_4250,
    // 780 obf: bootstrap.yo._ekc
    method_37: method_4251,
    // 780 obf: bootstrap.yo._eke
    method_960: method_4252,
    // 780 obf: bootstrap.yo._ekg
    method_961: method_4253,
    // 780 obf: bootstrap.yo._eki
    method_33: method_4254,
    // 780 obf: bootstrap.yo._ekk
    method_962: method_4255
};
