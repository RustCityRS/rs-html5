import { mat4_ } from './mat4';

// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// 789 obf: e.ehi.n
const method_5957 = (arg0?: NumericArray) => {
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

// 789 obf: e.ehi.r
const method_5958 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 789 obf: e.ehi.q
const method_5959 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 789 obf: e.ehi.p
const method_5960 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 789 obf: e.ehi.s
const method_5961 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.o
const method_5962 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.m
const method_5963 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.l
const method_5964 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 789 obf: e.ehi.v
const method_5965 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.u
const method_5966 = <T extends NumericArray, U extends NumericArray = T>(arg0: T, arg1?: T | U) => {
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

// 789 obf: e.ehi.k
const method_5967 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.d
const method_5968 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 789 obf: e.ehi.j
const method_5969 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 789 obf: e.ehi.i
const method_5970 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 789 obf: e.ehi.h
const method_5971 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.g
const method_5972 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 789 obf: e.ehi.e
const method_5973 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 789 obf: e.ehi.c
const method_5974 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
    if (!arg4) {
        arg4 = arg0;
    }
    const var1 = mat4_.create();
    const var2 = new Float32Array(4);
    var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
    var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
    var2[2] = 2 * arg0[2] - 1;
    var2[3] = 1;
    mat4_.multiply(arg2, arg1, var1);
    if (!mat4_.inverse(var1)) {
        return null;
    }
    mat4_.multiplyVec4(var1, var2);
    if (var2[3] === 0) {
        return null;
    }
    arg4[0] = var2[0] / var2[3];
    arg4[1] = var2[1] / var2[3];
    arg4[2] = var2[2] / var2[3];
    return arg4;
};

// 789 obf: e.ehi.b
const method_5975 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 789 obf: e.ehi.a
const method_5976 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: e.ehi.t
// 789 obf: e.ehi
export const vec3: {
    // 789 obf: e.create
    create: typeof method_5957;
    // 789 obf: e._eih
    field_7124: typeof method_5958;
    // 789 obf: e._eii
    identity: typeof method_5959;
    // 789 obf: e.set
    set: typeof method_5960;
    // 789 obf: e.add
    add: typeof method_5961;
    // 789 obf: e._eij
    subtract: typeof method_5962;
    // 789 obf: e._eil
    multiply: typeof method_5963;
    // 789 obf: e._eim
    negate: typeof method_5964;
    // 789 obf: e.scale
    scale: typeof method_5965;
    // 789 obf: e.normalize
    normalize: typeof method_5966;
    // 789 obf: e._eip
    cross: typeof method_5967;
    // 789 obf: e.length
    length: typeof method_5968;
    // 789 obf: e._eiq
    squaredLength: typeof method_5969;
    // 789 obf: e._internal_eir
    dot: typeof method_5970;
    // 789 obf: e._eis
    field_7125: typeof method_5971;
    // 789 obf: e._eiu
    lerp: typeof method_5972;
    // 789 obf: e._eiw
    distance: typeof method_5973;
    // 789 obf: e._eiy
    field_7126: typeof method_5974;
    // 789 obf: e._eja
    str: typeof method_5975;
    // 789 obf: e._ejb
    field_7127: typeof method_5976;
} = {
    // 789 obf: e.ehi.create
    create: method_5957,
    // 789 obf: e.ehi._eih
    field_7124: method_5958,
    // 789 obf: e.ehi._eii
    identity: method_5959,
    // 789 obf: e.ehi.set
    set: method_5960,
    // 789 obf: e.ehi.add
    add: method_5961,
    // 789 obf: e.ehi._eij
    subtract: method_5962,
    // 789 obf: e.ehi._eil
    multiply: method_5963,
    // 789 obf: e.ehi._eim
    negate: method_5964,
    // 789 obf: e.ehi.scale
    scale: method_5965,
    // 789 obf: e.ehi.normalize
    normalize: method_5966,
    // 789 obf: e.ehi._eip
    cross: method_5967,
    // 789 obf: e.ehi.length
    length: method_5968,
    // 789 obf: e.ehi._eiq
    squaredLength: method_5969,
    // 789 obf: e.ehi._internal_eir
    dot: method_5970,
    // 789 obf: e.ehi._eis
    field_7125: method_5971,
    // 789 obf: e.ehi._eiu
    lerp: method_5972,
    // 789 obf: e.ehi._eiw
    distance: method_5973,
    // 789 obf: e.ehi._eiy
    field_7126: method_5974,
    // 789 obf: e.ehi._eja
    str: method_5975,
    // 789 obf: e.ehi._ejb
    field_7127: method_5976
};
