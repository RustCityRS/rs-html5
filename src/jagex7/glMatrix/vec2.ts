// 780 mapped synthetic type
type NumericArray = Float32Array | number[];

// 780 obf: bootstrap.bxz.h
const method_4021 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 780 obf: bootstrap.bxz.k
const method_4022 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 780 obf: bootstrap.bxz.m
const method_4023 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 780 obf: bootstrap.bxz.n
const method_4024 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 780 obf: bootstrap.bxz.b
const method_4025 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 780 obf: bootstrap.bxz.f
const method_4026 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 780 obf: bootstrap.bxz.c
const method_4027 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 780 obf: bootstrap.bxz.g
const method_4028 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = Math.sqrt(var1 * var1 + var2 * var2);
    if (!var3) {
        arg1[0] = 0;
        arg1[1] = 0;
        return arg1;
    } else if (var3 === 1) {
        arg1[0] = var1;
        arg1[1] = var2;
        return arg1;
    }

    var3 = 1 / var3;
    arg1[0] = var1 * var3;
    arg1[1] = var2 * var3;
    return arg1;
};

// 780 obf: bootstrap.bxz.a
const method_4029 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 780 obf: bootstrap.bxz.j
const method_4030 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 780 obf: bootstrap.bxz.d
const method_4031 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 780 obf: bootstrap.bxz.i
const method_4032 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 780 obf: bootstrap.bxz.e
// 780 obf: bootstrap.bxz
export class vec2 {
    private constructor() {}

    // 780 obf: bootstrap.create
    // 780 obf: bootstrap.bxz.create
    static readonly create = method_4021;

    // 780 obf: bootstrap.set
    // 780 obf: bootstrap.bxz.set
    static readonly set = method_4022;

    // 780 obf: bootstrap.add
    // 780 obf: bootstrap.bxz.add
    static readonly add = method_4023;

    // 780 obf: bootstrap._nkr
    // 780 obf: bootstrap.bxz._nkr
    static readonly method_23 = method_4024;

    // 780 obf: bootstrap._eju
    // 780 obf: bootstrap.bxz._eju
    static readonly method_24 = method_4025;

    // 780 obf: bootstrap._ejq
    // 780 obf: bootstrap.bxz._ejq
    static readonly method_25 = method_4026;

    // 780 obf: bootstrap.scale
    // 780 obf: bootstrap.bxz.scale
    static readonly scale = method_4027;

    // 780 obf: bootstrap.normalize
    // 780 obf: bootstrap.bxz.normalize
    static readonly normalize = method_4028;

    // 780 obf: bootstrap.length
    // 780 obf: bootstrap.bxz.length
    static readonly length = method_4029;

    // 780 obf: bootstrap._nkv
    // 780 obf: bootstrap.bxz._nkv
    static readonly method_31 = method_4030;

    // 780 obf: bootstrap._eki
    // 780 obf: bootstrap.bxz._eki
    static readonly method_33 = method_4031;

    // 780 obf: bootstrap._ejm
    // 780 obf: bootstrap.bxz._ejm
    static readonly method_28 = method_4032;
}
