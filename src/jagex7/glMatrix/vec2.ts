// 831 mapped synthetic type
type NumericArray = Float32Array | number[];

// 831 obf: bootstrap.mz.h
const method_4318 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 831 obf: bootstrap.mz.m
const method_4319 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 831 obf: bootstrap.mz.o
const method_4320 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 831 obf: bootstrap.mz.c
const method_4321 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 831 obf: bootstrap.mz.i
const method_4322 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 831 obf: bootstrap.mz.k
const method_4323 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 831 obf: bootstrap.mz.d
const method_4324 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 831 obf: bootstrap.mz.g
const method_4325 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 831 obf: bootstrap.mz.b
const method_4326 = function method_4330(arg0: NumericArray) {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 831 obf: bootstrap.mz.a
const method_4327 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 831 obf: bootstrap.mz.j
const method_4328 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 831 obf: bootstrap.mz.n
const method_4329 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 831 obf: bootstrap.mz.e
// 831 obf: bootstrap.mz
export class vec2 {
    private constructor() {}

    // 831 obf: bootstrap.create
    // 831 obf: bootstrap.mz.create
    static readonly create = method_4318;

    // 831 obf: bootstrap.set
    // 831 obf: bootstrap.mz.set
    static readonly set = method_4319;

    // 831 obf: bootstrap.add
    // 831 obf: bootstrap.mz.add
    static readonly add = method_4320;

    // 831 obf: bootstrap._ofj
    // 831 obf: bootstrap.mz._ofj
    static readonly method_184 = method_4321;

    // 831 obf: bootstrap._eoq
    // 831 obf: bootstrap.mz._eoq
    static readonly method_185 = method_4322;

    // 831 obf: bootstrap._eon
    // 831 obf: bootstrap.mz._eon
    static readonly method_186 = method_4323;

    // 831 obf: bootstrap.scale
    // 831 obf: bootstrap.mz.scale
    static readonly scale = method_4324;

    // 831 obf: bootstrap.normalize
    // 831 obf: bootstrap.mz.normalize
    static readonly normalize = method_4325;

    // 831 obf: bootstrap.length
    // 831 obf: bootstrap.mz.length
    static readonly length = method_4326;

    // 831 obf: bootstrap._ofm
    // 831 obf: bootstrap.mz._ofm
    static readonly method_192 = method_4327;

    // 831 obf: bootstrap._epg
    // 831 obf: bootstrap.mz._epg
    static readonly method_170 = method_4328;

    // 831 obf: bootstrap._eoj
    // 831 obf: bootstrap.mz._eoj
    static readonly method_189 = method_4329;
}
