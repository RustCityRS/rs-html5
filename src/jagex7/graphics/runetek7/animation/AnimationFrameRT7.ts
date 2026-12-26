import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 780 obf: bootstrap.yi.q
let method_4319: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 780 obf: bootstrap._gbn
              method_269: () => { field_1236: unknown; field_1237: unknown; field_1238: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 780 obf: bootstrap.yi.u
let method_4320: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 780 obf: bootstrap.yi.f
let method_4321: (
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: bootstrap._cip
        method_1234: () => { method_1235: (arg0: number) => number; method_1236: (arg0: number) => number[] };

        // 780 obf: bootstrap._ciq
        getTransformCount: () => number;

        // 780 obf: bootstrap._cir
        method_1237: (arg0: number) => number;

        // 780 obf: bootstrap._ciz
        method_1238: (arg0: number) => number;

        // 780 obf: bootstrap._cit
        method_1239: (arg0: number) => number;

        // 780 obf: bootstrap._civ
        method_1240: (arg0: number) => number;

        // 780 obf: bootstrap._cix
        method_1241: (arg0: number) => number;

        // 780 obf: bootstrap._ciy
        method_1242: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._jek
        method_1243: () => boolean;

        // 780 obf: bootstrap._jen
        method_1244: (arg0: number) => unknown[];

        // 780 obf: bootstrap._jei
        method_1245: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 780 obf: bootstrap.yi.C
const field_4909 = vec3.create();
// 780 obf: bootstrap.yi.y
const field_4910 = vec3.create();
// 780 obf: bootstrap.yi.k
const field_4911 = quat4.create();
// 780 obf: bootstrap.yi.o
const field_4912 = quat4.create();
// 780 obf: bootstrap.yi.m
const field_4913 = [1, 0, 0];
// 780 obf: bootstrap.yi.c
const field_4914 = [0, 1, 0];
// 780 obf: bootstrap.yi.v
const field_4915 = [0, 0, 1];
// 780 obf: bootstrap.yi.s
const field_4916 = vec3.create();
// 780 obf: bootstrap.yi.E
const field_4917 = vec3.create();
// 780 obf: bootstrap.yi.h
const field_4918 = mat4.method_22();
// 780 obf: bootstrap.yi.z
const field_4919 = vec3.create();
// 780 obf: bootstrap.yi.p
const field_4920 = 0;
// 780 obf: bootstrap.yi.n
const field_4921 = 1;
// 780 obf: bootstrap.yi.H
const field_4922 = new Float32Array([0, 0, 0]);
// 780 obf: bootstrap.yi.r
const field_4923 = quat4.create();
quat4.method_958(field_4923);
// 780 obf: bootstrap.yi.j
const field_4924 = new Float32Array([1, 1, 1]);
// 780 obf: bootstrap.yi.x
const field_4925 = AnimationConstants.field_481;
// 780 obf: bootstrap.yi.d
const field_4926 = 1;
// 780 obf: bootstrap.yi.b
const field_4927 = 2;
// 780 obf: bootstrap.yi.J
const field_4928 = 4;
// 780 obf: bootstrap.yi.D
const field_4929 = 8;
// 780 obf: bootstrap.yi.B
const field_4930 = 16;
// 780 obf: bootstrap.yi.A
const field_4931 = 32;
// 780 obf: bootstrap.yi.a
const field_4932 = 64;
// 780 obf: bootstrap.yi.I
const field_4933 = 128;
// 780 obf: bootstrap.yi.G
const field_4934 = 256;
// 780 obf: bootstrap.yi
export class AnimationFrameRT7 {
    // 780 obf: bootstrap.yi._mbd
    field_1242!: number;
    // 780 obf: bootstrap.yi._lzy
    field_1229: unknown;
    // 780 obf: bootstrap.yi._lzo
    field_1230: Float32Array | null;
    // 780 obf: bootstrap.yi._lzq
    field_1231: Float32Array | null;
    // 780 obf: bootstrap.yi._lzs
    field_1232: Float32Array | null;
    // 780 obf: bootstrap.yi._bvj
    modifiesAlpha: boolean;
    // 780 obf: bootstrap.yi._lzt
    field_1233: Uint8Array | null;
    // 780 obf: bootstrap.yi._lzv
    field_1234: Uint8Array | null;
    // 780 obf: bootstrap.yi._lzx
    field_1235: Uint8Array | null;
    // 780 obf: bootstrap.yi._lzz
    private readonly field_1243: boolean;

    // 780 obf: bootstrap.yi.<init>
    constructor(
        arg0?: {
            // 780 obf: bootstrap._cip
            method_1234: () => { method_1235: (arg0: number) => number; method_1236: (arg0: number) => number[] };

            // 780 obf: bootstrap._ciq
            getTransformCount: () => number;

            // 780 obf: bootstrap._cir
            method_1237: (arg0: number) => number;

            // 780 obf: bootstrap._ciz
            method_1238: (arg0: number) => number;

            // 780 obf: bootstrap._cit
            method_1239: (arg0: number) => number;

            // 780 obf: bootstrap._civ
            method_1240: (arg0: number) => number;

            // 780 obf: bootstrap._cix
            method_1241: (arg0: number) => number;

            // 780 obf: bootstrap._ciy
            method_1242: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 780 obf: bootstrap._jek
            method_1243: () => boolean;

            // 780 obf: bootstrap._jen
            method_1244: (arg0: number) => unknown[];

            // 780 obf: bootstrap._jei
            method_1245: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 780 obf: bootstrap._lzy
            field_1229: unknown;
            // 780 obf: bootstrap._lzo
            field_1230: Float32Array;
            // 780 obf: bootstrap._lzq
            field_1231: Float32Array;
            // 780 obf: bootstrap._lzs
            field_1232: Float32Array;
            // 780 obf: bootstrap._bvj
            modifiesAlpha: boolean;
            // 780 obf: bootstrap._lzt
            field_1233: Uint8Array;
            // 780 obf: bootstrap._lzv
            field_1234: Uint8Array;
            // 780 obf: bootstrap._lzx
            field_1235: Uint8Array;
        }
    ) {
        this.field_1230 = null;
        this.field_1231 = null;
        this.field_1232 = null;
        this.modifiesAlpha = false;
        this.field_1233 = null;
        this.field_1234 = null;
        this.field_1235 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1098 ');
                } else {
                    this.field_1229 = arg5.field_1229;
                    this.field_1230 = arg5.field_1230;
                    this.field_1231 = arg5.field_1231;
                    this.field_1232 = arg5.field_1232;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1233 = arg5.field_1233;
                    this.field_1234 = arg5.field_1234;
                    this.field_1235 = arg5.field_1235;
                }
            } else {
                method_4320.call(this, arg3, arg4);
            }
        } else {
            method_4321.call(this, arg0, arg1, arg2);
        }

        this.field_1243 = true;
        if (this.field_1233 !== undefined && this.field_1233 !== null) {
            for (let var1 = 0; var1 < this.field_1233.length; ++var1) {
                if (this.field_1233[var1] !== 0) {
                    this.field_1243 = false;
                    break;
                }
            }
        }
    }

    // 780 obf: bootstrap.yi._maa
    method_1233(): boolean {
        return this.field_1243;
    }

    // 780 obf: bootstrap.yi._mac
    method_273(): unknown {
        return this.field_1229;
    }

    // 780 obf: bootstrap.yi._gbn
    method_269(): Float32Array | null {
        return this.field_1230 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 780 obf: bootstrap.yi._gbo
    method_270(): Float32Array | null {
        return this.field_1231 ?? AnimationConstants.field_496;
    }

    // 780 obf: bootstrap.yi._mad
    method_276(): Float32Array | null {
        return this.field_1232 ?? AnimationConstants.field_497;
    }

    // 780 obf: bootstrap.yi._bkx
    method_263(): boolean {
        return this.modifiesAlpha;
    }

    // 780 obf: bootstrap.yi._maf
    method_1232(): Uint8Array | null {
        return this.field_1233 ?? AnimationConstants.field_498;
    }

    // 780 obf: bootstrap.yi._mah
    method_275(): Uint8Array | null {
        return this.field_1234 ?? AnimationConstants.field_499;
    }

    // 780 obf: bootstrap.yi._mai
    method_277(): Uint8Array | null {
        return this.field_1235 ?? AnimationConstants.field_500;
    }

    // 780 obf: bootstrap.yi._bcy
    serialize(arg0: unknown[]): {
        field_1229: unknown;
        field_1230: Float32Array | null;
        field_1231: Float32Array | null;
        field_1232: Float32Array | null;
        modifiesAlpha: boolean;
        field_1233: Uint8Array | null;
        field_1234: Uint8Array | null;
        field_1235: Uint8Array | null;
    } {
        if (this.field_1230 !== null) {
            arg0.push(this.field_1230.buffer);
        }
        if (this.field_1231 !== null) {
            arg0.push(this.field_1231.buffer);
        }
        if (this.field_1232 !== null) {
            arg0.push(this.field_1232.buffer);
        }
        if (this.field_1233 !== null) {
            arg0.push(this.field_1233.buffer);
        }
        if (this.field_1234 !== null) {
            arg0.push(this.field_1234.buffer);
        }
        if (this.field_1235 !== null) {
            arg0.push(this.field_1235.buffer);
        }
        return {
            field_1229: this.field_1229,
            field_1230: this.field_1230,
            field_1231: this.field_1231,
            field_1232: this.field_1232,
            modifiesAlpha: this.modifiesAlpha,
            field_1233: this.field_1233,
            field_1234: this.field_1234,
            field_1235: this.field_1235
        };
    }

    // 780 obf: bootstrap.yi._mak
    method_272(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_272(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1242 === field_4921) {
            method_4319.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_1230;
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
            let var10: Float32Array | null = this.field_1230;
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

    // 780 obf: bootstrap.yi._man
    method_274(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_274(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1242 === field_4921) {
            (method_4319.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4319.call)(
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
                this.method_1247(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_1246(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1230;
            let var6 = this.field_1233;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_498;
            }
            let var7 = arg0.method_269();
            let var8 = arg0.method_1232();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_498;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_493) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_492) !== 0)) {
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

    // 780 obf: bootstrap.yi._mas
    method_1246(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 780 obf: bootstrap.length
            length: number;
            // 780 obf: bootstrap._waq
            field_1119?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1230;
        let var3 = this.field_1233;
        const var4 = this.method_1233() && arg0.method_1233();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_498;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_269();
        let var7 = arg0.method_1232();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_498;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_1119 !== undefined) {
            const var9 = (arg2.field_1119.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_1119[var10 * 2 + 0] * 12;
                const var12 = arg2.field_1119[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_498;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_498;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_493) !== 0 || (var7[var15] & AnimationConstants.field_492) !== 0) {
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

    // 780 obf: bootstrap.yi._mau
    method_1247(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1230;
        let var3 = this.field_1233;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_498;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_269();
        let var6 = arg0.method_1232();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_498;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_498;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_498;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_493) !== 0 || (var6[var8] & AnimationConstants.field_492) !== 0) {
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

// 780 obf: bootstrap.yi.q
method_4319 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 780 obf: bootstrap._gbn
              method_269: () => { field_1236: unknown; field_1237: unknown; field_1238: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1236: unknown; field_1237: unknown; field_1238: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_269();
    }
    for (let var4 = 0; var4 < this.field_1230!.length; var4++) {
        const var5 = (this.field_1230![var4] as number & { field_1236: unknown }).field_1236;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1236;
        }
        const var7 = new Float32Array(3);
        (vec3.method_30 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_30)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1230![var4] as number & { field_1237: unknown }).field_1237;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1237;
        }
        const var10 = (quat4.method_28 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_28)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_25 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_25
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_960 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_960
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1230![var4] as number & { field_1238: unknown }).field_1238;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1238;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_30 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_30
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_22();
        mat4.method_53(var11, var7, var15);
        mat4.method_24(
            (this.field_1230![var4] as number & { field_1244: number[] | Float32Array<ArrayBufferLike> }).field_1244,
            var15,
            var15
        );
        const var16 = (this.field_1230![var4] as number & { field_1245: unknown }).field_1245;

        if (var16 !== -1) {
            const var17 = this.field_1230![var16 as number];
            var2 = (var17 as typeof var17 & { field_1246: unknown }).field_1246;
            if (var2 === undefined) {
                throw new Error('1099 ');
            }
        } else {
            var2 = mat4.method_22();
        }
        const var18 = mat4.method_22();
        mat4.method_24(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1230![var4] as number & { field_1246: number[] | Float32Array<ArrayBufferLike> }).field_1246 = var18;
        const var19 = mat4.method_22();
        mat4.method_24(
            var18,
            (this.field_1230![var4] as number & { field_1247: number[] | Float32Array<ArrayBufferLike> }).field_1247,
            var19
        );
        (this.field_1230![var4] as number & { field_1248: number[] | Float32Array<ArrayBufferLike> }).field_1248 = var19;
    }
};

// 780 obf: bootstrap.yi.u
method_4320 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1242 = field_4921;
    (this.field_1230 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_1096());
    arg1.method_1097();
    this.field_1229 = arg0.method_306();
    const var1 = arg0.method_306();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_306();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1230!.length; var4++) {
        if (var4 === var2) {
            method_4322.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_306();
            } else {
                var2 = -1;
            }
        } else {
            method_4323.call(this, arg1, var4);
        }
    }
};

// 780 obf: bootstrap.yi.F
const method_4322 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: bootstrap._lie
        method_1095: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_306();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4926) !== 0) {
        var2[0] = arg2.method_308();
    }
    if ((var1 & field_4927) !== 0) {
        var2[1] = arg2.method_308();
    }
    if ((var1 & field_4928) !== 0) {
        var2[2] = arg2.method_308();
    }
    if ((var1 & field_4929) !== 0) {
        var3[0] = arg2.method_308() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4930) !== 0) {
        var3[1] = arg2.method_308() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4931) !== 0) {
        var3[2] = arg2.method_308() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4932) !== 0) {
        var4[0] = arg2.method_308() / 4095;
    }
    if ((var1 & field_4933) !== 0) {
        var4[1] = arg2.method_308() / 4095;
    }
    if ((var1 & field_4934) !== 0) {
        var4[2] = arg2.method_308() / 4095;
    }
    const var5 = arg0.method_1095(arg1);
    const var6 = quat4.create();
    quat4.method_957(field_4913, var3[0], var6);
    quat4.method_957(field_4914, var3[1], field_4911);
    quat4.method_957(field_4915, var3[2], field_4912);
    quat4.method_24(var6, field_4911);
    quat4.method_24(var6, field_4912);
    quat4.normalize(var6);
    (this.field_1230![arg1] as
        | number
        | {
              field_1245: number;
              field_1244: unknown;
              field_1249: unknown;
              field_1247: number[] | Float32Array<ArrayBufferLike>;
              field_1236: Float32Array<ArrayBufferLike>;
              field_1237: Float32Array<ArrayBufferLike>;
              field_1238: Float32Array<ArrayBufferLike>;
          }) = method_4324(
        var5 as {
            // 780 obf: bootstrap._fqi
            method_1090: () => { method_870: () => number };

            // 780 obf: bootstrap._ofs
            method_1094: () => unknown;

            // 780 obf: bootstrap._ofp
            method_1088: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 780 obf: bootstrap.yi.e
const method_4323 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: bootstrap._lie
        method_1095: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_1095(arg1);
    (this.field_1230![arg1] as
        | number
        | {
              field_1245: number;
              field_1244: unknown;
              field_1249: unknown;
              field_1247: number[] | Float32Array<ArrayBufferLike>;
              field_1236: Float32Array<ArrayBufferLike>;
              field_1237: Float32Array<ArrayBufferLike>;
              field_1238: Float32Array<ArrayBufferLike>;
          }) = method_4324(
        var1 as {
            // 780 obf: bootstrap._fqi
            method_1090: () => { method_870: () => number };

            // 780 obf: bootstrap._ofs
            method_1094: () => unknown;

            // 780 obf: bootstrap._ofp
            method_1088: () => unknown;
        },
        field_4922,
        field_4923,
        field_4924
    );
};

// 780 obf: bootstrap.yi.t
const method_4324 = (
    arg0: {
        // 780 obf: bootstrap._fqi
        method_1090: () => { method_870: () => number };

        // 780 obf: bootstrap._ofs
        method_1094: () => unknown;

        // 780 obf: bootstrap._ofp
        method_1088: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_1090();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_870();
    }
    const var3 = arg0.method_1094();
    const var4 = mat4.method_22();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1245: var2,
        field_1244: arg0.method_1088(),
        field_1249: var3,
        field_1247: var4,
        field_1236: arg1,
        field_1237: arg2,
        field_1238: arg3
    };
};

// 780 obf: bootstrap.yi.g
const method_4325 = (
    arg0: { method_1236: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 780 obf: bootstrap._mbk
        field_1239: number;
        // 780 obf: bootstrap._mbl
        field_1240: number;
        // 780 obf: bootstrap._mbm
        field_1241: number;
    }
): void => {
    const var1 = arg0.method_1236(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_1220 || arg2 === AnimTransformType.field_1221 || arg2 === AnimTransformType.field_1222 || arg2 === AnimTransformType.field_1219) {
                if (var3 > arg3.field_1239) {
                    arg3.field_1239 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1223 || arg2 === AnimTransformType.field_1225) {
                if (var3 > arg3.field_1240) {
                    arg3.field_1240 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1226 || arg2 === AnimTransformType.field_1227 || arg2 === AnimTransformType.field_1228) {
                if (var3 > arg3.field_1241) {
                    arg3.field_1241 = var3;
                }
            }
        }
    }
};

// 780 obf: bootstrap.yi.f
method_4321 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: bootstrap._cip
        method_1234: () => { method_1235: (arg0: number) => number; method_1236: (arg0: number) => number[] };

        // 780 obf: bootstrap._ciq
        getTransformCount: () => number;

        // 780 obf: bootstrap._cir
        method_1237: (arg0: number) => number;

        // 780 obf: bootstrap._ciz
        method_1238: (arg0: number) => number;

        // 780 obf: bootstrap._cit
        method_1239: (arg0: number) => number;

        // 780 obf: bootstrap._civ
        method_1240: (arg0: number) => number;

        // 780 obf: bootstrap._cix
        method_1241: (arg0: number) => number;

        // 780 obf: bootstrap._ciy
        method_1242: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 780 obf: bootstrap._jek
        method_1243: () => boolean;

        // 780 obf: bootstrap._jen
        method_1244: (arg0: number) => unknown[];

        // 780 obf: bootstrap._jei
        method_1245: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1242 = field_4920;
    this.field_1229 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_1234();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1239: 0,
        field_1240: 0,
        field_1241: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_1237(var7);
        const var9 = arg0.method_1238(var7);
        const var10 = var1.method_1235(var8);
        method_4325(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4325(var1, var9, AnimTransformType.field_1219, var6);
        }
    }
    var3 = var6.field_1239;
    var4 = var6.field_1240;
    var5 = var6.field_1241;
    if (var3 >= 0) {
        this.field_1230 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1230[var11 * 12] = 1;
            this.field_1230[var11 * 12 + 4] = 1;
            this.field_1230[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1231 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1232 = new Float32Array(AnimationConstants.field_483 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1232[var12 * AnimationConstants.field_483 + 2] = 1;
            this.field_1232[var12 * AnimationConstants.field_483 + 3] = 1;
        }
    }
    (vec3.method_22 as ((arg0: typeof field_4916) => number[]) & typeof vec3.method_22)(field_4916);
    (vec3.method_22 as ((arg0: typeof field_4917) => number[]) & typeof vec3.method_22)(field_4917);
    mat4.method_22(field_4918);
    (vec3.method_22 as ((arg0: typeof field_4919) => number[]) & typeof vec3.method_22)(field_4919);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_1237(var13);
        const var15 = arg0.method_1238(var13);
        const var16 = var1.method_1235(var14);
        const var17 = var1.method_1236(var14);
        field_4919[0] = arg0.method_1239(var13);
        field_4919[1] = arg0.method_1240(var13);
        field_4919[2] = arg0.method_1241(var13);
        const var18 = arg0.method_1242(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_492;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_493;
        }
        if (var16 === AnimTransformType.field_1219 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_1236(var20);
            field_4916[0] = field_4916[1] = field_4916[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_1243() && this.field_1230 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_1244(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_45(
                                this.field_1230,
                                arg2.method_1245(var25[var26], field_4910) as number[] | Float32Array<ArrayBufferLike>,
                                field_4909,
                                var24 * 12
                            );
                            field_4916[0] += field_4909[0];
                            field_4916[1] += field_4909[1];
                            field_4916[2] += field_4909[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4916[0] /= var22;
                field_4916[1] /= var22;
                field_4916[2] /= var22;
            }
            if (var16 === AnimTransformType.field_1219) {
                (vec3.add as ((arg0: typeof field_4916, arg1: typeof field_4919) => unknown[]) & typeof vec3.add)(field_4916, field_4919);
            }
            (vec3.method_25 as ((arg0: typeof field_4916, arg1: typeof field_4917) => number[]) & typeof vec3.method_25)(
                field_4916,
                field_4917
            );
        }
        if (var16 !== AnimTransformType.field_1219) {
            if (var16 === AnimTransformType.field_1221) {
                field_4919[0] = ((field_4919[0] & 16383) / 16384) * (Math.PI * 2);
                field_4919[1] = ((field_4919[1] & 16383) / 16384) * (Math.PI * 2);
                field_4919[2] = ((field_4919[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_1222 || var16 === AnimTransformType.field_1228) {
                (vec3.scale as ((arg0: typeof field_4919, arg1: number) => number[]) & typeof vec3.scale)(field_4919, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_1220 || var16 === AnimTransformType.field_1221 || var16 === AnimTransformType.field_1222) {
                        if (this.field_1233 === null) {
                            this.field_1233 = new Uint8Array(var3 + 1);
                        }
                        this.field_1233[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1223 || var16 === AnimTransformType.field_1225) {
                        if (this.field_1234 === null) {
                            this.field_1234 = new Uint8Array(var4 + 1);
                        }
                        this.field_1234[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1226 || var16 === AnimTransformType.field_1227 || var16 === AnimTransformType.field_1228) {
                        if (this.field_1235 === null) {
                            this.field_1235 = new Uint8Array(var5 + 1);
                        }
                        this.field_1235[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_1220) {
                        mat4.translate(field_4925, field_4919, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1221) {
                        quat4.method_957(field_4915, field_4919[2], field_4911);
                        quat4.method_957(field_4913, field_4919[0], field_4912);
                        quat4.method_24(field_4912, field_4911, field_4911);
                        quat4.method_957(field_4914, field_4919[1], field_4912);
                        quat4.method_24(field_4912, field_4911, field_4911);
                        mat4.translate(field_4925, field_4917, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                        mat4.method_53(field_4911, field_4916, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1222) {
                        mat4.translate(field_4925, field_4917, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                        mat4.scale(field_4925, field_4919, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                        mat4.translate(field_4925, field_4916, field_4918);
                        mat4.method_42(field_4918, this.field_1230!, this.field_1230, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1223) {
                        this.field_1231![var28 * 4 + 3] -= (field_4919[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_1225) {
                        this.field_1231![var28 * 4 + 0] += field_4919[0];
                        this.field_1231![var28 * 4 + 1] += field_4919[1];
                        this.field_1231![var28 * 4 + 2] += field_4919[2];
                    } else if (var16 === AnimTransformType.field_1226) {
                        this.field_1232![var28 * AnimationConstants.field_483 + 0] += field_4919[0];
                        this.field_1232![var28 * AnimationConstants.field_483 + 1] += field_4919[1];
                    } else if (var16 === AnimTransformType.field_1227) {
                        this.field_1232![var28 * AnimationConstants.field_483 + 4] += field_4919[0];
                    } else if (var16 === AnimTransformType.field_1228) {
                        this.field_1232![var28 * AnimationConstants.field_483 + 2] *= field_4919[0];
                        this.field_1232![var28 * AnimationConstants.field_483 + 3] *= field_4919[1];
                    }
                }
            }
        }
    }
};
