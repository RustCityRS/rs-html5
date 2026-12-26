import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 831 obf: bootstrap.bcb.r
let method_4353: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 831 obf: bootstrap._gjf
              method_627: () => { field_1143: unknown; field_1144: unknown; field_1145: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 831 obf: bootstrap.bcb.v
let method_4354: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 831 obf: bootstrap.bcb.g
let method_4355: (
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: bootstrap._cka
        method_630: () => { method_631: (arg0: number) => number; method_632: (arg0: number) => number[] };

        // 831 obf: bootstrap._ckc
        getTransformCount: () => number;

        // 831 obf: bootstrap._cke
        method_633: (arg0: number) => number;

        // 831 obf: bootstrap._ckl
        method_634: (arg0: number) => number;

        // 831 obf: bootstrap._ckf
        method_635: (arg0: number) => number;

        // 831 obf: bootstrap._ckg
        method_636: (arg0: number) => number;

        // 831 obf: bootstrap._cki
        method_637: (arg0: number) => number;

        // 831 obf: bootstrap._ckk
        method_638: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._jqw
        method_639: () => boolean;

        // 831 obf: bootstrap._jra
        method_640: (arg0: number) => unknown[];

        // 831 obf: bootstrap._jqu
        method_641: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 831 obf: bootstrap.bcb.D
const field_4707 = vec3.create();
// 831 obf: bootstrap.bcb.z
const field_4708 = vec3.create();
// 831 obf: bootstrap.bcb.k
const field_4709 = quat4.create();
// 831 obf: bootstrap.bcb.o
const field_4710 = quat4.create();
// 831 obf: bootstrap.bcb.m
const field_4711 = [1, 0, 0];
// 831 obf: bootstrap.bcb.c
const field_4712 = [0, 1, 0];
// 831 obf: bootstrap.bcb.x
const field_4713 = [0, 0, 1];
// 831 obf: bootstrap.bcb.t
const field_4714 = vec3.create();
// 831 obf: bootstrap.bcb.F
const field_4715 = vec3.create();
// 831 obf: bootstrap.bcb.G
const field_4716 = mat4.method_168();
// 831 obf: bootstrap.bcb.A
const field_4717 = vec3.create();
// 831 obf: bootstrap.bcb.q
const field_4718 = 0;
// 831 obf: bootstrap.bcb.n
const field_4719 = 1;
// 831 obf: bootstrap.bcb.J
const field_4720 = new Float32Array([0, 0, 0]);
// 831 obf: bootstrap.bcb.s
const field_4721 = quat4.create();
quat4.method_606(field_4721);
// 831 obf: bootstrap.bcb.j
const field_4722 = new Float32Array([1, 1, 1]);
// 831 obf: bootstrap.bcb.y
const field_4723 = AnimationConstants.field_949;
// 831 obf: bootstrap.bcb.d
const field_4724 = 1;
// 831 obf: bootstrap.bcb.b
const field_4725 = 2;
// 831 obf: bootstrap.bcb.L
const field_4726 = 4;
// 831 obf: bootstrap.bcb.E
const field_4727 = 8;
// 831 obf: bootstrap.bcb.C
const field_4728 = 16;
// 831 obf: bootstrap.bcb.B
const field_4729 = 32;
// 831 obf: bootstrap.bcb.a
const field_4730 = 64;
// 831 obf: bootstrap.bcb.K
const field_4731 = 128;
// 831 obf: bootstrap.bcb.I
const field_4732 = 256;
// 831 obf: bootstrap.bcb
export class AnimationFrameRT7 {
    // 831 obf: bootstrap.bcb._mqu
    field_1149!: number;
    // 831 obf: bootstrap.bcb._mpn
    field_1136: unknown;
    // 831 obf: bootstrap.bcb._mpe
    field_1137: Float32Array | null;
    // 831 obf: bootstrap.bcb._mpg
    field_1138: Float32Array | null;
    // 831 obf: bootstrap.bcb._mpi
    field_1139: Float32Array | null;
    // 831 obf: bootstrap.bcb._bwl
    modifiesAlpha: boolean;
    // 831 obf: bootstrap.bcb._mpk
    field_1140: Uint8Array | null;
    // 831 obf: bootstrap.bcb._mpl
    field_1141: Uint8Array | null;
    // 831 obf: bootstrap.bcb._mpm
    field_1142: Uint8Array | null;
    // 831 obf: bootstrap.bcb._mpp
    private readonly field_1150: boolean;

    // 831 obf: bootstrap.bcb.<init>
    constructor(
        arg0?: {
            // 831 obf: bootstrap._cka
            method_630: () => { method_631: (arg0: number) => number; method_632: (arg0: number) => number[] };

            // 831 obf: bootstrap._ckc
            getTransformCount: () => number;

            // 831 obf: bootstrap._cke
            method_633: (arg0: number) => number;

            // 831 obf: bootstrap._ckl
            method_634: (arg0: number) => number;

            // 831 obf: bootstrap._ckf
            method_635: (arg0: number) => number;

            // 831 obf: bootstrap._ckg
            method_636: (arg0: number) => number;

            // 831 obf: bootstrap._cki
            method_637: (arg0: number) => number;

            // 831 obf: bootstrap._ckk
            method_638: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 831 obf: bootstrap._jqw
            method_639: () => boolean;

            // 831 obf: bootstrap._jra
            method_640: (arg0: number) => unknown[];

            // 831 obf: bootstrap._jqu
            method_641: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 831 obf: bootstrap._mpn
            field_1136: unknown;
            // 831 obf: bootstrap._mpe
            field_1137: Float32Array;
            // 831 obf: bootstrap._mpg
            field_1138: Float32Array;
            // 831 obf: bootstrap._mpi
            field_1139: Float32Array;
            // 831 obf: bootstrap._bwl
            modifiesAlpha: boolean;
            // 831 obf: bootstrap._mpk
            field_1140: Uint8Array;
            // 831 obf: bootstrap._mpl
            field_1141: Uint8Array;
            // 831 obf: bootstrap._mpm
            field_1142: Uint8Array;
        }
    ) {
        this.field_1137 = null;
        this.field_1138 = null;
        this.field_1139 = null;
        this.modifiesAlpha = false;
        this.field_1140 = null;
        this.field_1141 = null;
        this.field_1142 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('481 ');
                } else {
                    this.field_1136 = arg5.field_1136;
                    this.field_1137 = arg5.field_1137;
                    this.field_1138 = arg5.field_1138;
                    this.field_1139 = arg5.field_1139;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1140 = arg5.field_1140;
                    this.field_1141 = arg5.field_1141;
                    this.field_1142 = arg5.field_1142;
                }
            } else {
                method_4354.call(this, arg3, arg4);
            }
        } else {
            method_4355.call(this, arg0, arg1, arg2);
        }

        this.field_1150 = true;
        if (this.field_1140 !== undefined && this.field_1140 !== null) {
            for (let var1 = 0; var1 < this.field_1140.length; ++var1) {
                if (this.field_1140[var1] !== 0) {
                    this.field_1150 = false;
                    break;
                }
            }
        }
    }

    // 831 obf: bootstrap.bcb._mpr
    method_629(): boolean {
        return this.field_1150;
    }

    // 831 obf: bootstrap.bcb._mpt
    method_648(): unknown {
        return this.field_1136;
    }

    // 831 obf: bootstrap.bcb._gjf
    method_627(): Float32Array | null {
        return this.field_1137 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 831 obf: bootstrap.bcb._gjh
    method_649(): Float32Array | null {
        return this.field_1138 ?? AnimationConstants.field_964;
    }

    // 831 obf: bootstrap.bcb._mpv
    method_650(): Float32Array | null {
        return this.field_1139 ?? AnimationConstants.field_965;
    }

    // 831 obf: bootstrap.bcb._blr
    method_651(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: bootstrap.bcb._mpx
    method_628(): Uint8Array | null {
        return this.field_1140 ?? AnimationConstants.field_966;
    }

    // 831 obf: bootstrap.bcb._mpz
    method_652(): Uint8Array | null {
        return this.field_1141 ?? AnimationConstants.field_967;
    }

    // 831 obf: bootstrap.bcb._mqb
    method_653(): Uint8Array | null {
        return this.field_1142 ?? AnimationConstants.field_968;
    }

    // 831 obf: bootstrap.bcb._bdo
    serialize(arg0: unknown[]): {
        field_1136: unknown;
        field_1137: Float32Array | null;
        field_1138: Float32Array | null;
        field_1139: Float32Array | null;
        modifiesAlpha: boolean;
        field_1140: Uint8Array | null;
        field_1141: Uint8Array | null;
        field_1142: Uint8Array | null;
    } {
        if (this.field_1137 !== null) {
            arg0.push(this.field_1137.buffer);
        }
        if (this.field_1138 !== null) {
            arg0.push(this.field_1138.buffer);
        }
        if (this.field_1139 !== null) {
            arg0.push(this.field_1139.buffer);
        }
        if (this.field_1140 !== null) {
            arg0.push(this.field_1140.buffer);
        }
        if (this.field_1141 !== null) {
            arg0.push(this.field_1141.buffer);
        }
        if (this.field_1142 !== null) {
            arg0.push(this.field_1142.buffer);
        }
        return {
            field_1136: this.field_1136,
            field_1137: this.field_1137,
            field_1138: this.field_1138,
            field_1139: this.field_1139,
            modifiesAlpha: this.modifiesAlpha,
            field_1140: this.field_1140,
            field_1141: this.field_1141,
            field_1142: this.field_1142
        };
    }

    // 831 obf: bootstrap.bcb._mqd
    method_654(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_654(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1149 === field_4719) {
            method_4353.call(this, undefined, 0);
            if (arg0 !== null) {
                for (let var2 = 0; var2 < 12; var2++) {
                    arg2[var2] = AnimationConstants.boneMatrixBuffer[var2];
                }
                for (let var3 = 0; var3 < arg0.length; var3++) {
                    if (arg0[var3] === undefined) {
                        continue;
                    }
                    const var4 = arg0[var3] * 12;
                }
            } else {
            }
        } else if (arg0 !== null) {
            for (let var5 = 0; var5 < 12; var5++) {
                arg2[var5] = AnimationConstants.boneMatrixBuffer[var5];
            }
            for (let var6 = 0; var6 < arg0.length; var6++) {
                if (arg0[var6] === undefined) {
                    continue;
                }
                let var7: Float32Array | null = this.field_1137;
                if (var7 === null || var6 * 12 >= var7.length) {
                    var7 = AnimationConstants.boneMatrixBuffer;
                }
                const var8 = arg0[var6] * 12;
                if (arg3 !== undefined) {
                    var1 = arg3[var6];
                }
                for (let var9 = 0; var9 < 12; var9++) {
                    arg2[var8 + var9] = arg2[var8 + var9] * (1 - var1) + var7[var6 * 12 + var9] * var1;
                }
            }
        } else {
            let var10: Float32Array | null = this.field_1137;
            if (var10 === null || arg1 * 12 >= var10.length) {
                var10 = AnimationConstants.boneMatrixBuffer;
            }
            if (arg3 !== undefined) {
                var1 = arg3[arg1];
            }
            for (let var11 = 0; var11 < 12; var11++) {
                arg2[var11] = arg2[var11] * (1 - var1) + var10[arg1 * 12 + var11] * var1;
            }
        }

        return arg2;
    }

    // 831 obf: bootstrap.bcb._mqg
    method_655(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_655(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1149 === field_4719) {
            (method_4353.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4353.call)(
                this,
                arg0,
                arg1
            );
            if (arg2 !== null) {
                for (let var1 = 0; var1 < 12; var1++) {
                    arg4[var1] = AnimationConstants.boneMatrixBuffer[var1];
                }
                for (let var2 = 0; var2 < arg2.length; var2++) {
                    if (arg2[var2] === undefined) {
                        continue;
                    }
                    const var3 = arg2[var2] * 12;
                }
            } else {
            }
        } else if (arg2 !== null) {
            if (arg5 !== undefined) {
                this.method_657(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_656(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1137;
            let var6 = this.field_1140;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_966;
            }
            let var7 = arg0.method_627();
            let var8 = arg0.method_628();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_966;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_961) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_960) !== 0)) {
                for (let var9 = 0; var9 < 12; var9++) {
                    arg4[var9] = arg4[var9] * (1 - var4) + var5[arg3 * 12 + var9] * var4;
                }
            } else {
                for (let var10 = 0; var10 < 12; var10++) {
                    arg4[var10] =
                        arg4[var10] * (1 - var4) +
                        (var5[arg3 * 12 + var10] + (var7[arg3 * 12 + var10] - var5[arg3 * 12 + var10]) * arg1) * var4;
                }
            }
        }

        return arg4;
    }

    // 831 obf: bootstrap.bcb._mqj
    method_656(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 831 obf: bootstrap.length
            length: number;
            // 831 obf: bootstrap._xrc
            field_1135?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1137;
        let var3 = this.field_1140;
        const var4 = this.method_629() && arg0.method_629();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_966;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_627();
        let var7 = arg0.method_628();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_966;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_1135 !== undefined) {
            const var9 = (arg2.field_1135.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_1135[var10 * 2 + 0] * 12;
                const var12 = arg2.field_1135[var10 * 2 + 1] * 12;
                for (let var13 = 0; var13 < 12; var13++) {
                    const var14 = var2[var11 + var13];
                    arg3[var12 + var13] = var14 + (var6[var11 + var13] - var14) * arg1;
                }
            }
        } else {
            for (let var15 = 0; var15 < var1; var15++) {
                if ((arg2 as typeof arg2 & unknown[])[var15] === undefined) {
                    continue;
                }
                if (var15 >= var5) {
                    var2 = AnimationConstants.boneMatrixBuffer;
                    var3 = AnimationConstants.field_966;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_966;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_961) !== 0 || (var7[var15] & AnimationConstants.field_960) !== 0) {
                    for (let var18 = 0; var18 < 12; var18++) {
                        arg3[var16 + var18] = var2[var17 + var18];
                    }
                } else {
                    for (let var19 = 0; var19 < 12; var19++) {
                        const var20 = var2[var17 + var19];
                        arg3[var16 + var19] = var20 + (var6[var17 + var19] - var20) * arg1;
                    }
                }
            }
        }
    }

    // 831 obf: bootstrap.bcb._mqk
    method_657(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1137;
        let var3 = this.field_1140;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_966;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_627();
        let var6 = arg0.method_628();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_966;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_966;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_966;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_961) !== 0 || (var6[var8] & AnimationConstants.field_960) !== 0) {
                for (let var13 = 0; var13 < 12; var13++) {
                    arg3[var9 + var13] = arg3[var9 + var13] * var11 + var2[var12 + var13] * var10;
                }
            } else {
                for (let var14 = 0; var14 < 12; var14++) {
                    const var15 = var2[var12 + var14];
                    arg3[var9 + var14] = arg3[var9 + var14] * var11 + (var15 + (var5[var12 + var14] - var15) * arg1) * var10;
                }
            }
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bcb.r
method_4353 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 831 obf: bootstrap._gjf
              method_627: () => { field_1143: unknown; field_1144: unknown; field_1145: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1143: unknown; field_1144: unknown; field_1145: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_627();
    }
    for (let var4 = 0; var4 < this.field_1137!.length; var4++) {
        const var5 = (this.field_1137![var4] as number & { field_1143: unknown }).field_1143;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1143;
        }
        const var7 = new Float32Array(3);
        (vec3.method_191 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_191)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1137![var4] as number & { field_1144: unknown }).field_1144;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1144;
        }
        const var10 = (quat4.method_189 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_189)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_186 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_186
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_608 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_608
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1137![var4] as number & { field_1145: unknown }).field_1145;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1145;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_191 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_191
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_168();
        mat4.method_382(var11, var7, var15);
        mat4.method_185(
            (this.field_1137![var4] as number & { field_1151: number[] | Float32Array<ArrayBufferLike> }).field_1151,
            var15,
            var15
        );
        const var16 = (this.field_1137![var4] as number & { field_1152: unknown }).field_1152;

        if (var16 !== -1) {
            const var17 = this.field_1137![var16 as number];
            var2 = (var17 as typeof var17 & { field_1153: unknown }).field_1153;
            if (var2 === undefined) {
                throw new Error('482 ');
            }
        } else {
            var2 = mat4.method_168();
        }
        const var18 = mat4.method_168();
        mat4.method_185(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1137![var4] as number & { field_1153: number[] | Float32Array<ArrayBufferLike> }).field_1153 = var18;
        const var19 = mat4.method_168();
        mat4.method_185(
            var18,
            (this.field_1137![var4] as number & { field_1154: number[] | Float32Array<ArrayBufferLike> }).field_1154,
            var19
        );
        (this.field_1137![var4] as number & { field_1155: number[] | Float32Array<ArrayBufferLike> }).field_1155 = var19;
    }
};

// 831 obf: bootstrap.bcb.v
method_4354 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1149 = field_4719;
    (this.field_1137 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_642());
    arg1.method_643();
    this.field_1136 = arg0.method_232();
    const var1 = arg0.method_232();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_232();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1137!.length; var4++) {
        if (var4 === var2) {
            method_4356.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_232();
            } else {
                var2 = -1;
            }
        } else {
            method_4357.call(this, arg1, var4);
        }
    }
};

// 831 obf: bootstrap.bcb.H
const method_4356 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: bootstrap._lwy
        method_644: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_232();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4724) !== 0) {
        var2[0] = arg2.method_234();
    }
    if ((var1 & field_4725) !== 0) {
        var2[1] = arg2.method_234();
    }
    if ((var1 & field_4726) !== 0) {
        var2[2] = arg2.method_234();
    }
    if ((var1 & field_4727) !== 0) {
        var3[0] = arg2.method_234() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4728) !== 0) {
        var3[1] = arg2.method_234() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4729) !== 0) {
        var3[2] = arg2.method_234() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4730) !== 0) {
        var4[0] = arg2.method_234() / 4095;
    }
    if ((var1 & field_4731) !== 0) {
        var4[1] = arg2.method_234() / 4095;
    }
    if ((var1 & field_4732) !== 0) {
        var4[2] = arg2.method_234() / 4095;
    }
    const var5 = arg0.method_644(arg1);
    const var6 = quat4.create();
    quat4.method_605(field_4711, var3[0], var6);
    quat4.method_605(field_4712, var3[1], field_4709);
    quat4.method_605(field_4713, var3[2], field_4710);
    quat4.method_185(var6, field_4709);
    quat4.method_185(var6, field_4710);
    quat4.normalize(var6);
    (this.field_1137![arg1] as
        | number
        | {
              field_1152: number;
              field_1151: unknown;
              field_1156: unknown;
              field_1154: number[] | Float32Array<ArrayBufferLike>;
              field_1143: Float32Array<ArrayBufferLike>;
              field_1144: Float32Array<ArrayBufferLike>;
              field_1145: Float32Array<ArrayBufferLike>;
          }) = method_4358(
        var5 as {
            // 831 obf: bootstrap._fww
            method_645: () => { method_315: () => number };

            // 831 obf: bootstrap._paf
            method_646: () => unknown;

            // 831 obf: bootstrap._ozy
            method_647: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 831 obf: bootstrap.bcb.e
const method_4357 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: bootstrap._lwy
        method_644: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_644(arg1);
    (this.field_1137![arg1] as
        | number
        | {
              field_1152: number;
              field_1151: unknown;
              field_1156: unknown;
              field_1154: number[] | Float32Array<ArrayBufferLike>;
              field_1143: Float32Array<ArrayBufferLike>;
              field_1144: Float32Array<ArrayBufferLike>;
              field_1145: Float32Array<ArrayBufferLike>;
          }) = method_4358(
        var1 as {
            // 831 obf: bootstrap._fww
            method_645: () => { method_315: () => number };

            // 831 obf: bootstrap._paf
            method_646: () => unknown;

            // 831 obf: bootstrap._ozy
            method_647: () => unknown;
        },
        field_4720,
        field_4721,
        field_4722
    );
};

// 831 obf: bootstrap.bcb.u
const method_4358 = (
    arg0: {
        // 831 obf: bootstrap._fww
        method_645: () => { method_315: () => number };

        // 831 obf: bootstrap._paf
        method_646: () => unknown;

        // 831 obf: bootstrap._ozy
        method_647: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_645();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_315();
    }
    const var3 = arg0.method_646();
    const var4 = mat4.method_168();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1152: var2,
        field_1151: arg0.method_647(),
        field_1156: var3,
        field_1154: var4,
        field_1143: arg1,
        field_1144: arg2,
        field_1145: arg3
    };
};

// 831 obf: bootstrap.bcb.h
const method_4359 = (
    arg0: { method_632: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 831 obf: bootstrap._mre
        field_1146: number;
        // 831 obf: bootstrap._mrg
        field_1147: number;
        // 831 obf: bootstrap._mrh
        field_1148: number;
    }
): void => {
    const var1 = arg0.method_632(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_900 || arg2 === AnimTransformType.field_901 || arg2 === AnimTransformType.field_902 || arg2 === AnimTransformType.field_899) {
                if (var3 > arg3.field_1146) {
                    arg3.field_1146 = var3;
                }
            } else if (arg2 === AnimTransformType.field_903 || arg2 === AnimTransformType.field_905) {
                if (var3 > arg3.field_1147) {
                    arg3.field_1147 = var3;
                }
            } else if (arg2 === AnimTransformType.field_906 || arg2 === AnimTransformType.field_907 || arg2 === AnimTransformType.field_908) {
                if (var3 > arg3.field_1148) {
                    arg3.field_1148 = var3;
                }
            }
        }
    }
};

// 831 obf: bootstrap.bcb.g
method_4355 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: bootstrap._cka
        method_630: () => { method_631: (arg0: number) => number; method_632: (arg0: number) => number[] };

        // 831 obf: bootstrap._ckc
        getTransformCount: () => number;

        // 831 obf: bootstrap._cke
        method_633: (arg0: number) => number;

        // 831 obf: bootstrap._ckl
        method_634: (arg0: number) => number;

        // 831 obf: bootstrap._ckf
        method_635: (arg0: number) => number;

        // 831 obf: bootstrap._ckg
        method_636: (arg0: number) => number;

        // 831 obf: bootstrap._cki
        method_637: (arg0: number) => number;

        // 831 obf: bootstrap._ckk
        method_638: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 831 obf: bootstrap._jqw
        method_639: () => boolean;

        // 831 obf: bootstrap._jra
        method_640: (arg0: number) => unknown[];

        // 831 obf: bootstrap._jqu
        method_641: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1149 = field_4718;
    this.field_1136 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_630();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1146: 0,
        field_1147: 0,
        field_1148: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_633(var7);
        const var9 = arg0.method_634(var7);
        const var10 = var1.method_631(var8);
        method_4359(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4359(var1, var9, AnimTransformType.field_899, var6);
        }
    }
    var3 = var6.field_1146;
    var4 = var6.field_1147;
    var5 = var6.field_1148;
    if (var3 >= 0) {
        this.field_1137 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1137[var11 * 12] = 1;
            this.field_1137[var11 * 12 + 4] = 1;
            this.field_1137[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1138 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1139 = new Float32Array(AnimationConstants.field_951 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1139[var12 * AnimationConstants.field_951 + 2] = 1;
            this.field_1139[var12 * AnimationConstants.field_951 + 3] = 1;
        }
    }
    (vec3.method_168 as ((arg0: typeof field_4714) => number[]) & typeof vec3.method_168)(field_4714);
    (vec3.method_168 as ((arg0: typeof field_4715) => number[]) & typeof vec3.method_168)(field_4715);
    mat4.method_168(field_4716);
    (vec3.method_168 as ((arg0: typeof field_4717) => number[]) & typeof vec3.method_168)(field_4717);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_633(var13);
        const var15 = arg0.method_634(var13);
        const var16 = var1.method_631(var14);
        const var17 = var1.method_632(var14);
        field_4717[0] = arg0.method_635(var13);
        field_4717[1] = arg0.method_636(var13);
        field_4717[2] = arg0.method_637(var13);
        const var18 = arg0.method_638(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_960;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_961;
        }
        if (var16 === AnimTransformType.field_899 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_632(var20);
            field_4714[0] = field_4714[1] = field_4714[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_639() && this.field_1137 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_640(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_374(
                                this.field_1137,
                                arg2.method_641(var25[var26], field_4708) as number[] | Float32Array<ArrayBufferLike>,
                                field_4707,
                                var24 * 12
                            );
                            field_4714[0] += field_4707[0];
                            field_4714[1] += field_4707[1];
                            field_4714[2] += field_4707[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4714[0] /= var22;
                field_4714[1] /= var22;
                field_4714[2] /= var22;
            }
            if (var16 === AnimTransformType.field_899) {
                (vec3.add as ((arg0: typeof field_4714, arg1: typeof field_4717) => unknown[]) & typeof vec3.add)(field_4714, field_4717);
            }
            (vec3.method_186 as ((arg0: typeof field_4714, arg1: typeof field_4715) => number[]) & typeof vec3.method_186)(
                field_4714,
                field_4715
            );
        }
        if (var16 !== AnimTransformType.field_899) {
            if (var16 === AnimTransformType.field_901) {
                field_4717[0] = ((field_4717[0] & 16383) / 16384) * (Math.PI * 2);
                field_4717[1] = ((field_4717[1] & 16383) / 16384) * (Math.PI * 2);
                field_4717[2] = ((field_4717[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_902 || var16 === AnimTransformType.field_908) {
                (vec3.scale as ((arg0: typeof field_4717, arg1: number) => number[]) & typeof vec3.scale)(field_4717, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_900 || var16 === AnimTransformType.field_901 || var16 === AnimTransformType.field_902) {
                        if (this.field_1140 === null) {
                            this.field_1140 = new Uint8Array(var3 + 1);
                        }
                        this.field_1140[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_903 || var16 === AnimTransformType.field_905) {
                        if (this.field_1141 === null) {
                            this.field_1141 = new Uint8Array(var4 + 1);
                        }
                        this.field_1141[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_906 || var16 === AnimTransformType.field_907 || var16 === AnimTransformType.field_908) {
                        if (this.field_1142 === null) {
                            this.field_1142 = new Uint8Array(var5 + 1);
                        }
                        this.field_1142[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_900) {
                        mat4.translate(field_4723, field_4717, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                    } else if (var16 === AnimTransformType.field_901) {
                        quat4.method_605(field_4713, field_4717[2], field_4709);
                        quat4.method_605(field_4711, field_4717[0], field_4710);
                        quat4.method_185(field_4710, field_4709, field_4709);
                        quat4.method_605(field_4712, field_4717[1], field_4710);
                        quat4.method_185(field_4710, field_4709, field_4709);
                        mat4.translate(field_4723, field_4715, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                        mat4.method_382(field_4709, field_4714, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                    } else if (var16 === AnimTransformType.field_902) {
                        mat4.translate(field_4723, field_4715, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                        mat4.scale(field_4723, field_4717, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                        mat4.translate(field_4723, field_4714, field_4716);
                        mat4.method_371(field_4716, this.field_1137!, this.field_1137, var28 * 12);
                    } else if (var16 === AnimTransformType.field_903) {
                        this.field_1138![var28 * 4 + 3] -= (field_4717[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_905) {
                        this.field_1138![var28 * 4 + 0] += field_4717[0];
                        this.field_1138![var28 * 4 + 1] += field_4717[1];
                        this.field_1138![var28 * 4 + 2] += field_4717[2];
                    } else if (var16 === AnimTransformType.field_906) {
                        this.field_1139![var28 * AnimationConstants.field_951 + 0] += field_4717[0];
                        this.field_1139![var28 * AnimationConstants.field_951 + 1] += field_4717[1];
                    } else if (var16 === AnimTransformType.field_907) {
                        this.field_1139![var28 * AnimationConstants.field_951 + 4] += field_4717[0];
                    } else if (var16 === AnimTransformType.field_908) {
                        this.field_1139![var28 * AnimationConstants.field_951 + 2] *= field_4717[0];
                        this.field_1139![var28 * AnimationConstants.field_951 + 3] *= field_4717[1];
                    }
                }
            }
        }
    }
};
