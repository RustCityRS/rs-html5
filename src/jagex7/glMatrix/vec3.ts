// 783 obf: bootstrap.qr.t
// 783 obf: bootstrap.qr
export class vec3 {
    // 783 obf: bootstrap.qr.f
    static readonly #method_4100 = function method_4118(arg0: number[]) {
        arg0[0] = 0;
        arg0[1] = 0;
        arg0[2] = 0;
        return arg0;
    };

    private constructor() {}

    // 783 obf: bootstrap.qr.create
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

    // 783 obf: bootstrap.qr._nkg
    static method_596(arg0: {
        // 783 obf: bootstrap._iuc
        method_481: () => unknown;
    }): Float32Array {
        const var1 = new Float32Array(3);
        var1[0] = arg0.method_481() as number;
        var1[1] = arg0.method_481() as number;
        var1[2] = arg0.method_481() as number;
        return var1;
    }

    // 783 obf: bootstrap.qr._ekn
    static method_590: (arg0: number[]) => number[] = vec3.#method_4100;

    // 783 obf: bootstrap.qr.set
    // 783 obf: bootstrap.qr.q
    static set<T extends unknown[] | Float32Array>(arg0: ArrayLike<unknown>, arg1: T): T {
        arg1[0] = arg0[0];
        arg1[1] = arg0[1];
        arg1[2] = arg0[2];
        return arg1;
    }

    // 783 obf: bootstrap.qr.add
    // 783 obf: bootstrap.qr.r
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

    // 783 obf: bootstrap.qr._nki
    // 783 obf: bootstrap.qr.i
    static method_597(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 783 obf: bootstrap.qr._ejd
    // 783 obf: bootstrap.qr.v
    static method_598(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 783 obf: bootstrap.qr._eja
    // 783 obf: bootstrap.qr.b
    static method_599(arg0: number[], arg1?: number[]): number[] {
        if (!arg1) {
            arg1 = arg0;
        }
        arg1[0] = -arg0[0];
        arg1[1] = -arg0[1];
        arg1[2] = -arg0[2];
        return arg1;
    }

    // 783 obf: bootstrap.qr.scale
    // 783 obf: bootstrap.qr.x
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

    // 783 obf: bootstrap.qr.normalize
    // 783 obf: bootstrap.qr.u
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

    // 783 obf: bootstrap.qr._nkj
    // 783 obf: bootstrap.qr.h
    static method_600(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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

    // 783 obf: bootstrap.qr.length
    // 783 obf: bootstrap.qr.j
    static length(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 783 obf: bootstrap.qr._nkk
    // 783 obf: bootstrap.qr.g
    static method_601(arg0: number[]): number {
        const var1 = arg0[0];
        const var2 = arg0[1];
        const var3 = arg0[2];
        return var1 * var1 + var2 * var2 + var3 * var3;
    }

    // 783 obf: bootstrap.qr._eix
    // 783 obf: bootstrap.qr.k
    static method_602(arg0: number[], arg1: number[]): number {
        return arg0[0] * arg1[0] + arg0[1] * arg1[1] + arg0[2] * arg1[2];
    }

    // 783 obf: bootstrap.qr._ipl
    // 783 obf: bootstrap.qr.d
    static method_603(arg0: number[], arg1: number[], arg2: number[]): number[] {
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

    // 783 obf: bootstrap.qr._eki
    // 783 obf: bootstrap.qr.m
    static method_604(arg0: number[], arg1: ArrayLike<number>, arg2: number, arg3?: number[]): number[] {
        if (!arg3) {
            arg3 = arg0;
        }
        arg3[0] = arg0[0] + arg2 * (arg1[0] - arg0[0]);
        arg3[1] = arg0[1] + arg2 * (arg1[1] - arg0[1]);
        arg3[2] = arg0[2] + arg2 * (arg1[2] - arg0[2]);
        return arg3;
    }

    // 783 obf: bootstrap.qr._nkm
    // 783 obf: bootstrap.qr.e
    static method_605(arg0: number[], arg1: number[]): number {
        const var1 = arg1[0] - arg0[0];
        const var2 = arg1[1] - arg0[1];
        const var3 = arg1[2] - arg0[2];
        return Math.sqrt(var1 * var1 + var2 * var2 + var3 * var3);
    }

    // 783 obf: bootstrap.qr._nko
    // 783 obf: bootstrap.qr.c
    static method_606(arg0: number[], arg1: unknown, arg2: unknown, arg3: number[], arg4: number[]): number[] | null {
        if (!arg4) {
            arg4 = arg0;
        }
        const var1 = (globalThis as typeof globalThis & { field_653: { create: () => unknown } }).field_653.create();
        const var2 = new Float32Array(4);
        var2[0] = ((arg0[0] - arg3[0]) * 2) / arg3[2] - 1;
        var2[1] = ((arg0[1] - arg3[1]) * 2) / arg3[3] - 1;
        var2[2] = 2 * arg0[2] - 1;
        var2[3] = 1;
        (
            globalThis as typeof globalThis & { field_653: { method_598: (arg0: unknown, arg1: unknown, arg2: unknown) => void } }
        ).field_653.method_598(arg2, arg1, var1);
        if (!(globalThis as typeof globalThis & { field_653: { inverse: (arg0: unknown) => unknown } }).field_653.inverse(var1)) {
            return null;
        }
        (
            globalThis as typeof globalThis & { field_653: { method_608: (arg0: unknown, arg1: Float32Array<ArrayBuffer>) => void } }
        ).field_653.method_608(var1, var2);
        if (var2[3] === 0) {
            return null;
        }
        arg4[0] = var2[0] / var2[3];
        arg4[1] = var2[1] / var2[3];
        arg4[2] = var2[2] / var2[3];
        return arg4;
    }

    // 783 obf: bootstrap.qr._ejr
    // 783 obf: bootstrap.qr.s
    static method_593(arg0: unknown[]): string {
        return '[' + arg0[0] + ', ' + arg0[1] + ', ' + arg0[2] + ']';
    }

    // 783 obf: bootstrap.qr._nkp
    // 783 obf: bootstrap.qr.a
    static method_607(arg0: number[], arg1: number[], arg2?: number[]): number[] {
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
