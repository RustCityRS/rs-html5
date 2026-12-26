// 831 obf: bootstrap.bdc.o
// 831 obf: bootstrap.bdc
export class vec3 {
    // 831 obf: bootstrap.bdc.n
    static readonly #method_4144 = function method_4162(arg0: number[]) {
        arg0[0] = 0;
        arg0[1] = 0;
        arg0[2] = 0;
        return arg0;
    };

    // 831 obf: bootstrap.bdc.d
    static readonly #method_4153 = function method_4163(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    };

    private constructor() {}

    // 831 obf: bootstrap.bdc.create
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

    // 831 obf: bootstrap.bdc._ofi
    static method_183(arg0: {
        // 831 obf: bootstrap._jhl
        method_182: () => unknown;
    }): Float32Array {
        const var1 = new Float32Array(3);
        var1[0] = arg0.method_182() as number;
        var1[1] = arg0.method_182() as number;
        var1[2] = arg0.method_182() as number;
        return var1;
    }

    // 831 obf: bootstrap.bdc._eoe
    static method_168: (arg0: number[]) => number[] = vec3.#method_4144;

    // 831 obf: bootstrap.bdc.set
    // 831 obf: bootstrap.bdc.i
    static set<T extends unknown[] | Float32Array>(arg0: ArrayLike<unknown>, arg1: T): T {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        return arg1;
    }

    // 831 obf: bootstrap.bdc.add
    // 831 obf: bootstrap.bdc.k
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

    // 831 obf: bootstrap.bdc._ofj
    // 831 obf: bootstrap.bdc.b
    static method_184(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 831 obf: bootstrap.bdc._eoq
    // 831 obf: bootstrap.bdc.e
    static method_185(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 831 obf: bootstrap.bdc._eon
    // 831 obf: bootstrap.bdc.g
    static method_186(arg0: number[], arg1?: number[]): number[] {
        if (!arg1) {
            arg1 = arg0;
        }
        arg1[0] = -arg0[0];
        arg1[1] = -arg0[1];
        arg1[2] = -arg0[2];
        return arg1;
    }

    // 831 obf: bootstrap.bdc.scale
    // 831 obf: bootstrap.bdc.v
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

    // 831 obf: bootstrap.bdc.normalize
    // 831 obf: bootstrap.bdc.q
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

    // 831 obf: bootstrap.bdc._ofk
    // 831 obf: bootstrap.bdc.y
    static method_187(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 831 obf: bootstrap.bdc.length
    static length: (arg0: number[]) => number = vec3.#method_4153;

    // 831 obf: bootstrap.bdc._ofl
    // 831 obf: bootstrap.bdc.x
    static method_188(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return var1 * var1 + var2 * var2 + var3 * var3;
    }

    // 831 obf: bootstrap.bdc._eoj
    // 831 obf: bootstrap.bdc.j
    static method_189(arg0: number[], arg1: number[]): number {
        return arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];
    }

    // 831 obf: bootstrap.bdc._jct
    // 831 obf: bootstrap.bdc.a
    static method_190(arg0: number[], arg1: number[], arg2: number[]): number[] {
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

    // 831 obf: bootstrap.bdc._epy
    // 831 obf: bootstrap.bdc.m
    static method_191(arg0: number[], arg1: ArrayLike<number>, arg2: number, arg3?: number[]): number[] {
        if (!arg3) {
            arg3 = arg0;
        }
        arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
        arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
        arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
        return arg3;
    }

    // 831 obf: bootstrap.bdc._ofm
    // 831 obf: bootstrap.bdc.u
    static method_192(arg0: number[], arg1: number[]): number {
        const var1 = arg1[0] - arg0[0];
        const var2 = arg1[1] - arg0[1];
        const var3 = arg1[2] - arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 831 obf: bootstrap.bdc._ofo
    // 831 obf: bootstrap.bdc.s
    static method_193(arg0: number[], arg1: unknown, arg2: unknown, arg3: number[], arg4: number[]): number[] | null {
        if (!arg4) {
            arg4 = arg0;
        }
        const var1 = (globalThis as typeof globalThis & { field_876: { create: () => unknown } }).field_876.create();
        const var2 = new Float32Array(4);
        var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
        var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
        var2[2] = 2 * arg0[2] - 1;
        var2[3] = 1;
        (
            globalThis as typeof globalThis & { field_876: { method_185: (arg0: unknown, arg1: unknown, arg2: unknown) => void } }
        ).field_876.method_185(arg2, arg1, var1);
        if (!(globalThis as typeof globalThis & { field_876: { inverse: (arg0: unknown) => unknown } }).field_876.inverse(var1)) {
            return null;
        }
        (
            globalThis as typeof globalThis & { field_876: { method_195: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => void } }
        ).field_876.method_195(var1, var2);
        if (var2[3] === 0) {
            return null;
        }
        arg4[0] = var2[0] / var2[3];
        arg4[1] = var2[1] / var2[3];
        arg4[2] = var2[2] / var2[3];
        return arg4;
    }

    // 831 obf: bootstrap.bdc._epg
    // 831 obf: bootstrap.bdc.t
    static method_170(arg0: unknown[]): string {
        return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
    }

    // 831 obf: bootstrap.bdc._ofq
    // 831 obf: bootstrap.bdc.r
    static method_194(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
