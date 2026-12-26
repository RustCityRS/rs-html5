// 780 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _ele = identity
// Candidate method: _elg = transpose

// 780 obf: bootstrap.xt.d
// 780 obf: bootstrap.xt
export const mat2 = {
    // 780 obf: bootstrap.xt.create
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

    // 780 obf: bootstrap.xt.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 780 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 780 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 780 obf: bootstrap._ele
    method_22(arg0?: NumericArray): NumericArray;

    // 780 obf: bootstrap._elg
    method_36(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 780 obf: bootstrap._eki
    method_33(arg0: NumericArray): string;

    // 780 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 780 obf: bootstrap._eli
    method_1215(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 780 obf: bootstrap._elj
    method_39(arg0: NumericArray): number;
};

// 780 obf: bootstrap.xt.g
const method_4294 = mat2.create;

// 780 obf: bootstrap.xt.h
const method_4295 = mat2.set;

// 780 obf: bootstrap.xt._ele
mat2.method_22 = function method_4302(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4294();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 780 obf: bootstrap.xt.c
const method_4296 = mat2.method_22;

// 780 obf: bootstrap.xt._elg
mat2.method_36 = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 780 obf: bootstrap.xt.b
const method_4297 = mat2.method_36;

// 780 obf: bootstrap.xt._eki
mat2.method_33 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 780 obf: bootstrap.xt.e
const method_4298 = mat2.method_33;

// 780 obf: bootstrap.xt.inverse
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
// 780 obf: bootstrap.xt.f
const method_4299 = mat2.inverse;

// 780 obf: bootstrap.xt._eli
mat2.method_1215 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 780 obf: bootstrap.xt.a
const method_4300 = mat2.method_1215;

// 780 obf: bootstrap.xt._elj
mat2.method_39 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 780 obf: bootstrap.xt.i
const method_4301 = mat2.method_39;
