import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 822 obf: e.eit.p
let method_6360: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 822 obf: e._rh
              method_5842: () => { field_7731: unknown; field_7732: unknown; field_7733: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 822 obf: e.eit.t
let method_6361: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 822 obf: e.eit.g
let method_6362: (
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: e._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 822 obf: e._cug
        getTransformCount: () => number;

        // 822 obf: e._cuh
        getTransformIndex: (arg0: number) => number;

        // 822 obf: e._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 822 obf: e._cui
        getTransformX: (arg0: number) => number;

        // 822 obf: e._internal_cuk
        getTransformY: (arg0: number) => number;

        // 822 obf: e._cum
        getTransformZ: (arg0: number) => number;

        // 822 obf: e._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 822 obf: e._pic
        method_5940: () => boolean;

        // 822 obf: e._pie
        method_5941: (arg0: number) => unknown[];

        // 822 obf: e._pib
        method_5942: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 822 obf: e.eit.B
const field_8350 = vec3.create();
// 822 obf: e.eit.x
const field_8351 = vec3.create();
// 822 obf: e.eit.k
const field_8352 = quat4.create();
// 822 obf: e.eit.n
const field_8353 = quat4.create();
// 822 obf: e.eit.l
const field_8354 = [1, 0, 0];
// 822 obf: e.eit.c
const field_8355 = [0, 1, 0];
// 822 obf: e.eit.u
const field_8356 = [0, 0, 1];
// 822 obf: e.eit.r
const field_8357 = vec3.create();
// 822 obf: e.eit.D
const field_8358 = vec3.create();
// 822 obf: e.eit.F
const field_8359 = mat4_.identity();
// 822 obf: e.eit.y
const field_8360 = vec3.create();
// 822 obf: e.eit.o
const field_8361 = 0;
// 822 obf: e.eit.m
const field_8362 = 1;
// 822 obf: e.eit.H
const field_8363 = new Float32Array([0, 0, 0]);
// 822 obf: e.eit.q
const field_8364 = quat4.create();
quat4.calculateW(field_8364);
// 822 obf: e.eit.j
const field_8365 = new Float32Array([1, 1, 1]);
// 822 obf: e.eit.v
const field_8366 = AnimationConstants.field_7361;
// 822 obf: e.eit.d
const field_8367 = 1;
// 822 obf: e.eit.b
const field_8368 = 2;
// 822 obf: e.eit.J
const field_8369 = 4;
// 822 obf: e.eit.C
const field_8370 = 8;
// 822 obf: e.eit.A
const field_8371 = 16;
// 822 obf: e.eit.z
const field_8372 = 32;
// 822 obf: e.eit.a
const field_8373 = 64;
// 822 obf: e.eit.I
const field_8374 = 128;
// 822 obf: e.eit.G
const field_8375 = 256;
// 822 obf: e.eit
export class AnimationFrameRT7 {
    // 822 obf: e.eit._sv
    field_7736!: number;
    // 822 obf: e.eit._mjn
    field_7724!: number;
    // 822 obf: e.eit._mjg
    field_7725: Float32Array | null;
    // 822 obf: e.eit._mji
    field_7726: Float32Array | null;
    // 822 obf: e.eit._mjj
    field_7727: Float32Array | null;
    // 822 obf: e.eit._bvs
    modifiesAlpha: boolean;
    // 822 obf: e.eit._mjk
    field_7728: Uint8Array | null;
    // 822 obf: e.eit._mjl
    field_7729: Uint8Array | null;
    // 822 obf: e.eit._mjm
    field_7730: Uint8Array | null;
    // 822 obf: e.eit._re
    private readonly field_7737: boolean;

    // 822 obf: e.eit.<init>
    constructor(
        arg0?: {
            // 822 obf: e._cuf
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 822 obf: e._cug
            getTransformCount: () => number;

            // 822 obf: e._cuh
            getTransformIndex: (arg0: number) => number;

            // 822 obf: e._cuq
            getTransformParentOrigin: (arg0: number) => number;

            // 822 obf: e._cui
            getTransformX: (arg0: number) => number;

            // 822 obf: e._internal_cuk
            getTransformY: (arg0: number) => number;

            // 822 obf: e._cum
            getTransformZ: (arg0: number) => number;

            // 822 obf: e._cuo
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 822 obf: e._pic
            method_5940: () => boolean;

            // 822 obf: e._pie
            method_5941: (arg0: number) => unknown[];

            // 822 obf: e._pib
            method_5942: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 822 obf: e._mjn
            field_7724: number;
            // 822 obf: e._mjg
            field_7725: Float32Array;
            // 822 obf: e._mji
            field_7726: Float32Array;
            // 822 obf: e._mjj
            field_7727: Float32Array;
            // 822 obf: e._bvs
            modifiesAlpha: boolean;
            // 822 obf: e._mjk
            field_7728: Uint8Array;
            // 822 obf: e._mjl
            field_7729: Uint8Array;
            // 822 obf: e._mjm
            field_7730: Uint8Array;
        }
    ) {
        this.field_7725 = null;
        this.field_7726 = null;
        this.field_7727 = null;
        this.modifiesAlpha = false;
        this.field_7728 = null;
        this.field_7729 = null;
        this.field_7730 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1527 ');
                } else {
                    this.field_7724 = arg5.field_7724;
                    this.field_7725 = arg5.field_7725;
                    this.field_7726 = arg5.field_7726;
                    this.field_7727 = arg5.field_7727;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_7728 = arg5.field_7728;
                    this.field_7729 = arg5.field_7729;
                    this.field_7730 = arg5.field_7730;
                }
            } else {
                method_6361.call(this, arg3, arg4);
            }
        } else {
            method_6362.call(this, arg0, arg1, arg2);
        }

        this.field_7737 = true;
        if (this.field_7728 !== undefined && this.field_7728 !== null) {
            for (let var1 = 0; var1 < this.field_7728.length; ++var1) {
                if (this.field_7728[var1] !== 0) {
                    this.field_7737 = false;
                    break;
                }
            }
        }
    }

    // 822 obf: e.eit._rf
    method_5939(): boolean {
        return this.field_7737;
    }

    // 822 obf: e.eit._rg
    method_5948(): number {
        return this.field_7724;
    }

    // 822 obf: e.eit._rh
    method_5842(): Float32Array | null {
        return this.field_7725 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 822 obf: e.eit._ri
    method_5843(): Float32Array | null {
        return this.field_7726 ?? AnimationConstants.field_7376;
    }

    // 822 obf: e.eit._rk
    method_5949(): Float32Array | null {
        return this.field_7727 ?? AnimationConstants.field_7377;
    }

    // 822 obf: e.eit._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: e.eit._ro
    method_5938(): Uint8Array | null {
        return this.field_7728 ?? AnimationConstants.field_7378;
    }

    // 822 obf: e.eit._rq
    method_5950(): Uint8Array | null {
        return this.field_7729 ?? AnimationConstants.field_7379;
    }

    // 822 obf: e.eit._rt
    method_5951(): Uint8Array | null {
        return this.field_7730 ?? AnimationConstants.field_7380;
    }

    // 822 obf: e.eit._rv
    serialize(arg0: unknown[]): {
        field_7724: number;
        field_7725: Float32Array | null;
        field_7726: Float32Array | null;
        field_7727: Float32Array | null;
        modifiesAlpha: boolean;
        field_7728: Uint8Array | null;
        field_7729: Uint8Array | null;
        field_7730: Uint8Array | null;
    } {
        if (this.field_7725 !== null) {
            arg0.push(this.field_7725.buffer);
        }
        if (this.field_7726 !== null) {
            arg0.push(this.field_7726.buffer);
        }
        if (this.field_7727 !== null) {
            arg0.push(this.field_7727.buffer);
        }
        if (this.field_7728 !== null) {
            arg0.push(this.field_7728.buffer);
        }
        if (this.field_7729 !== null) {
            arg0.push(this.field_7729.buffer);
        }
        if (this.field_7730 !== null) {
            arg0.push(this.field_7730.buffer);
        }
        return {
            field_7724: this.field_7724,
            field_7725: this.field_7725,
            field_7726: this.field_7726,
            field_7727: this.field_7727,
            modifiesAlpha: this.modifiesAlpha,
            field_7728: this.field_7728,
            field_7729: this.field_7729,
            field_7730: this.field_7730
        };
    }

    // 822 obf: e.eit._rx
    method_5952(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_5952(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_7736 === field_8362) {
            method_6360.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_7725;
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
            let var10: Float32Array | null = this.field_7725;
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

    // 822 obf: e.eit._sb
    method_5953(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_5953(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_7736 === field_8362) {
            (method_6360.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_6360.call)(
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
                this.method_5955(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_5954(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_7725;
            let var6 = this.field_7728;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7378;
            }
            let var7 = arg0.method_5842();
            let var8 = arg0.method_5938();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_7378;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_7373) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_7372) !== 0)) {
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

    // 822 obf: e.eit._sg
    method_5954(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 822 obf: e.length
            length: number;
            // 822 obf: e._sow
            field_7716?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_7725;
        let var3 = this.field_7728;
        const var4 = this.method_5939() && arg0.method_5939();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7378;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_5842();
        let var7 = arg0.method_5938();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_7378;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_7716 !== undefined) {
            const var9 = (arg2.field_7716.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_7716[var10 * 2 + 0] * 12;
                const var12 = arg2.field_7716[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_7378;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_7378;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_7373) !== 0 || (var7[var15] & AnimationConstants.field_7372) !== 0) {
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

    // 822 obf: e.eit._si
    method_5955(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_7725;
        let var3 = this.field_7728;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7378;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_5842();
        let var6 = arg0.method_5938();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_7378;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_7378;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7378;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_7373) !== 0 || (var6[var8] & AnimationConstants.field_7372) !== 0) {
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

// 822 obf: e.eit.p
method_6360 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 822 obf: e._rh
              method_5842: () => { field_7731: unknown; field_7732: unknown; field_7733: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_7731: unknown; field_7732: unknown; field_7733: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_5842();
    }
    for (let var4 = 0; var4 < this.field_7725!.length; var4++) {
        const var5 = (this.field_7725![var4] as number & { field_7731: unknown }).field_7731;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_7731;
        }
        const var7 = new Float32Array(3);
        (
            vec3.lerp as ((
                arg0: typeof var5,
                arg1: typeof var6,
                arg2: number,
                arg3: typeof var7
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.lerp
        )(var5, var6, arg1, var7);
        const var8 = (this.field_7725![var4] as number & { field_7732: unknown }).field_7732;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_7732;
        }
        const var10 = (quat4.dot as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.dot)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (quat4.negate as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) & typeof quat4.negate)(
                var9,
                var1
            );
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.slerp as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.slerp
        )(var8, var1, arg1, var11);
        const var12 = (this.field_7725![var4] as number & { field_7733: unknown }).field_7733;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_7733;
        }
        const var14 = new Float32Array(3);
        (
            vec3.lerp as ((
                arg0: typeof var12,
                arg1: typeof var13,
                arg2: number,
                arg3: typeof var14
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.lerp
        )(var12, var13, arg1, var14);
        const var15 = mat4_.identity();
        mat4_.fromRotationTranslation(var11, var7, var15);
        mat4_.multiply(
            (this.field_7725![var4] as number & { field_7738: number[] | Float32Array<ArrayBufferLike> }).field_7738,
            var15,
            var15
        );
        const var16 = (this.field_7725![var4] as number & { field_7739: unknown }).field_7739;

        if (var16 !== -1) {
            const var17 = this.field_7725![var16 as number];
            var2 = (var17 as typeof var17 & { field_7740: unknown }).field_7740;
            if (var2 === undefined) {
                throw new Error('1528 ');
            }
        } else {
            var2 = mat4_.identity();
        }
        const var18 = mat4_.identity();
        mat4_.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_7725![var4] as number & { field_7740: number[] | Float32Array<ArrayBufferLike> }).field_7740 = var18;
        const var19 = mat4_.identity();
        mat4_.multiply(
            var18,
            (this.field_7725![var4] as number & { field_7741: number[] | Float32Array<ArrayBufferLike> }).field_7741,
            var19
        );
        (this.field_7725![var4] as number & { field_7742: number[] | Float32Array<ArrayBufferLike> }).field_7742 = var19;
    }
};

// 822 obf: e.eit.t
method_6361 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_7736 = field_8362;
    (this.field_7725 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_5943());
    arg1.method_5944();
    this.field_7724 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_7725!.length; var4++) {
        if (var4 === var2) {
            method_6363.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_6364.call(this, arg1, var4);
        }
    }
};

// 822 obf: e.eit.E
const method_6363 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: e._sel
        method_5945: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_8367) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8368) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8369) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8370) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8371) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8372) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8373) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8374) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8375) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_5945(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_8354, var3[0], var6);
    quat4.fromAngleAxis(field_8355, var3[1], field_8352);
    quat4.fromAngleAxis(field_8356, var3[2], field_8353);
    quat4.multiply(var6, field_8352);
    quat4.multiply(var6, field_8353);
    quat4.normalize(var6);
    (this.field_7725![arg1] as
        | number
        | {
              field_7739: number;
              field_7738: unknown;
              field_7743: unknown;
              field_7741: number[] | Float32Array<ArrayBufferLike>;
              field_7731: Float32Array<ArrayBufferLike>;
              field_7732: Float32Array<ArrayBufferLike>;
              field_7733: Float32Array<ArrayBufferLike>;
          }) = method_6365(
        var5 as {
            // 822 obf: e._fdh
            getParent: () => { method_5839: () => number };

            // 822 obf: e._fdn
            method_5946: () => unknown;

            // 822 obf: e._fdd
            method_5947: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 822 obf: e.eit.e
const method_6364 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: e._sel
        method_5945: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_5945(arg1);
    (this.field_7725![arg1] as
        | number
        | {
              field_7739: number;
              field_7738: unknown;
              field_7743: unknown;
              field_7741: number[] | Float32Array<ArrayBufferLike>;
              field_7731: Float32Array<ArrayBufferLike>;
              field_7732: Float32Array<ArrayBufferLike>;
              field_7733: Float32Array<ArrayBufferLike>;
          }) = method_6365(
        var1 as {
            // 822 obf: e._fdh
            getParent: () => { method_5839: () => number };

            // 822 obf: e._fdn
            method_5946: () => unknown;

            // 822 obf: e._fdd
            method_5947: () => unknown;
        },
        field_8363,
        field_8364,
        field_8365
    );
};

// 822 obf: e.eit.s
const method_6365 = (
    arg0: {
        // 822 obf: e._fdh
        getParent: () => { method_5839: () => number };

        // 822 obf: e._fdn
        method_5946: () => unknown;

        // 822 obf: e._fdd
        method_5947: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_5839();
    }
    const var3 = arg0.method_5946();
    const var4 = mat4_.identity();
    mat4_.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_7739: var2,
        field_7738: arg0.method_5947(),
        field_7743: var3,
        field_7741: var4,
        field_7731: arg1,
        field_7732: arg2,
        field_7733: arg3
    };
};

// 822 obf: e.eit.h
const method_6366 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 822 obf: e._tc
        field_7734: number;
        // 822 obf: e._mky
        field_7681: number;
        // 822 obf: e._tf
        field_7735: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_7734) {
                    arg3.field_7734 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_7681) {
                    arg3.field_7681 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_7735) {
                    arg3.field_7735 = var3;
                }
            }
        }
    }
};

// 822 obf: e.eit.g
method_6362 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: e._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 822 obf: e._cug
        getTransformCount: () => number;

        // 822 obf: e._cuh
        getTransformIndex: (arg0: number) => number;

        // 822 obf: e._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 822 obf: e._cui
        getTransformX: (arg0: number) => number;

        // 822 obf: e._internal_cuk
        getTransformY: (arg0: number) => number;

        // 822 obf: e._cum
        getTransformZ: (arg0: number) => number;

        // 822 obf: e._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 822 obf: e._pic
        method_5940: () => boolean;

        // 822 obf: e._pie
        method_5941: (arg0: number) => unknown[];

        // 822 obf: e._pib
        method_5942: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_7736 = field_8361;
    this.field_7724 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_7734: 0,
        field_7681: 0,
        field_7735: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_6366(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_6366(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_7734;
    var4 = var6.field_7681;
    var5 = var6.field_7735;
    if (var3 >= 0) {
        this.field_7725 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_7725[var11 * 12] = 1;
            this.field_7725[var11 * 12 + 4] = 1;
            this.field_7725[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_7726 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_7727 = new Float32Array(AnimationConstants.field_7363 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_7727[var12 * AnimationConstants.field_7363 + 2] = 1;
            this.field_7727[var12 * AnimationConstants.field_7363 + 3] = 1;
        }
    }
    vec3.identity(field_8357);
    vec3.identity(field_8358);
    mat4_.identity(field_8359);
    vec3.identity(field_8360);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_8360[0] = arg0.getTransformX(var13);
        field_8360[1] = arg0.getTransformY(var13);
        field_8360[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_7372;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_7373;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_8357[0] = field_8357[1] = field_8357[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_5940() && this.field_7725 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_5941(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4_.method_5477(
                                this.field_7725,
                                arg2.method_5942(var25[var26], field_8351) as number[] | Float32Array<ArrayBufferLike>,
                                field_8350,
                                var24 * 12
                            );
                            field_8357[0] += field_8350[0];
                            field_8357[1] += field_8350[1];
                            field_8357[2] += field_8350[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_8357[0] /= var22;
                field_8357[1] /= var22;
                field_8357[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_8357, field_8360);
            }
            vec3.negate(field_8357, field_8358);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_8360[0] = ((field_8360[0] & 16383) / 16384) * (Math.PI * 2);
                field_8360[1] = ((field_8360[1] & 16383) / 16384) * (Math.PI * 2);
                field_8360[2] = ((field_8360[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_8360, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_7728 === null) {
                            this.field_7728 = new Uint8Array(var3 + 1);
                        }
                        this.field_7728[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_7729 === null) {
                            this.field_7729 = new Uint8Array(var4 + 1);
                        }
                        this.field_7729[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_7730 === null) {
                            this.field_7730 = new Uint8Array(var5 + 1);
                        }
                        this.field_7730[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4_.translate(field_8366, field_8360, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_8356, field_8360[2], field_8352);
                        quat4.fromAngleAxis(field_8354, field_8360[0], field_8353);
                        quat4.multiply(field_8353, field_8352, field_8352);
                        quat4.fromAngleAxis(field_8355, field_8360[1], field_8353);
                        quat4.multiply(field_8353, field_8352, field_8352);
                        mat4_.translate(field_8366, field_8358, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                        mat4_.fromRotationTranslation(field_8352, field_8357, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4_.translate(field_8366, field_8358, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                        mat4_.scale(field_8366, field_8360, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                        mat4_.translate(field_8366, field_8357, field_8359);
                        mat4_.method_5475(field_8359, this.field_7725!, this.field_7725, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_7726![var28 * 4 + 3] -= (field_8360[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_7726![var28 * 4 + 0] += field_8360[0];
                        this.field_7726![var28 * 4 + 1] += field_8360[1];
                        this.field_7726![var28 * 4 + 2] += field_8360[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_7727![var28 * AnimationConstants.field_7363 + 0] += field_8360[0];
                        this.field_7727![var28 * AnimationConstants.field_7363 + 1] += field_8360[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_7727![var28 * AnimationConstants.field_7363 + 4] += field_8360[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_7727![var28 * AnimationConstants.field_7363 + 2] *= field_8360[0];
                        this.field_7727![var28 * AnimationConstants.field_7363 + 3] *= field_8360[1];
                    }
                }
            }
        }
    }
};
