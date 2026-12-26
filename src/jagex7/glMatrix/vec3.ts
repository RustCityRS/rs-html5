import { mat4 } from './mat4';

// 858 mapped synthetic type
type NumericArray = Float32Array | number[];

// 858 obf: bootstrap.bwt.e
const method_2934 = (arg0?: NumericArray | Float64Array) => {
    const var1 = new Float32Array(3);
    if (arg0) {
        var1[0] = arg0[0];
        var1[1] = arg0[1];
        var1[2] = arg0[2];
    } else {
        var1[0] = var1[1] = var1[2] = 0;
    }
    return var1;
};

// 858 obf: bootstrap.bwt.q
const method_2935 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 858 obf: bootstrap.bwt.v
const method_2936 = function method_2954(arg0: NumericArray | Float64Array) {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 858 obf: bootstrap.bwt.j
const method_2937 = <T extends NumericArray | Float64Array>(arg0: NumericArray | Float64Array, arg1: T) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 858 obf: bootstrap.bwt.n
const method_2938 = (arg0: NumericArray, arg1: NumericArray | Float64Array, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] += arg1[0];
        arg0[1] += arg1[1];
        arg0[2] += arg1[2];
        return arg0;
    }
    arg2[0] = arg0[0] + arg1[0];
    arg2[1] = arg0[1] + arg1[1];
    arg2[2] = arg0[2] + arg1[2];
    return arg2;
};

// 858 obf: bootstrap.bwt.o
const method_2939 = (arg0: NumericArray | Float64Array, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] -= arg1[0];
        arg0[1] -= arg1[1];
        arg0[2] -= arg1[2];
        return arg0;
    }
    arg2[0] = arg0[0] - arg1[0];
    arg2[1] = arg0[1] - arg1[1];
    arg2[2] = arg0[2] - arg1[2];
    return arg2;
};

// 858 obf: bootstrap.bwt.g
const method_2940 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1[0];
        arg0[1] *= arg1[1];
        arg0[2] *= arg1[2];
        return arg0;
    }
    arg2[0] = arg0[0] * arg1[0];
    arg2[1] = arg0[1] * arg1[1];
    arg2[2] = arg0[2] * arg1[2];
    return arg2;
};

// 858 obf: bootstrap.bwt.i
const method_2941 = (arg0: NumericArray | Float64Array, arg1?: NumericArray | Float64Array) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 858 obf: bootstrap.bwt.x
const method_2942 = (arg0: NumericArray | Float64Array, arg1: number, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] *= arg1;
        arg0[1] *= arg1;
        arg0[2] *= arg1;
        return arg0;
    }
    arg2[0] = arg0[0] * arg1;
    arg2[1] = arg0[1] * arg1;
    arg2[2] = arg0[2] * arg1;
    return arg2;
};

// 858 obf: bootstrap.bwt.u
const method_2943 = <T extends NumericArray | Float64Array, U extends NumericArray | Float64Array = T>(arg0: T, arg1?: T | U) => {
    if (!arg1) {
        arg1 = arg0;
    }
    let var1 = arg0[0];
    let var2 = arg0[1];
    let var3 = arg0[2];
    let var4 = Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    if (!var4) {
        arg1[0] = 0;
        arg1[1] = 0;
        arg1[2] = 0;
        return arg1;
    } else if (var4 === 1) {
        arg1[0] = var1;
        arg1[1] = var2;
        arg1[2] = var3;
        return arg1;
    }

    var4 = 1 / var4;
    arg1[0] = var1 * var4;
    arg1[1] = var2 * var4;
    arg1[2] = var3 * var4;
    return arg1;
};

// 858 obf: bootstrap.bwt.m
const method_2944 = (arg0: NumericArray | Float64Array, arg1: NumericArray | Float64Array, arg2?: NumericArray | Float64Array) => {
    if (!arg2) {
        arg2 = arg0;
    }
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    const var4 = arg1[0];
    const var5 = arg1[1];
    const var6 = arg1[2];
    arg2[0] = var2 * var6 - var3 * var5;
    arg2[1] = var3 * var4 - var1 * var6;
    arg2[2] = var1 * var5 - var2 * var4;
    return arg2;
};

// 858 obf: bootstrap.bwt.a
const method_2945 = (arg0: NumericArray | Float64Array) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 858 obf: bootstrap.bwt.k
const method_2946 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 858 obf: bootstrap.bwt.s
const method_2947 = (arg0: NumericArray | Float64Array, arg1: NumericArray | Float64Array) =>
    arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 858 obf: bootstrap.bwt.b
const method_2948 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2) {
        arg2 = arg0;
    }
    let var1 = arg0[0] - arg1[0];
    let var2 = arg0[1] - arg1[1];
    let var3 = arg0[2] - arg1[2];
    let var4 = Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    if (!var4) {
        arg2[0] = 0;
        arg2[1] = 0;
        arg2[2] = 0;
        return arg2;
    }
    var4 = 1 / var4;
    arg2[0] = var1 * var4;
    arg2[1] = var2 * var4;
    arg2[2] = var3 * var4;
    return arg2;
};

// 858 obf: bootstrap.bwt.r
const method_2949 = (
    arg0: NumericArray | Float64Array,
    arg1: NumericArray | Float64Array,
    arg2: number,
    arg3?: NumericArray | Float64Array
) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 858 obf: bootstrap.bwt.h
const method_2950 = (arg0: NumericArray | Float64Array, arg1: NumericArray | Float64Array) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 858 obf: bootstrap.bwt.d
const method_2951 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
    if (!arg4) {
        arg4 = arg0;
    }
    const var1 = mat4.create();
    const var2 = new Float32Array(4);
    var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
    var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
    var2[2] = 2 * arg0[2] - 1;
    var2[3] = 1;
    mat4.multiply(arg2, arg1, var1);
    if (!mat4.inverse(var1)) {
        return null;
    }
    mat4.multiplyVec4(var1, var2);
    if (var2[3] === 0) {
        return null;
    }
    arg4[0] = var2[0] / var2[3];
    arg4[1] = var2[1] / var2[3];
    arg4[2] = var2[2] / var2[3];
    return arg4;
};

// 858 obf: bootstrap.bwt.y
const method_2952 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 858 obf: bootstrap.bwt.c
const method_2953 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
    if (!arg2 || arg0 === arg2) {
        arg0[0] /= arg1[0];
        arg0[1] /= arg1[1];
        arg0[2] /= arg1[2];
        return arg0;
    }
    arg2[0] = arg0[0] / arg1[0];
    arg2[1] = arg0[1] / arg1[1];
    arg2[2] = arg0[2] / arg1[2];
    return arg2;
};

// 858 obf: bootstrap.bwt.t
// 858 obf: bootstrap.bwt
export const vec3: {
    // 858 obf: bootstrap.create
    create: typeof method_2934;
    // 858 obf: bootstrap._oen
    method_139: typeof method_2935;
    // 858 obf: bootstrap._ekz
    identity: typeof method_2936;
    // 858 obf: bootstrap.set
    set: typeof method_2937;
    // 858 obf: bootstrap.add
    add: typeof method_2938;
    // 858 obf: bootstrap._oeo
    subtract: typeof method_2939;
    // 858 obf: bootstrap._ell
    multiply: typeof method_2940;
    // 858 obf: bootstrap._elj
    negate: typeof method_2941;
    // 858 obf: bootstrap.scale
    scale: typeof method_2942;
    // 858 obf: bootstrap.normalize
    normalize: typeof method_2943;
    // 858 obf: bootstrap._oep
    cross: typeof method_2944;
    // 858 obf: bootstrap.length
    length: typeof method_2945;
    // 858 obf: bootstrap._oeq
    squaredLength: typeof method_2946;
    // 858 obf: bootstrap._ele
    dot: typeof method_2947;
    // 858 obf: bootstrap._jap
    method_140: typeof method_2948;
    // 858 obf: bootstrap._emv
    lerp: typeof method_2949;
    // 858 obf: bootstrap._oer
    distance: typeof method_2950;
    // 858 obf: bootstrap._oet
    field_263: typeof method_2951;
    // 858 obf: bootstrap._emd
    str: typeof method_2952;
    // 858 obf: bootstrap._oeu
    method_141: typeof method_2953;
} = {
    // 858 obf: bootstrap.bwt.create
    create: method_2934,
    // 858 obf: bootstrap.bwt._oen
    method_139: method_2935,
    // 858 obf: bootstrap.bwt._ekz
    identity: method_2936,
    // 858 obf: bootstrap.bwt.set
    set: method_2937,
    // 858 obf: bootstrap.bwt.add
    add: method_2938,
    // 858 obf: bootstrap.bwt._oeo
    subtract: method_2939,
    // 858 obf: bootstrap.bwt._ell
    multiply: method_2940,
    // 858 obf: bootstrap.bwt._elj
    negate: method_2941,
    // 858 obf: bootstrap.bwt.scale
    scale: method_2942,
    // 858 obf: bootstrap.bwt.normalize
    normalize: method_2943,
    // 858 obf: bootstrap.bwt._oep
    cross: method_2944,
    // 858 obf: bootstrap.bwt.length
    length: method_2945,
    // 858 obf: bootstrap.bwt._oeq
    squaredLength: method_2946,
    // 858 obf: bootstrap.bwt._ele
    dot: method_2947,
    // 858 obf: bootstrap.bwt._jap
    method_140: method_2948,
    // 858 obf: bootstrap.bwt._emv
    lerp: method_2949,
    // 858 obf: bootstrap.bwt._oer
    distance: method_2950,
    // 858 obf: bootstrap.bwt._oet
    field_263: method_2951,
    // 858 obf: bootstrap.bwt._emd
    str: method_2952,
    // 858 obf: bootstrap.bwt._oeu
    method_141: method_2953
};
