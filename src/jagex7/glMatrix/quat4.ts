import { mat3_ } from './mat3';
import { mat4 } from './mat4';

// 822 mapped synthetic type
type NumericArray = Float32Array | number[];

// 822 obf: bootstrap.boa.k
const method_4197 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(4);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
    }
    return var1;
};

// 822 obf: bootstrap.boa.y
const method_4198 = function method_4217(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4197();
    }
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};

// 822 obf: bootstrap.boa.x
const method_4199 = (arg0: NumericArray | Float64Array, arg1: number, arg2: NumericArray) => {
    const var1 = Math.sin(arg1 * 0.5);
    const var2 = Math.cos(arg1 * 0.5);
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = var2;
    return arg2;
};

// 822 obf: bootstrap.boa.m
const method_4200 = <T extends NumericArray>(arg0: NumericArray, arg1: T) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 822 obf: bootstrap.boa.v
const method_4201 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.u
const method_4202 = (arg0: NumericArray, arg1: NumericArray) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

// 822 obf: bootstrap.boa.a
const method_4203 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.t
const method_4204 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.r
const method_4205 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.b
const method_4206 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
};

// 822 obf: bootstrap.boa.s
const method_4207 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.o
const method_4208 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 822 obf: bootstrap.boa.n
const method_4209 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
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

// 822 obf: bootstrap.boa.j
const method_4210 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.i
const method_4211 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.boa.h
const method_4212 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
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

// 822 obf: bootstrap.boa.g
const method_4213 = (arg0: NumericArray | Float64Array, arg1: NumericArray) => {
    const var1 = [arg0[0], arg0[1], arg0[2], 1];
    const var2 = method_4198();
    method_4204(arg1, var2);
    const var3 = method_4198();
    method_4208(var2, var1, var3);
    method_4208(var3, arg1);
    arg0[0] = var3[0];
    arg0[1] = var3[1];
    arg0[2] = var3[2];
    return arg0;
};

// 822 obf: bootstrap.boa.e
const method_4214 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    } else {
        method_4200(arg0, arg3);
    }
    if (method_4202(arg0, arg1) < 0) {
        method_4205(arg3);
    }
    arg3[0] *= 1 - arg2;
    arg3[1] *= 1 - arg2;
    arg3[2] *= 1 - arg2;
    arg3[3] *= 1 - arg2;
    arg3[0] += arg1[0] * arg2;
    arg3[1] += arg1[1] * arg2;
    arg3[2] += arg1[2] * arg2;
    arg3[3] += arg1[3] * arg2;
    method_4207(arg3);
    return arg3;
};

// 822 obf: bootstrap.boa.d
const method_4215 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};

// 822 obf: bootstrap.boa.c
const method_4216 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
};

// 822 obf: bootstrap.boa.q
// 822 obf: bootstrap.boa
export const quat4: {
    // 822 obf: bootstrap.create
    create: typeof method_4197;
    // 822 obf: bootstrap._enu
    method_225: typeof method_4198;
    // 822 obf: bootstrap._enw
    method_546: typeof method_4199;
    // 822 obf: bootstrap.set
    set: typeof method_4200;
    // 822 obf: bootstrap._eny
    method_547: typeof method_4201;
    // 822 obf: bootstrap._enz
    method_231: typeof method_4202;
    // 822 obf: bootstrap.inverse
    inverse: typeof method_4203;
    // 822 obf: bootstrap._eob
    method_548: typeof method_4204;
    // 822 obf: bootstrap._eoc
    method_228: typeof method_4205;
    // 822 obf: bootstrap.length
    length: typeof method_4206;
    // 822 obf: bootstrap.normalize
    normalize: typeof method_4207;
    // 822 obf: bootstrap._eoh
    method_227: typeof method_4208;
    // 822 obf: bootstrap._eoi
    method_243: typeof method_4209;
    // 822 obf: bootstrap._eop
    method_246: typeof method_4210;
    // 822 obf: bootstrap._eor
    method_241: typeof method_4211;
    // 822 obf: bootstrap._eot
    method_549: typeof method_4212;
    // 822 obf: bootstrap._eou
    method_550: typeof method_4213;
    // 822 obf: bootstrap._eov
    method_551: typeof method_4214;
    // 822 obf: bootstrap._eox
    method_236: typeof method_4215;
    // 822 obf: bootstrap._eoy
    method_552: typeof method_4216;
} = {
    // 822 obf: bootstrap.boa.create
    create: method_4197,
    // 822 obf: bootstrap.boa._enu
    method_225: method_4198,
    // 822 obf: bootstrap.boa._enw
    method_546: method_4199,
    // 822 obf: bootstrap.boa.set
    set: method_4200,
    // 822 obf: bootstrap.boa._eny
    method_547: method_4201,
    // 822 obf: bootstrap.boa._enz
    method_231: method_4202,
    // 822 obf: bootstrap.boa.inverse
    inverse: method_4203,
    // 822 obf: bootstrap.boa._eob
    method_548: method_4204,
    // 822 obf: bootstrap.boa._eoc
    method_228: method_4205,
    // 822 obf: bootstrap.boa.length
    length: method_4206,
    // 822 obf: bootstrap.boa.normalize
    normalize: method_4207,
    // 822 obf: bootstrap.boa._eoh
    method_227: method_4208,
    // 822 obf: bootstrap.boa._eoi
    method_243: method_4209,
    // 822 obf: bootstrap.boa._eop
    method_246: method_4210,
    // 822 obf: bootstrap.boa._eor
    method_241: method_4211,
    // 822 obf: bootstrap.boa._eot
    method_549: method_4212,
    // 822 obf: bootstrap.boa._eou
    method_550: method_4213,
    // 822 obf: bootstrap.boa._eov
    method_551: method_4214,
    // 822 obf: bootstrap.boa._eox
    method_236: method_4215,
    // 822 obf: bootstrap.boa._eoy
    method_552: method_4216
};
