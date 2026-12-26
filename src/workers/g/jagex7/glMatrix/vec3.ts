import { mat4_ } from './mat4';

// 783 mapped synthetic type
type NumericArray = Float32Array | number[];

// 783 obf: g.fqv.n
const method_6796 = (arg0?: NumericArray) => {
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

// 783 obf: g.fqv.r
const method_6797 = (arg0: { gFloat(): number }) => {
    const var1 = new Float32Array(3);
    var1[0] = arg0.gFloat();
    var1[1] = arg0.gFloat();
    var1[2] = arg0.gFloat();
    return var1;
};

// 783 obf: g.fqv.q
const method_6798 = (arg0: NumericArray) => {
    arg0[0] = 0;
    arg0[1] = 0;
    arg0[2] = 0;
    return arg0;
};

// 783 obf: g.fqv.p
const method_6799 = (arg0: NumericArray, arg1: NumericArray) => {
    arg1[0] = arg0[0];
    arg1[1] = arg0[1];
    arg1[2] = arg0[2];
    return arg1;
};

// 783 obf: g.fqv.s
const method_6800 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.o
const method_6801 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.m
const method_6802 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.l
const method_6803 = (arg0: NumericArray, arg1?: NumericArray) => {
    if (!arg1) {
        arg1 = arg0;
    }
    arg1[0] = -arg0[0];
    arg1[1] = -arg0[1];
    arg1[2] = -arg0[2];
    return arg1;
};

// 783 obf: g.fqv.v
const method_6804 = (arg0: NumericArray, arg1: number, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.u
const method_6805 = (arg0: NumericArray, arg1?: NumericArray) => {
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

// 783 obf: g.fqv.k
const method_6806 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.d
const method_6807 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 783 obf: g.fqv.j
const method_6808 = (arg0: NumericArray) => {
    const var1 = arg0[0];
    const var2 = arg0[1];
    const var3 = arg0[2];
    return var1 * var1 + var2 * var2 + var3 * var3;
};

// 783 obf: g.fqv.i
const method_6809 = (arg0: NumericArray, arg1: NumericArray) => arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];

// 783 obf: g.fqv.h
const method_6810 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.g
const method_6811 = (arg0: NumericArray, arg1: NumericArray, arg2: number, arg3?: NumericArray) => {
    if (!arg3) {
        arg3 = arg0;
    }
    arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
    arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
    arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
    return arg3;
};

// 783 obf: g.fqv.e
const method_6812 = (arg0: NumericArray, arg1: NumericArray) => {
    const var1 = arg1[0] - arg0[0];
    const var2 = arg1[1] - arg0[1];
    const var3 = arg1[2] - arg0[2];
    return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
};

// 783 obf: g.fqv.c
const method_6813 = (arg0: NumericArray, arg1: NumericArray, arg2: NumericArray, arg3: NumericArray, arg4?: NumericArray) => {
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

// 783 obf: g.fqv.b
const method_6814 = (arg0: NumericArray) => {
    return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
};

// 783 obf: g.fqv.a
const method_6815 = (arg0: NumericArray, arg1: NumericArray, arg2?: NumericArray) => {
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

// 783 obf: g.fqv.t
// 783 obf: g.fqv
export const vec3: {
    // 783 obf: g.create
    create: typeof method_6796;
    // 783 obf: g._eih
    field_8195: typeof method_6797;
    // 783 obf: g._eii
    identity: typeof method_6798;
    // 783 obf: g.set
    set: typeof method_6799;
    // 783 obf: g.add
    add: typeof method_6800;
    // 783 obf: g._eij
    subtract: typeof method_6801;
    // 783 obf: g._eil
    multiply: typeof method_6802;
    // 783 obf: g._eim
    negate: typeof method_6803;
    // 783 obf: g.scale
    scale: typeof method_6804;
    // 783 obf: g.normalize
    normalize: typeof method_6805;
    // 783 obf: g._eip
    cross: typeof method_6806;
    // 783 obf: g.length
    length: typeof method_6807;
    // 783 obf: g._eiq
    squaredLength: typeof method_6808;
    // 783 obf: g._eir
    dot: typeof method_6809;
    // 783 obf: g._eis
    field_8196: typeof method_6810;
    // 783 obf: g._eiu
    lerp: typeof method_6811;
    // 783 obf: g._eiw
    distance: typeof method_6812;
    // 783 obf: g._eiy
    field_8197: typeof method_6813;
    // 783 obf: g._eja
    str: typeof method_6814;
    // 783 obf: g._ejb
    field_8198: typeof method_6815;
} = {
    // 783 obf: g.fqv.create
    create: method_6796,
    // 783 obf: g.fqv._eih
    field_8195: method_6797,
    // 783 obf: g.fqv._eii
    identity: method_6798,
    // 783 obf: g.fqv.set
    set: method_6799,
    // 783 obf: g.fqv.add
    add: method_6800,
    // 783 obf: g.fqv._eij
    subtract: method_6801,
    // 783 obf: g.fqv._eil
    multiply: method_6802,
    // 783 obf: g.fqv._eim
    negate: method_6803,
    // 783 obf: g.fqv.scale
    scale: method_6804,
    // 783 obf: g.fqv.normalize
    normalize: method_6805,
    // 783 obf: g.fqv._eip
    cross: method_6806,
    // 783 obf: g.fqv.length
    length: method_6807,
    // 783 obf: g.fqv._eiq
    squaredLength: method_6808,
    // 783 obf: g.fqv._eir
    dot: method_6809,
    // 783 obf: g.fqv._eis
    field_8196: method_6810,
    // 783 obf: g.fqv._eiu
    lerp: method_6811,
    // 783 obf: g.fqv._eiw
    distance: method_6812,
    // 783 obf: g.fqv._eiy
    field_8197: method_6813,
    // 783 obf: g.fqv._eja
    str: method_6814,
    // 783 obf: g.fqv._ejb
    field_8198: method_6815
};
