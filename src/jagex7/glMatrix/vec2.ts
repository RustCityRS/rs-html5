// 783 mapped synthetic type
type NumericArray = Float32Array | number[];

// 783 obf: bootstrap.bka.j
const method_4326 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 783 obf: bootstrap.bka.k
const method_4327 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 783 obf: bootstrap.bka.m
const method_4328 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 783 obf: bootstrap.bka.f
const method_4329 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 783 obf: bootstrap.bka.n
const method_4330 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 783 obf: bootstrap.bka.a
const method_4331 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 783 obf: bootstrap.bka.d
const method_4332 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 783 obf: bootstrap.bka.i
const method_4333 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 783 obf: bootstrap.bka.c
const method_4334 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 783 obf: bootstrap.bka.b
const method_4335 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 783 obf: bootstrap.bka.e
const method_4336 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 783 obf: bootstrap.bka.h
const method_4337 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 783 obf: bootstrap.bka.g
// 783 obf: bootstrap.bka
export class vec2 {
    private constructor() {}

    // 783 obf: bootstrap.create
    // 783 obf: bootstrap.bka.create
    static readonly create = method_4326;

    // 783 obf: bootstrap.set
    // 783 obf: bootstrap.bka.set
    static readonly set = method_4327;

    // 783 obf: bootstrap.add
    // 783 obf: bootstrap.bka.add
    static readonly add = method_4328;

    // 783 obf: bootstrap._nki
    // 783 obf: bootstrap.bka._nki
    static readonly method_597 = method_4329;

    // 783 obf: bootstrap._ejd
    // 783 obf: bootstrap.bka._ejd
    static readonly method_598 = method_4330;

    // 783 obf: bootstrap._eja
    // 783 obf: bootstrap.bka._eja
    static readonly method_599 = method_4331;

    // 783 obf: bootstrap.scale
    // 783 obf: bootstrap.bka.scale
    static readonly scale = method_4332;

    // 783 obf: bootstrap.normalize
    // 783 obf: bootstrap.bka.normalize
    static readonly normalize = method_4333;

    // 783 obf: bootstrap.length
    // 783 obf: bootstrap.bka.length
    static readonly length = method_4334;

    // 783 obf: bootstrap._nkm
    // 783 obf: bootstrap.bka._nkm
    static readonly method_605 = method_4335;

    // 783 obf: bootstrap._ejr
    // 783 obf: bootstrap.bka._ejr
    static readonly method_593 = method_4336;

    // 783 obf: bootstrap._eix
    // 783 obf: bootstrap.bka._eix
    static readonly method_602 = method_4337;
}
