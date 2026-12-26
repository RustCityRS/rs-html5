// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _emx = identity
// Candidate method: _emy = transpose

// 789 obf: bootstrap.bnb.b
// 789 obf: bootstrap.bnb
export const mat2 = {
    // 789 obf: bootstrap.bnb.create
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

    // 789 obf: bootstrap.bnb.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 789 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 789 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 789 obf: bootstrap._emx
    method_369(arg0?: NumericArray): NumericArray;

    // 789 obf: bootstrap._emy
    method_412(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 789 obf: bootstrap._emc
    method_380(arg0: NumericArray): string;

    // 789 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 789 obf: bootstrap._enb
    method_1189(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 789 obf: bootstrap._enc
    method_415(arg0: NumericArray): number;
};

// 789 obf: bootstrap.bnb.d
const method_4435 = mat2.create;

// 789 obf: bootstrap.bnb.g
const method_4436 = mat2.set;

// 789 obf: bootstrap.bnb._emx
mat2.method_369 = function method_4443(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4435();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 789 obf: bootstrap.bnb.a
const method_4437 = mat2.method_369;

// 789 obf: bootstrap.bnb._emy
mat2.method_412 = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 789 obf: bootstrap.bnb.i
const method_4438 = mat2.method_412;

// 789 obf: bootstrap.bnb._emc
mat2.method_380 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 789 obf: bootstrap.bnb.h
const method_4439 = mat2.method_380;

// 789 obf: bootstrap.bnb.inverse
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
// 789 obf: bootstrap.bnb.c
const method_4440 = mat2.inverse;

// 789 obf: bootstrap.bnb._enb
mat2.method_1189 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 789 obf: bootstrap.bnb.f
const method_4441 = mat2.method_1189;

// 789 obf: bootstrap.bnb._enc
mat2.method_415 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 789 obf: bootstrap.bnb.e
const method_4442 = mat2.method_415;
