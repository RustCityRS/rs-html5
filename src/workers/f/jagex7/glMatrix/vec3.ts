import { mat4_ } from './mat4';

// 789 mapped synthetic type
type NumericArray = Float32Array | number[];

// 789 obf: f.fqv.n
const method_6880 = (arg0?: NumericArray) => {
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

// 789 obf: f.fqv.r
const method_6881 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 789 obf: f.fqv.q
const method_6882 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 789 obf: f.fqv.p
const method_6883 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 789 obf: f.fqv.s
const method_6884 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.o
const method_6885 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.m
const method_6886 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.l
const method_6887 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 789 obf: f.fqv.v
const method_6888 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.u
const method_6889 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 789 obf: f.fqv.k
const method_6890 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.d
const method_6891 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 789 obf: f.fqv.j
const method_6892 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 789 obf: f.fqv.i
const method_6893 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 789 obf: f.fqv.h
const method_6894 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.g
const method_6895 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 789 obf: f.fqv.e
const method_6896 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 789 obf: f.fqv.c
const method_6897 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 789 obf: f.fqv.b
const method_6898 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 789 obf: f.fqv.a
const method_6899 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 789 obf: f.fqv.t
// 789 obf: f.fqv
export const vec3: {
    // 789 obf: f.create
    create: typeof method_6880;
    // 789 obf: f._eih
    field_8304: typeof method_6881;
    // 789 obf: f._eii
    identity: typeof method_6882;
    // 789 obf: f.set
    set: typeof method_6883;
    // 789 obf: f.add
    add: typeof method_6884;
    // 789 obf: f._eij
    subtract: typeof method_6885;
    // 789 obf: f._eil
    multiply: typeof method_6886;
    // 789 obf: f._eim
    negate: typeof method_6887;
    // 789 obf: f.scale
    scale: typeof method_6888;
    // 789 obf: f.normalize
    normalize: typeof method_6889;
    // 789 obf: f._eip
    cross: typeof method_6890;
    // 789 obf: f.length
    length: typeof method_6891;
    // 789 obf: f._eiq
    squaredLength: typeof method_6892;
    // 789 obf: f._eir
    dot: typeof method_6893;
    // 789 obf: f._eis
    field_8305: typeof method_6894;
    // 789 obf: f._eiu
    lerp: typeof method_6895;
    // 789 obf: f._eiw
    distance: typeof method_6896;
    // 789 obf: f._eiy
    field_8306: typeof method_6897;
    // 789 obf: f._eja
    str: typeof method_6898;
    // 789 obf: f._ejb
    field_8307: typeof method_6899;
} = {
    // 789 obf: f.fqv.create
    create: method_6880,
    // 789 obf: f.fqv._eih
    field_8304: method_6881,
    // 789 obf: f.fqv._eii
    identity: method_6882,
    // 789 obf: f.fqv.set
    set: method_6883,
    // 789 obf: f.fqv.add
    add: method_6884,
    // 789 obf: f.fqv._eij
    subtract: method_6885,
    // 789 obf: f.fqv._eil
    multiply: method_6886,
    // 789 obf: f.fqv._eim
    negate: method_6887,
    // 789 obf: f.fqv.scale
    scale: method_6888,
    // 789 obf: f.fqv.normalize
    normalize: method_6889,
    // 789 obf: f.fqv._eip
    cross: method_6890,
    // 789 obf: f.fqv.length
    length: method_6891,
    // 789 obf: f.fqv._eiq
    squaredLength: method_6892,
    // 789 obf: f.fqv._eir
    dot: method_6893,
    // 789 obf: f.fqv._eis
    field_8305: method_6894,
    // 789 obf: f.fqv._eiu
    lerp: method_6895,
    // 789 obf: f.fqv._eiw
    distance: method_6896,
    // 789 obf: f.fqv._eiy
    field_8306: method_6897,
    // 789 obf: f.fqv._eja
    str: method_6898,
    // 789 obf: f.fqv._ejb
    field_8307: method_6899
};
