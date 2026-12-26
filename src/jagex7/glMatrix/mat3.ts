// 783 mapped synthetic type
type NumericArray = Float32Array | number[];

// 783 obf: bootstrap.brs.f
const method_4090 = (arg0?: NumericArray) => {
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

// 783 obf: bootstrap.brs.h
const method_4091 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 783 obf: bootstrap.brs.b
const method_4092 = function method_4099(arg0?: NumericArray) {
    if (!arg0) {
        arg0 = method_4090();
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

// 783 obf: bootstrap.brs.a
const method_4093 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 783 obf: bootstrap.brs.g
const method_4094 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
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

// 783 obf: bootstrap.brs.c
const method_4095 = (arg0: NumericArray) => {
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

// 783 obf: bootstrap.brs.e
const method_4096 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 783 obf: bootstrap.brs.i
const method_4097 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: bootstrap.brs.j
const method_4098 = (arg0: NumericArray) => {
    return (
        arg0[0] * arg0[4] * arg0[8] +
        arg0[1] * arg0[5] * arg0[6] +
        arg0[2] * arg0[3] * arg0[7] -
        arg0[2] * arg0[4] * arg0[6] -
        arg0[1] * arg0[3] * arg0[8] -
        arg0[0] * arg0[5] * arg0[7]
    );
};

// 783 obf: bootstrap.brs.d
// 783 obf: bootstrap.brs
export class mat3_ {
    private constructor() {}

    // 783 obf: bootstrap.create
    // 783 obf: bootstrap.brs.create
    static readonly create = method_4090;

    // 783 obf: bootstrap.set
    // 783 obf: bootstrap.brs.set
    static readonly set = method_4091;

    // 783 obf: bootstrap._ekn
    // 783 obf: bootstrap.brs._ekn
    static readonly method_590 = method_4092;

    // 783 obf: bootstrap._eko
    // 783 obf: bootstrap.brs._eko
    static readonly method_591 = method_4093;

    // 783 obf: bootstrap._ejm
    // 783 obf: bootstrap.brs._ejm
    static readonly method_592 = method_4094;

    // 783 obf: bootstrap._ejr
    // 783 obf: bootstrap.brs._ejr
    static readonly method_593 = method_4095;

    // 783 obf: bootstrap.inverse
    // 783 obf: bootstrap.brs.inverse
    static readonly inverse = method_4096;

    // 783 obf: bootstrap._ejf
    // 783 obf: bootstrap.brs._ejf
    static readonly method_594 = method_4097;

    // 783 obf: bootstrap._eks
    // 783 obf: bootstrap.brs._eks
    static readonly method_595 = method_4098;
}
