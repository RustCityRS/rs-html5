// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// 854 obf: bootstrap.va.j
const method_4331 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 854 obf: bootstrap.va.m
const method_4332 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 854 obf: bootstrap.va.o
const method_4333 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 854 obf: bootstrap.va.a
const method_4334 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 854 obf: bootstrap.va.d
const method_4335 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 854 obf: bootstrap.va.h
const method_4336 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 854 obf: bootstrap.va.e
const method_4337 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 854 obf: bootstrap.va.i
const method_4338 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: bootstrap.va.b
const method_4339 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 854 obf: bootstrap.va.n
const method_4340 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 854 obf: bootstrap.va.c
const method_4341 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 854 obf: bootstrap.va.k
const method_4342 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 854 obf: bootstrap.va.g
// 854 obf: bootstrap.va
export class vec2 {
    private constructor() {}

    // 854 obf: bootstrap.create
    // 854 obf: bootstrap.va.create
    static readonly create = method_4331;

    // 854 obf: bootstrap.set
    // 854 obf: bootstrap.va.set
    static readonly set = method_4332;

    // 854 obf: bootstrap.add
    // 854 obf: bootstrap.va.add
    static readonly add = method_4333;

    // 854 obf: bootstrap._oev
    // 854 obf: bootstrap.va._oev
    static readonly method_23 = method_4334;

    // 854 obf: bootstrap._elz
    // 854 obf: bootstrap.va._elz
    static readonly method_24 = method_4335;

    // 854 obf: bootstrap._elx
    // 854 obf: bootstrap.va._elx
    static readonly method_25 = method_4336;

    // 854 obf: bootstrap.scale
    // 854 obf: bootstrap.va.scale
    static readonly scale = method_4337;

    // 854 obf: bootstrap.normalize
    // 854 obf: bootstrap.va.normalize
    static readonly normalize = method_4338;

    // 854 obf: bootstrap.length
    // 854 obf: bootstrap.va.length
    static readonly length = method_4339;

    // 854 obf: bootstrap._oez
    // 854 obf: bootstrap.va._oez
    static readonly method_31 = method_4340;

    // 854 obf: bootstrap._ems
    // 854 obf: bootstrap.va._ems
    static readonly method_33 = method_4341;

    // 854 obf: bootstrap._elt
    // 854 obf: bootstrap.va._elt
    static readonly method_28 = method_4342;
}
