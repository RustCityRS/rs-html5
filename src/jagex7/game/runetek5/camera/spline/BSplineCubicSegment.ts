import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';

// 831 obf: bootstrap.bqe
export interface BSplineCubicSegment {
    // 831 obf: bootstrap.bqe.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.bqe.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.bqe._orb
    method_2757: () => Float32Array[];

    // 831 obf: bootstrap.bqe._myv
    method_2758: (arg0: unknown, arg1: unknown) => unknown;

    // 831 obf: bootstrap.bqe.getWorldPosition
    getWorldPosition: (arg0: number, arg1: Float64Array) => void;

    // 831 obf: bootstrap.bqe._myi
    method_2759: () => number;

    // 831 obf: bootstrap.bqe._orc
    method_2760: (arg0: number) => number;

    // 831 obf: bootstrap.bqe._ord
    method_2761: (arg0: number) => number;
}

// 831 obf: bootstrap.bqe.c
const field_6034 = new Float64Array(3);
// 831 obf: bootstrap.bqe.b
const field_6035 = new Float64Array(3);

// 831 obf: bootstrap.bqe.a
// 831 obf: bootstrap.bqe
export const BSplineCubicSegment = (arg0?: {
    // 831 obf: bootstrap._mnc
    field_3319: number[][];
    // 831 obf: bootstrap._kl
    field_1991: unknown;
}) => {
    let method_7880: () => void;
    let method_7881: () => void;

    const var3 = new Array<Float32Array>(4);
    let var4: number[] | null = null;
    let var5 = -1;
    let var6: BSplineQuadraticSegment | null = null;
    const method_7879 = (): void => {
        var5 = -1;
        var4 = null;
        var6 = null;
    };

    const var8: BSplineCubicSegment = {
        // 831 obf: bootstrap.bqe.setControlPoint
        setControlPoint(arg0: number, arg1: unknown): void {
            vec3.set(arg1 as unknown[], var3[arg0]);
            method_7879();
        },

        // 831 obf: bootstrap.bqe.getControlPoint
        getControlPoint(arg0: number, arg1: unknown): void {
            (vec3.set as ((arg0: Float32Array<ArrayBufferLike>, arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(var3[arg0], arg1);
        },

        // 831 obf: bootstrap.bqe._orb
        method_2757() {
            return var3;
        },

        // 831 obf: bootstrap.bqe._myv
        method_2758(arg0: unknown, arg1: unknown) {
            if (var6 === null) {
                method_7881();
            }
            return (var6!.getWorldPosition as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
        },

        // 831 obf: bootstrap.bqe.getWorldPosition
        getWorldPosition(arg0: number, arg1: Float64Array): void {
            const var1 = arg0 * arg0;
            const var2 = arg0 * var1;
            for (let var3_2 = 0; var3_2 < 3; var3_2++) {
                const var4 = 3 * (var3[1][var3_2] - var3[0][var3_2]);
                const var5 = 3 * (var3[2][var3_2] - var3[1][var3_2]) - var4;
                const var6 = var3[3][var3_2] - var3[0][var3_2] - var4 - var5;
                arg1[var3_2] = var6 * var2 + var5 * var1 + var4 * arg0 + var3[0][var3_2];
            }
        },

        // 831 obf: bootstrap.bqe._myi
        method_2759(): number {
            if (var5 === -1) {
                method_7880();
            }
            return var5;
        },

        // 831 obf: bootstrap.bqe._orc
        method_2760(arg0: number): number {
            if (var5 === -1) {
                method_7880();
            }
            if (arg0 <= 0) {
                return 0;
            }
            if (arg0 >= 1) {
                return var5;
            }
            const var1_2 = arg0 * var4!.length;
            const var2 = Math.floor(var1_2);
            const var3 = var1_2 - var2;
            let var4_2 = 0;
            for (let var5_2 = 0; var5_2 < var2; var5_2++) {
                var4_2 += var4![var5_2];
            }
            var4_2 += var4![var2] * var3;
            return var4_2;
        },

        // 831 obf: bootstrap.bqe._ord
        method_2761(arg0: number): number {
            let var1_2: number;
            let var2: number;

            if (var5 === -1) {
                method_7880();
            }
            if (arg0 <= 0) {
                return 0;
            } else if (arg0 >= var5) {
                return 1;
            }

            let var3 = 0;
            let var4_2 = var4![0];
            for (let var5_2 = 1; var5_2 < var4!.length; var5_2++) {
                if (arg0 < var4_2) {
                    var1_2 = (arg0 - var3) / (var4_2 - var3);
                    var2 = (var5_2 - 1) / var4!.length;
                    const var6 = var5_2 / var4!.length;
                    return var2 + (var6 - var2) * var1_2;
                }
                var3 = var4_2;
                var4_2 += var4![var5_2];
            }
            var1_2 = (arg0 - var3) / (var4_2 - var3);
            var2 = (var4!.length - 1) / var4!.length;
            return var2 + (1 - var2) * var1_2;
        }
    };

    const var9 = var8.getWorldPosition;

    method_7880 = (): void => {
        const var1 = 20;
        let var2 = 0;
        var9(0, field_6034);
        for (let var3 = 1; var3 <= var1; var3++) {
            var9(var3 / var1, field_6035);
            var2 += (vec3.method_192 as ((arg0: typeof field_6034, arg1: typeof field_6035) => number) & typeof vec3.method_192)(
                field_6034,
                field_6035
            );
            (vec3.set as ((arg0: typeof field_6035, arg1: typeof field_6034) => unknown[]) & typeof vec3.set)(field_6035, field_6034);
        }
        let var4_2 = Math.floor(var2 / var1);
        if (var4_2 < var1) {
            var4_2 = var1;
        }
        var4 = new Array<number>(var4_2);
        var9(0, field_6034);
        let var5_2 = 0;
        for (let var6 = 1; var6 <= var4_2; var6++) {
            var9(var6 / var4_2, field_6035);
            const var7 = (vec3.method_192 as ((arg0: typeof field_6034, arg1: typeof field_6035) => number) & typeof vec3.method_192)(
                field_6034,
                field_6035
            );
            var5_2 += var7;
            var4[var6 - 1] = var7;
            (vec3.set as ((arg0: typeof field_6035, arg1: typeof field_6034) => unknown[]) & typeof vec3.set)(field_6035, field_6034);
        }
        var5 = var5_2;
    };

    method_7881 = (): void => {
        var6 = new BSplineQuadraticSegment();
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                field_6034[var2] = 3 * (var3[var1 + 1][var2] - var3[var1][var2]);
            }
            var6.setControlPoint(var1, field_6034);
        }
    };
    if (arg0 !== undefined) {
        if (arg0.field_3319 !== undefined) {
            if (arg0.field_3319.length !== 4) {
                throw new Error('658 ' + arg0.field_3319.length + '658 ');
            }
            for (let var10 = 0; var10 < 4; var10++) {
                var3[var10] = vec3.create(arg0.field_3319[var10]);
            }
        } else if (arg0.field_1991 !== undefined) {
            for (let var11 = 0; var11 < 4; var11++) {
                var3[var11] = vec3.method_183(arg0.field_1991 as { method_182: () => unknown });
            }
        } else {
            throw new Error('659 ');
        }
    } else {
        throw new Error('660 ');
    }
    return var8;
};
