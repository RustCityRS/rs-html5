// 858 mapped synthetic type
type NumericArray = Float32Array | number[];

// 858 obf: bootstrap.cz.i
const method_3290 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 858 obf: bootstrap.cz.j
const method_3291 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 858 obf: bootstrap.cz.n
const method_3292 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 858 obf: bootstrap.cz.e
const method_3293 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 858 obf: bootstrap.cz.m
const method_3294 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 858 obf: bootstrap.cz.o
const method_3295 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 858 obf: bootstrap.cz.d
const method_3296 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 858 obf: bootstrap.cz.h
const method_3297 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 858 obf: bootstrap.cz.a
const method_3298 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 858 obf: bootstrap.cz.c
const method_3299 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 858 obf: bootstrap.cz.k
const method_3300 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 858 obf: bootstrap.cz.b
const method_3301 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 858 obf: bootstrap.cz.g
// 858 obf: bootstrap.cz
export class vec2 {
    private constructor() {}

    // 858 obf: bootstrap.create
    // 858 obf: bootstrap.cz.create
    static readonly create = method_3290;

    // 858 obf: bootstrap.set
    // 858 obf: bootstrap.cz.set
    static readonly set = method_3291;

    // 858 obf: bootstrap.add
    // 858 obf: bootstrap.cz.add
    static readonly add = method_3292;

    // 858 obf: bootstrap._oeo
    // 858 obf: bootstrap.cz._oeo
    static readonly subtract = method_3293;

    // 858 obf: bootstrap._ell
    // 858 obf: bootstrap.cz._ell
    static readonly multiply = method_3294;

    // 858 obf: bootstrap._elj
    // 858 obf: bootstrap.cz._elj
    static readonly negate = method_3295;

    // 858 obf: bootstrap.scale
    // 858 obf: bootstrap.cz.scale
    static readonly scale = method_3296;

    // 858 obf: bootstrap.normalize
    // 858 obf: bootstrap.cz.normalize
    static readonly normalize = method_3297;

    // 858 obf: bootstrap.length
    // 858 obf: bootstrap.cz.length
    static readonly length = method_3298;

    // 858 obf: bootstrap._oer
    // 858 obf: bootstrap.cz._oer
    static readonly distance = method_3299;

    // 858 obf: bootstrap._emd
    // 858 obf: bootstrap.cz._emd
    static readonly str = method_3300;

    // 858 obf: bootstrap._ele
    // 858 obf: bootstrap.cz._ele
    static readonly dot = method_3301;
}
