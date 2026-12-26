import { mat3_ } from './mat3';
import { vec3 } from './vec3';

// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// Candidate method: _gys = getTranslation

// 854 obf: bootstrap.byc.m
const method_4058 = (arg0?: NumericArray) => {
    const var1 = new Float32Array(16);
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
        var1[9] = arg0[9];
        var1[10] = arg0[10];
        var1[11] = arg0[11];
        var1[12] = arg0[12];
        var1[13] = arg0[13];
        var1[14] = arg0[14];
        var1[15] = arg0[15];
    }
    return var1;
};

// 854 obf: bootstrap.byc.z
const method_4059 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    arg1[4] = arg0[4];
    arg1[5] = arg0[5];
    arg1[6] = arg0[6];
    arg1[7] = arg0[7];
    arg1[8] = arg0[8];
    arg1[9] = arg0[9];
    arg1[10] = arg0[10];
    arg1[11] = arg0[11];
    arg1[12] = arg0[12];
    arg1[13] = arg0[13];
    arg1[14] = arg0[14];
    arg1[15] = arg0[15];
    return arg1;
};

// 854 obf: bootstrap.byc.G
const method_4060 = function method_4092<T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0?: T | NoInfer<Float32Array<ArrayBuffer>>
) {
    if (!arg0) {
        arg0 = method_4058();
    }
    arg0[0] = 1;
    arg0[1] = 0;
    arg0[2] = 0;
    arg0[3] = 0;
    arg0[4] = 0;
    arg0[5] = 1;
    arg0[6] = 0;
    arg0[7] = 0;
    arg0[8] = 0;
    arg0[9] = 0;
    arg0[10] = 1;
    arg0[11] = 0;
    arg0[12] = 0;
    arg0[13] = 0;
    arg0[14] = 0;
    arg0[15] = 1;
    return arg0;
};

// 854 obf: bootstrap.byc.q
const method_4061 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1 || arg0 === arg1) {
        const var1 = arg0[1];
        const var2 = arg0[2];
        const var3 = arg0[3];
        const var4 = arg0[6];
        const var5 = arg0[7];
        const var6 = arg0[11];
        arg0[1] = arg0[4];
        arg0[2] = arg0[8];
        arg0[3] = arg0[12];
        arg0[4] = var1;
        arg0[6] = arg0[9];
        arg0[7] = arg0[13];
        arg0[8] = var2;
        arg0[9] = var4;
        arg0[11] = arg0[14];
        arg0[12] = var3;
        arg0[13] = var5;
        arg0[14] = var6;
        return arg0;
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[4];
    arg1[2] = arg0[8];
    arg1[3] = arg0[12];
    arg1[4] = arg0[1];
    arg1[5] = arg0[5];
    arg1[6] = arg0[9];
    arg1[7] = arg0[13];
    arg1[8] = arg0[2];
    arg1[9] = arg0[6];
    arg1[10] = arg0[10];
    arg1[11] = arg0[14];
    arg1[12] = arg0[3];
    arg1[13] = arg0[7];
    arg1[14] = arg0[11];
    arg1[15] = arg0[15];
    return arg1;
};

// 854 obf: bootstrap.byc.j
const method_4062 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = arg0[4];
    const var6 = arg0[5];
    const var7 = arg0[6];
    const var8 = arg0[7];
    const var9 = arg0[8];
    const var10 = arg0[9];
    const var11 = arg0[10];
    const var12 = arg0[11];
    const var13 = arg0[12];
    const var14 = arg0[13];
    const var15 = arg0[14];
    const var16 = arg0[15];
    return (
        var13 * var10 * var7 * var4 -
        var9 * var14 * var7 * var4 -
        var13 * var6 * var11 * var4 +
        var5 * var14 * var11 * var4 +
        var9 * var6 * var15 * var4 -
        var5 * var10 * var15 * var4 -
        var13 * var10 * var3 * var8 +
        var9 * var14 * var3 * var8 +
        var13 * var2 * var11 * var8 -
        var1 * var14 * var11 * var8 -
        var9 * var2 * var15 * var8 +
        var1 * var10 * var15 * var8 +
        var13 * var6 * var3 * var12 -
        var5 * var14 * var3 * var12 -
        var13 * var2 * var7 * var12 +
        var1 * var14 * var7 * var12 +
        var5 * var2 * var15 * var12 -
        var1 * var6 * var15 * var12 -
        var9 * var6 * var3 * var16 +
        var5 * var10 * var3 * var16 +
        var9 * var2 * var7 * var16 -
        var1 * var10 * var7 * var16 -
        var5 * var2 * var11 * var16 +
        var1 * var6 * var11 * var16
    );
};

// 854 obf: bootstrap.byc.J
const field_4250 = mat3_.create();

// 854 obf: bootstrap.byc.x
const method_4063 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = vec3.create();
    }
    mat4.method_43(arg0, field_4250);
    mat3_.method_36(field_4250);
    arg1[0] = arg0[12];
    arg1[1] = arg0[13];
    arg1[2] = arg0[14];
    vec3.scale(arg1 as number[], -1);
    mat3_.method_40(field_4250, arg1);
    return arg1;
};

// 854 obf: bootstrap.byc.y
const method_4064 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = arg0[3];
    let var5 = arg0[4];
    let var6 = arg0[5];
    let var7 = arg0[6];
    let var8 = arg0[7];
    let var9 = arg0[8];
    let var10 = arg0[9];
    let var11 = arg0[10];
    let var12 = arg0[11];
    let var13 = arg0[12];
    let var14 = arg0[13];
    let var15 = arg0[14];
    let var16 = arg0[15];
    let var17 = var1 * var6 - var2 * var5;
    let var18 = var1 * var7 - var3 * var5;
    let var19 = var1 * var8 - var4 * var5;
    let var20 = var2 * var7 - var3 * var6;
    let var21 = var2 * var8 - var4 * var6;
    let var22 = var3 * var8 - var4 * var7;
    let var23 = var9 * var14 - var10 * var13;
    let var24 = var9 * var15 - var11 * var13;
    let var25 = var9 * var16 - var12 * var13;
    let var26 = var10 * var15 - var11 * var14;
    let var27 = var10 * var16 - var12 * var14;
    let var28 = var11 * var16 - var12 * var15;
    let var29 = var17 * var28 - var18 * var27 + var19 * var26 + var20 * var25 - var21 * var24 + var22 * var23;

    if (!var29) {
        return null;
    }
    const var30 = 1 / var29;
    arg1[0] = (var6 * var28 - var7 * var27 + var8 * var26) * var30;
    arg1[1] = (-var2 * var28 + var3 * var27 - var4 * var26) * var30;
    arg1[2] = (var14 * var22 - var15 * var21 + var16 * var20) * var30;
    arg1[3] = (-var10 * var22 + var11 * var21 - var12 * var20) * var30;
    arg1[4] = (-var5 * var28 + var7 * var25 - var8 * var24) * var30;
    arg1[5] = (var1 * var28 - var3 * var25 + var4 * var24) * var30;
    arg1[6] = (-var13 * var22 + var15 * var19 - var16 * var18) * var30;
    arg1[7] = (var9 * var22 - var11 * var19 + var12 * var18) * var30;
    arg1[8] = (var5 * var27 - var6 * var25 + var8 * var23) * var30;
    arg1[9] = (-var1 * var27 + var2 * var25 - var4 * var23) * var30;
    arg1[10] = (var13 * var21 - var14 * var19 + var16 * var17) * var30;
    arg1[11] = (-var9 * var21 + var10 * var19 - var12 * var17) * var30;
    arg1[12] = (-var5 * var26 + var6 * var24 - var7 * var23) * var30;
    arg1[13] = (var1 * var26 - var2 * var24 + var3 * var23) * var30;
    arg1[14] = (-var13 * var20 + var14 * var18 - var15 * var17) * var30;
    arg1[15] = (var9 * var20 - var10 * var18 + var11 * var17) * var30;
    return arg1;
};

// 854 obf: bootstrap.byc.v
const method_4065 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = method_4058();
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[3];
    arg1[4] = arg0[4];
    arg1[5] = arg0[5];
    arg1[6] = arg0[6];
    arg1[7] = arg0[7];
    arg1[8] = arg0[8];
    arg1[9] = arg0[9];
    arg1[10] = arg0[10];
    arg1[11] = arg0[11];
    arg1[12] = 0;
    arg1[13] = 0;
    arg1[14] = 0;
    arg1[15] = 1;
    return arg1;
};

// 854 obf: bootstrap.byc.C
const method_4066 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = mat3_.create();
    }
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    arg1[3] = arg0[4];
    arg1[4] = arg0[5];
    arg1[5] = arg0[6];
    arg1[6] = arg0[8];
    arg1[7] = arg0[9];
    arg1[8] = arg0[10];
    return arg1;
};

// 854 obf: bootstrap.byc.u
const method_4067 = (arg0: NumericArray, arg1?: NumericArray) => {
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = arg0[4];
    let var5 = arg0[5];
    let var6 = arg0[6];
    let var7 = arg0[8];
    let var8 = arg0[9];
    let var9 = arg0[10];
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

// 854 obf: bootstrap.byc.E
const method_4068 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = arg0[4];
    const var6 = arg0[5];
    const var7 = arg0[6];
    const var8 = arg0[7];
    const var9 = arg0[8];
    const var10 = arg0[9];
    const var11 = arg0[10];
    const var12 = arg0[11];
    const var13 = arg0[12];
    const var14 = arg0[13];
    const var15 = arg0[14];
    const var16 = arg0[15];
    const var17 = arg1[0];
    const var18 = arg1[1];
    const var19 = arg1[2];
    const var20 = arg1[3];
    const var21 = arg1[4];
    const var22 = arg1[5];
    const var23 = arg1[6];
    const var24 = arg1[7];
    const var25 = arg1[8];
    const var26 = arg1[9];
    const var27 = arg1[10];
    const var28 = arg1[11];
    const var29 = arg1[12];
    const var30 = arg1[13];
    const var31 = arg1[14];
    const var32 = arg1[15];
    arg2[0] = var17 * var1 + var18 * var5 + var19 * var9 + var20 * var13;
    arg2[1] = var17 * var2 + var18 * var6 + var19 * var10 + var20 * var14;
    arg2[2] = var17 * var3 + var18 * var7 + var19 * var11 + var20 * var15;
    arg2[3] = var17 * var4 + var18 * var8 + var19 * var12 + var20 * var16;
    arg2[4] = var21 * var1 + var22 * var5 + var23 * var9 + var24 * var13;
    arg2[5] = var21 * var2 + var22 * var6 + var23 * var10 + var24 * var14;
    arg2[6] = var21 * var3 + var22 * var7 + var23 * var11 + var24 * var15;
    arg2[7] = var21 * var4 + var22 * var8 + var23 * var12 + var24 * var16;
    arg2[8] = var25 * var1 + var26 * var5 + var27 * var9 + var28 * var13;
    arg2[9] = var25 * var2 + var26 * var6 + var27 * var10 + var28 * var14;
    arg2[10] = var25 * var3 + var26 * var7 + var27 * var11 + var28 * var15;
    arg2[11] = var25 * var4 + var26 * var8 + var27 * var12 + var28 * var16;
    arg2[12] = var29 * var1 + var30 * var5 + var31 * var9 + var32 * var13;
    arg2[13] = var29 * var2 + var30 * var6 + var31 * var10 + var32 * var14;
    arg2[14] = var29 * var3 + var30 * var7 + var31 * var11 + var32 * var15;
    arg2[15] = var29 * var4 + var30 * var8 + var31 * var12 + var32 * var16;
    return arg2;
};

// 854 obf: bootstrap.byc.t
const method_4069 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
    if (!arg2) {
        arg2 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = arg0[4];
    const var6 = arg0[5];
    const var7 = arg0[6];
    const var8 = arg0[7];
    const var9 = arg0[8];
    const var10 = arg0[9];
    const var11 = arg0[10];
    const var12 = arg0[11];
    const var13 = arg0[12];
    const var14 = arg0[13];
    const var15 = arg0[14];
    const var16 = arg0[15];
    const var17 = arg1[arg3 + 0];
    const var18 = arg1[arg3 + 1];
    const var19 = arg1[arg3 + 2];
    const var20 = arg1[arg3 + 3];
    const var21 = arg1[arg3 + 4];
    const var22 = arg1[arg3 + 5];
    const var23 = arg1[arg3 + 6];
    const var24 = arg1[arg3 + 7];
    const var25 = arg1[arg3 + 8];
    const var26 = arg1[arg3 + 9];
    const var27 = arg1[arg3 + 10];
    const var28 = arg1[arg3 + 11];
    const var29 = arg1[arg3 + 12];
    const var30 = arg1[arg3 + 13];
    const var31 = arg1[arg3 + 14];
    const var32 = arg1[arg3 + 15];
    arg2[arg3 + 0] = var17 * var1 + var18 * var5 + var19 * var9 + var20 * var13;
    arg2[arg3 + 1] = var17 * var2 + var18 * var6 + var19 * var10 + var20 * var14;
    arg2[arg3 + 2] = var17 * var3 + var18 * var7 + var19 * var11 + var20 * var15;
    arg2[arg3 + 3] = var17 * var4 + var18 * var8 + var19 * var12 + var20 * var16;
    arg2[arg3 + 4] = var21 * var1 + var22 * var5 + var23 * var9 + var24 * var13;
    arg2[arg3 + 5] = var21 * var2 + var22 * var6 + var23 * var10 + var24 * var14;
    arg2[arg3 + 6] = var21 * var3 + var22 * var7 + var23 * var11 + var24 * var15;
    arg2[arg3 + 7] = var21 * var4 + var22 * var8 + var23 * var12 + var24 * var16;
    arg2[arg3 + 8] = var25 * var1 + var26 * var5 + var27 * var9 + var28 * var13;
    arg2[arg3 + 9] = var25 * var2 + var26 * var6 + var27 * var10 + var28 * var14;
    arg2[arg3 + 10] = var25 * var3 + var26 * var7 + var27 * var11 + var28 * var15;
    arg2[arg3 + 11] = var25 * var4 + var26 * var8 + var27 * var12 + var28 * var16;
    arg2[arg3 + 12] = var29 * var1 + var30 * var5 + var31 * var9 + var32 * var13;
    arg2[arg3 + 13] = var29 * var2 + var30 * var6 + var31 * var10 + var32 * var14;
    arg2[arg3 + 14] = var29 * var3 + var30 * var7 + var31 * var11 + var32 * var15;
    arg2[arg3 + 15] = var29 * var4 + var30 * var8 + var31 * var12 + var32 * var16;
    return arg2;
};

// 854 obf: bootstrap.byc.s
const method_4070 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray | null, arg3: number) => {
    if (!arg2) {
        arg2 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = arg0[4];
    const var6 = arg0[5];
    const var7 = arg0[6];
    const var8 = arg0[7];
    const var9 = arg0[8];
    const var10 = arg0[9];
    const var11 = arg0[10];
    const var12 = arg0[11];
    const var13 = arg0[12];
    const var14 = arg0[13];
    const var15 = arg0[14];
    const var16 = arg0[15];
    const var17 = arg1[arg3 + 0];
    const var18 = arg1[arg3 + 1];
    const var19 = arg1[arg3 + 2];
    const var20 = 0;
    const var21 = arg1[arg3 + 3];
    const var22 = arg1[arg3 + 4];
    const var23 = arg1[arg3 + 5];
    const var24 = 0;
    const var25 = arg1[arg3 + 6];
    const var26 = arg1[arg3 + 7];
    const var27 = arg1[arg3 + 8];
    const var28 = 0;
    const var29 = arg1[arg3 + 9];
    const var30 = arg1[arg3 + 10];
    const var31 = arg1[arg3 + 11];
    const var32 = 1;
    arg2[arg3 + 0] = var17 * var1 + var18 * var5 + var19 * var9 + var20 * var13;
    arg2[arg3 + 1] = var17 * var2 + var18 * var6 + var19 * var10 + var20 * var14;
    arg2[arg3 + 2] = var17 * var3 + var18 * var7 + var19 * var11 + var20 * var15;
    arg2[arg3 + 3] = var21 * var1 + var22 * var5 + var23 * var9 + var24 * var13;
    arg2[arg3 + 4] = var21 * var2 + var22 * var6 + var23 * var10 + var24 * var14;
    arg2[arg3 + 5] = var21 * var3 + var22 * var7 + var23 * var11 + var24 * var15;
    arg2[arg3 + 6] = var25 * var1 + var26 * var5 + var27 * var9 + var28 * var13;
    arg2[arg3 + 7] = var25 * var2 + var26 * var6 + var27 * var10 + var28 * var14;
    arg2[arg3 + 8] = var25 * var3 + var26 * var7 + var27 * var11 + var28 * var15;
    arg2[arg3 + 9] = var29 * var1 + var30 * var5 + var31 * var9 + var32 * var13;
    arg2[arg3 + 10] = var29 * var2 + var30 * var6 + var31 * var10 + var32 * var14;
    arg2[arg3 + 11] = var29 * var3 + var30 * var7 + var31 * var11 + var32 * var15;
    return arg2;
};

// 854 obf: bootstrap.byc.D
const method_4071 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = arg0[0] * var1 + arg0[4] * var2 + arg0[8] * var3 + arg0[12];
    arg2[1] = arg0[1] * var1 + arg0[5] * var2 + arg0[9] * var3 + arg0[13];
    arg2[2] = arg0[2] * var1 + arg0[6] * var2 + arg0[10] * var3 + arg0[14];
    return arg2;
};

// 854 obf: bootstrap.byc.r
const method_4072 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = arg0[0] * var1 + arg0[4] * var2 + arg0[8] * var3;
    arg2[1] = arg0[1] * var1 + arg0[5] * var2 + arg0[9] * var3;
    arg2[2] = arg0[2] * var1 + arg0[6] * var2 + arg0[10] * var3;
    return arg2;
};

// 854 obf: bootstrap.byc.o
const method_4073 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = arg0[0] * var1 + arg0[3] * var2 + arg0[6] * var3 + arg0[9];
    arg2[1] = arg0[1] * var1 + arg0[4] * var2 + arg0[7] * var3 + arg0[10];
    arg2[2] = arg0[2] * var1 + arg0[5] * var2 + arg0[8] * var3 + arg0[11];
    return arg2;
};

// 854 obf: bootstrap.byc.n
const method_4074 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = arg0[arg3 + 0] * var1 + arg0[arg3 + 4] * var2 + arg0[arg3 + 8] * var3 + arg0[arg3 + 12];
    arg2[1] = arg0[arg3 + 1] * var1 + arg0[arg3 + 5] * var2 + arg0[arg3 + 9] * var3 + arg0[arg3 + 13];
    arg2[2] = arg0[arg3 + 2] * var1 + arg0[arg3 + 6] * var2 + arg0[arg3 + 10] * var3 + arg0[arg3 + 14];
    return arg2;
};

// 854 obf: bootstrap.byc.k
const method_4075 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    arg2[0] = arg0[arg3 + 0] * var1 + arg0[arg3 + 3] * var2 + arg0[arg3 + 6] * var3 + arg0[arg3 + 9];
    arg2[1] = arg0[arg3 + 1] * var1 + arg0[arg3 + 4] * var2 + arg0[arg3 + 7] * var3 + arg0[arg3 + 10];
    arg2[2] = arg0[arg3 + 2] * var1 + arg0[arg3 + 5] * var2 + arg0[arg3 + 8] * var3 + arg0[arg3 + 11];
    return arg2;
};

// 854 obf: bootstrap.byc.i
const method_4076 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg1;
    }
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    const var4 = arg1[3];
    arg2[0] = arg0[0] * var1 + arg0[4] * var2 + arg0[8] * var3 + arg0[12] * var4;
    arg2[1] = arg0[1] * var1 + arg0[5] * var2 + arg0[9] * var3 + arg0[13] * var4;
    arg2[2] = arg0[2] * var1 + arg0[6] * var2 + arg0[10] * var3 + arg0[14] * var4;
    arg2[3] = arg0[3] * var1 + arg0[7] * var2 + arg0[11] * var3 + arg0[15] * var4;
    return arg2;
};

// 854 obf: bootstrap.byc.d
const method_4077 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray) => {
    let var1 = arg1[0];
    let var2 = arg1[1];
    let var3 = arg1[2];

    if (!arg2 || arg0 === arg2) {
        arg0[12] = arg0[0] * var1 + arg0[4] * var2 + arg0[8] * var3 + arg0[12];
        arg0[13] = arg0[1] * var1 + arg0[5] * var2 + arg0[9] * var3 + arg0[13];
        arg0[14] = arg0[2] * var1 + arg0[6] * var2 + arg0[10] * var3 + arg0[14];
        arg0[15] = arg0[3] * var1 + arg0[7] * var2 + arg0[11] * var3 + arg0[15];
        return arg0;
    }
    const var4 = arg0[0];
    const var5 = arg0[1];
    const var6 = arg0[2];
    const var7 = arg0[3];
    const var8 = arg0[4];
    const var9 = arg0[5];
    const var10 = arg0[6];
    const var11 = arg0[7];
    const var12 = arg0[8];
    const var13 = arg0[9];
    const var14 = arg0[10];
    const var15 = arg0[11];
    arg2[0] = var4;
    arg2[1] = var5;
    arg2[2] = var6;
    arg2[3] = var7;
    arg2[4] = var8;
    arg2[5] = var9;
    arg2[6] = var10;
    arg2[7] = var11;
    arg2[8] = var12;
    arg2[9] = var13;
    arg2[10] = var14;
    arg2[11] = var15;
    arg2[12] = var4 * var1 + var8 * var2 + var12 * var3 + arg0[12];
    arg2[13] = var5 * var1 + var9 * var2 + var13 * var3 + arg0[13];
    arg2[14] = var6 * var1 + var10 * var2 + var14 * var3 + arg0[14];
    arg2[15] = var7 * var1 + var11 * var2 + var15 * var3 + arg0[15];
    return arg2;
};

// 854 obf: bootstrap.byc.B
const method_4078 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    const var1 = arg1[0];
    const var2 = arg1[1];
    const var3 = arg1[2];
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= var1;
        arg0[1] *= var1;
        arg0[2] *= var1;
        arg0[3] *= var1;
        arg0[4] *= var2;
        arg0[5] *= var2;
        arg0[6] *= var2;
        arg0[7] *= var2;
        arg0[8] *= var3;
        arg0[9] *= var3;
        arg0[10] *= var3;
        arg0[11] *= var3;
        return arg0;
    }
    arg2[0] = arg0[0] * var1;
    arg2[1] = arg0[1] * var1;
    arg2[2] = arg0[2] * var1;
    arg2[3] = arg0[3] * var1;
    arg2[4] = arg0[4] * var2;
    arg2[5] = arg0[5] * var2;
    arg2[6] = arg0[6] * var2;
    arg2[7] = arg0[7] * var2;
    arg2[8] = arg0[8] * var3;
    arg2[9] = arg0[9] * var3;
    arg2[10] = arg0[10] * var3;
    arg2[11] = arg0[11] * var3;
    arg2[12] = arg0[12];
    arg2[13] = arg0[13];
    arg2[14] = arg0[14];
    arg2[15] = arg0[15];
    return arg2;
};

// 854 obf: bootstrap.byc.I
const method_4079 = (arg0: NumericArray, arg1: number, arg2: NumericArray, arg3?: NumericArray) => {
    let var1 = arg2[0];
    let var2 = arg2[1];
    let var3 = arg2[2];
    let var4 = Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);

    if (!var4) {
        return null;
    }
    if (var4 !== 1) {
        var4 = 1 / var4;
        var1 *= var4;
        var2 *= var4;
        var3 *= var4;
    }
    const var5 = Math.sin(arg1);
    const var6 = Math.cos(arg1);
    const var7 = 1 - var6;
    const var8 = arg0[0];
    const var9 = arg0[1];
    const var10 = arg0[2];
    const var11 = arg0[3];
    const var12 = arg0[4];
    const var13 = arg0[5];
    const var14 = arg0[6];
    const var15 = arg0[7];
    const var16 = arg0[8];
    const var17 = arg0[9];
    const var18 = arg0[10];
    const var19 = arg0[11];
    const var20 = var1 * var1 * var7 + var6;
    const var21 = var2 * var1 * var7 + var3 * var5;
    const var22 = var3 * var1 * var7 - var2 * var5;
    const var23 = var1 * var2 * var7 - var3 * var5;
    const var24 = var2 * var2 * var7 + var6;
    const var25 = var3 * var2 * var7 + var1 * var5;
    const var26 = var1 * var3 * var7 + var2 * var5;
    const var27 = var2 * var3 * var7 - var1 * var5;
    const var28 = var3 * var3 * var7 + var6;
    if (!arg3) {
        arg3 = arg0;
    } else if (arg0 !== arg3) {
        arg3[12] = arg0[12];
        arg3[13] = arg0[13];
        arg3[14] = arg0[14];
        arg3[15] = arg0[15];
    }

    arg3[0] = var8 * var20 + var12 * var21 + var16 * var22;
    arg3[1] = var9 * var20 + var13 * var21 + var17 * var22;
    arg3[2] = var10 * var20 + var14 * var21 + var18 * var22;
    arg3[3] = var11 * var20 + var15 * var21 + var19 * var22;
    arg3[4] = var8 * var23 + var12 * var24 + var16 * var25;
    arg3[5] = var9 * var23 + var13 * var24 + var17 * var25;
    arg3[6] = var10 * var23 + var14 * var24 + var18 * var25;
    arg3[7] = var11 * var23 + var15 * var24 + var19 * var25;
    arg3[8] = var8 * var26 + var12 * var27 + var16 * var28;
    arg3[9] = var9 * var26 + var13 * var27 + var17 * var28;
    arg3[10] = var10 * var26 + var14 * var27 + var18 * var28;
    arg3[11] = var11 * var26 + var15 * var27 + var19 * var28;
    return arg3;
};

// 854 obf: bootstrap.byc.h
const method_4080 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    const var1 = Math.sin(arg1);
    const var2 = Math.cos(arg1);
    const var3 = arg0[4];
    const var4 = arg0[5];
    const var5 = arg0[6];
    const var6 = arg0[7];
    const var7 = arg0[8];
    const var8 = arg0[9];
    const var9 = arg0[10];
    const var10 = arg0[11];
    if (!arg2) {
        arg2 = arg0;
    } else if (arg0 !== arg2) {
        arg2[0] = arg0[0];
        arg2[1] = arg0[1];
        arg2[2] = arg0[2];
        arg2[3] = arg0[3];
        arg2[12] = arg0[12];
        arg2[13] = arg0[13];
        arg2[14] = arg0[14];
        arg2[15] = arg0[15];
    }

    arg2[4] = var3 * var2 + var7 * var1;
    arg2[5] = var4 * var2 + var8 * var1;
    arg2[6] = var5 * var2 + var9 * var1;
    arg2[7] = var6 * var2 + var10 * var1;
    arg2[8] = var3 * -var1 + var7 * var2;
    arg2[9] = var4 * -var1 + var8 * var2;
    arg2[10] = var5 * -var1 + var9 * var2;
    arg2[11] = var6 * -var1 + var10 * var2;
    return arg2;
};

// 854 obf: bootstrap.byc.g
const method_4081 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    const var1 = Math.sin(arg1);
    const var2 = Math.cos(arg1);
    const var3 = arg0[0];
    const var4 = arg0[1];
    const var5 = arg0[2];
    const var6 = arg0[3];
    const var7 = arg0[8];
    const var8 = arg0[9];
    const var9 = arg0[10];
    const var10 = arg0[11];
    if (!arg2) {
        arg2 = arg0;
    } else if (arg0 !== arg2) {
        arg2[4] = arg0[4];
        arg2[5] = arg0[5];
        arg2[6] = arg0[6];
        arg2[7] = arg0[7];
        arg2[12] = arg0[12];
        arg2[13] = arg0[13];
        arg2[14] = arg0[14];
        arg2[15] = arg0[15];
    }

    arg2[0] = var3 * var2 + var7 * -var1;
    arg2[1] = var4 * var2 + var8 * -var1;
    arg2[2] = var5 * var2 + var9 * -var1;
    arg2[3] = var6 * var2 + var10 * -var1;
    arg2[8] = var3 * var1 + var7 * var2;
    arg2[9] = var4 * var1 + var8 * var2;
    arg2[10] = var5 * var1 + var9 * var2;
    arg2[11] = var6 * var1 + var10 * var2;
    return arg2;
};

// 854 obf: bootstrap.byc.e
const method_4082 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    const var1 = Math.sin(arg1);
    const var2 = Math.cos(arg1);
    const var3 = arg0[0];
    const var4 = arg0[1];
    const var5 = arg0[2];
    const var6 = arg0[3];
    const var7 = arg0[4];
    const var8 = arg0[5];
    const var9 = arg0[6];
    const var10 = arg0[7];
    if (!arg2) {
        arg2 = arg0;
    } else if (arg0 !== arg2) {
        arg2[8] = arg0[8];
        arg2[9] = arg0[9];
        arg2[10] = arg0[10];
        arg2[11] = arg0[11];
        arg2[12] = arg0[12];
        arg2[13] = arg0[13];
        arg2[14] = arg0[14];
        arg2[15] = arg0[15];
    }

    arg2[0] = var3 * var2 + var7 * var1;
    arg2[1] = var4 * var2 + var8 * var1;
    arg2[2] = var5 * var2 + var9 * var1;
    arg2[3] = var6 * var2 + var10 * var1;
    arg2[4] = var3 * -var1 + var7 * var2;
    arg2[5] = var4 * -var1 + var8 * var2;
    arg2[6] = var5 * -var1 + var9 * var2;
    arg2[7] = var6 * -var1 + var10 * var2;
    return arg2;
};

// 854 obf: bootstrap.byc.c
const method_4083 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6?: NumericArray) => {
    if (!arg6) {
        arg6 = method_4058();
    }
    const var1 = arg1 - arg0;
    const var2 = arg3 - arg2;
    const var3 = arg5 - arg4;
    arg6[0] = (arg4 * 2) / var1;
    arg6[1] = 0;
    arg6[2] = 0;
    arg6[3] = 0;
    arg6[4] = 0;
    arg6[5] = (arg4 * 2) / var2;
    arg6[6] = 0;
    arg6[7] = 0;
    arg6[8] = (arg1 + arg0) / var1;
    arg6[9] = (arg3 + arg2) / var2;
    arg6[10] = -(arg5 + arg4) / var3;
    arg6[11] = -1;
    arg6[12] = 0;
    arg6[13] = 0;
    arg6[14] = -(arg5 * arg4 * 2) / var3;
    arg6[15] = 0;
    return arg6;
};

// 854 obf: bootstrap.byc.a
const method_4084 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: NumericArray) => {
    const var1 = arg2 * Math.tan((arg0 * Math.PI) / 360);
    const var2 = var1 * arg1;
    return method_4083(-var2, var2, -var1, var1, arg2, arg3, arg4);
};

// 854 obf: bootstrap.byc.N
const method_4085 = (
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6: number,
    arg7: number,
    arg8: NumericArray
) => {
    const var1 = arg6 * Math.tan((arg4 * Math.PI) / 360);
    const var2 = var1 * arg5;
    const var3 = (-2 * arg0 * var2) / arg2;
    const var4 = (-2 * arg1 * var1) / arg3;
    return method_4083(-var2 + var3, var2 + var3, -var1 + var4, var1 + var4, arg6, arg7, arg8);
};

// 854 obf: bootstrap.byc.M
const method_4086 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6?: T | NoInfer<Float32Array<ArrayBuffer>> | null
) => {
    if (!arg6) {
        arg6 = method_4058();
    }
    const var1 = arg1 - arg0;
    const var2 = arg3 - arg2;
    const var3 = arg5 - arg4;
    arg6[0] = 2 / var1;
    arg6[1] = 0;
    arg6[2] = 0;
    arg6[3] = 0;
    arg6[4] = 0;
    arg6[5] = 2 / var2;
    arg6[6] = 0;
    arg6[7] = 0;
    arg6[8] = 0;
    arg6[9] = 0;
    arg6[10] = -2 / var3;
    arg6[11] = 0;
    arg6[12] = -(arg0 + arg1) / var1;
    arg6[13] = -(arg3 + arg2) / var2;
    arg6[14] = -(arg5 + arg4) / var3;
    arg6[15] = 1;
    return arg6;
};

// 854 obf: bootstrap.byc.b
const method_4087 = (
    arg0: NumericArray | Float64Array,
    arg1: NumericArray | Float64Array,
    arg2: NumericArray | Float64Array,
    arg3?: NumericArray
) => {
    if (!arg3) {
        arg3 = method_4058();
    }

    let var11 = arg0[0];
    let var12 = arg0[1];
    let var13 = arg0[2];
    let var14 = arg2[0];
    let var15 = arg2[1];
    let var16 = arg2[2];
    let var17 = arg1[0];
    let var18 = arg1[1];
    let var19 = arg1[2];
    if (var11 === var17 && var12 === var18 && var13 === var19) {
        return method_4060(arg3);
    }
    let var20 = var17 - var11;
    let var21 = var18 - var12;
    let var22 = var19 - var13;
    let var23 = Math.sqrt(var20 * var20 + var21 * var21 + var22 * var22);
    var20 /= var23;
    var21 /= var23;
    var22 /= var23;
    let var24 = var22 * var15 - var21 * var16;
    let var25 = var20 * var16 - var22 * var14;
    let var26 = var21 * var14 - var20 * var15;
    var23 = Math.sqrt(var24 * var24 + var25 * var25 + var26 * var26);
    var24 /= var23;
    var25 /= var23;
    var26 /= var23;
    let var27 = var21 * var26 - var22 * var25;
    let var28 = var22 * var24 - var20 * var26;
    let var29 = var20 * var25 - var21 * var24;
    var23 = Math.sqrt(var27 * var27 + var28 * var28 + var29 * var29);
    var27 /= var23;
    var28 /= var23;
    var29 /= var23;
    arg3[0] = var24;
    arg3[1] = var25;
    arg3[2] = var26;
    arg3[3] = 0;
    arg3[4] = var27;
    arg3[5] = var28;
    arg3[6] = var29;
    arg3[7] = 0;
    arg3[8] = var20;
    arg3[9] = var21;
    arg3[10] = var22;
    arg3[11] = 0;
    arg3[12] = var11;
    arg3[13] = var12;
    arg3[14] = var13;
    arg3[15] = 1;
    return arg3;
};

// 854 obf: bootstrap.byc.L
const method_4088 = (arg0: NumericArray, arg1: NumericArray) => {
    if (arg0 === undefined) {
        arg0 = mat3_.create();
    }
    arg0[0] = arg1[0];
    arg0[1] = arg1[4];
    arg0[2] = arg1[8];
    arg0[3] = arg1[1];
    arg0[4] = arg1[5];
    arg0[5] = arg1[9];
    arg0[6] = arg1[2];
    arg0[7] = arg1[6];
    arg0[8] = arg1[10];
    return arg0;
};

// 854 obf: bootstrap.byc.K
const method_4089 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = method_4058();
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg0[3];
    const var5 = var1 + var1;
    const var6 = var2 + var2;
    const var7 = var3 + var3;
    const var8 = var1 * var5;
    const var9 = var1 * var6;
    const var10 = var1 * var7;
    const var11 = var2 * var6;
    const var12 = var2 * var7;
    const var13 = var3 * var7;
    const var14 = var4 * var5;
    const var15 = var4 * var6;
    const var16 = var4 * var7;
    arg2[0] = 1 - (var11 + var13);
    arg2[1] = var9 + var16;
    arg2[2] = var10 - var15;
    arg2[3] = 0;
    arg2[4] = var9 - var16;
    arg2[5] = 1 - (var8 + var13);
    arg2[6] = var12 + var14;
    arg2[7] = 0;
    arg2[8] = var10 + var15;
    arg2[9] = var12 - var14;
    arg2[10] = 1 - (var8 + var11);
    arg2[11] = 0;
    arg2[12] = arg1[0];
    arg2[13] = arg1[1];
    arg2[14] = arg1[2];
    arg2[15] = 1;
    return arg2;
};

// 854 obf: bootstrap.byc.H
const method_4090 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: NumericArray,
    arg1: number,
    arg2?: T | NoInfer<Float32Array<ArrayBuffer>>
) => {
    if (!arg2) {
        arg2 = method_4058();
    }
    arg2[0] = -2 * arg0[0] * arg0[0] + 1;
    arg2[1] = -2 * arg0[1] * arg0[0];
    arg2[2] = -2 * arg0[2] * arg0[0];
    arg2[3] = 0;
    arg2[4] = -2 * arg0[0] * arg0[1];
    arg2[5] = -2 * arg0[1] * arg0[1] + 1;
    arg2[6] = -2 * arg0[2] * arg0[1];
    arg2[7] = 0;
    arg2[8] = -2 * arg0[0] * arg0[2];
    arg2[9] = -2 * arg0[1] * arg0[2];
    arg2[10] = -2 * arg0[2] * arg0[2] + 1;
    arg2[11] = 0;
    arg2[12] = -2 * arg0[0] * arg1;
    arg2[13] = -2 * arg0[1] * arg1;
    arg2[14] = -2 * arg0[2] * arg1;
    arg2[15] = 1;
    return arg2;
};

// 854 obf: bootstrap.byc.A
const method_4091 = (arg0: NumericArray) => {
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
        ', ' +
        arg0[9] +
        ', ' +
        arg0[10] +
        ', ' +
        arg0[11] +
        ', ' +
        arg0[12] +
        ', ' +
        arg0[13] +
        ', ' +
        arg0[14] +
        ', ' +
        arg0[15] +
        ']'
    );
};

// 854 obf: bootstrap.byc.F
// 854 obf: bootstrap.byc
export const mat4: {
    // 854 obf: bootstrap.create
    create: typeof method_4058;
    // 854 obf: bootstrap.set
    set: typeof method_4059;
    // 854 obf: bootstrap._elo
    method_22: typeof method_4060;
    // 854 obf: bootstrap._enq
    method_36: typeof method_4061;
    // 854 obf: bootstrap._enu
    method_41: typeof method_4062;
    // 854 obf: bootstrap._wwe
    field_42: typeof method_4063;
    // 854 obf: bootstrap.inverse
    inverse: typeof method_4064;
    // 854 obf: bootstrap._wwh
    method_42: typeof method_4065;
    // 854 obf: bootstrap._emh
    method_43: typeof method_4066;
    // 854 obf: bootstrap._wwj
    field_43: typeof method_4067;
    // 854 obf: bootstrap._elz
    method_24: typeof method_4068;
    // 854 obf: bootstrap._wwk
    field_44: typeof method_4069;
    // 854 obf: bootstrap._wwm
    method_44: typeof method_4070;
    // 854 obf: bootstrap._ema
    method_40: typeof method_4071;
    // 854 obf: bootstrap._wwn
    method_45: typeof method_4072;
    // 854 obf: bootstrap._wwo
    method_46: typeof method_4073;
    // 854 obf: bootstrap._wwp
    field_45: typeof method_4074;
    // 854 obf: bootstrap._wwr
    method_47: typeof method_4075;
    // 854 obf: bootstrap._wwt
    method_35: typeof method_4076;
    // 854 obf: bootstrap.translate
    translate: typeof method_4077;

    // 854 obf: bootstrap._gys
    method_48(arg0: NumericArray, arg1?: NumericArray): NumericArray;
    // 854 obf: bootstrap.scale
    scale: typeof method_4078;
    // 854 obf: bootstrap.rotate
    rotate: typeof method_4079;
    // 854 obf: bootstrap._wwv
    method_49: typeof method_4080;
    // 854 obf: bootstrap._wwx
    method_50: typeof method_4081;
    // 854 obf: bootstrap._wwy
    method_51: typeof method_4082;
    // 854 obf: bootstrap._wxc
    field_46: typeof method_4083;
    // 854 obf: bootstrap._wxd
    method_52: typeof method_4084;
    // 854 obf: bootstrap._wxf
    method_53: typeof method_4085;
    // 854 obf: bootstrap._wxg
    ortho: typeof method_4086;
    // 854 obf: bootstrap._kvh
    method_54: typeof method_4087;
    // 854 obf: bootstrap._wxh
    field_47: typeof method_4088;
    // 854 obf: bootstrap._wxj
    method_55: typeof method_4089;
    // 854 obf: bootstrap._wxm
    method_56: typeof method_4090;
    // 854 obf: bootstrap._ems
    method_33: typeof method_4091;

    // 854 obf: bootstrap._wxo
    method_57(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8?: NumericArray
    ): NumericArray;

    // 854 obf: bootstrap._wxt
    method_58(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: NumericArray
    ): NumericArray;
} = {
    // 854 obf: bootstrap.byc.create
    create: method_4058,
    // 854 obf: bootstrap.byc.set
    set: method_4059,
    // 854 obf: bootstrap.byc._elo
    method_22: method_4060,
    // 854 obf: bootstrap.byc._enq
    method_36: method_4061,
    // 854 obf: bootstrap.byc._enu
    method_41: method_4062,
    // 854 obf: bootstrap.byc._wwe
    field_42: method_4063,
    // 854 obf: bootstrap.byc.inverse
    inverse: method_4064,
    // 854 obf: bootstrap.byc._wwh
    method_42: method_4065,
    // 854 obf: bootstrap.byc._emh
    method_43: method_4066,
    // 854 obf: bootstrap.byc._wwj
    field_43: method_4067,
    // 854 obf: bootstrap.byc._elz
    method_24: method_4068,
    // 854 obf: bootstrap.byc._wwk
    field_44: method_4069,
    // 854 obf: bootstrap.byc._wwm
    method_44: method_4070,
    // 854 obf: bootstrap.byc._ema
    method_40: method_4071,
    // 854 obf: bootstrap.byc._wwn
    method_45: method_4072,
    // 854 obf: bootstrap.byc._wwo
    method_46: method_4073,
    // 854 obf: bootstrap.byc._wwp
    field_45: method_4074,
    // 854 obf: bootstrap.byc._wwr
    method_47: method_4075,
    // 854 obf: bootstrap.byc._wwt
    method_35: method_4076,
    // 854 obf: bootstrap.byc.translate
    translate: method_4077,

    // 854 obf: bootstrap.byc._gys
    method_48(arg0: NumericArray, arg1?: NumericArray) {
        if (arg1 === undefined) {
            arg1 = new Float32Array(3);
        }
        arg1[0] = arg0[12];
        arg1[1] = arg0[13];
        arg1[2] = arg0[14];
        return arg1;
    },
    // 854 obf: bootstrap.byc.scale
    scale: method_4078,
    // 854 obf: bootstrap.byc.rotate
    rotate: method_4079,
    // 854 obf: bootstrap.byc._wwv
    method_49: method_4080,
    // 854 obf: bootstrap.byc._wwx
    method_50: method_4081,
    // 854 obf: bootstrap.byc._wwy
    method_51: method_4082,
    // 854 obf: bootstrap.byc._wxc
    field_46: method_4083,
    // 854 obf: bootstrap.byc._wxd
    method_52: method_4084,
    // 854 obf: bootstrap.byc._wxf
    method_53: method_4085,
    // 854 obf: bootstrap.byc._wxg
    ortho: method_4086,
    // 854 obf: bootstrap.byc._kvh
    method_54: method_4087,
    // 854 obf: bootstrap.byc._wxh
    field_47: method_4088,
    // 854 obf: bootstrap.byc._wxj
    method_55: method_4089,
    // 854 obf: bootstrap.byc._wxm
    method_56: method_4090,
    // 854 obf: bootstrap.byc._ems
    method_33: method_4091,

    // 854 obf: bootstrap.byc._wxo
    method_57(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8?: NumericArray
    ) {
        if (!arg8) {
            arg8 = method_4058();
        }
        arg8[0] = (arg2 * 2) / arg6;
        arg8[1] = 0;
        arg8[2] = 0;
        arg8[3] = 0;
        arg8[4] = 0;
        arg8[5] = (arg3 * 2) / arg7;
        arg8[6] = 0;
        arg8[7] = 0;
        arg8[8] = -((arg0 * 2) / arg6 - 1);
        arg8[9] = (arg1 * 2) / arg7 - 1;
        arg8[10] = -(arg5 + arg4) / (arg5 - arg4);
        arg8[11] = -1;
        arg8[12] = 0;
        arg8[13] = 0;
        arg8[14] = (2 * arg5 * arg4) / (arg4 - arg5);
        arg8[15] = 0;
        return arg8;
    },

    // 854 obf: bootstrap.byc._wxt
    method_58(
        arg0: number,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: number,
        arg7: number,
        arg8: number,
        arg9: NumericArray
    ) {
        const var1 = -(arg0 * arg8) / arg2;
        const var2 = (arg8 * (arg6 - arg0)) / arg2;
        const var3 = -(arg1 * arg8) / arg3;
        const var4 = (arg8 * (arg7 - arg1)) / arg3;
        arg9 = method_4086(var1, var2, var3, var4, arg4, arg5, arg9);
        arg9[13] = -arg9[13];
        return arg9;
    }
};
