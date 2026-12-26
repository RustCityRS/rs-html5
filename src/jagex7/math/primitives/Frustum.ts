import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 855 obf: bootstrap.fq.c
const field_5848 = mat3_.create();
// 855 obf: bootstrap.fq.h
const field_5849 = mat3_.create();
// 855 obf: bootstrap.fq.g
const field_5850 = mat3_.create();
// 855 obf: bootstrap.fq.e
const field_5851 = mat3_.create();
// 855 obf: bootstrap.fq.a
const field_5852 = vec3.create();
// 855 obf: bootstrap.fq.d
const field_5853 = vec3.create();

// 855 obf: bootstrap.fq
export class Frustum {
    // 855 obf: bootstrap.fq._jz
    readonly method_356: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 855 obf: bootstrap.fq._oqa
    readonly method_2559: (arg0: number, arg1: unknown) => void;

    // 855 obf: bootstrap.fq._oqc
    readonly method_932: (arg0: { method_923: () => Float32Array; method_924: () => Float32Array }) => boolean;

    // 855 obf: bootstrap.fq._fve
    readonly method_976: (arg0: {
        // 855 obf: bootstrap._bel
        method_380: () => void;

        // 855 obf: bootstrap._vld
        method_927: (arg0: Float32Array) => void;
    }) => void;

    // 855 obf: bootstrap.fq._oqd
    readonly method_568: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqe
    readonly method_566: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqg
    readonly method_562: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqh
    readonly method_564: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqj
    readonly method_569: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oql
    readonly method_567: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqm
    readonly method_563: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq._oqn
    readonly method_565: (arg0: Float32Array) => void;

    // 855 obf: bootstrap.fq.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7849 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_356 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_326(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7849(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7849(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7849(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7849(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7849(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7849(var1);
        };
        this.method_2559 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_5853[0] = var9[var1][0];
                    field_5853[1] = var9[var1][1];
                    field_5853[2] = var9[var1][2];
                    const var3 = (vec3.method_330 as ((arg0: typeof field_5853, arg1_2: typeof arg1) => number) & typeof vec3.method_330)(
                        field_5853,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_932 = (arg0: { method_923: () => Float32Array; method_924: () => Float32Array }) => {
            const var1 = arg0.method_923();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_924();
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
        this.method_976 = (arg0: {
            // 855 obf: bootstrap._bel
            method_380: () => void;

            // 855 obf: bootstrap._vld
            method_927: (arg0: Float32Array) => void;
        }) => {
            arg0.method_380();
            method_7851(field_5853);
            arg0.method_927(field_5853);
            method_7852(field_5853);
            arg0.method_927(field_5853);
            method_7853(field_5853);
            arg0.method_927(field_5853);
            method_7854(field_5853);
            arg0.method_927(field_5853);
            method_7855(field_5853);
            arg0.method_927(field_5853);
            method_7856(field_5853);
            arg0.method_927(field_5853);
            method_7857(field_5853);
            arg0.method_927(field_5853);
            method_7858(field_5853);
            arg0.method_927(field_5853);
        };
        this.method_568 = (arg0: Float32Array) => {
            method_7850(var9[5], var9[3], var9[1], arg0);
        };
        this.method_566 = (arg0: Float32Array) => {
            method_7850(var9[5], var9[3], var9[0], arg0);
        };
        this.method_562 = (arg0: Float32Array) => {
            method_7850(var9[5], var9[2], var9[1], arg0);
        };
        this.method_564 = (arg0: Float32Array) => {
            method_7850(var9[5], var9[2], var9[0], arg0);
        };
        this.method_569 = (arg0: Float32Array) => {
            method_7850(var9[4], var9[3], var9[1], arg0);
        };
        this.method_567 = (arg0: Float32Array) => {
            method_7850(var9[4], var9[3], var9[0], arg0);
        };
        this.method_563 = (arg0: Float32Array) => {
            method_7850(var9[4], var9[2], var9[1], arg0);
        };
        this.method_565 = (arg0: Float32Array) => {
            method_7850(var9[4], var9[2], var9[0], arg0);
        };
        const method_7851 = this.method_568;
        const method_7852 = this.method_566;
        const method_7853 = this.method_562;
        const method_7854 = this.method_564;
        const method_7855 = this.method_569;
        const method_7856 = this.method_567;
        const method_7857 = this.method_563;
        const method_7858 = this.method_565;
        const method_7850 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_5848[0] = arg0[0];
            field_5848[1] = arg0[1];
            field_5848[2] = arg0[2];
            field_5848[3] = arg1[0];
            field_5848[4] = arg1[1];
            field_5848[5] = arg1[2];
            field_5848[6] = arg2[0];
            field_5848[7] = arg2[1];
            field_5848[8] = arg2[2];
            const var1 = mat3_.method_323(field_5848);
            field_5852[0] = -arg0[3];
            field_5852[1] = -arg1[3];
            field_5852[2] = -arg2[3];
            field_5849[0] = field_5852[0];
            field_5849[1] = field_5848[1];
            field_5849[2] = field_5848[2];
            field_5849[3] = field_5852[1];
            field_5849[4] = field_5848[4];
            field_5849[5] = field_5848[5];
            field_5849[6] = field_5852[2];
            field_5849[7] = field_5848[7];
            field_5849[8] = field_5848[8];
            const var2 = mat3_.method_323(field_5849);
            const var3 = var2 / var1;
            field_5850[0] = field_5848[0];
            field_5850[1] = field_5852[0];
            field_5850[2] = field_5848[2];
            field_5850[3] = field_5848[3];
            field_5850[4] = field_5852[1];
            field_5850[5] = field_5848[5];
            field_5850[6] = field_5848[6];
            field_5850[7] = field_5852[2];
            field_5850[8] = field_5848[8];
            const var4 = mat3_.method_323(field_5850);
            const var5 = var4 / var1;
            field_5851[0] = field_5848[0];
            field_5851[1] = field_5848[1];
            field_5851[2] = field_5852[0];
            field_5851[3] = field_5848[3];
            field_5851[4] = field_5848[4];
            field_5851[5] = field_5852[1];
            field_5851[6] = field_5848[6];
            field_5851[7] = field_5848[7];
            field_5851[8] = field_5852[2];
            const var6 = mat3_.method_323(field_5851);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.viewMatrix !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_356(arg0.viewMatrix, arg0.projectionMatrix);
        }
    }
}
