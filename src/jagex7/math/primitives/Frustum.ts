import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 831 obf: bootstrap.pl.c
const field_6091 = mat3_.create();
// 831 obf: bootstrap.pl.h
const field_6092 = mat3_.create();
// 831 obf: bootstrap.pl.g
const field_6093 = mat3_.create();
// 831 obf: bootstrap.pl.e
const field_6094 = mat3_.create();
// 831 obf: bootstrap.pl.a
const field_6095 = vec3.create();
// 831 obf: bootstrap.pl.d
const field_6096 = vec3.create();

// 831 obf: bootstrap.pl
export class Frustum {
    // 831 obf: bootstrap.pl._kc
    readonly method_1367: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 831 obf: bootstrap.pl._opy
    readonly method_2827: (arg0: number, arg1: unknown) => void;

    // 831 obf: bootstrap.pl._opz
    readonly method_998: (arg0: { method_989: () => Float32Array; method_990: () => Float32Array }) => boolean;

    // 831 obf: bootstrap.pl._fxu
    readonly method_1024: (arg0: {
        // 831 obf: bootstrap._bfn
        method_154: () => void;

        // 831 obf: bootstrap._vjc
        method_993: (arg0: Float32Array) => void;
    }) => void;

    // 831 obf: bootstrap.pl._oqa
    readonly method_576: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqb
    readonly method_574: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqd
    readonly method_570: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqe
    readonly method_572: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqf
    readonly method_577: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqg
    readonly method_575: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqi
    readonly method_571: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl._oqk
    readonly method_573: (arg0: Float32Array) => void;

    // 831 obf: bootstrap.pl.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7882 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_1367 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_185(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7882(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7882(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7882(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7882(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7882(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7882(var1);
        };
        this.method_2827 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_6096[0] = var9[var1][0];
                    field_6096[1] = var9[var1][1];
                    field_6096[2] = var9[var1][2];
                    const var3 = (vec3.method_189 as ((arg0: typeof field_6096, arg1_2: typeof arg1) => number) & typeof vec3.method_189)(
                        field_6096,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_998 = (arg0: { method_989: () => Float32Array; method_990: () => Float32Array }) => {
            const var1 = arg0.method_989();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_990();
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
        this.method_1024 = (arg0: {
            // 831 obf: bootstrap._bfn
            method_154: () => void;

            // 831 obf: bootstrap._vjc
            method_993: (arg0: Float32Array) => void;
        }) => {
            arg0.method_154();
            method_7884(field_6096);
            arg0.method_993(field_6096);
            method_7885(field_6096);
            arg0.method_993(field_6096);
            method_7886(field_6096);
            arg0.method_993(field_6096);
            method_7887(field_6096);
            arg0.method_993(field_6096);
            method_7888(field_6096);
            arg0.method_993(field_6096);
            method_7889(field_6096);
            arg0.method_993(field_6096);
            method_7890(field_6096);
            arg0.method_993(field_6096);
            method_7891(field_6096);
            arg0.method_993(field_6096);
        };
        this.method_576 = (arg0: Float32Array) => {
            method_7883(var9[5], var9[3], var9[1], arg0);
        };
        this.method_574 = (arg0: Float32Array) => {
            method_7883(var9[5], var9[3], var9[0], arg0);
        };
        this.method_570 = (arg0: Float32Array) => {
            method_7883(var9[5], var9[2], var9[1], arg0);
        };
        this.method_572 = (arg0: Float32Array) => {
            method_7883(var9[5], var9[2], var9[0], arg0);
        };
        this.method_577 = (arg0: Float32Array) => {
            method_7883(var9[4], var9[3], var9[1], arg0);
        };
        this.method_575 = (arg0: Float32Array) => {
            method_7883(var9[4], var9[3], var9[0], arg0);
        };
        this.method_571 = (arg0: Float32Array) => {
            method_7883(var9[4], var9[2], var9[1], arg0);
        };
        this.method_573 = (arg0: Float32Array) => {
            method_7883(var9[4], var9[2], var9[0], arg0);
        };
        const method_7884 = this.method_576;
        const method_7885 = this.method_574;
        const method_7886 = this.method_570;
        const method_7887 = this.method_572;
        const method_7888 = this.method_577;
        const method_7889 = this.method_575;
        const method_7890 = this.method_571;
        const method_7891 = this.method_573;
        const method_7883 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_6091[0] = arg0[0];
            field_6091[1] = arg0[1];
            field_6091[2] = arg0[2];
            field_6091[3] = arg1[0];
            field_6091[4] = arg1[1];
            field_6091[5] = arg1[2];
            field_6091[6] = arg2[0];
            field_6091[7] = arg2[1];
            field_6091[8] = arg2[2];
            const var1 = mat3_.method_172(field_6091);
            field_6095[0] = -arg0[3];
            field_6095[1] = -arg1[3];
            field_6095[2] = -arg2[3];
            field_6092[0] = field_6095[0];
            field_6092[1] = field_6091[1];
            field_6092[2] = field_6091[2];
            field_6092[3] = field_6095[1];
            field_6092[4] = field_6091[4];
            field_6092[5] = field_6091[5];
            field_6092[6] = field_6095[2];
            field_6092[7] = field_6091[7];
            field_6092[8] = field_6091[8];
            const var2 = mat3_.method_172(field_6092);
            const var3 = var2 / var1;
            field_6093[0] = field_6091[0];
            field_6093[1] = field_6095[0];
            field_6093[2] = field_6091[2];
            field_6093[3] = field_6091[3];
            field_6093[4] = field_6095[1];
            field_6093[5] = field_6091[5];
            field_6093[6] = field_6091[6];
            field_6093[7] = field_6095[2];
            field_6093[8] = field_6091[8];
            const var4 = mat3_.method_172(field_6093);
            const var5 = var4 / var1;
            field_6094[0] = field_6091[0];
            field_6094[1] = field_6091[1];
            field_6094[2] = field_6095[0];
            field_6094[3] = field_6091[3];
            field_6094[4] = field_6091[4];
            field_6094[5] = field_6095[1];
            field_6094[6] = field_6091[6];
            field_6094[7] = field_6091[7];
            field_6094[8] = field_6095[2];
            const var6 = mat3_.method_172(field_6094);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.field_1500 !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_1367(arg0.field_1500, arg0.projectionMatrix);
        }
    }
}
