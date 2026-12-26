import { mat4_ } from './mat4';

// 858 mapped synthetic type
type NumericArray = Float32Array | number[];

// 858 obf: g.fqv.n
const method_5836 = (arg0?: NumericArray) => {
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

// 858 obf: g.fqv.r
const method_5837 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 858 obf: g.fqv.q
const method_5838 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 858 obf: g.fqv.p
const method_5839 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 858 obf: g.fqv.s
const method_5840 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.o
const method_5841 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.m
const method_5842 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.l
const method_5843 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 858 obf: g.fqv.v
const method_5844 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.u
const method_5845 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 858 obf: g.fqv.k
const method_5846 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.d
const method_5847 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 858 obf: g.fqv.j
const method_5848 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 858 obf: g.fqv.i
const method_5849 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 858 obf: g.fqv.h
const method_5850 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.g
const method_5851 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 858 obf: g.fqv.e
const method_5852 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 858 obf: g.fqv.c
const method_5853 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 858 obf: g.fqv.b
const method_5854 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 858 obf: g.fqv.a
const method_5855 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 858 obf: g.fqv.t
// 858 obf: g.fqv
export const vec3: {
    // 858 obf: g.create
    create: typeof method_5836;
    // 858 obf: g._eih
    field_6787: typeof method_5837;
    // 858 obf: g._eii
    identity: typeof method_5838;
    // 858 obf: g.set
    set: typeof method_5839;
    // 858 obf: g.add
    add: typeof method_5840;
    // 858 obf: g._eij
    subtract: typeof method_5841;
    // 858 obf: g._eil
    multiply: typeof method_5842;
    // 858 obf: g._eim
    negate: typeof method_5843;
    // 858 obf: g.scale
    scale: typeof method_5844;
    // 858 obf: g.normalize
    normalize: typeof method_5845;
    // 858 obf: g._eip
    cross: typeof method_5846;
    // 858 obf: g.length
    length: typeof method_5847;
    // 858 obf: g._eiq
    squaredLength: typeof method_5848;
    // 858 obf: g._eir
    dot: typeof method_5849;
    // 858 obf: g._eis
    field_6788: typeof method_5850;
    // 858 obf: g._eiu
    lerp: typeof method_5851;
    // 858 obf: g._eiw
    distance: typeof method_5852;
    // 858 obf: g._eiy
    field_6789: typeof method_5853;
    // 858 obf: g._eja
    str: typeof method_5854;
    // 858 obf: g._ejb
    field_6790: typeof method_5855;
} = {
    // 858 obf: g.fqv.create
    create: method_5836,
    // 858 obf: g.fqv._eih
    field_6787: method_5837,
    // 858 obf: g.fqv._eii
    identity: method_5838,
    // 858 obf: g.fqv.set
    set: method_5839,
    // 858 obf: g.fqv.add
    add: method_5840,
    // 858 obf: g.fqv._eij
    subtract: method_5841,
    // 858 obf: g.fqv._eil
    multiply: method_5842,
    // 858 obf: g.fqv._eim
    negate: method_5843,
    // 858 obf: g.fqv.scale
    scale: method_5844,
    // 858 obf: g.fqv.normalize
    normalize: method_5845,
    // 858 obf: g.fqv._eip
    cross: method_5846,
    // 858 obf: g.fqv.length
    length: method_5847,
    // 858 obf: g.fqv._eiq
    squaredLength: method_5848,
    // 858 obf: g.fqv._eir
    dot: method_5849,
    // 858 obf: g.fqv._eis
    field_6788: method_5850,
    // 858 obf: g.fqv._eiu
    lerp: method_5851,
    // 858 obf: g.fqv._eiw
    distance: method_5852,
    // 858 obf: g.fqv._eiy
    field_6789: method_5853,
    // 858 obf: g.fqv._eja
    str: method_5854,
    // 858 obf: g.fqv._ejb
    field_6790: method_5855
};
