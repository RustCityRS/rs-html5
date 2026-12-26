// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// 855 obf: bootstrap.bel.i
const method_4229 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 855 obf: bootstrap.bel.m
const method_4230 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 855 obf: bootstrap.bel.o
const method_4231 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 855 obf: bootstrap.bel.e
const method_4232 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 855 obf: bootstrap.bel.j
const method_4233 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 855 obf: bootstrap.bel.n
const method_4234 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 855 obf: bootstrap.bel.d
const method_4235 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 855 obf: bootstrap.bel.h
const method_4236 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: bootstrap.bel.c
const method_4237 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 855 obf: bootstrap.bel.b
const method_4238 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 855 obf: bootstrap.bel.k
const method_4239 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 855 obf: bootstrap.bel.a
const method_4240 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 855 obf: bootstrap.bel.g
// 855 obf: bootstrap.bel
export class vec2 {
    private constructor() {}

    // 855 obf: bootstrap.create
    // 855 obf: bootstrap.bel.create
    static readonly create = method_4229;

    // 855 obf: bootstrap.set
    // 855 obf: bootstrap.bel.set
    static readonly set = method_4230;

    // 855 obf: bootstrap.add
    // 855 obf: bootstrap.bel.add
    static readonly add = method_4231;

    // 855 obf: bootstrap._ofg
    // 855 obf: bootstrap.bel._ofg
    static readonly method_325 = method_4232;

    // 855 obf: bootstrap._eky
    // 855 obf: bootstrap.bel._eky
    static readonly method_326 = method_4233;

    // 855 obf: bootstrap._eku
    // 855 obf: bootstrap.bel._eku
    static readonly method_327 = method_4234;

    // 855 obf: bootstrap.scale
    // 855 obf: bootstrap.bel.scale
    static readonly scale = method_4235;

    // 855 obf: bootstrap.normalize
    // 855 obf: bootstrap.bel.normalize
    static readonly normalize = method_4236;

    // 855 obf: bootstrap.length
    // 855 obf: bootstrap.bel.length
    static readonly length = method_4237;

    // 855 obf: bootstrap._ofl
    // 855 obf: bootstrap.bel._ofl
    static readonly method_333 = method_4238;

    // 855 obf: bootstrap._elp
    // 855 obf: bootstrap.bel._elp
    static readonly method_321 = method_4239;

    // 855 obf: bootstrap._eko
    // 855 obf: bootstrap.bel._eko
    static readonly method_330 = method_4240;
}
