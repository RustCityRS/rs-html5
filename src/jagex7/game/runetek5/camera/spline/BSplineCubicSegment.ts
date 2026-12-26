import type { Packet } from '../../../../bytepacking/Packet';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';

// 858 obf: bootstrap.bxi
export interface BSplineCubicSegment {
    // 858 obf: bootstrap.bxi.setControlPoint
    setControlPoint: (arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.bxi.getControlPoint
    getControlPoint: (arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.bxi._oqb
    method_2223: () => Float32Array[];

    // 858 obf: bootstrap.bxi._mxc
    method_2224: (arg0: unknown, arg1: unknown) => unknown;

    // 858 obf: bootstrap.bxi.getWorldPosition
    getWorldPosition: (arg0: number, arg1: Float64Array) => void;

    // 858 obf: bootstrap.bxi._mws
    getWorldDistance: () => number;

    // 858 obf: bootstrap.bxi._oqd
    getDistanceUpTo: (arg0: number) => number;

    // 858 obf: bootstrap.bxi._oqe
    getParameterFromWorldDistance: (arg0: number) => number;
}

// 858 obf: bootstrap.bxi.c
const field_4262 = new Float64Array(3);
// 858 obf: bootstrap.bxi.b
const field_4263 = new Float64Array(3);

// 858 obf: bootstrap.bxi.a
// 858 obf: bootstrap.bxi
export const BSplineCubicSegment = (arg0?: {
    // 858 obf: bootstrap._mlv
    field_1936: unknown[];
    // 858 obf: bootstrap._kb
    field_853?: Packet;
}) => {
    let method_6641: () => void;
    let method_6642: () => void;

    const var3 = new Array<Float32Array>(4);
    let var4: number[] | null = null;
    let var5 = -1;
    let var6: BSplineQuadraticSegment | null = null;
    const method_6640 = (): void => {
        var5 = -1;
        var4 = null;
        var6 = null;
    };

    const var8: BSplineCubicSegment = {
        // 858 obf: bootstrap.bxi.setControlPoint
        setControlPoint(arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(arg1, var3[arg0]);
            method_6640();
        },

        // 858 obf: bootstrap.bxi.getControlPoint
        getControlPoint(arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>): void {
            vec3.set(var3[arg0], arg1);
        },

        // 858 obf: bootstrap.bxi._oqb
        method_2223() {
            return var3;
        },

        // 858 obf: bootstrap.bxi._mxc
        method_2224(arg0: unknown, arg1: unknown) {
            if (var6 === null) {
                method_6642();
            }
            return (var6!.getWorldPosition as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
        },

        // 858 obf: bootstrap.bxi.getWorldPosition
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

        // 858 obf: bootstrap.bxi._mws
        getWorldDistance(): number {
            if (var5 === -1) {
                method_6641();
            }
            return var5;
        },

        // 858 obf: bootstrap.bxi._oqd
        getDistanceUpTo(arg0: number): number {
            if (var5 === -1) {
                method_6641();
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

        // 858 obf: bootstrap.bxi._oqe
        getParameterFromWorldDistance(arg0: number): number {
            let var1_2: number;
            let var2: number;

            if (var5 === -1) {
                method_6641();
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

    method_6641 = (): void => {
        const var1 = 20;
        let var2 = 0;
        var9(0, field_4262);
        for (let var3 = 1; var3 <= var1; var3++) {
            var9(var3 / var1, field_4263);
            var2 += vec3.distance(field_4262, field_4263);
            vec3.set(field_4263, field_4262);
        }
        let var4_2 = Math.floor(var2 / var1);
        if (var4_2 < var1) {
            var4_2 = var1;
        }
        var4 = new Array<number>(var4_2);
        var9(0, field_4262);
        let var5_2 = 0;
        for (let var6 = 1; var6 <= var4_2; var6++) {
            var9(var6 / var4_2, field_4263);
            const var7 = vec3.distance(field_4262, field_4263);
            var5_2 += var7;
            var4[var6 - 1] = var7;
            vec3.set(field_4263, field_4262);
        }
        var5 = var5_2;
    };

    method_6642 = (): void => {
        var6 = new BSplineQuadraticSegment();
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                field_4262[var2] = 3 * (var3[var1 + 1][var2] - var3[var1][var2]);
            }
            var6.setControlPoint(var1, field_4262);
        }
    };
    if (arg0 !== undefined) {
        if (arg0.field_1936 !== undefined) {
            if (arg0.field_1936.length !== 4) {
                throw new Error('1527 ' + arg0.field_1936.length + '1527 ');
            }
            for (let var10 = 0; var10 < 4; var10++) {
                var3[var10] = vec3.create(arg0.field_1936[var10] as number[] | Float32Array<ArrayBufferLike> | undefined);
            }
        } else if (arg0.field_853 !== undefined) {
            for (let var11 = 0; var11 < 4; var11++) {
                var3[var11] = vec3.method_139(arg0.field_853);
            }
        } else {
            throw new Error('1528 ');
        }
    } else {
        throw new Error('1529 ');
    }
    return var8;
};
