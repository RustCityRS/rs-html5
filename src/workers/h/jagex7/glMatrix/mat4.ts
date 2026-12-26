import { mat3_ } from './mat3';
import { vec3 } from './vec3';

// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// 855 obf: h.evs.k
const method_7042 = (arg0?: NumericArray) => {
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

// 855 obf: h.evs.z
const method_7043 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 855 obf: h.evs.I
const method_7044 = (arg0?: NumericArray) => {
    if (!arg0) {
        arg0 = method_7042();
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

// 855 obf: h.evs.D
const method_7045 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: h.evs.C
const method_7046 = (arg0: NumericArray) => {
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

// 855 obf: h.evs.H
const field_9239 = mat3_.create();

// 855 obf: h.evs.v
const method_7047 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = vec3.create();
    }
    mat4_.method_6408(arg0, field_9239);
    mat3_.transpose(field_9239);
    arg1[0] = arg0[12];
    arg1[1] = arg0[13];
    arg1[2] = arg0[14];
    vec3.scale(arg1, -1);
    mat3_.multiplyVec3(field_9239, arg1);
    return arg1;
};

// 855 obf: h.evs.x
const method_7048 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: h.evs.u
const method_7049 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = method_7042();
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

// 855 obf: h.evs.b
const method_7050 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: h.evs.t
const method_7051 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: h.evs.F
const method_7052 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.s
const method_7053 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 855 obf: h.evs.r
const method_7054 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 855 obf: h.evs.h
const method_7055 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.q
const method_7056 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.p
const method_7057 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.o
const method_7058 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 855 obf: h.evs.n
const method_7059 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: number) => {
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

// 855 obf: h.evs.m
const method_7060 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.e
const method_7061 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.A
const method_7062 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.evs.G
const method_7063 = (arg0: NumericArray, arg1: number, arg2: NumericArray, arg3?: NumericArray) => {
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

// 855 obf: h.evs.l
const method_7064 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 855 obf: h.evs.j
const method_7065 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 855 obf: h.evs.i
const method_7066 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 855 obf: h.evs.g
const method_7067 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: number, arg5: number, arg6?: NumericArray) => {
    if (!arg6) {
        arg6 = method_7042();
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

// 855 obf: h.evs.d
const method_7068 = (arg0: number, arg1: number, arg2: number, arg3: number, arg4: NumericArray) => {
    const var1 = arg2 * Math.tan((arg0 * Math.PI) / 360);
    const var2 = var1 * arg1;
    return method_7067(-var2, var2, -var1, var1, arg2, arg3, arg4);
};

// 855 obf: h.evs.c
const method_7069 = (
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
    return method_7067(-var2 + var3, var2 + var3, -var1 + var4, var1 + var4, arg6, arg7, arg8);
};

// 855 obf: h.evs.a
const method_7070 = <T extends NumericArray = Float32Array<ArrayBuffer>>(
    arg0: number,
    arg1: number,
    arg2: number,
    arg3: number,
    arg4: number,
    arg5: number,
    arg6?: T | NoInfer<Float32Array<ArrayBuffer>> | null
) => {
    if (!arg6) {
        arg6 = method_7042();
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

// 855 obf: h.evs.y
const method_7071 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = method_7042();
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
        return method_7044(arg3);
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

// 855 obf: h.evs.L
const method_7072 = (arg0: NumericArray, arg1: NumericArray) => {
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

// 855 obf: h.evs.K
const method_7073 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = method_7042();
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

// 855 obf: h.evs.J
const method_7074 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = method_7042();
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

// 855 obf: h.evs.B
const method_7075 = (arg0: NumericArray) => {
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

// 855 obf: h.evs.E
// 855 obf: h.evs
export const mat4_: {
    // 855 obf: h.create
    create: typeof method_7042;
    // 855 obf: h.set
    set: typeof method_7043;
    // 855 obf: h._eii
    identity: typeof method_7044;
    // 855 obf: h._goh
    transpose: typeof method_7045;
    // 855 obf: h._gok
    determinant: typeof method_7046;
    // 855 obf: h._qyd
    field_8507: typeof method_7047;
    // 855 obf: h.inverse
    inverse: typeof method_7048;
    // 855 obf: h._qyg
    toRotationMat: typeof method_7049;
    // 855 obf: h._gnl
    method_6408: typeof method_7050;
    // 855 obf: h._qyh
    toInverseMat3: typeof method_7051;
    // 855 obf: h._eil
    multiply: typeof method_7052;
    // 855 obf: h._qyj
    field_8508: typeof method_7053;
    // 855 obf: h._qyk
    field_8509: typeof method_7054;
    // 855 obf: h._gnd
    multiplyVec3: typeof method_7055;
    // 855 obf: h._qym
    field_8510: typeof method_7056;
    // 855 obf: h._qyn
    method_6409: typeof method_7057;
    // 855 obf: h._qyo
    field_8511: typeof method_7058;
    // 855 obf: h._qyq
    field_8512: typeof method_7059;
    // 855 obf: h._qyr
    multiplyVec4: typeof method_7060;
    // 855 obf: h.translate
    translate: typeof method_7061;

    // 855 obf: h._mek
    getTranslation(arg0: NumericArray, arg1?: NumericArray): NumericArray;
    // 855 obf: h.scale
    scale: typeof method_7062;
    // 855 obf: h.rotate
    rotate: typeof method_7063;
    // 855 obf: h._qyt
    rotateX: typeof method_7064;
    // 855 obf: h._qyu
    rotateY: typeof method_7065;
    // 855 obf: h._qyw
    rotateZ: typeof method_7066;
    // 855 obf: h._qza
    frustum: typeof method_7067;
    // 855 obf: h._qzc
    perspective: typeof method_7068;
    // 855 obf: h._qze
    field_8513: typeof method_7069;
    // 855 obf: h._qzg
    ortho: typeof method_7070;
    // 855 obf: h._qry
    lookAt: typeof method_7071;
    // 855 obf: h._qzi
    field_8514: typeof method_7072;
    // 855 obf: h._qzk
    fromRotationTranslation: typeof method_7073;
    // 855 obf: h._qzn
    field_8515: typeof method_7074;
    // 855 obf: h._eja
    str: typeof method_7075;

    // 855 obf: h._qzo
    method_6410(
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

    // 855 obf: h._qzt
    method_6411(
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
    // 855 obf: h.evs.create
    create: method_7042,
    // 855 obf: h.evs.set
    set: method_7043,
    // 855 obf: h.evs._eii
    identity: method_7044,
    // 855 obf: h.evs._goh
    transpose: method_7045,
    // 855 obf: h.evs._gok
    determinant: method_7046,
    // 855 obf: h.evs._qyd
    field_8507: method_7047,
    // 855 obf: h.evs.inverse
    inverse: method_7048,
    // 855 obf: h.evs._qyg
    toRotationMat: method_7049,
    // 855 obf: h.evs._gnl
    method_6408: method_7050,
    // 855 obf: h.evs._qyh
    toInverseMat3: method_7051,
    // 855 obf: h.evs._eil
    multiply: method_7052,
    // 855 obf: h.evs._qyj
    field_8508: method_7053,
    // 855 obf: h.evs._qyk
    field_8509: method_7054,
    // 855 obf: h.evs._gnd
    multiplyVec3: method_7055,
    // 855 obf: h.evs._qym
    field_8510: method_7056,
    // 855 obf: h.evs._qyn
    method_6409: method_7057,
    // 855 obf: h.evs._qyo
    field_8511: method_7058,
    // 855 obf: h.evs._qyq
    field_8512: method_7059,
    // 855 obf: h.evs._qyr
    multiplyVec4: method_7060,
    // 855 obf: h.evs.translate
    translate: method_7061,

    // 855 obf: h.evs._mek
    getTranslation(arg0: NumericArray, arg1?: NumericArray) {
        if (arg1 === undefined) {
            arg1 = new Float32Array(3);
        }
        arg1[0] = arg0[12];
        arg1[1] = arg0[13];
        arg1[2] = arg0[14];
        return arg1;
    },
    // 855 obf: h.evs.scale
    scale: method_7062,
    // 855 obf: h.evs.rotate
    rotate: method_7063,
    // 855 obf: h.evs._qyt
    rotateX: method_7064,
    // 855 obf: h.evs._qyu
    rotateY: method_7065,
    // 855 obf: h.evs._qyw
    rotateZ: method_7066,
    // 855 obf: h.evs._qza
    frustum: method_7067,
    // 855 obf: h.evs._qzc
    perspective: method_7068,
    // 855 obf: h.evs._qze
    field_8513: method_7069,
    // 855 obf: h.evs._qzg
    ortho: method_7070,
    // 855 obf: h.evs._qry
    lookAt: method_7071,
    // 855 obf: h.evs._qzi
    field_8514: method_7072,
    // 855 obf: h.evs._qzk
    fromRotationTranslation: method_7073,
    // 855 obf: h.evs._qzn
    field_8515: method_7074,
    // 855 obf: h.evs._eja
    str: method_7075,

    // 855 obf: h.evs._qzo
    method_6410(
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
            arg8 = method_7042();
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

    // 855 obf: h.evs._qzt
    method_6411(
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
        arg9 = method_7070(var1, var2, var3, var4, arg4, arg5, arg9);
        arg9[13] = -arg9[13];
        return arg9;
    }
};
