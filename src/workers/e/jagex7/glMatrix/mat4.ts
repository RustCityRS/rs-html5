import { mat3_ } from './mat3';
import { vec3 } from './vec3';

// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// 789 obf: e.ehx.k
const method_5977 = (arg0?: NumericArray) => {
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

// 789 obf: e.ehx.z
const method_5978 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 789 obf: e.ehx.I
const method_5979 = (arg0?: NumericArray) => {
    if (!arg0) {
        arg0 = method_5977();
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

// 789 obf: e.ehx.D
const method_5980 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: e.ehx.C
const method_5981 = (arg0: NumericArray) => {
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

// 789 obf: e.ehx.H
const field_7670 = mat3_.create();

// 789 obf: e.ehx.v
const method_5982 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = vec3.create();
    }
    mat4_.method_5322(arg0, field_7670);
    mat3_.transpose(field_7670);
    arg1[0] = arg0[12];
    arg1[1] = arg0[13];
    arg1[2] = arg0[14];
    vec3.scale(arg1, -1);
    mat3_.multiplyVec3(field_7670, arg1);
    return arg1;
};

// 789 obf: e.ehx.x
const method_5983 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: e.ehx.u
const method_5984 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = method_5977();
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

// 789 obf: e.ehx.b
const method_5985 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: e.ehx.t
const method_5986 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: e.ehx.F
const method_5987 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.s
const method_5988 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 789 obf: e.ehx.r
const method_5989 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray | null, arg3: number) => {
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

// 789 obf: e.ehx.h
const method_5990 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.q
const method_5991 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.p
const method_5992 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.o
const method_5993 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 789 obf: e.ehx.n
const method_5994 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 789 obf: e.ehx.m
const method_5995 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.e
const method_5996 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.A
const method_5997 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.G
const method_5998 = (arg0: NumericArray, arg1: number, arg2: NumericArray, arg3?: NumericArray) => {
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

// 789 obf: e.ehx.l
const method_5999 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.j
const method_6000 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.i
const method_6001 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 789 obf: e.ehx.g
const method_6002 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6?: NumericArray) => {
    if (!arg6) {
        arg6 = method_5977();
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

// 789 obf: e.ehx.d
const method_6003 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: NumericArray) => {
    const var1 = arg2 * Math.tan((arg0 * Math.PI) / 360);
    const var2 = var1 * arg1;
    return method_6002(-var2, var2, -var1, var1, arg2, arg3, arg4);
};

// 789 obf: e.ehx.c
const method_6004 = (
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
    return method_6002(-var2 + var3, var2 + var3, -var1 + var4, var1 + var4, arg6, arg7, arg8);
};

// 789 obf: e.ehx.a
const method_6005 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6?: T | NoInfer<Float32Array<ArrayBuffer>> | null
) => {
    if (!arg6) {
        arg6 = method_5977();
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

// 789 obf: e.ehx.y
const method_6006 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = method_5977();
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
        return method_5979(arg3);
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

// 789 obf: e.ehx.L
const method_6007 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 789 obf: e.ehx.K
const method_6008 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = method_5977();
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

// 789 obf: e.ehx.J
const method_6009 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = method_5977();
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

// 789 obf: e.ehx.B
const method_6010 = (arg0: NumericArray) => {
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

// 789 obf: e.ehx.E
// 789 obf: e.ehx
export const mat4_: {
    // 789 obf: e.create
    create: typeof method_5977;
    // 789 obf: e.set
    set: typeof method_5978;
    // 789 obf: e._eii
    identity: typeof method_5979;
    // 789 obf: e._goh
    transpose: typeof method_5980;
    // 789 obf: e._gok
    determinant: typeof method_5981;
    // 789 obf: e._qyd
    field_7128: typeof method_5982;
    // 789 obf: e.inverse
    inverse: typeof method_5983;
    // 789 obf: e._qyg
    toRotationMat: typeof method_5984;
    // 789 obf: e._gnl
    method_5322: typeof method_5985;
    // 789 obf: e._qyh
    toInverseMat3: typeof method_5986;
    // 789 obf: e._eil
    multiply: typeof method_5987;
    // 789 obf: e._qyj
    field_7129: typeof method_5988;
    // 789 obf: e._qyk
    method_5323: typeof method_5989;
    // 789 obf: e._gnd
    multiplyVec3: typeof method_5990;
    // 789 obf: e._qym
    field_7130: typeof method_5991;
    // 789 obf: e._qyn
    method_5324: typeof method_5992;
    // 789 obf: e._qyo
    field_7131: typeof method_5993;
    // 789 obf: e._qyq
    method_5325: typeof method_5994;
    // 789 obf: e._qyr
    multiplyVec4: typeof method_5995;
    // 789 obf: e.translate
    translate: typeof method_5996;

    // 789 obf: e._mek
    getTranslation(arg0: NumericArray, arg1?: NumericArray): NumericArray;
    // 789 obf: e.scale
    scale: typeof method_5997;
    // 789 obf: e.rotate
    rotate: typeof method_5998;
    // 789 obf: e._qyt
    rotateX: typeof method_5999;
    // 789 obf: e._qyu
    rotateY: typeof method_6000;
    // 789 obf: e._qyw
    rotateZ: typeof method_6001;
    // 789 obf: e._qza
    frustum: typeof method_6002;
    // 789 obf: e._qzc
    perspective: typeof method_6003;
    // 789 obf: e._qze
    field_7132: typeof method_6004;
    // 789 obf: e._qzg
    ortho: typeof method_6005;
    // 789 obf: e._qry
    lookAt: typeof method_6006;
    // 789 obf: e._qzi
    field_7133: typeof method_6007;
    // 789 obf: e._qzk
    fromRotationTranslation: typeof method_6008;
    // 789 obf: e._qzn
    field_7134: typeof method_6009;
    // 789 obf: e._eja
    str: typeof method_6010;

    // 789 obf: e._qzo
    method_5326(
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

    // 789 obf: e._qzt
    method_5327(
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
    // 789 obf: e.ehx.create
    create: method_5977,
    // 789 obf: e.ehx.set
    set: method_5978,
    // 789 obf: e.ehx._eii
    identity: method_5979,
    // 789 obf: e.ehx._goh
    transpose: method_5980,
    // 789 obf: e.ehx._gok
    determinant: method_5981,
    // 789 obf: e.ehx._qyd
    field_7128: method_5982,
    // 789 obf: e.ehx.inverse
    inverse: method_5983,
    // 789 obf: e.ehx._qyg
    toRotationMat: method_5984,
    // 789 obf: e.ehx._gnl
    method_5322: method_5985,
    // 789 obf: e.ehx._qyh
    toInverseMat3: method_5986,
    // 789 obf: e.ehx._eil
    multiply: method_5987,
    // 789 obf: e.ehx._qyj
    field_7129: method_5988,
    // 789 obf: e.ehx._qyk
    method_5323: method_5989,
    // 789 obf: e.ehx._gnd
    multiplyVec3: method_5990,
    // 789 obf: e.ehx._qym
    field_7130: method_5991,
    // 789 obf: e.ehx._qyn
    method_5324: method_5992,
    // 789 obf: e.ehx._qyo
    field_7131: method_5993,
    // 789 obf: e.ehx._qyq
    method_5325: method_5994,
    // 789 obf: e.ehx._qyr
    multiplyVec4: method_5995,
    // 789 obf: e.ehx.translate
    translate: method_5996,

    // 789 obf: e.ehx._mek
    getTranslation(arg0: NumericArray, arg1?: NumericArray) {
        if (arg1 === undefined) {
            arg1 = new Float32Array(3);
        }
        arg1[0] = arg0[12];
        arg1[1] = arg0[13];
        arg1[2] = arg0[14];
        return arg1;
    },
    // 789 obf: e.ehx.scale
    scale: method_5997,
    // 789 obf: e.ehx.rotate
    rotate: method_5998,
    // 789 obf: e.ehx._qyt
    rotateX: method_5999,
    // 789 obf: e.ehx._qyu
    rotateY: method_6000,
    // 789 obf: e.ehx._qyw
    rotateZ: method_6001,
    // 789 obf: e.ehx._qza
    frustum: method_6002,
    // 789 obf: e.ehx._qzc
    perspective: method_6003,
    // 789 obf: e.ehx._qze
    field_7132: method_6004,
    // 789 obf: e.ehx._qzg
    ortho: method_6005,
    // 789 obf: e.ehx._qry
    lookAt: method_6006,
    // 789 obf: e.ehx._qzi
    field_7133: method_6007,
    // 789 obf: e.ehx._qzk
    fromRotationTranslation: method_6008,
    // 789 obf: e.ehx._qzn
    field_7134: method_6009,
    // 789 obf: e.ehx._eja
    str: method_6010,

    // 789 obf: e.ehx._qzo
    method_5326(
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
            arg8 = method_5977();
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

    // 789 obf: e.ehx._qzt
    method_5327(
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
        arg9 = method_6005(var1, var2, var3, var4, arg4, arg5, arg9);
        arg9[13] = -arg9[13];
        return arg9;
    }
};
