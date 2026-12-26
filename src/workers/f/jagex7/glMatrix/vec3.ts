import { mat4_ } from './mat4';

// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// 855 obf: f.ehi.n
const method_6101 = (arg0?: NumericArray) => {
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

// 855 obf: f.ehi.r
const method_6102 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 855 obf: f.ehi.q
const method_6103 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 855 obf: f.ehi.p
const method_6104 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 855 obf: f.ehi.s
const method_6105 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.o
const method_6106 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.m
const method_6107 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.l
const method_6108 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 855 obf: f.ehi.v
const method_6109 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.u
const method_6110 = <T extends NumericArray, U extends NumericArray = T>(arg0: T, arg1?: T | U) => {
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

// 855 obf: f.ehi.k
const method_6111 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.d
const method_6112 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 855 obf: f.ehi.j
const method_6113 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 855 obf: f.ehi.i
const method_6114 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 855 obf: f.ehi.h
const method_6115 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.g
const method_6116 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 855 obf: f.ehi.e
const method_6117 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 855 obf: f.ehi.c
const method_6118 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 855 obf: f.ehi.b
const method_6119 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 855 obf: f.ehi.a
const method_6120 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: f.ehi.t
// 855 obf: f.ehi
export const vec3: {
    // 855 obf: f.create
    create: typeof method_6101;
    // 855 obf: f._eih
    field_7315: typeof method_6102;
    // 855 obf: f._eii
    identity: typeof method_6103;
    // 855 obf: f.set
    set: typeof method_6104;
    // 855 obf: f.add
    add: typeof method_6105;
    // 855 obf: f._eij
    subtract: typeof method_6106;
    // 855 obf: f._eil
    multiply: typeof method_6107;
    // 855 obf: f._eim
    negate: typeof method_6108;
    // 855 obf: f.scale
    scale: typeof method_6109;
    // 855 obf: f.normalize
    normalize: typeof method_6110;
    // 855 obf: f._eip
    cross: typeof method_6111;
    // 855 obf: f.length
    length: typeof method_6112;
    // 855 obf: f._eiq
    squaredLength: typeof method_6113;
    // 855 obf: f._eir
    dot: typeof method_6114;
    // 855 obf: f._eis
    field_7316: typeof method_6115;
    // 855 obf: f._eiu
    lerp: typeof method_6116;
    // 855 obf: f._eiw
    distance: typeof method_6117;
    // 855 obf: f._eiy
    field_7317: typeof method_6118;
    // 855 obf: f._eja
    str: typeof method_6119;
    // 855 obf: f._ejb
    field_7318: typeof method_6120;
} = {
    // 855 obf: f.ehi.create
    create: method_6101,
    // 855 obf: f.ehi._eih
    field_7315: method_6102,
    // 855 obf: f.ehi._eii
    identity: method_6103,
    // 855 obf: f.ehi.set
    set: method_6104,
    // 855 obf: f.ehi.add
    add: method_6105,
    // 855 obf: f.ehi._eij
    subtract: method_6106,
    // 855 obf: f.ehi._eil
    multiply: method_6107,
    // 855 obf: f.ehi._eim
    negate: method_6108,
    // 855 obf: f.ehi.scale
    scale: method_6109,
    // 855 obf: f.ehi.normalize
    normalize: method_6110,
    // 855 obf: f.ehi._eip
    cross: method_6111,
    // 855 obf: f.ehi.length
    length: method_6112,
    // 855 obf: f.ehi._eiq
    squaredLength: method_6113,
    // 855 obf: f.ehi._eir
    dot: method_6114,
    // 855 obf: f.ehi._eis
    field_7316: method_6115,
    // 855 obf: f.ehi._eiu
    lerp: method_6116,
    // 855 obf: f.ehi._eiw
    distance: method_6117,
    // 855 obf: f.ehi._eiy
    field_7317: method_6118,
    // 855 obf: f.ehi._eja
    str: method_6119,
    // 855 obf: f.ehi._ejb
    field_7318: method_6120
};
