// 822 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _enu = identity
// Candidate method: _epq = transpose

// 822 obf: bootstrap.bck.e
// 822 obf: bootstrap.bck
export const mat2 = {
    // 822 obf: bootstrap.bck.create
    create(arg0?: NumericArray) {
        const var1 = new Float32Array(4);
        if (arg0) {
            var1[0] = arg0[0];
            var1[1] = arg0[1];
            var1[2] = arg0[2];
            var1[3] = arg0[3];
        }
        return var1;
    },

    // 822 obf: bootstrap.bck.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 822 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 822 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 822 obf: bootstrap._enu
    method_225(arg0?: NumericArray): NumericArray;

    // 822 obf: bootstrap._epq
    method_239(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 822 obf: bootstrap._eox
    method_236(arg0: NumericArray): string;

    // 822 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 822 obf: bootstrap._eps
    method_1125(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 822 obf: bootstrap._epu
    method_244(arg0: NumericArray): number;
};

// 822 obf: bootstrap.bck.h
const method_4459 = mat2.create;

// 822 obf: bootstrap.bck.i
const method_4460 = mat2.set;

// 822 obf: bootstrap.bck._enu
mat2.method_225 = function method_4467(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4459();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 822 obf: bootstrap.bck.j
const method_4461 = mat2.method_225;

// 822 obf: bootstrap.bck._epq
mat2.method_239 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        const var1 = arg0[1];
        arg0[1] = arg0[2];
        arg0[2] = var1;
        return arg0;
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[2];
    arg1[2] = arg0[1];
    arg1[3] = arg0[3];
    return arg1;
};
// 822 obf: bootstrap.bck.c
const method_4462 = mat2.method_239;

// 822 obf: bootstrap.bck._eox
mat2.method_236 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 822 obf: bootstrap.bck.d
const method_4463 = mat2.method_236;

// 822 obf: bootstrap.bck.inverse
mat2.inverse = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    let var5 = var1 * var4 - var3 * var2;
    if (var5 === 0) {
        return null;
    }
    var5 = 1 / var5;
    arg1[0] = var4 * var5;
    arg1[1] = -var2 * var5;
    arg1[2] = -var3 * var5;
    arg1[3] = var1 * var5;
    return arg1;
};
// 822 obf: bootstrap.bck.g
const method_4464 = mat2.inverse;

// 822 obf: bootstrap.bck._eps
mat2.method_1125 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 822 obf: bootstrap.bck.b
const method_4465 = mat2.method_1125;

// 822 obf: bootstrap.bck._epu
mat2.method_244 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 822 obf: bootstrap.bck.a
const method_4466 = mat2.method_244;
