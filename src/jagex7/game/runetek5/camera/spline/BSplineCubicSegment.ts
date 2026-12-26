import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';

// 783 obf: bootstrap.bhn
export interface BSplineCubicSegment {
    // 783 obf: bootstrap.bhn.setControlPoint
    setControlPoint: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.bhn.getControlPoint
    getControlPoint: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.bhn._nvo
    method_3402: () => Float32Array[];

    // 783 obf: bootstrap.bhn._mik
    method_3403: (arg0: unknown, arg1: unknown) => unknown;

    // 783 obf: bootstrap.bhn.getWorldPosition
    getWorldPosition: (arg0: number, arg1: Float64Array) => void;

    // 783 obf: bootstrap.bhn._mia
    method_3404: () => number;

    // 783 obf: bootstrap.bhn._nvp
    method_3405: (arg0: number) => number;

    // 783 obf: bootstrap.bhn._nvq
    method_3406: (arg0: number) => number;
}

// 783 obf: bootstrap.bhn.c
const field_5991 = new Float64Array(3);
// 783 obf: bootstrap.bhn.b
const field_5992 = new Float64Array(3);

// 783 obf: bootstrap.bhn.a
// 783 obf: bootstrap.bhn
export const BSplineCubicSegment = (arg0?: {
    // 783 obf: bootstrap._lwm
    field_3664: number[][];
    // 783 obf: bootstrap._jz
    field_1518: unknown;
}) => {
    let method_7663: () => void;
    let method_7664: () => void;

    const var3 = new Array<Float32Array>(4);
    let var4: number[] | null = null;
    let var5 = -1;
    let var6: BSplineQuadraticSegment | null = null;
    const method_7662 = (): void => {
        var5 = -1;
        var4 = null;
        var6 = null;
    };

    const var8: BSplineCubicSegment = {
        // 783 obf: bootstrap.bhn.setControlPoint
        setControlPoint(arg0: number, arg1: unknown): void {
            vec3.set(arg1 as unknown[], var3[arg0]);
            method_7662();
        },

        // 783 obf: bootstrap.bhn.getControlPoint
        getControlPoint(arg0: number, arg1: unknown): void {
            (vec3.set as ((arg0: Float32Array<ArrayBufferLike>, arg1_2: typeof arg1) => unknown[]) & typeof vec3.set)(var3[arg0], arg1);
        },

        // 783 obf: bootstrap.bhn._nvo
        method_3402() {
            return var3;
        },

        // 783 obf: bootstrap.bhn._mik
        method_3403(arg0: unknown, arg1: unknown) {
            if (var6 === null) {
                method_7664();
            }
            return (var6!.getWorldPosition as (arg0_2: typeof arg0, arg1_2: typeof arg1) => void)(arg0, arg1);
        },

        // 783 obf: bootstrap.bhn.getWorldPosition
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

        // 783 obf: bootstrap.bhn._mia
        method_3404(): number {
            if (var5 === -1) {
                method_7663();
            }
            return var5;
        },

        // 783 obf: bootstrap.bhn._nvp
        method_3405(arg0: number): number {
            if (var5 === -1) {
                method_7663();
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

        // 783 obf: bootstrap.bhn._nvq
        method_3406(arg0: number): number {
            let var1_2: number;
            let var2: number;

            if (var5 === -1) {
                method_7663();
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

    method_7663 = (): void => {
        const var1 = 20;
        let var2 = 0;
        var9(0, field_5991);
        for (let var3 = 1; var3 <= var1; var3++) {
            var9(var3 / var1, field_5992);
            var2 += (vec3.method_605 as ((arg0: typeof field_5991, arg1: typeof field_5992) => number) & typeof vec3.method_605)(
                field_5991,
                field_5992
            );
            (vec3.set as ((arg0: typeof field_5992, arg1: typeof field_5991) => unknown[]) & typeof vec3.set)(field_5992, field_5991);
        }
        let var4_2 = Math.floor(var2 / var1);
        if (var4_2 < var1) {
            var4_2 = var1;
        }
        var4 = new Array<number>(var4_2);
        var9(0, field_5991);
        let var5_2 = 0;
        for (let var6 = 1; var6 <= var4_2; var6++) {
            var9(var6 / var4_2, field_5992);
            const var7 = (vec3.method_605 as ((arg0: typeof field_5991, arg1: typeof field_5992) => number) & typeof vec3.method_605)(
                field_5991,
                field_5992
            );
            var5_2 += var7;
            var4[var6 - 1] = var7;
            (vec3.set as ((arg0: typeof field_5992, arg1: typeof field_5991) => unknown[]) & typeof vec3.set)(field_5992, field_5991);
        }
        var5 = var5_2;
    };

    method_7664 = (): void => {
        var6 = new BSplineQuadraticSegment();
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                field_5991[var2] = 3 * (var3[var1 + 1][var2] - var3[var1][var2]);
            }
            var6.setControlPoint(var1, field_5991);
        }
    };
    if (arg0 !== undefined) {
        if (arg0.field_3664 !== undefined) {
            if (arg0.field_3664.length !== 4) {
                throw new Error('1545 ' + arg0.field_3664.length + '1545 ');
            }
            for (let var10 = 0; var10 < 4; var10++) {
                var3[var10] = vec3.create(arg0.field_3664[var10]);
            }
        } else if (arg0.field_1518 !== undefined) {
            for (let var11 = 0; var11 < 4; var11++) {
                var3[var11] = vec3.method_596(arg0.field_1518 as { method_481: () => unknown });
            }
        } else {
            throw new Error('1546 ');
        }
    } else {
        throw new Error('1547 ');
    }
    return var8;
};
