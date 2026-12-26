// 783 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _ekn = identity
// Candidate method: _eko = transpose

// 783 obf: bootstrap.vm.d
// 783 obf: bootstrap.vm
export const mat2 = {
    // 783 obf: bootstrap.vm.create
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

    // 783 obf: bootstrap.vm.set
    set(arg0: NumericArray, arg1: NumericArray) {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        arg1[3] = arg0[3];
        return arg1;
    }
} as {
    // 783 obf: bootstrap.create
    create(arg0?: NumericArray): Float32Array;

    // 783 obf: bootstrap.set
    set(arg0: NumericArray, arg1: NumericArray): NumericArray;

    // 783 obf: bootstrap._ekn
    method_590(arg0?: NumericArray): NumericArray;

    // 783 obf: bootstrap._eko
    method_591(arg0: NumericArray, arg1?: NumericArray): NumericArray;

    // 783 obf: bootstrap._ejr
    method_593(arg0: NumericArray): string;

    // 783 obf: bootstrap.inverse
    inverse(arg0: NumericArray, arg1?: NumericArray): NumericArray | null;

    // 783 obf: bootstrap._ekr
    method_1500(arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray): NumericArray;

    // 783 obf: bootstrap._eks
    method_595(arg0: NumericArray): number;
};

// 783 obf: bootstrap.vm.f
const method_4339 = mat2.create;

// 783 obf: bootstrap.vm.g
const method_4340 = mat2.set;

// 783 obf: bootstrap.vm._ekn
mat2.method_590 = function method_4347(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4339();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 1;
    return arg0;
};
// 783 obf: bootstrap.vm.b
const method_4341 = mat2.method_590;

// 783 obf: bootstrap.vm._eko
mat2.method_591 = (arg0: NumericArray, arg1?: NumericArray) => {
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
// 783 obf: bootstrap.vm.a
const method_4342 = mat2.method_591;

// 783 obf: bootstrap.vm._ejr
mat2.method_593 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ', ' + arg0[3] + ']';
};
// 783 obf: bootstrap.vm.c
const method_4343 = mat2.method_593;

// 783 obf: bootstrap.vm.inverse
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
// 783 obf: bootstrap.vm.e
const method_4344 = mat2.inverse;

// 783 obf: bootstrap.vm._ekr
mat2.method_1500 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    arg2[0] = var1 * arg0[0] + var2 * arg0[1];
    arg2[1] = var1 * arg0[2] + var2 * arg0[3];
    return arg2;
};
// 783 obf: bootstrap.vm.i
const method_4345 = mat2.method_1500;

// 783 obf: bootstrap.vm._eks
mat2.method_595 = (arg0: NumericArray) => {
    return arg0[0] * arg0[3] - arg0[1] * arg0[2];
};
// 783 obf: bootstrap.vm.h
const method_4346 = mat2.method_595;
