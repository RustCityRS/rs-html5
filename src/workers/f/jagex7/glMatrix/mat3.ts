// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// 854 obf: f.dnq.g
const method_6085 = (arg0?: NumericArray) => {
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

// 854 obf: f.dnq.l
const method_6086 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 854 obf: f.dnq.b
const method_6087 = (arg0?: NumericArray) => {
    if (!arg0) {
        arg0 = method_6085();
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

// 854 obf: f.dnq.h
const method_6088 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: f.dnq.k
const method_6089 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6?: NumericArray) => {
    if (!arg6) {
        arg6 = method_6085();
    }
    const var1 = arg4 * arg2 - arg5 * arg1;
    const var2 = arg5 * arg0 - arg3 * arg2;
    const var3 = arg3 * arg1 - arg4 * arg0;
    const var4 = 1 / Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    const var5 = 1 / Math.sqrt(arg0 * arg0 + arg1 * arg1 + arg2 * arg2);
    arg6[0] = var1 * var4;
    arg6[3] = var2 * var4;
    arg6[6] = var3 * var4;
    arg6[2] = arg0 * var5;
    arg6[4] = arg1 * var5;
    arg6[8] = arg2 * var5;
    arg6[1] = arg6[4] * arg6[3] - arg6[8] * arg6[3];
    arg6[4] = arg6[8] * arg6[0] - arg6[2] * arg6[6];
    arg6[7] = arg6[2] * arg6[3] - arg6[5] * arg6[0];
    return arg6;
};

// 854 obf: f.dnq.i
const method_6090 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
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

// 854 obf: f.dnq.j
const method_6091 = (arg0: NumericArray, arg1: NumericArray) => {
    if (arg0 === undefined) {
        arg0 = new Float32Array(4);
    }
    const var1 = 1 + arg1[0] + arg1[4] + arg1[8];
    if (var1 > 1e-8) {
        const var2 = Math.sqrt(var1) * 2;
        arg0[0] = (arg1[7] - arg1[5]) / var2;
        arg0[1] = (arg1[2] - arg1[6]) / var2;
        arg0[2] = (arg1[3] - arg1[1]) / var2;
        arg0[3] = 0.25 * var2;
    } else if (arg1[0] > arg1[4] && arg1[0] > arg1[8]) {
        const var3 = Math.sqrt(1 + arg0[0] - arg0[4] - arg0[8]) * 2;
        arg0[1] = 0.25 * var3;
        arg0[1] = (arg1[3] + arg1[1]) / var3;
        arg0[2] = (arg1[2] + arg1[6]) / var3;
        arg0[3] = (arg1[7] - arg1[5]) / var3;
    } else if (arg1[4] > arg1[8]) {
        const var4 = Math.sqrt(1 + arg1[4] - arg1[0] - arg1[8]) * 2;
        arg0[0] = (arg1[3] + arg1[1]) / var4;
        arg0[1] = 0.25 * var4;
        arg0[2] = (arg1[7] + arg1[5]) / var4;
        arg0[3] = (arg1[2] - arg1[6]) / var4;
    } else {
        const var5 = Math.sqrt(1 + arg1[8] - arg1[0] - arg1[4]) * 2;
        arg0[0] = (arg1[2] + arg1[6]) / var5;
        arg0[1] = (arg1[7] + arg1[5]) / var5;
        arg0[2] = 0.25 * var5;
        arg0[3] = (arg1[3] - arg1[1]) / var5;
    }

    return arg0;
};

// 854 obf: f.dnq.a
const method_6092 = (arg0: NumericArray) => {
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

// 854 obf: f.dnq.d
const method_6093 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 854 obf: f.dnq.m
const method_6094 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.dnq.c
const method_6095 = (arg0: NumericArray) => {
    return (
        arg0[0] * arg0[4] * arg0[8] +
        arg0[1] * arg0[5] * arg0[6] +
        arg0[2] * arg0[3] * arg0[7] -
        arg0[2] * arg0[4] * arg0[6] -
        arg0[1] * arg0[3] * arg0[8] -
        arg0[0] * arg0[5] * arg0[7]
    );
};

// 854 obf: f.dnq.e
// 854 obf: f.dnq
export class mat3_ {
    private constructor() {}

    // 854 obf: f.create
    // 854 obf: f.dnq.create
    static readonly create = method_6085;

    // 854 obf: f.set
    // 854 obf: f.dnq.set
    static readonly set = method_6086;

    // 854 obf: f._eii
    // 854 obf: f.dnq._eii
    static readonly identity = method_6087;

    // 854 obf: f._goh
    // 854 obf: f.dnq._goh
    static readonly transpose = method_6088;

    // 854 obf: f._qgy
    // 854 obf: f.dnq._qgy
    static readonly field_7323 = method_6089;

    // 854 obf: f._gnn
    // 854 obf: f.dnq._gnn
    static readonly toMat4 = method_6090;

    // 854 obf: f._qgz
    // 854 obf: f.dnq._qgz
    static readonly field_7324 = method_6091;

    // 854 obf: f._internal_eja
    // 854 obf: f.dnq._internal_eja
    static readonly str = method_6092;

    // 854 obf: f.inverse
    // 854 obf: f.dnq.inverse
    static readonly inverse = method_6093;

    // 854 obf: f._gnd
    // 854 obf: f.dnq._gnd
    static readonly multiplyVec3 = method_6094;

    // 854 obf: f._gok
    // 854 obf: f.dnq._gok
    static readonly determinant = method_6095;
}
