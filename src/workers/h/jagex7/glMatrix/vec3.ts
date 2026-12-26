import { mat4_ } from './mat4';

// 855 mapped synthetic type
type NumericArray = Float32Array | number[];

// 855 obf: h.fqv.n
const method_7022 = (arg0?: NumericArray) => {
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

// 855 obf: h.fqv.r
const method_7023 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 855 obf: h.fqv.q
const method_7024 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 855 obf: h.fqv.p
const method_7025 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 855 obf: h.fqv.s
const method_7026 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.o
const method_7027 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.m
const method_7028 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.l
const method_7029 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 855 obf: h.fqv.v
const method_7030 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.u
const method_7031 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 855 obf: h.fqv.k
const method_7032 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.d
const method_7033 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 855 obf: h.fqv.j
const method_7034 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 855 obf: h.fqv.i
const method_7035 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 855 obf: h.fqv.h
const method_7036 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.g
const method_7037 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 855 obf: h.fqv.e
const method_7038 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 855 obf: h.fqv.c
const method_7039 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 855 obf: h.fqv.b
const method_7040 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 855 obf: h.fqv.a
const method_7041 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 855 obf: h.fqv.t
// 855 obf: h.fqv
export const vec3: {
    // 855 obf: h.create
    create: typeof method_7022;
    // 855 obf: h._eih
    field_8503: typeof method_7023;
    // 855 obf: h._eii
    identity: typeof method_7024;
    // 855 obf: h.set
    set: typeof method_7025;
    // 855 obf: h.add
    add: typeof method_7026;
    // 855 obf: h._eij
    subtract: typeof method_7027;
    // 855 obf: h._eil
    multiply: typeof method_7028;
    // 855 obf: h._eim
    negate: typeof method_7029;
    // 855 obf: h.scale
    scale: typeof method_7030;
    // 855 obf: h.normalize
    normalize: typeof method_7031;
    // 855 obf: h._eip
    cross: typeof method_7032;
    // 855 obf: h.length
    length: typeof method_7033;
    // 855 obf: h._eiq
    squaredLength: typeof method_7034;
    // 855 obf: h._eir
    dot: typeof method_7035;
    // 855 obf: h._eis
    field_8504: typeof method_7036;
    // 855 obf: h._eiu
    lerp: typeof method_7037;
    // 855 obf: h._eiw
    distance: typeof method_7038;
    // 855 obf: h._eiy
    field_8505: typeof method_7039;
    // 855 obf: h._eja
    str: typeof method_7040;
    // 855 obf: h._ejb
    field_8506: typeof method_7041;
} = {
    // 855 obf: h.fqv.create
    create: method_7022,
    // 855 obf: h.fqv._eih
    field_8503: method_7023,
    // 855 obf: h.fqv._eii
    identity: method_7024,
    // 855 obf: h.fqv.set
    set: method_7025,
    // 855 obf: h.fqv.add
    add: method_7026,
    // 855 obf: h.fqv._eij
    subtract: method_7027,
    // 855 obf: h.fqv._eil
    multiply: method_7028,
    // 855 obf: h.fqv._eim
    negate: method_7029,
    // 855 obf: h.fqv.scale
    scale: method_7030,
    // 855 obf: h.fqv.normalize
    normalize: method_7031,
    // 855 obf: h.fqv._eip
    cross: method_7032,
    // 855 obf: h.fqv.length
    length: method_7033,
    // 855 obf: h.fqv._eiq
    squaredLength: method_7034,
    // 855 obf: h.fqv._eir
    dot: method_7035,
    // 855 obf: h.fqv._eis
    field_8504: method_7036,
    // 855 obf: h.fqv._eiu
    lerp: method_7037,
    // 855 obf: h.fqv._eiw
    distance: method_7038,
    // 855 obf: h.fqv._eiy
    field_8505: method_7039,
    // 855 obf: h.fqv._eja
    str: method_7040,
    // 855 obf: h.fqv._ejb
    field_8506: method_7041
};
