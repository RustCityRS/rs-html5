import { mat4_ } from './mat4';

// 854 mapped synthetic type
type NumericArray = Float32Array | number[];

// 854 obf: f.ehi.n
const method_6096 = (arg0?: NumericArray) => {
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

// 854 obf: f.ehi.r
const method_6097 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 854 obf: f.ehi.q
const method_6098 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 854 obf: f.ehi.p
const method_6099 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 854 obf: f.ehi.s
const method_6100 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.o
const method_6101 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.m
const method_6102 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.l
const method_6103 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 854 obf: f.ehi.v
const method_6104 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.u
const method_6105 = <T extends NumericArray, U extends NumericArray = T>(arg0: T, arg1?: T | U) => {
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

// 854 obf: f.ehi.k
const method_6106 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.d
const method_6107 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 854 obf: f.ehi.j
const method_6108 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 854 obf: f.ehi.i
const method_6109 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 854 obf: f.ehi.h
const method_6110 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.g
const method_6111 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 854 obf: f.ehi.e
const method_6112 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 854 obf: f.ehi.c
const method_6113 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 854 obf: f.ehi.b
const method_6114 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 854 obf: f.ehi.a
const method_6115 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 854 obf: f.ehi.t
// 854 obf: f.ehi
export const vec3: {
    // 854 obf: f.create
    create: typeof method_6096;
    // 854 obf: f._internal_eih
    _internal_eih: typeof method_6097;
    // 854 obf: f._eii
    identity: typeof method_6098;
    // 854 obf: f.set
    set: typeof method_6099;
    // 854 obf: f.add
    add: typeof method_6100;
    // 854 obf: f._eij
    subtract: typeof method_6101;
    // 854 obf: f._eil
    multiply: typeof method_6102;
    // 854 obf: f._eim
    negate: typeof method_6103;
    // 854 obf: f.scale
    scale: typeof method_6104;
    // 854 obf: f.normalize
    normalize: typeof method_6105;
    // 854 obf: f._eip
    cross: typeof method_6106;
    // 854 obf: f.length
    length: typeof method_6107;
    // 854 obf: f._eiq
    squaredLength: typeof method_6108;
    // 854 obf: f._eir
    dot: typeof method_6109;
    // 854 obf: f._eis
    field_7325: typeof method_6110;
    // 854 obf: f._eiu
    lerp: typeof method_6111;
    // 854 obf: f._eiw
    distance: typeof method_6112;
    // 854 obf: f._eiy
    field_7326: typeof method_6113;
    // 854 obf: f._internal_eja
    str: typeof method_6114;
    // 854 obf: f._ejb
    field_7327: typeof method_6115;
} = {
    // 854 obf: f.ehi.create
    create: method_6096,
    // 854 obf: f.ehi._internal_eih
    _internal_eih: method_6097,
    // 854 obf: f.ehi._eii
    identity: method_6098,
    // 854 obf: f.ehi.set
    set: method_6099,
    // 854 obf: f.ehi.add
    add: method_6100,
    // 854 obf: f.ehi._eij
    subtract: method_6101,
    // 854 obf: f.ehi._eil
    multiply: method_6102,
    // 854 obf: f.ehi._eim
    negate: method_6103,
    // 854 obf: f.ehi.scale
    scale: method_6104,
    // 854 obf: f.ehi.normalize
    normalize: method_6105,
    // 854 obf: f.ehi._eip
    cross: method_6106,
    // 854 obf: f.ehi.length
    length: method_6107,
    // 854 obf: f.ehi._eiq
    squaredLength: method_6108,
    // 854 obf: f.ehi._eir
    dot: method_6109,
    // 854 obf: f.ehi._eis
    field_7325: method_6110,
    // 854 obf: f.ehi._eiu
    lerp: method_6111,
    // 854 obf: f.ehi._eiw
    distance: method_6112,
    // 854 obf: f.ehi._eiy
    field_7326: method_6113,
    // 854 obf: f.ehi._internal_eja
    str: method_6114,
    // 854 obf: f.ehi._ejb
    field_7327: method_6115
};
