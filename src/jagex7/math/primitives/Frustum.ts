import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 789 obf: bootstrap.jg.c
const field_5879 = mat3_.create();
// 789 obf: bootstrap.jg.g
const field_5880 = mat3_.create();
// 789 obf: bootstrap.jg.f
const field_5881 = mat3_.create();
// 789 obf: bootstrap.jg.e
const field_5882 = mat3_.create();
// 789 obf: bootstrap.jg.a
const field_5883 = vec3.create();
// 789 obf: bootstrap.jg.d
const field_5884 = vec3.create();

// 789 obf: bootstrap.jg
export class Frustum {
    // 789 obf: bootstrap.jg._jw
    readonly method_1512: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 789 obf: bootstrap.jg._obq
    readonly method_2877: (arg0: number, arg1: unknown) => void;

    // 789 obf: bootstrap.jg._obs
    readonly method_531: (arg0: { method_521: () => Float32Array; method_522: () => Float32Array }) => boolean;

    // 789 obf: bootstrap.jg._ftq
    readonly method_1005: (arg0: {
        // 789 obf: bootstrap._bkh
        method_444: () => void;

        // 789 obf: bootstrap._uje
        method_525: (arg0: Float32Array) => void;
    }) => void;

    // 789 obf: bootstrap.jg._obt
    readonly method_654: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._obv
    readonly method_652: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._obx
    readonly method_648: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._obz
    readonly method_650: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._ocb
    readonly method_655: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._ocd
    readonly method_653: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._oce
    readonly method_649: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg._ocf
    readonly method_651: (arg0: Float32Array) => void;

    // 789 obf: bootstrap.jg.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7735 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_1512 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_371(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7735(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7735(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7735(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7735(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7735(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7735(var1);
        };
        this.method_2877 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_5884[0] = var9[var1][0];
                    field_5884[1] = var9[var1][1];
                    field_5884[2] = var9[var1][2];
                    const var3 = (vec3.method_375 as ((arg0: typeof field_5884, arg1_2: typeof arg1) => number) & typeof vec3.method_375)(
                        field_5884,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_531 = (arg0: { method_521: () => Float32Array; method_522: () => Float32Array }) => {
            const var1 = arg0.method_521();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_522();
            const var6 = var5[0];
            const var7 = var5[1];
            const var8 = var5[2];
            for (let var9_2 = 0; var9_2 < 6; var9_2++) {
                const var10_2 = var9[var9_2];
                const var11 = var10_2[0];
                const var12 = var10_2[1];
                const var13 = var10_2[2];
                const var14 = var10_2[3];
                if (var11 * var2 + var12 * var3 + var13 * var4 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var6 + var12 * var3 + var13 * var4 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var2 + var12 * var7 + var13 * var4 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var6 + var12 * var7 + var13 * var4 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var2 + var12 * var3 + var13 * var8 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var6 + var12 * var3 + var13 * var8 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var2 + var12 * var7 + var13 * var8 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                if (var11 * var6 + var12 * var7 + var13 * var8 + var14 + var10[var9_2] > 0) {
                    continue;
                }
                return false;
            }
            return true;
        };
        this.method_1005 = (arg0: {
            // 789 obf: bootstrap._bkh
            method_444: () => void;

            // 789 obf: bootstrap._uje
            method_525: (arg0: Float32Array) => void;
        }) => {
            arg0.method_444();
            method_7737(field_5884);
            arg0.method_525(field_5884);
            method_7738(field_5884);
            arg0.method_525(field_5884);
            method_7739(field_5884);
            arg0.method_525(field_5884);
            method_7740(field_5884);
            arg0.method_525(field_5884);
            method_7741(field_5884);
            arg0.method_525(field_5884);
            method_7742(field_5884);
            arg0.method_525(field_5884);
            method_7743(field_5884);
            arg0.method_525(field_5884);
            method_7744(field_5884);
            arg0.method_525(field_5884);
        };
        this.method_654 = (arg0: Float32Array) => {
            method_7736(var9[5], var9[3], var9[1], arg0);
        };
        this.method_652 = (arg0: Float32Array) => {
            method_7736(var9[5], var9[3], var9[0], arg0);
        };
        this.method_648 = (arg0: Float32Array) => {
            method_7736(var9[5], var9[2], var9[1], arg0);
        };
        this.method_650 = (arg0: Float32Array) => {
            method_7736(var9[5], var9[2], var9[0], arg0);
        };
        this.method_655 = (arg0: Float32Array) => {
            method_7736(var9[4], var9[3], var9[1], arg0);
        };
        this.method_653 = (arg0: Float32Array) => {
            method_7736(var9[4], var9[3], var9[0], arg0);
        };
        this.method_649 = (arg0: Float32Array) => {
            method_7736(var9[4], var9[2], var9[1], arg0);
        };
        this.method_651 = (arg0: Float32Array) => {
            method_7736(var9[4], var9[2], var9[0], arg0);
        };
        const method_7737 = this.method_654;
        const method_7738 = this.method_652;
        const method_7739 = this.method_648;
        const method_7740 = this.method_650;
        const method_7741 = this.method_655;
        const method_7742 = this.method_653;
        const method_7743 = this.method_649;
        const method_7744 = this.method_651;
        const method_7736 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_5879[0] = arg0[0];
            field_5879[1] = arg0[1];
            field_5879[2] = arg0[2];
            field_5879[3] = arg1[0];
            field_5879[4] = arg1[1];
            field_5879[5] = arg1[2];
            field_5879[6] = arg2[0];
            field_5879[7] = arg2[1];
            field_5879[8] = arg2[2];
            const var1 = mat3_.method_415(field_5879);
            field_5883[0] = -arg0[3];
            field_5883[1] = -arg1[3];
            field_5883[2] = -arg2[3];
            field_5880[0] = field_5883[0];
            field_5880[1] = field_5879[1];
            field_5880[2] = field_5879[2];
            field_5880[3] = field_5883[1];
            field_5880[4] = field_5879[4];
            field_5880[5] = field_5879[5];
            field_5880[6] = field_5883[2];
            field_5880[7] = field_5879[7];
            field_5880[8] = field_5879[8];
            const var2 = mat3_.method_415(field_5880);
            const var3 = var2 / var1;
            field_5881[0] = field_5879[0];
            field_5881[1] = field_5883[0];
            field_5881[2] = field_5879[2];
            field_5881[3] = field_5879[3];
            field_5881[4] = field_5883[1];
            field_5881[5] = field_5879[5];
            field_5881[6] = field_5879[6];
            field_5881[7] = field_5883[2];
            field_5881[8] = field_5879[8];
            const var4 = mat3_.method_415(field_5881);
            const var5 = var4 / var1;
            field_5882[0] = field_5879[0];
            field_5882[1] = field_5879[1];
            field_5882[2] = field_5883[0];
            field_5882[3] = field_5879[3];
            field_5882[4] = field_5879[4];
            field_5882[5] = field_5883[1];
            field_5882[6] = field_5879[6];
            field_5882[7] = field_5879[7];
            field_5882[8] = field_5883[2];
            const var6 = mat3_.method_415(field_5882);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.field_943 !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_1512(arg0.field_943, arg0.projectionMatrix);
        }
    }
}
