import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 855 obf: bootstrap.bur.s
let method_4414: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 855 obf: bootstrap._ggy
              method_791: () => { field_1074: unknown; field_1075: unknown; field_1076: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 855 obf: bootstrap.bur.x
let method_4415: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 855 obf: bootstrap.bur.h
let method_4416: (
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: bootstrap._cix
        method_1033: () => { method_1034: (arg0: number) => number; method_1035: (arg0: number) => number[] };

        // 855 obf: bootstrap._ciz
        getTransformCount: () => number;

        // 855 obf: bootstrap._cja
        method_1036: (arg0: number) => number;

        // 855 obf: bootstrap._cjh
        method_1037: (arg0: number) => number;

        // 855 obf: bootstrap._cjb
        method_1038: (arg0: number) => number;

        // 855 obf: bootstrap._cjd
        method_1039: (arg0: number) => number;

        // 855 obf: bootstrap._cjf
        method_1040: (arg0: number) => number;

        // 855 obf: bootstrap._cjg
        method_1041: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._joo
        method_1042: () => boolean;

        // 855 obf: bootstrap._jor
        method_1043: (arg0: number) => unknown[];

        // 855 obf: bootstrap._jon
        method_1044: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 855 obf: bootstrap.bur.E
const field_4885 = vec3.create();
// 855 obf: bootstrap.bur.A
const field_4886 = vec3.create();
// 855 obf: bootstrap.bur.m
const field_4887 = quat4.create();
// 855 obf: bootstrap.bur.q
const field_4888 = quat4.create();
// 855 obf: bootstrap.bur.n
const field_4889 = [1, 0, 0];
// 855 obf: bootstrap.bur.c
const field_4890 = [0, 1, 0];
// 855 obf: bootstrap.bur.y
const field_4891 = [0, 0, 1];
// 855 obf: bootstrap.bur.u
const field_4892 = vec3.create();
// 855 obf: bootstrap.bur.G
const field_4893 = vec3.create();
// 855 obf: bootstrap.bur.e
const field_4894 = mat4.method_316();
// 855 obf: bootstrap.bur.B
const field_4895 = vec3.create();
// 855 obf: bootstrap.bur.r
const field_4896 = 0;
// 855 obf: bootstrap.bur.o
const field_4897 = 1;
// 855 obf: bootstrap.bur.J
const field_4898 = new Float32Array([0, 0, 0]);
// 855 obf: bootstrap.bur.t
const field_4899 = quat4.create();
quat4.method_782(field_4899);
// 855 obf: bootstrap.bur.k
const field_4900 = new Float32Array([1, 1, 1]);
// 855 obf: bootstrap.bur.z
const field_4901 = AnimationConstants.field_672;
// 855 obf: bootstrap.bur.d
const field_4902 = 1;
// 855 obf: bootstrap.bur.b
const field_4903 = 2;
// 855 obf: bootstrap.bur.L
const field_4904 = 4;
// 855 obf: bootstrap.bur.F
const field_4905 = 8;
// 855 obf: bootstrap.bur.D
const field_4906 = 16;
// 855 obf: bootstrap.bur.C
const field_4907 = 32;
// 855 obf: bootstrap.bur.a
const field_4908 = 64;
// 855 obf: bootstrap.bur.K
const field_4909 = 128;
// 855 obf: bootstrap.bur.I
const field_4910 = 256;
// 855 obf: bootstrap.bur
export class AnimationFrameRT7 {
    // 855 obf: bootstrap.bur._mpo
    field_1080!: number;
    // 855 obf: bootstrap.bur._mol
    field_1067: unknown;
    // 855 obf: bootstrap.bur._moe
    field_1068: Float32Array | null;
    // 855 obf: bootstrap.bur._mof
    field_1069: Float32Array | null;
    // 855 obf: bootstrap.bur._mog
    field_1070: Float32Array | null;
    // 855 obf: bootstrap.bur._bvj
    modifiesAlpha: boolean;
    // 855 obf: bootstrap.bur._moh
    field_1071: Uint8Array | null;
    // 855 obf: bootstrap.bur._moi
    field_1072: Uint8Array | null;
    // 855 obf: bootstrap.bur._mok
    field_1073: Uint8Array | null;
    // 855 obf: bootstrap.bur._mon
    private readonly field_1081: boolean;

    // 855 obf: bootstrap.bur.<init>
    constructor(
        arg0?: {
            // 855 obf: bootstrap._cix
            method_1033: () => { method_1034: (arg0: number) => number; method_1035: (arg0: number) => number[] };

            // 855 obf: bootstrap._ciz
            getTransformCount: () => number;

            // 855 obf: bootstrap._cja
            method_1036: (arg0: number) => number;

            // 855 obf: bootstrap._cjh
            method_1037: (arg0: number) => number;

            // 855 obf: bootstrap._cjb
            method_1038: (arg0: number) => number;

            // 855 obf: bootstrap._cjd
            method_1039: (arg0: number) => number;

            // 855 obf: bootstrap._cjf
            method_1040: (arg0: number) => number;

            // 855 obf: bootstrap._cjg
            method_1041: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 855 obf: bootstrap._joo
            method_1042: () => boolean;

            // 855 obf: bootstrap._jor
            method_1043: (arg0: number) => unknown[];

            // 855 obf: bootstrap._jon
            method_1044: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 855 obf: bootstrap._mol
            field_1067: unknown;
            // 855 obf: bootstrap._moe
            field_1068: Float32Array;
            // 855 obf: bootstrap._mof
            field_1069: Float32Array;
            // 855 obf: bootstrap._mog
            field_1070: Float32Array;
            // 855 obf: bootstrap._bvj
            modifiesAlpha: boolean;
            // 855 obf: bootstrap._moh
            field_1071: Uint8Array;
            // 855 obf: bootstrap._moi
            field_1072: Uint8Array;
            // 855 obf: bootstrap._mok
            field_1073: Uint8Array;
        }
    ) {
        this.field_1068 = null;
        this.field_1069 = null;
        this.field_1070 = null;
        this.modifiesAlpha = false;
        this.field_1071 = null;
        this.field_1072 = null;
        this.field_1073 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1273 ');
                } else {
                    this.field_1067 = arg5.field_1067;
                    this.field_1068 = arg5.field_1068;
                    this.field_1069 = arg5.field_1069;
                    this.field_1070 = arg5.field_1070;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1071 = arg5.field_1071;
                    this.field_1072 = arg5.field_1072;
                    this.field_1073 = arg5.field_1073;
                }
            } else {
                method_4415.call(this, arg3, arg4);
            }
        } else {
            method_4416.call(this, arg0, arg1, arg2);
        }

        this.field_1081 = true;
        if (this.field_1071 !== undefined && this.field_1071 !== null) {
            for (let var1 = 0; var1 < this.field_1071.length; ++var1) {
                if (this.field_1071[var1] !== 0) {
                    this.field_1081 = false;
                    break;
                }
            }
        }
    }

    // 855 obf: bootstrap.bur._moo
    method_1032(): boolean {
        return this.field_1081;
    }

    // 855 obf: bootstrap.bur._moq
    method_1045(): unknown {
        return this.field_1067;
    }

    // 855 obf: bootstrap.bur._ggy
    method_791(): Float32Array | null {
        return this.field_1068 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 855 obf: bootstrap.bur._gha
    method_792(): Float32Array | null {
        return this.field_1069 ?? AnimationConstants.field_687;
    }

    // 855 obf: bootstrap.bur._mos
    method_1046(): Float32Array | null {
        return this.field_1070 ?? AnimationConstants.field_688;
    }

    // 855 obf: bootstrap.bur._bkr
    method_948(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: bootstrap.bur._mot
    method_1031(): Uint8Array | null {
        return this.field_1071 ?? AnimationConstants.field_689;
    }

    // 855 obf: bootstrap.bur._mou
    method_1047(): Uint8Array | null {
        return this.field_1072 ?? AnimationConstants.field_690;
    }

    // 855 obf: bootstrap.bur._mov
    method_1048(): Uint8Array | null {
        return this.field_1073 ?? AnimationConstants.field_691;
    }

    // 855 obf: bootstrap.bur._bcq
    serialize(arg0: unknown[]): {
        field_1067: unknown;
        field_1068: Float32Array | null;
        field_1069: Float32Array | null;
        field_1070: Float32Array | null;
        modifiesAlpha: boolean;
        field_1071: Uint8Array | null;
        field_1072: Uint8Array | null;
        field_1073: Uint8Array | null;
    } {
        if (this.field_1068 !== null) {
            arg0.push(this.field_1068.buffer);
        }
        if (this.field_1069 !== null) {
            arg0.push(this.field_1069.buffer);
        }
        if (this.field_1070 !== null) {
            arg0.push(this.field_1070.buffer);
        }
        if (this.field_1071 !== null) {
            arg0.push(this.field_1071.buffer);
        }
        if (this.field_1072 !== null) {
            arg0.push(this.field_1072.buffer);
        }
        if (this.field_1073 !== null) {
            arg0.push(this.field_1073.buffer);
        }
        return {
            field_1067: this.field_1067,
            field_1068: this.field_1068,
            field_1069: this.field_1069,
            field_1070: this.field_1070,
            modifiesAlpha: this.modifiesAlpha,
            field_1071: this.field_1071,
            field_1072: this.field_1072,
            field_1073: this.field_1073
        };
    }

    // 855 obf: bootstrap.bur._mox
    method_1049(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_1049(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1080 === field_4897) {
            method_4414.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_1068;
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
            let var10: Float32Array | null = this.field_1068;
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

    // 855 obf: bootstrap.bur._mpa
    method_1050(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_1050(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1080 === field_4897) {
            (method_4414.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4414.call)(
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
                this.method_1052(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_1051(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1068;
            let var6 = this.field_1071;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_689;
            }
            let var7 = arg0.method_791();
            let var8 = arg0.method_1031();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_689;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_684) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_683) !== 0)) {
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

    // 855 obf: bootstrap.bur._mpd
    method_1051(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 855 obf: bootstrap.length
            length: number;
            // 855 obf: bootstrap._xvq
            field_1032?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1068;
        let var3 = this.field_1071;
        const var4 = this.method_1032() && arg0.method_1032();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_689;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_791();
        let var7 = arg0.method_1031();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_689;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_1032 !== undefined) {
            const var9 = (arg2.field_1032.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_1032[var10 * 2 + 0] * 12;
                const var12 = arg2.field_1032[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_689;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_689;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_684) !== 0 || (var7[var15] & AnimationConstants.field_683) !== 0) {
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

    // 855 obf: bootstrap.bur._mpf
    method_1052(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1068;
        let var3 = this.field_1071;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_689;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_791();
        let var6 = arg0.method_1031();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_689;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_689;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_689;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_684) !== 0 || (var6[var8] & AnimationConstants.field_683) !== 0) {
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

// 855 obf: bootstrap.bur.s
method_4414 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 855 obf: bootstrap._ggy
              method_791: () => { field_1074: unknown; field_1075: unknown; field_1076: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1074: unknown; field_1075: unknown; field_1076: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_791();
    }
    for (let var4 = 0; var4 < this.field_1068!.length; var4++) {
        const var5 = (this.field_1068![var4] as number & { field_1074: unknown }).field_1074;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1074;
        }
        const var7 = new Float32Array(3);
        (vec3.method_332 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_332)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1068![var4] as number & { field_1075: unknown }).field_1075;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1075;
        }
        const var10 = (quat4.method_330 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_330)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_327 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_327
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_784 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_784
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1068![var4] as number & { field_1076: unknown }).field_1076;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1076;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_332 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_332
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_316();
        mat4.method_350(var11, var7, var15);
        mat4.method_326(
            (this.field_1068![var4] as number & { field_1082: number[] | Float32Array<ArrayBufferLike> }).field_1082,
            var15,
            var15
        );
        const var16 = (this.field_1068![var4] as number & { field_1083: unknown }).field_1083;

        if (var16 !== -1) {
            const var17 = this.field_1068![var16 as number];
            var2 = (var17 as typeof var17 & { field_1084: unknown }).field_1084;
            if (var2 === undefined) {
                throw new Error('1274 ');
            }
        } else {
            var2 = mat4.method_316();
        }
        const var18 = mat4.method_316();
        mat4.method_326(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1068![var4] as number & { field_1084: number[] | Float32Array<ArrayBufferLike> }).field_1084 = var18;
        const var19 = mat4.method_316();
        mat4.method_326(
            var18,
            (this.field_1068![var4] as number & { field_1085: number[] | Float32Array<ArrayBufferLike> }).field_1085,
            var19
        );
        (this.field_1068![var4] as number & { field_1086: number[] | Float32Array<ArrayBufferLike> }).field_1086 = var19;
    }
};

// 855 obf: bootstrap.bur.x
method_4415 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1080 = field_4897;
    (this.field_1068 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_1028());
    arg1.method_1029();
    this.field_1067 = arg0.method_652();
    const var1 = arg0.method_652();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_652();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1068!.length; var4++) {
        if (var4 === var2) {
            method_4417.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_652();
            } else {
                var2 = -1;
            }
        } else {
            method_4418.call(this, arg1, var4);
        }
    }
};

// 855 obf: bootstrap.bur.H
const method_4417 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: bootstrap._lvx
        method_1027: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_652();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4902) !== 0) {
        var2[0] = arg2.method_654();
    }
    if ((var1 & field_4903) !== 0) {
        var2[1] = arg2.method_654();
    }
    if ((var1 & field_4904) !== 0) {
        var2[2] = arg2.method_654();
    }
    if ((var1 & field_4905) !== 0) {
        var3[0] = arg2.method_654() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4906) !== 0) {
        var3[1] = arg2.method_654() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4907) !== 0) {
        var3[2] = arg2.method_654() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4908) !== 0) {
        var4[0] = arg2.method_654() / 4095;
    }
    if ((var1 & field_4909) !== 0) {
        var4[1] = arg2.method_654() / 4095;
    }
    if ((var1 & field_4910) !== 0) {
        var4[2] = arg2.method_654() / 4095;
    }
    const var5 = arg0.method_1027(arg1);
    const var6 = quat4.create();
    quat4.method_781(field_4889, var3[0], var6);
    quat4.method_781(field_4890, var3[1], field_4887);
    quat4.method_781(field_4891, var3[2], field_4888);
    quat4.method_326(var6, field_4887);
    quat4.method_326(var6, field_4888);
    quat4.normalize(var6);
    (this.field_1068![arg1] as
        | number
        | {
              field_1083: number;
              field_1082: unknown;
              field_1087: unknown;
              field_1085: number[] | Float32Array<ArrayBufferLike>;
              field_1074: Float32Array<ArrayBufferLike>;
              field_1075: Float32Array<ArrayBufferLike>;
              field_1076: Float32Array<ArrayBufferLike>;
          }) = method_4419(
        var5 as {
            // 855 obf: bootstrap._fug
            method_1020: () => { method_735: () => number };

            // 855 obf: bootstrap._pau
            method_1024: () => unknown;

            // 855 obf: bootstrap._paq
            method_1018: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 855 obf: bootstrap.bur.g
const method_4418 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: bootstrap._lvx
        method_1027: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_1027(arg1);
    (this.field_1068![arg1] as
        | number
        | {
              field_1083: number;
              field_1082: unknown;
              field_1087: unknown;
              field_1085: number[] | Float32Array<ArrayBufferLike>;
              field_1074: Float32Array<ArrayBufferLike>;
              field_1075: Float32Array<ArrayBufferLike>;
              field_1076: Float32Array<ArrayBufferLike>;
          }) = method_4419(
        var1 as {
            // 855 obf: bootstrap._fug
            method_1020: () => { method_735: () => number };

            // 855 obf: bootstrap._pau
            method_1024: () => unknown;

            // 855 obf: bootstrap._paq
            method_1018: () => unknown;
        },
        field_4898,
        field_4899,
        field_4900
    );
};

// 855 obf: bootstrap.bur.v
const method_4419 = (
    arg0: {
        // 855 obf: bootstrap._fug
        method_1020: () => { method_735: () => number };

        // 855 obf: bootstrap._pau
        method_1024: () => unknown;

        // 855 obf: bootstrap._paq
        method_1018: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_1020();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_735();
    }
    const var3 = arg0.method_1024();
    const var4 = mat4.method_316();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1083: var2,
        field_1082: arg0.method_1018(),
        field_1087: var3,
        field_1085: var4,
        field_1074: arg1,
        field_1075: arg2,
        field_1076: arg3
    };
};

// 855 obf: bootstrap.bur.i
const method_4420 = (
    arg0: { method_1035: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 855 obf: bootstrap._mpu
        field_1077: number;
        // 855 obf: bootstrap._mpv
        field_1078: number;
        // 855 obf: bootstrap._mpw
        field_1079: number;
    }
): void => {
    const var1 = arg0.method_1035(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_1058 || arg2 === AnimTransformType.field_1059 || arg2 === AnimTransformType.field_1060 || arg2 === AnimTransformType.field_1057) {
                if (var3 > arg3.field_1077) {
                    arg3.field_1077 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1061 || arg2 === AnimTransformType.field_1063) {
                if (var3 > arg3.field_1078) {
                    arg3.field_1078 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1064 || arg2 === AnimTransformType.field_1065 || arg2 === AnimTransformType.field_1066) {
                if (var3 > arg3.field_1079) {
                    arg3.field_1079 = var3;
                }
            }
        }
    }
};

// 855 obf: bootstrap.bur.h
method_4416 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: bootstrap._cix
        method_1033: () => { method_1034: (arg0: number) => number; method_1035: (arg0: number) => number[] };

        // 855 obf: bootstrap._ciz
        getTransformCount: () => number;

        // 855 obf: bootstrap._cja
        method_1036: (arg0: number) => number;

        // 855 obf: bootstrap._cjh
        method_1037: (arg0: number) => number;

        // 855 obf: bootstrap._cjb
        method_1038: (arg0: number) => number;

        // 855 obf: bootstrap._cjd
        method_1039: (arg0: number) => number;

        // 855 obf: bootstrap._cjf
        method_1040: (arg0: number) => number;

        // 855 obf: bootstrap._cjg
        method_1041: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 855 obf: bootstrap._joo
        method_1042: () => boolean;

        // 855 obf: bootstrap._jor
        method_1043: (arg0: number) => unknown[];

        // 855 obf: bootstrap._jon
        method_1044: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1080 = field_4896;
    this.field_1067 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_1033();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1077: 0,
        field_1078: 0,
        field_1079: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_1036(var7);
        const var9 = arg0.method_1037(var7);
        const var10 = var1.method_1034(var8);
        method_4420(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4420(var1, var9, AnimTransformType.field_1057, var6);
        }
    }
    var3 = var6.field_1077;
    var4 = var6.field_1078;
    var5 = var6.field_1079;
    if (var3 >= 0) {
        this.field_1068 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1068[var11 * 12] = 1;
            this.field_1068[var11 * 12 + 4] = 1;
            this.field_1068[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1069 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1070 = new Float32Array(AnimationConstants.field_674 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1070[var12 * AnimationConstants.field_674 + 2] = 1;
            this.field_1070[var12 * AnimationConstants.field_674 + 3] = 1;
        }
    }
    (vec3.method_316 as ((arg0: typeof field_4892) => number[]) & typeof vec3.method_316)(field_4892);
    (vec3.method_316 as ((arg0: typeof field_4893) => number[]) & typeof vec3.method_316)(field_4893);
    mat4.method_316(field_4894);
    (vec3.method_316 as ((arg0: typeof field_4895) => number[]) & typeof vec3.method_316)(field_4895);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_1036(var13);
        const var15 = arg0.method_1037(var13);
        const var16 = var1.method_1034(var14);
        const var17 = var1.method_1035(var14);
        field_4895[0] = arg0.method_1038(var13);
        field_4895[1] = arg0.method_1039(var13);
        field_4895[2] = arg0.method_1040(var13);
        const var18 = arg0.method_1041(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_683;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_684;
        }
        if (var16 === AnimTransformType.field_1057 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_1035(var20);
            field_4892[0] = field_4892[1] = field_4892[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_1042() && this.field_1068 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_1043(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_342(
                                this.field_1068,
                                arg2.method_1044(var25[var26], field_4886) as number[] | Float32Array<ArrayBufferLike>,
                                field_4885,
                                var24 * 12
                            );
                            field_4892[0] += field_4885[0];
                            field_4892[1] += field_4885[1];
                            field_4892[2] += field_4885[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4892[0] /= var22;
                field_4892[1] /= var22;
                field_4892[2] /= var22;
            }
            if (var16 === AnimTransformType.field_1057) {
                (vec3.add as ((arg0: typeof field_4892, arg1: typeof field_4895) => unknown[]) & typeof vec3.add)(field_4892, field_4895);
            }
            (vec3.method_327 as ((arg0: typeof field_4892, arg1: typeof field_4893) => number[]) & typeof vec3.method_327)(
                field_4892,
                field_4893
            );
        }
        if (var16 !== AnimTransformType.field_1057) {
            if (var16 === AnimTransformType.field_1059) {
                field_4895[0] = ((field_4895[0] & 16383) / 16384) * (Math.PI * 2);
                field_4895[1] = ((field_4895[1] & 16383) / 16384) * (Math.PI * 2);
                field_4895[2] = ((field_4895[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_1060 || var16 === AnimTransformType.field_1066) {
                (vec3.scale as ((arg0: typeof field_4895, arg1: number) => number[]) & typeof vec3.scale)(field_4895, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_1058 || var16 === AnimTransformType.field_1059 || var16 === AnimTransformType.field_1060) {
                        if (this.field_1071 === null) {
                            this.field_1071 = new Uint8Array(var3 + 1);
                        }
                        this.field_1071[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1061 || var16 === AnimTransformType.field_1063) {
                        if (this.field_1072 === null) {
                            this.field_1072 = new Uint8Array(var4 + 1);
                        }
                        this.field_1072[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1064 || var16 === AnimTransformType.field_1065 || var16 === AnimTransformType.field_1066) {
                        if (this.field_1073 === null) {
                            this.field_1073 = new Uint8Array(var5 + 1);
                        }
                        this.field_1073[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_1058) {
                        mat4.translate(field_4901, field_4895, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1059) {
                        quat4.method_781(field_4891, field_4895[2], field_4887);
                        quat4.method_781(field_4889, field_4895[0], field_4888);
                        quat4.method_326(field_4888, field_4887, field_4887);
                        quat4.method_781(field_4890, field_4895[1], field_4888);
                        quat4.method_326(field_4888, field_4887, field_4887);
                        mat4.translate(field_4901, field_4893, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                        mat4.method_350(field_4887, field_4892, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1060) {
                        mat4.translate(field_4901, field_4893, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                        mat4.scale(field_4901, field_4895, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                        mat4.translate(field_4901, field_4892, field_4894);
                        mat4.method_339(field_4894, this.field_1068!, this.field_1068, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1061) {
                        this.field_1069![var28 * 4 + 3] -= (field_4895[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_1063) {
                        this.field_1069![var28 * 4 + 0] += field_4895[0];
                        this.field_1069![var28 * 4 + 1] += field_4895[1];
                        this.field_1069![var28 * 4 + 2] += field_4895[2];
                    } else if (var16 === AnimTransformType.field_1064) {
                        this.field_1070![var28 * AnimationConstants.field_674 + 0] += field_4895[0];
                        this.field_1070![var28 * AnimationConstants.field_674 + 1] += field_4895[1];
                    } else if (var16 === AnimTransformType.field_1065) {
                        this.field_1070![var28 * AnimationConstants.field_674 + 4] += field_4895[0];
                    } else if (var16 === AnimTransformType.field_1066) {
                        this.field_1070![var28 * AnimationConstants.field_674 + 2] *= field_4895[0];
                        this.field_1070![var28 * AnimationConstants.field_674 + 3] *= field_4895[1];
                    }
                }
            }
        }
    }
};
