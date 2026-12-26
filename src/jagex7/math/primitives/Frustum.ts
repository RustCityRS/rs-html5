import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 780 obf: bootstrap.bkr.c
const field_6318 = mat3_.create();
// 780 obf: bootstrap.bkr.g
const field_6319 = mat3_.create();
// 780 obf: bootstrap.bkr.f
const field_6320 = mat3_.create();
// 780 obf: bootstrap.bkr.e
const field_6321 = mat3_.create();
// 780 obf: bootstrap.bkr.a
const field_6322 = vec3.create();
// 780 obf: bootstrap.bkr.d
const field_6323 = vec3.create();

// 780 obf: bootstrap.bkr
export class Frustum {
    // 780 obf: bootstrap.bkr._jl
    readonly method_60: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 780 obf: bootstrap.bkr._nuo
    readonly method_3631: (arg0: number, arg1: unknown) => void;

    // 780 obf: bootstrap.bkr._nuq
    readonly method_1028: (arg0: { method_1019: () => Float32Array; method_1020: () => Float32Array }) => boolean;

    // 780 obf: bootstrap.bkr._frd
    readonly method_1058: (arg0: {
        // 780 obf: bootstrap._bkr
        method_179: () => void;

        // 780 obf: bootstrap._txa
        method_1023: (arg0: Float32Array) => void;
    }) => void;

    // 780 obf: bootstrap.bkr._nus
    readonly method_714: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nut
    readonly method_712: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nuv
    readonly method_708: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nuw
    readonly method_710: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nux
    readonly method_715: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nuy
    readonly method_713: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nva
    readonly method_709: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr._nvb
    readonly method_711: (arg0: Float32Array) => void;

    // 780 obf: bootstrap.bkr.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7678 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_60 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_24(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7678(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7678(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7678(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7678(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7678(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7678(var1);
        };
        this.method_3631 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_6323[0] = var9[var1][0];
                    field_6323[1] = var9[var1][1];
                    field_6323[2] = var9[var1][2];
                    const var3 = (vec3.method_28 as ((arg0: typeof field_6323, arg1_2: typeof arg1) => number) & typeof vec3.method_28)(
                        field_6323,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_1028 = (arg0: { method_1019: () => Float32Array; method_1020: () => Float32Array }) => {
            const var1 = arg0.method_1019();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_1020();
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
        this.method_1058 = (arg0: {
            // 780 obf: bootstrap._bkr
            method_179: () => void;

            // 780 obf: bootstrap._txa
            method_1023: (arg0: Float32Array) => void;
        }) => {
            arg0.method_179();
            method_7680(field_6323);
            arg0.method_1023(field_6323);
            method_7681(field_6323);
            arg0.method_1023(field_6323);
            method_7682(field_6323);
            arg0.method_1023(field_6323);
            method_7683(field_6323);
            arg0.method_1023(field_6323);
            method_7684(field_6323);
            arg0.method_1023(field_6323);
            method_7685(field_6323);
            arg0.method_1023(field_6323);
            method_7686(field_6323);
            arg0.method_1023(field_6323);
            method_7687(field_6323);
            arg0.method_1023(field_6323);
        };
        this.method_714 = (arg0: Float32Array) => {
            method_7679(var9[5], var9[3], var9[1], arg0);
        };
        this.method_712 = (arg0: Float32Array) => {
            method_7679(var9[5], var9[3], var9[0], arg0);
        };
        this.method_708 = (arg0: Float32Array) => {
            method_7679(var9[5], var9[2], var9[1], arg0);
        };
        this.method_710 = (arg0: Float32Array) => {
            method_7679(var9[5], var9[2], var9[0], arg0);
        };
        this.method_715 = (arg0: Float32Array) => {
            method_7679(var9[4], var9[3], var9[1], arg0);
        };
        this.method_713 = (arg0: Float32Array) => {
            method_7679(var9[4], var9[3], var9[0], arg0);
        };
        this.method_709 = (arg0: Float32Array) => {
            method_7679(var9[4], var9[2], var9[1], arg0);
        };
        this.method_711 = (arg0: Float32Array) => {
            method_7679(var9[4], var9[2], var9[0], arg0);
        };
        const method_7680 = this.method_714;
        const method_7681 = this.method_712;
        const method_7682 = this.method_708;
        const method_7683 = this.method_710;
        const method_7684 = this.method_715;
        const method_7685 = this.method_713;
        const method_7686 = this.method_709;
        const method_7687 = this.method_711;
        const method_7679 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_6318[0] = arg0[0];
            field_6318[1] = arg0[1];
            field_6318[2] = arg0[2];
            field_6318[3] = arg1[0];
            field_6318[4] = arg1[1];
            field_6318[5] = arg1[2];
            field_6318[6] = arg2[0];
            field_6318[7] = arg2[1];
            field_6318[8] = arg2[2];
            const var1 = mat3_.method_39(field_6318);
            field_6322[0] = -arg0[3];
            field_6322[1] = -arg1[3];
            field_6322[2] = -arg2[3];
            field_6319[0] = field_6322[0];
            field_6319[1] = field_6318[1];
            field_6319[2] = field_6318[2];
            field_6319[3] = field_6322[1];
            field_6319[4] = field_6318[4];
            field_6319[5] = field_6318[5];
            field_6319[6] = field_6322[2];
            field_6319[7] = field_6318[7];
            field_6319[8] = field_6318[8];
            const var2 = mat3_.method_39(field_6319);
            const var3 = var2 / var1;
            field_6320[0] = field_6318[0];
            field_6320[1] = field_6322[0];
            field_6320[2] = field_6318[2];
            field_6320[3] = field_6318[3];
            field_6320[4] = field_6322[1];
            field_6320[5] = field_6318[5];
            field_6320[6] = field_6318[6];
            field_6320[7] = field_6322[2];
            field_6320[8] = field_6318[8];
            const var4 = mat3_.method_39(field_6320);
            const var5 = var4 / var1;
            field_6321[0] = field_6318[0];
            field_6321[1] = field_6318[1];
            field_6321[2] = field_6322[0];
            field_6321[3] = field_6318[3];
            field_6321[4] = field_6318[4];
            field_6321[5] = field_6322[1];
            field_6321[6] = field_6318[6];
            field_6321[7] = field_6318[7];
            field_6321[8] = field_6322[2];
            const var6 = mat3_.method_39(field_6321);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.field_1135 !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_60(arg0.field_1135, arg0.projectionMatrix);
        }
    }
}
