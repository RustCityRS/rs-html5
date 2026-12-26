import { mat3_ } from './mat3';
import { mat4 } from './mat4';

// 831 mapped synthetic type
type NumericArray = Float32Array | number[];

// 831 obf: bootstrap.brg.k
const method_4331 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(4);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
    }
    return var1;
};

// 831 obf: bootstrap.brg.s
const method_4332 = function method_4351(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4331();
    }
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};

// 831 obf: bootstrap.brg.r
const method_4333 = (arg0: NumericArray | Float64Array, arg1: number, arg2: NumericArray) => {
    const var1 = Math.sin(arg1 * 0.5);
    const var2 = Math.cos(arg1 * 0.5);
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = var2;
    return arg2;
};

// 831 obf: bootstrap.brg.n
const method_4334 = <T extends NumericArray>(arg0: NumericArray, arg1: T) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    return arg1;
};

// 831 obf: bootstrap.brg.q
const method_4335 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.o
const method_4336 = (arg0: NumericArray, arg1: NumericArray) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2] + arg0[3] * arg1[3];

// 831 obf: bootstrap.brg.c
const method_4337 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.m
const method_4338 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.j
const method_4339 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.d
const method_4340 = function method_4352(arg0: NumericArray) {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4);
};

// 831 obf: bootstrap.brg.u
const method_4341 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.i
const method_4342 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: bootstrap.brg.h
const method_4343 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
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

// 831 obf: bootstrap.brg.g
const method_4344 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.e
const method_4345 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.brg.b
const method_4346 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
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

// 831 obf: bootstrap.brg.a
const method_4347 = (arg0: NumericArray | Float64Array, arg1: NumericArray) => {
    const var1 = [arg0[0], arg0[1], arg0[2], 1];
    const var2 = method_4332();
    method_4338(arg1, var2);
    const var3 = method_4332();
    method_4342(var2, var1, var3);
    method_4342(var3, arg1);
    arg0[0] = var3[0];
    arg0[1] = var3[1];
    arg0[2] = var3[2];
    return arg0;
};

// 831 obf: bootstrap.brg.y
const method_4348 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    } else {
        method_4334(arg0, arg3);
    }
    if (method_4336(arg0, arg1) < 0) {
        method_4339(arg3);
    }
    arg3[0] *= 1 - arg2;
    arg3[1] *= 1 - arg2;
    arg3[2] *= 1 - arg2;
    arg3[3] *= 1 - arg2;
    arg3[0] += arg1[0] * arg2;
    arg3[1] += arg1[1] * arg2;
    arg3[2] += arg1[2] * arg2;
    arg3[3] += arg1[3] * arg2;
    method_4341(arg3);
    return arg3;
};

// 831 obf: bootstrap.brg.x
const method_4349 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};

// 831 obf: bootstrap.brg.v
const method_4350 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    return var1 * var1 + var2 * var2 + var3 * var3 + var4 * var4;
};

// 831 obf: bootstrap.brg.t
// 831 obf: bootstrap.brg
export const quat4: {
    // 831 obf: bootstrap.create
    create: typeof method_4331;
    // 831 obf: bootstrap._eoe
    method_168: typeof method_4332;
    // 831 obf: bootstrap._eog
    method_605: typeof method_4333;
    // 831 obf: bootstrap.set
    set: typeof method_4334;
    // 831 obf: bootstrap._eoh
    method_606: typeof method_4335;
    // 831 obf: bootstrap._eoj
    method_189: typeof method_4336;
    // 831 obf: bootstrap.inverse
    inverse: typeof method_4337;
    // 831 obf: bootstrap._eom
    method_607: typeof method_4338;
    // 831 obf: bootstrap._eon
    method_186: typeof method_4339;
    // 831 obf: bootstrap.length
    length: typeof method_4340;
    // 831 obf: bootstrap.normalize
    normalize: typeof method_4341;
    // 831 obf: bootstrap._eoq
    method_185: typeof method_4342;
    // 831 obf: bootstrap._eos
    method_368: typeof method_4343;
    // 831 obf: bootstrap._eox
    method_370: typeof method_4344;
    // 831 obf: bootstrap._eoy
    method_366: typeof method_4345;
    // 831 obf: bootstrap._epa
    method_608: typeof method_4346;
    // 831 obf: bootstrap._epc
    method_609: typeof method_4347;
    // 831 obf: bootstrap._epe
    method_610: typeof method_4348;
    // 831 obf: bootstrap._epg
    method_170: typeof method_4349;
    // 831 obf: bootstrap._epi
    method_611: typeof method_4350;
} = {
    // 831 obf: bootstrap.brg.create
    create: method_4331,
    // 831 obf: bootstrap.brg._eoe
    method_168: method_4332,
    // 831 obf: bootstrap.brg._eog
    method_605: method_4333,
    // 831 obf: bootstrap.brg.set
    set: method_4334,
    // 831 obf: bootstrap.brg._eoh
    method_606: method_4335,
    // 831 obf: bootstrap.brg._eoj
    method_189: method_4336,
    // 831 obf: bootstrap.brg.inverse
    inverse: method_4337,
    // 831 obf: bootstrap.brg._eom
    method_607: method_4338,
    // 831 obf: bootstrap.brg._eon
    method_186: method_4339,
    // 831 obf: bootstrap.brg.length
    length: method_4340,
    // 831 obf: bootstrap.brg.normalize
    normalize: method_4341,
    // 831 obf: bootstrap.brg._eoq
    method_185: method_4342,
    // 831 obf: bootstrap.brg._eos
    method_368: method_4343,
    // 831 obf: bootstrap.brg._eox
    method_370: method_4344,
    // 831 obf: bootstrap.brg._eoy
    method_366: method_4345,
    // 831 obf: bootstrap.brg._epa
    method_608: method_4346,
    // 831 obf: bootstrap.brg._epc
    method_609: method_4347,
    // 831 obf: bootstrap.brg._epe
    method_610: method_4348,
    // 831 obf: bootstrap.brg._epg
    method_170: method_4349,
    // 831 obf: bootstrap.brg._epi
    method_611: method_4350
};
