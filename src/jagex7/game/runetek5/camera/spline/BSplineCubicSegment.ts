import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';

// 854 obf: bootstrap.bgz
export interface BSplineCubicSegment {
    // 854 obf: bootstrap.bgz.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bgz.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bgz._opx
    method_2266: () => Float32Array[];

    // 854 obf: bootstrap.bgz._mxi
    method_2267: (arg0: unknown, arg1: unknown) => unknown;

    // 854 obf: bootstrap.bgz.getWorldPosition
    getWorldPosition: (arg0: number, arg1: Float64Array) => void;

    // 854 obf: bootstrap.bgz._mww
    method_2268: () => number;

    // 854 obf: bootstrap.bgz._opz
    method_2269: (arg0: number) => number;

    // 854 obf: bootstrap.bgz._oqa
    method_2270: (arg0: number) => number;
}

// 854 obf: bootstrap.bgz.c
const field_5820 = new Float64Array(3);
// 854 obf: bootstrap.bgz.b
const field_5821 = new Float64Array(3);

// 854 obf: bootstrap.bgz.a
// 854 obf: bootstrap.bgz
export const BSplineCubicSegment = (arg0?: {
    // 854 obf: bootstrap._mlw
    field_2712: number[][];
    // 854 obf: bootstrap._ko
    field_1519: unknown;
}) => {
    let method_7868: () => void;
    let method_7869: () => void;

    const var3 = new Array<Float32Array>(4);
    let var4: number[] | null = null;
    let var5 = -1;
    let var6: BSplineQuadraticSegment | null = null;
    const method_7867 = (): void => {
        var5 = -1;
        var4 = null;
        var6 = null;
    };

    const var8: BSplineCubicSegment = {
        // 854 obf: bootstrap.bgz.setControlPoint
        setControlPoint(arg0: number, arg1: unknown): void {
            vec3.set(arg1 as unknown[], var3[arg0]);
            method_7867();
        },

        // 854 obf: bootstrap.bgz.getControlPoint
        getControlPoint(arg0: number, arg1: unknown): void {
            (vec3.set as ((arg0: Float32Array<ArrayBufferLike>, arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(var3[arg0], arg1);
        },

        // 854 obf: bootstrap.bgz._opx
        method_2266() {
            return var3;
        },

        // 854 obf: bootstrap.bgz._mxi
        method_2267(arg0: unknown, arg1: unknown) {
            if (var6 === null) {
                method_7869();
            }
            return (var6!.getWorldPosition as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
        },

        // 854 obf: bootstrap.bgz.getWorldPosition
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

        // 854 obf: bootstrap.bgz._mww
        method_2268(): number {
            if (var5 === -1) {
                method_7868();
            }
            return var5;
        },

        // 854 obf: bootstrap.bgz._opz
        method_2269(arg0: number): number {
            if (var5 === -1) {
                method_7868();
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

        // 854 obf: bootstrap.bgz._oqa
        method_2270(arg0: number): number {
            let var1_2: number;
            let var2: number;

            if (var5 === -1) {
                method_7868();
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

    method_7868 = (): void => {
        const var1 = 20;
        let var2 = 0;
        var9(0, field_5820);
        for (let var3 = 1; var3 <= var1; var3++) {
            var9(var3 / var1, field_5821);
            var2 += (vec3.method_31 as ((arg0: typeof field_5820, arg1: typeof field_5821) => number) & typeof vec3.method_31)(
                field_5820,
                field_5821
            );
            (vec3.set as ((arg0: typeof field_5821, arg1: typeof field_5820) => unknown[]) & typeof vec3.set)(field_5821, field_5820);
        }
        let var4_2 = Math.floor(var2 / var1);
        if (var4_2 < var1) {
            var4_2 = var1;
        }
        var4 = new Array<number>(var4_2);
        var9(0, field_5820);
        let var5_2 = 0;
        for (let var6 = 1; var6 <= var4_2; var6++) {
            var9(var6 / var4_2, field_5821);
            const var7 = (vec3.method_31 as ((arg0: typeof field_5820, arg1: typeof field_5821) => number) & typeof vec3.method_31)(
                field_5820,
                field_5821
            );
            var5_2 += var7;
            var4[var6 - 1] = var7;
            (vec3.set as ((arg0: typeof field_5821, arg1: typeof field_5820) => unknown[]) & typeof vec3.set)(field_5821, field_5820);
        }
        var5 = var5_2;
    };

    method_7869 = (): void => {
        var6 = new BSplineQuadraticSegment();
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                field_5820[var2] = 3 * (var3[var1 + 1][var2] - var3[var1][var2]);
            }
            var6.setControlPoint(var1, field_5820);
        }
    };
    if (arg0 !== undefined) {
        if (arg0.field_2712 !== undefined) {
            if (arg0.field_2712.length !== 4) {
                throw new Error('1663 ' + arg0.field_2712.length + '1663 ');
            }
            for (let var10 = 0; var10 < 4; var10++) {
                var3[var10] = vec3.create(arg0.field_2712[var10]);
            }
        } else if (arg0.field_1519 !== undefined) {
            for (let var11 = 0; var11 < 4; var11++) {
                var3[var11] = vec3.method_21(arg0.field_1519 as { method_20: () => unknown });
            }
        } else {
            throw new Error('1664 ');
        }
    } else {
        throw new Error('1665 ');
    }
    return var8;
};
