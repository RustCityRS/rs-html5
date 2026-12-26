import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 783 obf: bootstrap.bpa.c
const field_5938 = mat3_.create();
// 783 obf: bootstrap.bpa.g
const field_5939 = mat3_.create();
// 783 obf: bootstrap.bpa.f
const field_5940 = mat3_.create();
// 783 obf: bootstrap.bpa.e
const field_5941 = mat3_.create();
// 783 obf: bootstrap.bpa.a
const field_5942 = vec3.create();
// 783 obf: bootstrap.bpa.d
const field_5943 = vec3.create();

// 783 obf: bootstrap.bpa
export class Frustum {
    // 783 obf: bootstrap.bpa._jq
    readonly method_1497: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 783 obf: bootstrap.bpa._nuj
    readonly method_3110: (arg0: number, arg1: unknown) => void;

    // 783 obf: bootstrap.bpa._nul
    readonly method_1251: (arg0: { method_1242: () => Float32Array; method_1243: () => Float32Array }) => boolean;

    // 783 obf: bootstrap.bpa._frb
    readonly method_1287: (arg0: {
        // 783 obf: bootstrap._bki
        method_388: () => void;

        // 783 obf: bootstrap._tyi
        method_1246: (arg0: Float32Array) => void;
    }) => void;

    // 783 obf: bootstrap.bpa._nun
    readonly method_1016: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nuo
    readonly method_1014: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nuq
    readonly method_1010: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nur
    readonly method_1012: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nut
    readonly method_1017: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nuv
    readonly method_1015: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nux
    readonly method_1011: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa._nuz
    readonly method_1013: (arg0: Float32Array) => void;

    // 783 obf: bootstrap.bpa.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7627 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_1497 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_598(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7627(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7627(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7627(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7627(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7627(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7627(var1);
        };
        this.method_3110 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_5943[0] = var9[var1][0];
                    field_5943[1] = var9[var1][1];
                    field_5943[2] = var9[var1][2];
                    const var3 = (vec3.method_602 as ((arg0: typeof field_5943, arg1_2: typeof arg1) => number) & typeof vec3.method_602)(
                        field_5943,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_1251 = (arg0: { method_1242: () => Float32Array; method_1243: () => Float32Array }) => {
            const var1 = arg0.method_1242();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_1243();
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
        this.method_1287 = (arg0: {
            // 783 obf: bootstrap._bki
            method_388: () => void;

            // 783 obf: bootstrap._tyi
            method_1246: (arg0: Float32Array) => void;
        }) => {
            arg0.method_388();
            method_7629(field_5943);
            arg0.method_1246(field_5943);
            method_7630(field_5943);
            arg0.method_1246(field_5943);
            method_7631(field_5943);
            arg0.method_1246(field_5943);
            method_7632(field_5943);
            arg0.method_1246(field_5943);
            method_7633(field_5943);
            arg0.method_1246(field_5943);
            method_7634(field_5943);
            arg0.method_1246(field_5943);
            method_7635(field_5943);
            arg0.method_1246(field_5943);
            method_7636(field_5943);
            arg0.method_1246(field_5943);
        };
        this.method_1016 = (arg0: Float32Array) => {
            method_7628(var9[5], var9[3], var9[1], arg0);
        };
        this.method_1014 = (arg0: Float32Array) => {
            method_7628(var9[5], var9[3], var9[0], arg0);
        };
        this.method_1010 = (arg0: Float32Array) => {
            method_7628(var9[5], var9[2], var9[1], arg0);
        };
        this.method_1012 = (arg0: Float32Array) => {
            method_7628(var9[5], var9[2], var9[0], arg0);
        };
        this.method_1017 = (arg0: Float32Array) => {
            method_7628(var9[4], var9[3], var9[1], arg0);
        };
        this.method_1015 = (arg0: Float32Array) => {
            method_7628(var9[4], var9[3], var9[0], arg0);
        };
        this.method_1011 = (arg0: Float32Array) => {
            method_7628(var9[4], var9[2], var9[1], arg0);
        };
        this.method_1013 = (arg0: Float32Array) => {
            method_7628(var9[4], var9[2], var9[0], arg0);
        };
        const method_7629 = this.method_1016;
        const method_7630 = this.method_1014;
        const method_7631 = this.method_1010;
        const method_7632 = this.method_1012;
        const method_7633 = this.method_1017;
        const method_7634 = this.method_1015;
        const method_7635 = this.method_1011;
        const method_7636 = this.method_1013;
        const method_7628 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_5938[0] = arg0[0];
            field_5938[1] = arg0[1];
            field_5938[2] = arg0[2];
            field_5938[3] = arg1[0];
            field_5938[4] = arg1[1];
            field_5938[5] = arg1[2];
            field_5938[6] = arg2[0];
            field_5938[7] = arg2[1];
            field_5938[8] = arg2[2];
            const var1 = mat3_.method_595(field_5938);
            field_5942[0] = -arg0[3];
            field_5942[1] = -arg1[3];
            field_5942[2] = -arg2[3];
            field_5939[0] = field_5942[0];
            field_5939[1] = field_5938[1];
            field_5939[2] = field_5938[2];
            field_5939[3] = field_5942[1];
            field_5939[4] = field_5938[4];
            field_5939[5] = field_5938[5];
            field_5939[6] = field_5942[2];
            field_5939[7] = field_5938[7];
            field_5939[8] = field_5938[8];
            const var2 = mat3_.method_595(field_5939);
            const var3 = var2 / var1;
            field_5940[0] = field_5938[0];
            field_5940[1] = field_5942[0];
            field_5940[2] = field_5938[2];
            field_5940[3] = field_5938[3];
            field_5940[4] = field_5942[1];
            field_5940[5] = field_5938[5];
            field_5940[6] = field_5938[6];
            field_5940[7] = field_5942[2];
            field_5940[8] = field_5938[8];
            const var4 = mat3_.method_595(field_5940);
            const var5 = var4 / var1;
            field_5941[0] = field_5938[0];
            field_5941[1] = field_5938[1];
            field_5941[2] = field_5942[0];
            field_5941[3] = field_5938[3];
            field_5941[4] = field_5938[4];
            field_5941[5] = field_5942[1];
            field_5941[6] = field_5938[6];
            field_5941[7] = field_5938[7];
            field_5941[8] = field_5942[2];
            const var6 = mat3_.method_595(field_5941);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.field_1357 !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_1497(arg0.field_1357, arg0.projectionMatrix);
        }
    }
}
