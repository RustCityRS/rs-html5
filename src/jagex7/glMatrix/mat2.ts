// 831 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _eoe = identity
// Candidate method: _eqc = transpose

// 831 obf: bootstrap.mh.c
// 831 obf: bootstrap.mh
export const mat2 = {
    // 831 obf: bootstrap.mh.create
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

    // 831 obf: bootstrap.mh.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 831 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 831 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 831 obf: bootstrap._eoe
    method_168(arg0?: NumericArray): NumericArray;

    // 831 obf: bootstrap._eqc
    method_169(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 831 obf: bootstrap._epg
    method_170(arg0: NumericArray): string;

    // 831 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 831 obf: bootstrap._eqg
    method_171(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 831 obf: bootstrap._eqi
    method_172(arg0: NumericArray): number;
};

// 831 obf: bootstrap.mh.g
const method_4135 = mat2.create;

// 831 obf: bootstrap.mh.j
const method_4136 = mat2.set;

// 831 obf: bootstrap.mh._eoe
mat2.method_168 = function method_4143(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4135();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 831 obf: bootstrap.mh.a
const method_4137 = mat2.method_168;

// 831 obf: bootstrap.mh._eqc
mat2.method_169 = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 831 obf: bootstrap.mh.h
const method_4138 = mat2.method_169;

// 831 obf: bootstrap.mh._epg
mat2.method_170 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 831 obf: bootstrap.mh.i
const method_4139 = mat2.method_170;

// 831 obf: bootstrap.mh.inverse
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
// 831 obf: bootstrap.mh.e
const method_4140 = mat2.inverse;

// 831 obf: bootstrap.mh._eqg
mat2.method_171 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 831 obf: bootstrap.mh.d
const method_4141 = mat2.method_171;

// 831 obf: bootstrap.mh._eqi
mat2.method_172 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 831 obf: bootstrap.mh.b
const method_4142 = mat2.method_172;
