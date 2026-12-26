// 854 obf: bootstrap.bua.v
// 854 obf: bootstrap.bua
export class vec3 {
    // 854 obf: bootstrap.bua.m
    static readonly #method_4027 = function method_4045(arg0: number[]) {
        arg0[0] = 0;
        arg0[1] = 0;
        arg0[2] = 0;
        return arg0;
    };

    private constructor() {}

    // 854 obf: bootstrap.bua.create
    static create(arg0?: number[]): Float32Array {
        const var1 = new Float32Array(3);
        if (arg0) {
            var1[0] = arg0[0];
            var1[1] = arg0[1];
            var1[2] = arg0[2];
        } else {
            var1[0] = var1[1] = var1[2] = 0;
        }
        return var1;
    }

    // 854 obf: bootstrap.bua._oeu
    static method_21(arg0: {
        // 854 obf: bootstrap._jfh
        method_20: () => unknown;
    }): Float32Array {
        const var1 = new Float32Array(3);
        var1[0] = arg0.method_20() as number;
        var1[1] = arg0.method_20() as number;
        var1[2] = arg0.method_20() as number;
        return var1;
    }

    // 854 obf: bootstrap.bua._elo
    static method_22: (arg0: number[]) => number[] = vec3.#method_4027;

    // 854 obf: bootstrap.bua.set
    // 854 obf: bootstrap.bua.s
    static set<T extends unknown[] | Float32Array>(arg0: ArrayLike<unknown>, arg1: T): T {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        return arg1;
    }

    // 854 obf: bootstrap.bua.add
    // 854 obf: bootstrap.bua.t
    static add(arg0: unknown[], arg1: unknown[], arg2?: unknown[]): unknown[] {
        if (!arg2 || arg0 === arg2) {
            (arg0[0] as number) += arg1[0] as number;
            (arg0[1] as number) += arg1[1] as number;
            (arg0[2] as number) += arg1[2] as number;
            return arg0;
        }
        arg2[0] = (arg0[0] as number) + (arg1[0] as number);
        arg2[1] = (arg0[1] as number) + (arg1[1] as number);
        arg2[2] = (arg0[2] as number) + (arg1[2] as number);
        return arg2;
    }

    // 854 obf: bootstrap.bua._oev
    // 854 obf: bootstrap.bua.n
    static method_23(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua._elz
    // 854 obf: bootstrap.bua.c
    static method_24(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua._elx
    // 854 obf: bootstrap.bua.g
    static method_25(arg0: number[], arg1?: number[]): number[] {
        if (!arg1) {
            arg1 = arg0;
        }
        arg1[0] = -arg0[0];
        arg1[1] = -arg0[1];
        arg1[2] = -arg0[2];
        return arg1;
    }

    // 854 obf: bootstrap.bua.scale
    // 854 obf: bootstrap.bua.y
    static scale(arg0: number[], arg1: number, arg2?: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua.normalize
    // 854 obf: bootstrap.bua.x
    static normalize(arg0: number[], arg1?: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua._oex
    // 854 obf: bootstrap.bua.k
    static method_26(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua.length
    // 854 obf: bootstrap.bua.d
    static length(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 854 obf: bootstrap.bua._oey
    // 854 obf: bootstrap.bua.j
    static method_27(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return var1 * var1 + var2 * var2 + var3 * var3;
    }

    // 854 obf: bootstrap.bua._elt
    // 854 obf: bootstrap.bua.h
    static method_28(arg0: number[], arg1: number[]): number {
        return arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];
    }

    // 854 obf: bootstrap.bua._jam
    // 854 obf: bootstrap.bua.r
    static method_29(arg0: number[], arg1: number[], arg2: number[]): number[] {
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
    }

    // 854 obf: bootstrap.bua._enm
    // 854 obf: bootstrap.bua.a
    static method_30(arg0: number[], arg1: ArrayLike<number>, arg2: number, arg3?: number[]): number[] {
        if (!arg3) {
            arg3 = arg0;
        }
        arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
        arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
        arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
        return arg3;
    }

    // 854 obf: bootstrap.bua._oez
    // 854 obf: bootstrap.bua.i
    static method_31(arg0: number[], arg1: number[]): number {
        const var1 = arg1[0] - arg0[0];
        const var2 = arg1[1] - arg0[1];
        const var3 = arg1[2] - arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 854 obf: bootstrap.bua._ofa
    // 854 obf: bootstrap.bua.e
    static method_32(arg0: number[], arg1: unknown, arg2: unknown, arg3: number[], arg4: number[]): number[] | null {
        if (!arg4) {
            arg4 = arg0;
        }
        const var1 = (globalThis as typeof globalThis & { field_41: { create: () => unknown } }).field_41.create();
        const var2 = new Float32Array(4);
        var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
        var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
        var2[2] = 2 * arg0[2] - 1;
        var2[3] = 1;
        (
            globalThis as typeof globalThis & { field_41: { method_24: (arg0: unknown, arg1: unknown, arg2: unknown) => void } }
        ).field_41.method_24(arg2, arg1, var1);
        if (!(globalThis as typeof globalThis & { field_41: { inverse: (arg0: unknown) => unknown } }).field_41.inverse(var1)) {
            return null;
        }
        (
            globalThis as typeof globalThis & { field_41: { method_35: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => void } }
        ).field_41.method_35(var1, var2);
        if (var2[3] === 0) {
            return null;
        }
        arg4[0] = var2[0] / var2[3];
        arg4[1] = var2[1] / var2[3];
        arg4[2] = var2[2] / var2[3];
        return arg4;
    }

    // 854 obf: bootstrap.bua._ems
    // 854 obf: bootstrap.bua.u
    static method_33(arg0: unknown[]): string {
        return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
    }

    // 854 obf: bootstrap.bua._ofc
    // 854 obf: bootstrap.bua.b
    static method_34(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
    }
}
