// 858 mapped synthetic type
type NumericArray = Float32Array | number[];

// 858 obf: bootstrap.bdt.a
// 858 obf: bootstrap.bdt
export const mat2 = {
    // 858 obf: bootstrap.bdt.create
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

    // 858 obf: bootstrap.bdt.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 858 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 858 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 858 obf: bootstrap._ekz
    identity(arg0?: NumericArray): NumericArray;

    // 858 obf: bootstrap._emy
    transpose(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 858 obf: bootstrap._emd
    str(arg0: NumericArray): string;

    // 858 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 858 obf: bootstrap._enc
    method_944(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 858 obf: bootstrap._ene
    determinant(arg0: NumericArray): number;
};

// 858 obf: bootstrap.bdt.c
const method_3237 = mat2.create;

// 858 obf: bootstrap.bdt.h
const method_3238 = mat2.set;

// 858 obf: bootstrap.bdt._ekz
mat2.identity = function identity(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_3237();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 858 obf: bootstrap.bdt.g
const method_3239 = mat2.identity;

// 858 obf: bootstrap.bdt._emy
mat2.transpose = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 858 obf: bootstrap.bdt.j
const method_3240 = mat2.transpose;

// 858 obf: bootstrap.bdt._emd
mat2.str = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 858 obf: bootstrap.bdt.i
const method_3241 = mat2.str;

// 858 obf: bootstrap.bdt.inverse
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
// 858 obf: bootstrap.bdt.b
const method_3242 = mat2.inverse;

// 858 obf: bootstrap.bdt._enc
mat2.method_944 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 858 obf: bootstrap.bdt.e
const method_3243 = mat2.method_944;

// 858 obf: bootstrap.bdt._ene
mat2.determinant = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 858 obf: bootstrap.bdt.d
const method_3244 = mat2.determinant;
