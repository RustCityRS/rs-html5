// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// 789 obf: bootstrap.mn.h
const method_4366 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 789 obf: bootstrap.mn.j
const method_4367 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 789 obf: bootstrap.mn.n
const method_4368 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 789 obf: bootstrap.mn.i
const method_4369 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 789 obf: bootstrap.mn.k
const method_4370 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 789 obf: bootstrap.mn.a
const method_4371 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 789 obf: bootstrap.mn.d
const method_4372 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 789 obf: bootstrap.mn.g
const method_4373 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: bootstrap.mn.b
const method_4374 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 789 obf: bootstrap.mn.e
const method_4375 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 789 obf: bootstrap.mn.m
const method_4376 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 789 obf: bootstrap.mn.c
const method_4377 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 789 obf: bootstrap.mn.f
// 789 obf: bootstrap.mn
export class vec2 {
    private constructor() {}

    // 789 obf: bootstrap.create
    // 789 obf: bootstrap.mn.create
    static readonly create = method_4366;

    // 789 obf: bootstrap.set
    // 789 obf: bootstrap.mn.set
    static readonly set = method_4367;

    // 789 obf: bootstrap.add
    // 789 obf: bootstrap.mn.add
    static readonly add = method_4368;

    // 789 obf: bootstrap._nrq
    // 789 obf: bootstrap.mn._nrq
    static readonly method_370 = method_4369;

    // 789 obf: bootstrap._elm
    // 789 obf: bootstrap.mn._elm
    static readonly method_371 = method_4370;

    // 789 obf: bootstrap._eli
    // 789 obf: bootstrap.mn._eli
    static readonly method_372 = method_4371;

    // 789 obf: bootstrap.scale
    // 789 obf: bootstrap.mn.scale
    static readonly scale = method_4372;

    // 789 obf: bootstrap.normalize
    // 789 obf: bootstrap.mn.normalize
    static readonly normalize = method_4373;

    // 789 obf: bootstrap.length
    // 789 obf: bootstrap.mn.length
    static readonly length = method_4374;

    // 789 obf: bootstrap._nrv
    // 789 obf: bootstrap.mn._nrv
    static readonly method_378 = method_4375;

    // 789 obf: bootstrap._emc
    // 789 obf: bootstrap.mn._emc
    static readonly method_380 = method_4376;

    // 789 obf: bootstrap._eld
    // 789 obf: bootstrap.mn._eld
    static readonly method_375 = method_4377;
}
