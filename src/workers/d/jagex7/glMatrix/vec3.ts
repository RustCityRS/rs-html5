import { mat4_ } from './mat4';

// 831 mapped synthetic type
type NumericArray = Float32Array | number[];

// 831 obf: d.ehi.n
const method_6089 = (arg0?: NumericArray) => {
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

// 831 obf: d.ehi.r
const method_6090 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 831 obf: d.ehi.q
const method_6091 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 831 obf: d.ehi.p
const method_6092 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 831 obf: d.ehi.s
const method_6093 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.o
const method_6094 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.m
const method_6095 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.l
const method_6096 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 831 obf: d.ehi.v
const method_6097 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.u
const method_6098 = <T extends NumericArray, U extends NumericArray = T>(arg0: T, arg1?: T | U) => {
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

// 831 obf: d.ehi.k
const method_6099 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.d
const method_6100 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 831 obf: d.ehi.j
const method_6101 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 831 obf: d.ehi.i
const method_6102 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 831 obf: d.ehi.h
const method_6103 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.g
const method_6104 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 831 obf: d.ehi.e
const method_6105 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 831 obf: d.ehi.c
const method_6106 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 831 obf: d.ehi.b
const method_6107 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 831 obf: d.ehi.a
const method_6108 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 831 obf: d.ehi.t
// 831 obf: d.ehi
export const vec3: {
    // 831 obf: d.create
    create: typeof method_6089;
    // 831 obf: d._eih
    field_7392: typeof method_6090;
    // 831 obf: d._eii
    identity: typeof method_6091;
    // 831 obf: d.set
    set: typeof method_6092;
    // 831 obf: d.add
    add: typeof method_6093;
    // 831 obf: d._eij
    subtract: typeof method_6094;
    // 831 obf: d._eil
    multiply: typeof method_6095;
    // 831 obf: d._eim
    negate: typeof method_6096;
    // 831 obf: d.scale
    scale: typeof method_6097;
    // 831 obf: d.normalize
    normalize: typeof method_6098;
    // 831 obf: d._eip
    cross: typeof method_6099;
    // 831 obf: d.length
    length: typeof method_6100;
    // 831 obf: d._eiq
    squaredLength: typeof method_6101;
    // 831 obf: d._eir
    dot: typeof method_6102;
    // 831 obf: d._eis
    field_7393: typeof method_6103;
    // 831 obf: d._eiu
    lerp: typeof method_6104;
    // 831 obf: d._eiw
    distance: typeof method_6105;
    // 831 obf: d._eiy
    field_7394: typeof method_6106;
    // 831 obf: d._eja
    str: typeof method_6107;
    // 831 obf: d._ejb
    field_7395: typeof method_6108;
} = {
    // 831 obf: d.ehi.create
    create: method_6089,
    // 831 obf: d.ehi._eih
    field_7392: method_6090,
    // 831 obf: d.ehi._eii
    identity: method_6091,
    // 831 obf: d.ehi.set
    set: method_6092,
    // 831 obf: d.ehi.add
    add: method_6093,
    // 831 obf: d.ehi._eij
    subtract: method_6094,
    // 831 obf: d.ehi._eil
    multiply: method_6095,
    // 831 obf: d.ehi._eim
    negate: method_6096,
    // 831 obf: d.ehi.scale
    scale: method_6097,
    // 831 obf: d.ehi.normalize
    normalize: method_6098,
    // 831 obf: d.ehi._eip
    cross: method_6099,
    // 831 obf: d.ehi.length
    length: method_6100,
    // 831 obf: d.ehi._eiq
    squaredLength: method_6101,
    // 831 obf: d.ehi._eir
    dot: method_6102,
    // 831 obf: d.ehi._eis
    field_7393: method_6103,
    // 831 obf: d.ehi._eiu
    lerp: method_6104,
    // 831 obf: d.ehi._eiw
    distance: method_6105,
    // 831 obf: d.ehi._eiy
    field_7394: method_6106,
    // 831 obf: d.ehi._eja
    str: method_6107,
    // 831 obf: d.ehi._ejb
    field_7395: method_6108
};
