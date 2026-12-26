import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 822 obf: bootstrap.kt.c
const field_6359 = mat3_.create();
// 822 obf: bootstrap.kt.h
const field_6360 = mat3_.create();
// 822 obf: bootstrap.kt.g
const field_6361 = mat3_.create();
// 822 obf: bootstrap.kt.e
const field_6362 = mat3_.create();
// 822 obf: bootstrap.kt.a
const field_6363 = vec3.create();
// 822 obf: bootstrap.kt.d
const field_6364 = vec3.create();

// 822 obf: bootstrap.kt
export class Frustum {
    // 822 obf: bootstrap.kt._kd
    readonly method_1052: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 822 obf: bootstrap.kt._ojk
    readonly method_3552: (arg0: number, arg1: unknown) => void;

    // 822 obf: bootstrap.kt._ojl
    readonly method_629: (arg0: { method_619: () => Float32Array; method_620: () => Float32Array }) => boolean;

    // 822 obf: bootstrap.kt._fwx
    readonly method_939: (arg0: {
        // 822 obf: bootstrap._bkr
        method_33: () => void;

        // 822 obf: bootstrap._uyv
        method_624: (arg0: Float32Array) => void;
    }) => void;

    // 822 obf: bootstrap.kt._ojn
    readonly method_341: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojo
    readonly method_339: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojp
    readonly method_335: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojq
    readonly method_337: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojs
    readonly method_342: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojt
    readonly method_340: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._oju
    readonly method_336: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt._ojw
    readonly method_338: (arg0: Float32Array) => void;

    // 822 obf: bootstrap.kt.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7918 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_1052 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_227(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7918(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7918(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7918(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7918(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7918(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7918(var1);
        };
        this.method_3552 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_6364[0] = var9[var1][0];
                    field_6364[1] = var9[var1][1];
                    field_6364[2] = var9[var1][2];
                    const var3 = (vec3.method_231 as ((arg0: typeof field_6364, arg1_2: typeof arg1) => number) & typeof vec3.method_231)(
                        field_6364,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_629 = (arg0: { method_619: () => Float32Array; method_620: () => Float32Array }) => {
            const var1 = arg0.method_619();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_620();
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
        this.method_939 = (arg0: {
            // 822 obf: bootstrap._bkr
            method_33: () => void;

            // 822 obf: bootstrap._uyv
            method_624: (arg0: Float32Array) => void;
        }) => {
            arg0.method_33();
            method_7920(field_6364);
            arg0.method_624(field_6364);
            method_7921(field_6364);
            arg0.method_624(field_6364);
            method_7922(field_6364);
            arg0.method_624(field_6364);
            method_7923(field_6364);
            arg0.method_624(field_6364);
            method_7924(field_6364);
            arg0.method_624(field_6364);
            method_7925(field_6364);
            arg0.method_624(field_6364);
            method_7926(field_6364);
            arg0.method_624(field_6364);
            method_7927(field_6364);
            arg0.method_624(field_6364);
        };
        this.method_341 = (arg0: Float32Array) => {
            method_7919(var9[5], var9[3], var9[1], arg0);
        };
        this.method_339 = (arg0: Float32Array) => {
            method_7919(var9[5], var9[3], var9[0], arg0);
        };
        this.method_335 = (arg0: Float32Array) => {
            method_7919(var9[5], var9[2], var9[1], arg0);
        };
        this.method_337 = (arg0: Float32Array) => {
            method_7919(var9[5], var9[2], var9[0], arg0);
        };
        this.method_342 = (arg0: Float32Array) => {
            method_7919(var9[4], var9[3], var9[1], arg0);
        };
        this.method_340 = (arg0: Float32Array) => {
            method_7919(var9[4], var9[3], var9[0], arg0);
        };
        this.method_336 = (arg0: Float32Array) => {
            method_7919(var9[4], var9[2], var9[1], arg0);
        };
        this.method_338 = (arg0: Float32Array) => {
            method_7919(var9[4], var9[2], var9[0], arg0);
        };
        const method_7920 = this.method_341;
        const method_7921 = this.method_339;
        const method_7922 = this.method_335;
        const method_7923 = this.method_337;
        const method_7924 = this.method_342;
        const method_7925 = this.method_340;
        const method_7926 = this.method_336;
        const method_7927 = this.method_338;
        const method_7919 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_6359[0] = arg0[0];
            field_6359[1] = arg0[1];
            field_6359[2] = arg0[2];
            field_6359[3] = arg1[0];
            field_6359[4] = arg1[1];
            field_6359[5] = arg1[2];
            field_6359[6] = arg2[0];
            field_6359[7] = arg2[1];
            field_6359[8] = arg2[2];
            const var1 = mat3_.method_244(field_6359);
            field_6363[0] = -arg0[3];
            field_6363[1] = -arg1[3];
            field_6363[2] = -arg2[3];
            field_6360[0] = field_6363[0];
            field_6360[1] = field_6359[1];
            field_6360[2] = field_6359[2];
            field_6360[3] = field_6363[1];
            field_6360[4] = field_6359[4];
            field_6360[5] = field_6359[5];
            field_6360[6] = field_6363[2];
            field_6360[7] = field_6359[7];
            field_6360[8] = field_6359[8];
            const var2 = mat3_.method_244(field_6360);
            const var3 = var2 / var1;
            field_6361[0] = field_6359[0];
            field_6361[1] = field_6363[0];
            field_6361[2] = field_6359[2];
            field_6361[3] = field_6359[3];
            field_6361[4] = field_6363[1];
            field_6361[5] = field_6359[5];
            field_6361[6] = field_6359[6];
            field_6361[7] = field_6363[2];
            field_6361[8] = field_6359[8];
            const var4 = mat3_.method_244(field_6361);
            const var5 = var4 / var1;
            field_6362[0] = field_6359[0];
            field_6362[1] = field_6359[1];
            field_6362[2] = field_6363[0];
            field_6362[3] = field_6359[3];
            field_6362[4] = field_6359[4];
            field_6362[5] = field_6363[1];
            field_6362[6] = field_6359[6];
            field_6362[7] = field_6359[7];
            field_6362[8] = field_6363[2];
            const var6 = mat3_.method_244(field_6362);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.viewMatrix !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_1052(arg0.viewMatrix, arg0.projectionMatrix);
        }
    }
}
