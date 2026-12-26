// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// 855 obf: bootstrap.byw.h
const method_4140 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(9);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
        var1[4] = arg0[4];
        var1[5] = arg0[5];
        var1[6] = arg0[6];
        var1[7] = arg0[7];
        var1[8] = arg0[8];
    }
    return var1;
};

// 855 obf: bootstrap.byw.n
const method_4141 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    arg1[4] = arg0[4];
    arg1[5] = arg0[5];
    arg1[6] = arg0[6];
    arg1[7] = arg0[7];
    arg1[8] = arg0[8];
    return arg1;
};

// 855 obf: bootstrap.byw.g
const method_4142 = function method_4151(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4140();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 0;
    arg0[4] = 1;
    arg0[5] = 0;
    arg0[6] = 0;
    arg0[7] = 0;
    arg0[8] = 1;
    return arg0;
};

// 855 obf: bootstrap.byw.i
const method_4143 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        const var1 = arg0[1];
        const var2 = arg0[2];
        const var3 = arg0[5];
        arg0[1] = arg0[3];
        arg0[2] = arg0[6];
        arg0[3] = var1;
        arg0[5] = arg0[7];
        arg0[6] = var2;
        arg0[7] = var3;
        return arg0;
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[3];
    arg1[2] = arg0[6];
    arg1[3] = arg0[1];
    arg1[4] = arg0[4];
    arg1[5] = arg0[7];
    arg1[6] = arg0[2];
    arg1[7] = arg0[5];
    arg1[8] = arg0[8];
    return arg1;
};

// 855 obf: bootstrap.byw.k
const method_4144 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6?: NumericArray) => {
    if (!arg6) {
        arg6 = method_4140();
    }
    const var1 = arg4 * arg2 - arg5 * arg1;
    const var2 = arg5 * arg0 - arg3 * arg2;
    const var3 = arg3 * arg1 - arg4 * arg0;
    const var4 = 1 / Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    const var5 = 1 / Math.sqrt(arg0 * arg0 + arg1 * arg1 + arg2 * arg2);
    arg6[0] = var1 * var4;
    arg6[3] = var2 * var4;
    arg6[6] = var3 * var4;
    arg6[2] = arg0 * var5;
    arg6[4] = arg1 * var5;
    arg6[8] = arg2 * var5;
    arg6[1] = arg6[4] * arg6[3] - arg6[8] * arg6[3];
    arg6[4] = arg6[8] * arg6[0] - arg6[2] * arg6[6];
    arg6[7] = arg6[2] * arg6[3] - arg6[5] * arg6[0];
    return arg6;
};

// 855 obf: bootstrap.byw.a
const method_4145 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: NumericArray,
    arg1?: T | NoInfer<Float32Array<ArrayBuffer>>
) => {
    if (!arg1) {
        arg1 = new Float32Array(16);
    }
    arg1[15] = 1;
    arg1[14] = 0;
    arg1[13] = 0;
    arg1[12] = 0;
    arg1[11] = 0;
    arg1[10] = arg0[8];
    arg1[9] = arg0[7];
    arg1[8] = arg0[6];
    arg1[7] = 0;
    arg1[6] = arg0[5];
    arg1[5] = arg0[4];
    arg1[4] = arg0[3];
    arg1[3] = 0;
    arg1[2] = arg0[2];
    arg1[1] = arg0[1];
    arg1[0] = arg0[0];
    return arg1;
};

// 855 obf: bootstrap.byw.j
const method_4146 = (arg0: NumericArray, arg1: NumericArray) => {
    if (arg0 === undefined) {
        arg0 = new Float32Array(4);
    }
    const var1 = 1 + arg1[0] + arg1[4] + arg1[8];
    if (var1 > 1e-8) {
        const var2 = Math.sqrt(var1) * 2;
        arg0[0] = (arg1[7] - arg1[5]) / var2;
        arg0[1] = (arg1[2] - arg1[6]) / var2;
        arg0[2] = (arg1[3] - arg1[1]) / var2;
        arg0[3] = 0.25 * var2;
    } else if (arg1[0] > arg1[4] && arg1[0] > arg1[8]) {
        const var3 = Math.sqrt(1 + arg0[0] - arg0[4] - arg0[8]) * 2;
        arg0[1] = 0.25 * var3;
        arg0[1] = (arg1[3] + arg1[1]) / var3;
        arg0[2] = (arg1[2] + arg1[6]) / var3;
        arg0[3] = (arg1[7] - arg1[5]) / var3;
    } else if (arg1[4] > arg1[8]) {
        const var4 = Math.sqrt(1 + arg1[4] - arg1[0] - arg1[8]) * 2;
        arg0[0] = (arg1[3] + arg1[1]) / var4;
        arg0[1] = 0.25 * var4;
        arg0[2] = (arg1[7] + arg1[5]) / var4;
        arg0[3] = (arg1[2] - arg1[6]) / var4;
    } else {
        const var5 = Math.sqrt(1 + arg1[8] - arg1[0] - arg1[4]) * 2;
        arg0[0] = (arg1[2] + arg1[6]) / var5;
        arg0[1] = (arg1[7] + arg1[5]) / var5;
        arg0[2] = 0.25 * var5;
        arg0[3] = (arg1[3] - arg1[1]) / var5;
    }

    return arg0;
};

// 855 obf: bootstrap.byw.m
const method_4147 = (arg0: NumericArray) => {
    return (
        '[' +
        arg0[0] +
        ', ' +
        arg0[1] +
        ', ' +
        arg0[2] +
        ', ' +
        arg0[3] +
        ', ' +
        arg0[4] +
        ', ' +
        arg0[5] +
        ', ' +
        arg0[6] +
        ', ' +
        arg0[7] +
        ', ' +
        arg0[8] +
        ']'
    );
};

// 855 obf: bootstrap.byw.d
const method_4148 = (arg0: NumericArray, arg1?: NumericArray) => {
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = arg0[3];
    let var5 = arg0[4];
    let var6 = arg0[5];
    let var7 = arg0[6];
    let var8 = arg0[7];
    let var9 = arg0[8];
    let var10 = var9 * var5 - var6 * var8;
    let var11 = -var9 * var4 + var6 * var7;
    let var12 = var8 * var4 - var5 * var7;
    let var13 = var1 * var10 + var2 * var11 + var3 * var12;

    if (!var13) {
        return null;
    }
    const var14 = 1 / var13;
    if (!arg1) {
        arg1 = mat3_.create();
    }
    arg1[0] = var10 * var14;
    arg1[1] = (-var9 * var2 + var3 * var8) * var14;
    arg1[2] = (var6 * var2 - var3 * var5) * var14;
    arg1[3] = var11 * var14;
    arg1[4] = (var9 * var1 - var3 * var7) * var14;
    arg1[5] = (-var6 * var1 + var3 * var4) * var14;
    arg1[6] = var12 * var14;
    arg1[7] = (-var8 * var1 + var2 * var7) * var14;
    arg1[8] = (var5 * var1 - var2 * var4) * var14;
    return arg1;
};

// 855 obf: bootstrap.byw.c
const method_4149 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = var1 * arg0[0] + var2 * arg0[3] + var3 * arg0[6];
    arg2[1] = var1 * arg0[1] + var2 * arg0[4] + var3 * arg0[7];
    arg2[2] = var1 * arg0[2] + var2 * arg0[5] + var3 * arg0[8];
    return arg2;
};

// 855 obf: bootstrap.byw.b
const method_4150 = (arg0: NumericArray) => {
    return (
        arg0[0] * arg0[4] * arg0[8] +
        arg0[1] * arg0[5] * arg0[6] +
        arg0[2] * arg0[3] * arg0[7] -
        arg0[2] * arg0[4] * arg0[6] -
        arg0[1] * arg0[3] * arg0[8] -
        arg0[0] * arg0[5] * arg0[7]
    );
};

// 855 obf: bootstrap.byw.e
// 855 obf: bootstrap.byw
export class mat3_ {
    private constructor() {}

    // 855 obf: bootstrap.create
    // 855 obf: bootstrap.byw.create
    static readonly create = method_4140;

    // 855 obf: bootstrap.set
    // 855 obf: bootstrap.byw.set
    static readonly set = method_4141;

    // 855 obf: bootstrap._eki
    // 855 obf: bootstrap.byw._eki
    static readonly method_316 = method_4142;

    // 855 obf: bootstrap._eml
    // 855 obf: bootstrap.byw._eml
    static readonly method_317 = method_4143;

    // 855 obf: bootstrap._wha
    // 855 obf: bootstrap.byw._wha
    static readonly method_318 = method_4144;

    // 855 obf: bootstrap._eli
    // 855 obf: bootstrap.byw._eli
    static readonly method_319 = method_4145;

    // 855 obf: bootstrap._whb
    // 855 obf: bootstrap.byw._whb
    static readonly method_320 = method_4146;

    // 855 obf: bootstrap._elp
    // 855 obf: bootstrap.byw._elp
    static readonly method_321 = method_4147;

    // 855 obf: bootstrap.inverse
    // 855 obf: bootstrap.byw.inverse
    static readonly inverse = method_4148;

    // 855 obf: bootstrap._ela
    // 855 obf: bootstrap.byw._ela
    static readonly method_322 = method_4149;

    // 855 obf: bootstrap._emp
    // 855 obf: bootstrap.byw._emp
    static readonly method_323 = method_4150;
}
