// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// 789 obf: bootstrap.fw.d
const method_4096 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(9);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
        var1[3] = arg0[3];
        var1[4] = arg0[4];
        var1[5] = arg0[5];
        var1[6] = arg0[6];
        var1[7] = arg0[7];
        var1[8] = arg0[8];
    }
    return var1;
};

// 789 obf: bootstrap.fw.h
const method_4097 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    arg1[4] = arg0[4];
    arg1[5] = arg0[5];
    arg1[6] = arg0[6];
    arg1[7] = arg0[7];
    arg1[8] = arg0[8];
    return arg1;
};

// 789 obf: bootstrap.fw.a
const method_4098 = function method_4105(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4096();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 0;
    arg0[4] = 1;
    arg0[5] = 0;
    arg0[6] = 0;
    arg0[7] = 0;
    arg0[8] = 1;
    return arg0;
};

// 789 obf: bootstrap.fw.j
const method_4099 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        const var1 = arg0[1];
        const var2 = arg0[2];
        const var3 = arg0[5];
        arg0[1] = arg0[3];
        arg0[2] = arg0[6];
        arg0[3] = var1;
        arg0[5] = arg0[7];
        arg0[6] = var2;
        arg0[7] = var3;
        return arg0;
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[3];
    arg1[2] = arg0[6];
    arg1[3] = arg0[1];
    arg1[4] = arg0[4];
    arg1[5] = arg0[7];
    arg1[6] = arg0[2];
    arg1[7] = arg0[5];
    arg1[8] = arg0[8];
    return arg1;
};

// 789 obf: bootstrap.fw.e
const method_4100 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: NumericArray,
    arg1?: T | NoInfer<Float32Array<ArrayBuffer>>
) => {
    if (!arg1) {
        arg1 = new Float32Array(16);
    }
    arg1[15] = 1;
    arg1[14] = 0;
    arg1[13] = 0;
    arg1[12] = 0;
    arg1[11] = 0;
    arg1[10] = arg0[8];
    arg1[9] = arg0[7];
    arg1[8] = arg0[6];
    arg1[7] = 0;
    arg1[6] = arg0[5];
    arg1[5] = arg0[4];
    arg1[4] = arg0[3];
    arg1[3] = 0;
    arg1[2] = arg0[2];
    arg1[1] = arg0[1];
    arg1[0] = arg0[0];
    return arg1;
};

// 789 obf: bootstrap.fw.i
const method_4101 = (arg0: NumericArray) => {
    return (
        '[' +
        arg0[0] +
        ', ' +
        arg0[1] +
        ', ' +
        arg0[2] +
        ', ' +
        arg0[3] +
        ', ' +
        arg0[4] +
        ', ' +
        arg0[5] +
        ', ' +
        arg0[6] +
        ', ' +
        arg0[7] +
        ', ' +
        arg0[8] +
        ']'
    );
};

// 789 obf: bootstrap.fw.c
const method_4102 = (arg0: NumericArray, arg1?: NumericArray) => {
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = arg0[3];
    let var5 = arg0[4];
    let var6 = arg0[5];
    let var7 = arg0[6];
    let var8 = arg0[7];
    let var9 = arg0[8];
    let var10 = var9 * var5 - var6 * var8;
    let var11 = -var9 * var4 + var6 * var7;
    let var12 = var8 * var4 - var5 * var7;
    let var13 = var1 * var10 + var2 * var11 + var3 * var12;

    if (!var13) {
        return null;
    }
    const var14 = 1 / var13;
    if (!arg1) {
        arg1 = mat3_.create();
    }
    arg1[0] = var10 * var14;
    arg1[1] = (-var9 * var2 + var3 * var8) * var14;
    arg1[2] = (var6 * var2 - var3 * var5) * var14;
    arg1[3] = var11 * var14;
    arg1[4] = (var9 * var1 - var3 * var7) * var14;
    arg1[5] = (-var6 * var1 + var3 * var4) * var14;
    arg1[6] = var12 * var14;
    arg1[7] = (-var8 * var1 + var2 * var7) * var14;
    arg1[8] = (var5 * var1 - var2 * var4) * var14;
    return arg1;
};

// 789 obf: bootstrap.fw.g
const method_4103 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = var1 * arg0[0] + var2 * arg0[3] + var3 * arg0[6];
    arg2[1] = var1 * arg0[1] + var2 * arg0[4] + var3 * arg0[7];
    arg2[2] = var1 * arg0[2] + var2 * arg0[5] + var3 * arg0[8];
    return arg2;
};

// 789 obf: bootstrap.fw.f
const method_4104 = (arg0: NumericArray) => {
    return (
        arg0[0] * arg0[4] * arg0[8] +
        arg0[1] * arg0[5] * arg0[6] +
        arg0[2] * arg0[3] * arg0[7] -
        arg0[2] * arg0[4] * arg0[6] -
        arg0[1] * arg0[3] * arg0[8] -
        arg0[0] * arg0[5] * arg0[7]
    );
};

// 789 obf: bootstrap.fw.b
// 789 obf: bootstrap.fw
export class mat3_ {
    private constructor() {}

    // 789 obf: bootstrap.create
    // 789 obf: bootstrap.fw.create
    static readonly create = method_4096;

    // 789 obf: bootstrap.set
    // 789 obf: bootstrap.fw.set
    static readonly set = method_4097;

    // 789 obf: bootstrap._emx
    // 789 obf: bootstrap.fw._emx
    static readonly method_369 = method_4098;

    // 789 obf: bootstrap._emy
    // 789 obf: bootstrap.fw._emy
    static readonly method_412 = method_4099;

    // 789 obf: bootstrap._elv
    // 789 obf: bootstrap.fw._elv
    static readonly method_413 = method_4100;

    // 789 obf: bootstrap._emc
    // 789 obf: bootstrap.fw._emc
    static readonly method_380 = method_4101;

    // 789 obf: bootstrap.inverse
    // 789 obf: bootstrap.fw.inverse
    static readonly inverse = method_4102;

    // 789 obf: bootstrap._eln
    // 789 obf: bootstrap.fw._eln
    static readonly method_414 = method_4103;

    // 789 obf: bootstrap._enc
    // 789 obf: bootstrap.fw._enc
    static readonly method_415 = method_4104;
}
