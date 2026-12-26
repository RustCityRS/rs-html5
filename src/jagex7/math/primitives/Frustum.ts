import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 858 obf: bootstrap.rm.c
const field_3731 = mat3_.create();
// 858 obf: bootstrap.rm.h
const field_3732 = mat3_.create();
// 858 obf: bootstrap.rm.g
const field_3733 = mat3_.create();
// 858 obf: bootstrap.rm.e
const field_3734 = mat3_.create();
// 858 obf: bootstrap.rm.a
const field_3735 = vec3.create();
// 858 obf: bootstrap.rm.d
const field_3736 = vec3.create();

// 858 obf: bootstrap.rm
export class Frustum {
    // 858 obf: bootstrap.rm._jp
    readonly update: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 858 obf: bootstrap.rm._oou
    readonly method_1307: (arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>) => void;

    // 858 obf: bootstrap.rm._oov
    readonly intersectsBox: (arg0: { getMinPoint: () => Float32Array; getMaxPoint: () => Float32Array }) => boolean;

    // 858 obf: bootstrap.rm._fup
    readonly getAABB: (arg0: {
        // 858 obf: bootstrap._bff
        reset: () => void;

        // 858 obf: bootstrap._vkg
        addPoint: (arg0: Float32Array) => void;
    }) => void;

    // 858 obf: bootstrap.rm._oow
    readonly getNearTopRightCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._oox
    readonly getNearTopLeftCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._ooz
    readonly getNearBottomRightCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._opb
    readonly getNearBottomLeftCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._opc
    readonly getFarTopRightCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._opf
    readonly getFarTopLeftCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._opg
    readonly getFarBottomRightCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm._opi
    readonly getFarBottomLeftCorner: (arg0: Float32Array) => void;

    // 858 obf: bootstrap.rm.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_6545 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.update = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.multiply(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_6545(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_6545(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_6545(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_6545(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_6545(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_6545(var1);
        };
        this.method_1307 = (arg0: number, arg1: number[] | Float32Array<ArrayBufferLike>) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_3736[0] = var9[var1][0];
                    field_3736[1] = var9[var1][1];
                    field_3736[2] = var9[var1][2];
                    const var3 = vec3.dot(field_3736, arg1);
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.intersectsBox = (arg0: { getMinPoint: () => Float32Array; getMaxPoint: () => Float32Array }) => {
            const var1 = arg0.getMinPoint();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.getMaxPoint();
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
        this.getAABB = (arg0: {
            // 858 obf: bootstrap._bff
            reset: () => void;

            // 858 obf: bootstrap._vkg
            addPoint: (arg0: Float32Array) => void;
        }) => {
            arg0.reset();
            method_6547(field_3736);
            arg0.addPoint(field_3736);
            method_6548(field_3736);
            arg0.addPoint(field_3736);
            method_6549(field_3736);
            arg0.addPoint(field_3736);
            method_6550(field_3736);
            arg0.addPoint(field_3736);
            method_6551(field_3736);
            arg0.addPoint(field_3736);
            method_6552(field_3736);
            arg0.addPoint(field_3736);
            method_6553(field_3736);
            arg0.addPoint(field_3736);
            method_6554(field_3736);
            arg0.addPoint(field_3736);
        };
        this.getNearTopRightCorner = (arg0: Float32Array) => {
            method_6546(var9[5], var9[3], var9[1], arg0);
        };
        this.getNearTopLeftCorner = (arg0: Float32Array) => {
            method_6546(var9[5], var9[3], var9[0], arg0);
        };
        this.getNearBottomRightCorner = (arg0: Float32Array) => {
            method_6546(var9[5], var9[2], var9[1], arg0);
        };
        this.getNearBottomLeftCorner = (arg0: Float32Array) => {
            method_6546(var9[5], var9[2], var9[0], arg0);
        };
        this.getFarTopRightCorner = (arg0: Float32Array) => {
            method_6546(var9[4], var9[3], var9[1], arg0);
        };
        this.getFarTopLeftCorner = (arg0: Float32Array) => {
            method_6546(var9[4], var9[3], var9[0], arg0);
        };
        this.getFarBottomRightCorner = (arg0: Float32Array) => {
            method_6546(var9[4], var9[2], var9[1], arg0);
        };
        this.getFarBottomLeftCorner = (arg0: Float32Array) => {
            method_6546(var9[4], var9[2], var9[0], arg0);
        };
        const method_6547 = this.getNearTopRightCorner;
        const method_6548 = this.getNearTopLeftCorner;
        const method_6549 = this.getNearBottomRightCorner;
        const method_6550 = this.getNearBottomLeftCorner;
        const method_6551 = this.getFarTopRightCorner;
        const method_6552 = this.getFarTopLeftCorner;
        const method_6553 = this.getFarBottomRightCorner;
        const method_6554 = this.getFarBottomLeftCorner;
        const method_6546 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_3731[0] = arg0[0];
            field_3731[1] = arg0[1];
            field_3731[2] = arg0[2];
            field_3731[3] = arg1[0];
            field_3731[4] = arg1[1];
            field_3731[5] = arg1[2];
            field_3731[6] = arg2[0];
            field_3731[7] = arg2[1];
            field_3731[8] = arg2[2];
            const var1 = mat3_.determinant(field_3731);
            field_3735[0] = -arg0[3];
            field_3735[1] = -arg1[3];
            field_3735[2] = -arg2[3];
            field_3732[0] = field_3735[0];
            field_3732[1] = field_3731[1];
            field_3732[2] = field_3731[2];
            field_3732[3] = field_3735[1];
            field_3732[4] = field_3731[4];
            field_3732[5] = field_3731[5];
            field_3732[6] = field_3735[2];
            field_3732[7] = field_3731[7];
            field_3732[8] = field_3731[8];
            const var2 = mat3_.determinant(field_3732);
            const var3 = var2 / var1;
            field_3733[0] = field_3731[0];
            field_3733[1] = field_3735[0];
            field_3733[2] = field_3731[2];
            field_3733[3] = field_3731[3];
            field_3733[4] = field_3735[1];
            field_3733[5] = field_3731[5];
            field_3733[6] = field_3731[6];
            field_3733[7] = field_3735[2];
            field_3733[8] = field_3731[8];
            const var4 = mat3_.determinant(field_3733);
            const var5 = var4 / var1;
            field_3734[0] = field_3731[0];
            field_3734[1] = field_3731[1];
            field_3734[2] = field_3735[0];
            field_3734[3] = field_3731[3];
            field_3734[4] = field_3731[4];
            field_3734[5] = field_3735[1];
            field_3734[6] = field_3731[6];
            field_3734[7] = field_3731[7];
            field_3734[8] = field_3735[2];
            const var6 = mat3_.determinant(field_3734);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.viewMatrix !== undefined && arg0.projectionMatrix !== undefined) {
            this.update(arg0.viewMatrix, arg0.projectionMatrix);
        }
    }
}
