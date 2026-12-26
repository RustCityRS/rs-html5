// 822 obf: bootstrap.vi.r
// 822 obf: bootstrap.vi
export class vec3 {
    // 822 obf: bootstrap.vi.x
    static readonly #method_4082 = function method_4100(arg0: number[]) {
        arg0[0] = 0;
        arg0[1] = 0;
        arg0[2] = 0;
        return arg0;
    };

    private constructor() {}

    // 822 obf: bootstrap.vi.create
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

    // 822 obf: bootstrap.vi._nzj
    static method_224(arg0: {
        // 822 obf: bootstrap._jbt
        method_130: () => unknown;
    }): Float32Array {
        const var1 = new Float32Array(3);
        var1[0] = arg0.method_130() as number;
        var1[1] = arg0.method_130() as number;
        var1[2] = arg0.method_130() as number;
        return var1;
    }

    // 822 obf: bootstrap.vi._enu
    static method_225: (arg0: number[]) => number[] = vec3.#method_4082;

    // 822 obf: bootstrap.vi.set
    // 822 obf: bootstrap.vi.n
    static set<T extends unknown[] | Float32Array>(arg0: ArrayLike<unknown>, arg1: T): T {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        return arg1;
    }

    // 822 obf: bootstrap.vi.add
    // 822 obf: bootstrap.vi.o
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

    // 822 obf: bootstrap.vi._nzk
    // 822 obf: bootstrap.vi.j
    static method_226(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 822 obf: bootstrap.vi._eoh
    // 822 obf: bootstrap.vi.q
    static method_227(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 822 obf: bootstrap.vi._eoc
    // 822 obf: bootstrap.vi.s
    static method_228(arg0: number[], arg1?: number[]): number[] {
        if (!arg1) {
            arg1 = arg0;
        }
        arg1[0] = -arg0[0];
        arg1[1] = -arg0[1];
        arg1[2] = -arg0[2];
        return arg1;
    }

    // 822 obf: bootstrap.vi.scale
    // 822 obf: bootstrap.vi.y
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

    // 822 obf: bootstrap.vi.normalize
    // 822 obf: bootstrap.vi.t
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

    // 822 obf: bootstrap.vi._nzl
    // 822 obf: bootstrap.vi.g
    static method_229(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 822 obf: bootstrap.vi.length
    // 822 obf: bootstrap.vi.d
    static length(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 822 obf: bootstrap.vi._nzm
    // 822 obf: bootstrap.vi.e
    static method_230(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return var1 * var1 + var2 * var2 + var3 * var3;
    }

    // 822 obf: bootstrap.vi._enz
    // 822 obf: bootstrap.vi.v
    static method_231(arg0: number[], arg1: number[]): number {
        return arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];
    }

    // 822 obf: bootstrap.vi._iwu
    // 822 obf: bootstrap.vi.i
    static method_232(arg0: number[], arg1: number[], arg2: number[]): number[] {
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

    // 822 obf: bootstrap.vi._epm
    // 822 obf: bootstrap.vi.u
    static method_233(arg0: number[], arg1: ArrayLike<number>, arg2: number, arg3?: number[]): number[] {
        if (!arg3) {
            arg3 = arg0;
        }
        arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
        arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
        arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
        return arg3;
    }

    // 822 obf: bootstrap.vi._nzo
    // 822 obf: bootstrap.vi.c
    static method_234(arg0: number[], arg1: number[]): number {
        const var1 = arg1[0] - arg0[0];
        const var2 = arg1[1] - arg0[1];
        const var3 = arg1[2] - arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 822 obf: bootstrap.vi._nzp
    // 822 obf: bootstrap.vi.b
    static method_235(arg0: number[], arg1: unknown, arg2: unknown, arg3: number[], arg4: number[]): number[] | null {
        if (!arg4) {
            arg4 = arg0;
        }
        const var1 = (globalThis as typeof globalThis & { field_406: { create: () => unknown } }).field_406.create();
        const var2 = new Float32Array(4);
        var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
        var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
        var2[2] = 2 * arg0[2] - 1;
        var2[3] = 1;
        (
            globalThis as typeof globalThis & { field_406: { method_227: (arg0: unknown, arg1: unknown, arg2: unknown) => void } }
        ).field_406.method_227(arg2, arg1, var1);
        if (!(globalThis as typeof globalThis & { field_406: { inverse: (arg0: unknown) => unknown } }).field_406.inverse(var1)) {
            return null;
        }
        (
            globalThis as typeof globalThis & { field_406: { method_238: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => void } }
        ).field_406.method_238(var1, var2);
        if (var2[3] === 0) {
            return null;
        }
        arg4[0] = var2[0] / var2[3];
        arg4[1] = var2[1] / var2[3];
        arg4[2] = var2[2] / var2[3];
        return arg4;
    }

    // 822 obf: bootstrap.vi._eox
    // 822 obf: bootstrap.vi.h
    static method_236(arg0: unknown[]): string {
        return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
    }

    // 822 obf: bootstrap.vi._nzr
    // 822 obf: bootstrap.vi.a
    static method_237(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
