// 822 mapped synthetic type
type NumericArray = Float32Array | number[];

// 822 obf: bootstrap.bgj.j
const method_4491 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(2);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
    } else {
        var1[0] = var1[1] = 0;
    }
    return var1;
};

// 822 obf: bootstrap.bgj.m
const method_4492 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    return arg1;
};

// 822 obf: bootstrap.bgj.o
const method_4493 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    return arg2;
};

// 822 obf: bootstrap.bgj.a
const method_4494 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    return arg2;
};

// 822 obf: bootstrap.bgj.b
const method_4495 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    return arg2;
};

// 822 obf: bootstrap.bgj.d
const method_4496 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    return arg1;
};

// 822 obf: bootstrap.bgj.e
const method_4497 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    return arg2;
};

// 822 obf: bootstrap.bgj.i
const method_4498 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 822 obf: bootstrap.bgj.c
const method_4499 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 822 obf: bootstrap.bgj.n
const method_4500 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    return Math.sqrt(var1 * var1 + var2 * var2);
};

// 822 obf: bootstrap.bgj.g
const method_4501 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ']';
};

// 822 obf: bootstrap.bgj.k
const method_4502 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1];

// 822 obf: bootstrap.bgj.h
// 822 obf: bootstrap.bgj
export class vec2 {
    private constructor() {}

    // 822 obf: bootstrap.create
    // 822 obf: bootstrap.bgj.create
    static readonly create = method_4491;

    // 822 obf: bootstrap.set
    // 822 obf: bootstrap.bgj.set
    static readonly set = method_4492;

    // 822 obf: bootstrap.add
    // 822 obf: bootstrap.bgj.add
    static readonly add = method_4493;

    // 822 obf: bootstrap._nzk
    // 822 obf: bootstrap.bgj._nzk
    static readonly method_226 = method_4494;

    // 822 obf: bootstrap._eoh
    // 822 obf: bootstrap.bgj._eoh
    static readonly method_227 = method_4495;

    // 822 obf: bootstrap._eoc
    // 822 obf: bootstrap.bgj._eoc
    static readonly method_228 = method_4496;

    // 822 obf: bootstrap.scale
    // 822 obf: bootstrap.bgj.scale
    static readonly scale = method_4497;

    // 822 obf: bootstrap.normalize
    // 822 obf: bootstrap.bgj.normalize
    static readonly normalize = method_4498;

    // 822 obf: bootstrap.length
    // 822 obf: bootstrap.bgj.length
    static readonly length = method_4499;

    // 822 obf: bootstrap._nzo
    // 822 obf: bootstrap.bgj._nzo
    static readonly method_234 = method_4500;

    // 822 obf: bootstrap._eox
    // 822 obf: bootstrap.bgj._eox
    static readonly method_236 = method_4501;

    // 822 obf: bootstrap._enz
    // 822 obf: bootstrap.bgj._enz
    static readonly method_231 = method_4502;
}
