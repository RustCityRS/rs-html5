// 789 obf: bootstrap.btz.u
// 789 obf: bootstrap.btz
export class vec3 {
    // 789 obf: bootstrap.btz.r
    static readonly #method_4076 = function method_4094(arg0: number[]) {
        arg0[0] = 0;
        arg0[1] = 0;
        arg0[2] = 0;
        return arg0;
    };

    private constructor() {}

    // 789 obf: bootstrap.btz.create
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

    // 789 obf: bootstrap.btz._nrp
    static method_368(arg0: {
        // 789 obf: bootstrap._iwm
        method_47: () => unknown;
    }): Float32Array {
        const var1 = new Float32Array(3);
        var1[0] = arg0.method_47() as number;
        var1[1] = arg0.method_47() as number;
        var1[2] = arg0.method_47() as number;
        return var1;
    }

    // 789 obf: bootstrap.btz._emx
    static method_369: (arg0: number[]) => number[] = vec3.#method_4076;

    // 789 obf: bootstrap.btz.set
    // 789 obf: bootstrap.btz.m
    static set<T extends unknown[] | Float32Array>(arg0: ArrayLike<unknown>, arg1: T): T {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        return arg1;
    }

    // 789 obf: bootstrap.btz.add
    // 789 obf: bootstrap.btz.q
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

    // 789 obf: bootstrap.btz._nrq
    // 789 obf: bootstrap.btz.h
    static method_370(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 789 obf: bootstrap.btz._elm
    // 789 obf: bootstrap.btz.j
    static method_371(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 789 obf: bootstrap.btz._eli
    // 789 obf: bootstrap.btz.o
    static method_372(arg0: number[], arg1?: number[]): number[] {
        if (!arg1) {
            arg1 = arg0;
        }
        arg1[0] = -arg0[0];
        arg1[1] = -arg0[1];
        arg1[2] = -arg0[2];
        return arg1;
    }

    // 789 obf: bootstrap.btz.scale
    // 789 obf: bootstrap.btz.x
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

    // 789 obf: bootstrap.btz.normalize
    // 789 obf: bootstrap.btz.v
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

    // 789 obf: bootstrap.btz._nrs
    // 789 obf: bootstrap.btz.g
    static method_373(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 789 obf: bootstrap.btz.length
    // 789 obf: bootstrap.btz.b
    static length(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 789 obf: bootstrap.btz._nru
    // 789 obf: bootstrap.btz.f
    static method_374(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return var1 * var1 + var2 * var2 + var3 * var3;
    }

    // 789 obf: bootstrap.btz._eld
    // 789 obf: bootstrap.btz.s
    static method_375(arg0: number[], arg1: number[]): number {
        return arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];
    }

    // 789 obf: bootstrap.btz._iru
    // 789 obf: bootstrap.btz.n
    static method_376(arg0: number[], arg1: number[], arg2: number[]): number[] {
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

    // 789 obf: bootstrap.btz._ems
    // 789 obf: bootstrap.btz.t
    static method_377(arg0: number[], arg1: ArrayLike<number>, arg2: number, arg3?: number[]): number[] {
        if (!arg3) {
            arg3 = arg0;
        }
        arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
        arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
        arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
        return arg3;
    }

    // 789 obf: bootstrap.btz._nrv
    // 789 obf: bootstrap.btz.e
    static method_378(arg0: number[], arg1: number[]): number {
        const var1 = arg1[0] - arg0[0];
        const var2 = arg1[1] - arg0[1];
        const var3 = arg1[2] - arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 789 obf: bootstrap.btz._nrw
    // 789 obf: bootstrap.btz.d
    static method_379(arg0: number[], arg1: unknown, arg2: unknown, arg3: number[], arg4: number[]): number[] | null {
        if (!arg4) {
            arg4 = arg0;
        }
        const var1 = (globalThis as typeof globalThis & { field_557: { create: () => unknown } }).field_557.create();
        const var2 = new Float32Array(4);
        var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
        var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
        var2[2] = 2 * arg0[2] - 1;
        var2[3] = 1;
        (
            globalThis as typeof globalThis & { field_557: { method_371: (arg0: unknown, arg1: unknown, arg2: unknown) => void } }
        ).field_557.method_371(arg2, arg1, var1);
        if (!(globalThis as typeof globalThis & { field_557: { inverse: (arg0: unknown) => unknown } }).field_557.inverse(var1)) {
            return null;
        }
        (
            globalThis as typeof globalThis & { field_557: { method_382: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => void } }
        ).field_557.method_382(var1, var2);
        if (var2[3] === 0) {
            return null;
        }
        arg4[0] = var2[0] / var2[3];
        arg4[1] = var2[1] / var2[3];
        arg4[2] = var2[2] / var2[3];
        return arg4;
    }

    // 789 obf: bootstrap.btz._emc
    // 789 obf: bootstrap.btz.a
    static method_380(arg0: unknown[]): string {
        return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
    }

    // 789 obf: bootstrap.btz._nrx
    // 789 obf: bootstrap.btz.c
    static method_381(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
