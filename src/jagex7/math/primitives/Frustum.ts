import type { ViewTransforms } from '../../graphics/view/ViewTransforms';
import type { Rect } from './Rect';
import { mat3_ } from '../../glMatrix/mat3';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 854 obf: bootstrap.bph.c
const field_4265 = mat3_.create();
// 854 obf: bootstrap.bph.h
const field_4266 = mat3_.create();
// 854 obf: bootstrap.bph.g
const field_4267 = mat3_.create();
// 854 obf: bootstrap.bph.e
const field_4268 = mat3_.create();
// 854 obf: bootstrap.bph.a
const field_4269 = vec3.create();
// 854 obf: bootstrap.bph.d
const field_4270 = vec3.create();

// 854 obf: bootstrap.bph
export class Frustum {
    // 854 obf: bootstrap.bph._kf
    readonly method_87: (arg0: Float32Array | number[], arg1: Float32Array | number[]) => void;

    // 854 obf: bootstrap.bph._oow
    readonly method_88: (arg0: number, arg1: unknown) => void;

    // 854 obf: bootstrap.bph._oox
    readonly method_72: (arg0: { method_59: () => Float32Array; method_60: () => Float32Array }) => boolean;

    // 854 obf: bootstrap.bph._fvc
    readonly method_89: (arg0: {
        // 854 obf: bootstrap._beq
        method_64: () => void;

        // 854 obf: bootstrap._vlo
        method_66: (arg0: Float32Array) => void;
    }) => void;

    // 854 obf: bootstrap.bph._ooy
    readonly method_90: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._ooz
    readonly method_91: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._opa
    readonly method_92: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._opc
    readonly method_93: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._opd
    readonly method_94: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._opf
    readonly method_95: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._opg
    readonly method_96: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph._oph
    readonly method_97: (arg0: Float32Array) => void;

    // 854 obf: bootstrap.bph.<init>
    constructor(arg0?: ViewTransforms) {
        const var9 = new Array<number[]>(6);
        const var10 = new Array<number>(6);
        for (let var11 = 0; var11 < 6; var11++) {
            var9[var11] = new Array<number>(4);
            var10[var11] = 0;
        }
        const var12 = mat4.create();
        const method_7554 = (arg0: number[]): void => {
            const var1 = Math.sqrt(arg0[0] * arg0[0] + arg0[1] * arg0[1] + arg0[2] * arg0[2]);
            arg0[0] /= var1;
            arg0[1] /= var1;
            arg0[2] /= var1;
            arg0[3] /= var1;
        };
        this.method_87 = (arg0: Float32Array | number[], arg1: Float32Array | number[]) => {
            mat4.method_24(arg1, arg0, var12);

            let var1: number[] = var9[0];
            var1[0] = var12[3] - var12[0];
            var1[1] = var12[7] - var12[4];
            var1[2] = var12[11] - var12[8];
            var1[3] = var12[15] - var12[12];
            method_7554(var1);
            var1 = var9[1];
            var1[0] = var12[3] + var12[0];
            var1[1] = var12[7] + var12[4];
            var1[2] = var12[11] + var12[8];
            var1[3] = var12[15] + var12[12];
            method_7554(var1);
            var1 = var9[2];
            var1[0] = var12[3] + var12[1];
            var1[1] = var12[7] + var12[5];
            var1[2] = var12[11] + var12[9];
            var1[3] = var12[15] + var12[13];
            method_7554(var1);
            var1 = var9[3];
            var1[0] = var12[3] - var12[1];
            var1[1] = var12[7] - var12[5];
            var1[2] = var12[11] - var12[9];
            var1[3] = var12[15] - var12[13];
            method_7554(var1);
            var1 = var9[4];
            var1[0] = var12[3] - var12[2];
            var1[1] = var12[7] - var12[6];
            var1[2] = var12[11] - var12[10];
            var1[3] = var12[15] - var12[14];
            method_7554(var1);
            var1 = var9[5];
            var1[0] = var12[3] + var12[2];
            var1[1] = var12[7] + var12[6];
            var1[2] = var12[11] + var12[10];
            var1[3] = var12[15] + var12[14];
            method_7554(var1);
        };
        this.method_88 = (arg0: number, arg1: unknown) => {
            for (let var1 = 0; var1 < var10.length - 2; var1++) {
                let var2 = arg0;
                if (var2 >= 0) {
                    field_4270[0] = var9[var1][0];
                    field_4270[1] = var9[var1][1];
                    field_4270[2] = var9[var1][2];
                    const var3 = (vec3.method_28 as ((arg0: typeof field_4270, arg1_2: typeof arg1) => number) & typeof vec3.method_28)(
                        field_4270,
                        arg1
                    );
                    var2 *= Math.abs(var3);
                }
                var10[var1] = var2;
            }
        };
        this.method_72 = (arg0: { method_59: () => Float32Array; method_60: () => Float32Array }) => {
            const var1 = arg0.method_59();
            const var2 = var1[0];
            const var3 = var1[1];
            const var4 = var1[2];
            const var5 = arg0.method_60();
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
        this.method_89 = (arg0: {
            // 854 obf: bootstrap._beq
            method_64: () => void;

            // 854 obf: bootstrap._vlo
            method_66: (arg0: Float32Array) => void;
        }) => {
            arg0.method_64();
            method_7556(field_4270);
            arg0.method_66(field_4270);
            method_7557(field_4270);
            arg0.method_66(field_4270);
            method_7558(field_4270);
            arg0.method_66(field_4270);
            method_7559(field_4270);
            arg0.method_66(field_4270);
            method_7560(field_4270);
            arg0.method_66(field_4270);
            method_7561(field_4270);
            arg0.method_66(field_4270);
            method_7562(field_4270);
            arg0.method_66(field_4270);
            method_7563(field_4270);
            arg0.method_66(field_4270);
        };
        this.method_90 = (arg0: Float32Array) => {
            method_7555(var9[5], var9[3], var9[1], arg0);
        };
        this.method_91 = (arg0: Float32Array) => {
            method_7555(var9[5], var9[3], var9[0], arg0);
        };
        this.method_92 = (arg0: Float32Array) => {
            method_7555(var9[5], var9[2], var9[1], arg0);
        };
        this.method_93 = (arg0: Float32Array) => {
            method_7555(var9[5], var9[2], var9[0], arg0);
        };
        this.method_94 = (arg0: Float32Array) => {
            method_7555(var9[4], var9[3], var9[1], arg0);
        };
        this.method_95 = (arg0: Float32Array) => {
            method_7555(var9[4], var9[3], var9[0], arg0);
        };
        this.method_96 = (arg0: Float32Array) => {
            method_7555(var9[4], var9[2], var9[1], arg0);
        };
        this.method_97 = (arg0: Float32Array) => {
            method_7555(var9[4], var9[2], var9[0], arg0);
        };
        const method_7556 = this.method_90;
        const method_7557 = this.method_91;
        const method_7558 = this.method_92;
        const method_7559 = this.method_93;
        const method_7560 = this.method_94;
        const method_7561 = this.method_95;
        const method_7562 = this.method_96;
        const method_7563 = this.method_97;
        const method_7555 = (arg0: number[], arg1: number[], arg2: number[], arg3: Float32Array): void => {
            field_4265[0] = arg0[0];
            field_4265[1] = arg0[1];
            field_4265[2] = arg0[2];
            field_4265[3] = arg1[0];
            field_4265[4] = arg1[1];
            field_4265[5] = arg1[2];
            field_4265[6] = arg2[0];
            field_4265[7] = arg2[1];
            field_4265[8] = arg2[2];
            const var1 = mat3_.method_41(field_4265);
            field_4269[0] = -arg0[3];
            field_4269[1] = -arg1[3];
            field_4269[2] = -arg2[3];
            field_4266[0] = field_4269[0];
            field_4266[1] = field_4265[1];
            field_4266[2] = field_4265[2];
            field_4266[3] = field_4269[1];
            field_4266[4] = field_4265[4];
            field_4266[5] = field_4265[5];
            field_4266[6] = field_4269[2];
            field_4266[7] = field_4265[7];
            field_4266[8] = field_4265[8];
            const var2 = mat3_.method_41(field_4266);
            const var3 = var2 / var1;
            field_4267[0] = field_4265[0];
            field_4267[1] = field_4269[0];
            field_4267[2] = field_4265[2];
            field_4267[3] = field_4265[3];
            field_4267[4] = field_4269[1];
            field_4267[5] = field_4265[5];
            field_4267[6] = field_4265[6];
            field_4267[7] = field_4269[2];
            field_4267[8] = field_4265[8];
            const var4 = mat3_.method_41(field_4267);
            const var5 = var4 / var1;
            field_4268[0] = field_4265[0];
            field_4268[1] = field_4265[1];
            field_4268[2] = field_4269[0];
            field_4268[3] = field_4265[3];
            field_4268[4] = field_4265[4];
            field_4268[5] = field_4269[1];
            field_4268[6] = field_4265[6];
            field_4268[7] = field_4265[7];
            field_4268[8] = field_4269[2];
            const var6 = mat3_.method_41(field_4268);
            const var7 = var6 / var1;
            arg3[0] = var3;
            arg3[1] = var5;
            arg3[2] = var7;
        };
        if (arg0 !== undefined && arg0.viewMatrix !== undefined && arg0.projectionMatrix !== undefined) {
            this.method_87(arg0.viewMatrix, arg0.projectionMatrix);
        }
    }
}
