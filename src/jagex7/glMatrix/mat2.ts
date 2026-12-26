// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _eki = identity
// Candidate method: _eml = transpose

// 855 obf: bootstrap.buz.b
// 855 obf: bootstrap.buz
export const mat2 = {
    // 855 obf: bootstrap.buz.create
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

    // 855 obf: bootstrap.buz.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 855 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 855 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 855 obf: bootstrap._eki
    method_316(arg0?: NumericArray): NumericArray;

    // 855 obf: bootstrap._eml
    method_317(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 855 obf: bootstrap._elp
    method_321(arg0: NumericArray): string;

    // 855 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 855 obf: bootstrap._emo
    method_467(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 855 obf: bootstrap._emp
    method_323(arg0: NumericArray): number;
};

// 855 obf: bootstrap.buz.g
const method_4220 = mat2.create;

// 855 obf: bootstrap.buz.j
const method_4221 = mat2.set;

// 855 obf: bootstrap.buz._eki
mat2.method_316 = function method_4228(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4220();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 855 obf: bootstrap.buz.c
const method_4222 = mat2.method_316;

// 855 obf: bootstrap.buz._eml
mat2.method_317 = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 855 obf: bootstrap.buz.h
const method_4223 = mat2.method_317;

// 855 obf: bootstrap.buz._elp
mat2.method_321 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 855 obf: bootstrap.buz.i
const method_4224 = mat2.method_321;

// 855 obf: bootstrap.buz.inverse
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
// 855 obf: bootstrap.buz.d
const method_4225 = mat2.inverse;

// 855 obf: bootstrap.buz._emo
mat2.method_467 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 855 obf: bootstrap.buz.e
const method_4226 = mat2.method_467;

// 855 obf: bootstrap.buz._emp
mat2.method_323 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 855 obf: bootstrap.buz.a
const method_4227 = mat2.method_323;
