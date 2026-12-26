// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _elo = identity
// Candidate method: _enq = transpose

// 854 obf: bootstrap.yf.b
// 854 obf: bootstrap.yf
export const mat2 = {
    // 854 obf: bootstrap.yf.create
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

    // 854 obf: bootstrap.yf.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 854 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 854 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 854 obf: bootstrap._elo
    method_22(arg0?: NumericArray): NumericArray;

    // 854 obf: bootstrap._enq
    method_36(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 854 obf: bootstrap._ems
    method_33(arg0: NumericArray): string;

    // 854 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 854 obf: bootstrap._ent
    method_1266(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 854 obf: bootstrap._enu
    method_41(arg0: NumericArray): number;
};

// 854 obf: bootstrap.yf.d
const method_4499 = mat2.create;

// 854 obf: bootstrap.yf.h
const method_4500 = mat2.set;

// 854 obf: bootstrap.yf._elo
mat2.method_22 = function method_4507(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4499();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 854 obf: bootstrap.yf.e
const method_4501 = mat2.method_22;

// 854 obf: bootstrap.yf._enq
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
// 854 obf: bootstrap.yf.j
const method_4502 = mat2.method_36;

// 854 obf: bootstrap.yf._ems
mat2.method_33 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 854 obf: bootstrap.yf.a
const method_4503 = mat2.method_33;

// 854 obf: bootstrap.yf.inverse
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
// 854 obf: bootstrap.yf.c
const method_4504 = mat2.inverse;

// 854 obf: bootstrap.yf._ent
mat2.method_1266 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 854 obf: bootstrap.yf.i
const method_4505 = mat2.method_1266;

// 854 obf: bootstrap.yf._enu
mat2.method_41 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 854 obf: bootstrap.yf.g
const method_4506 = mat2.method_41;
