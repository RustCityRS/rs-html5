import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 780 obf: e.eit.p
let method_6094: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 780 obf: e._rh
              method_5579: () => { field_7369: unknown; field_7370: unknown; field_7371: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 780 obf: e.eit.t
let method_6095: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 780 obf: e.eit.g
let method_6096: (
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: e._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 780 obf: e._cug
        getTransformCount: () => number;

        // 780 obf: e._cuh
        getTransformIndex: (arg0: number) => number;

        // 780 obf: e._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 780 obf: e._cui
        getTransformX: (arg0: number) => number;

        // 780 obf: e._cuk
        getTransformY: (arg0: number) => number;

        // 780 obf: e._cum
        getTransformZ: (arg0: number) => number;

        // 780 obf: e._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 780 obf: e._pic
        method_5677: () => boolean;

        // 780 obf: e._pie
        method_5678: (arg0: number) => unknown[];

        // 780 obf: e._pib
        method_5679: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 780 obf: e.eit.B
const field_7986 = vec3.create();
// 780 obf: e.eit.x
const field_7987 = vec3.create();
// 780 obf: e.eit.k
const field_7988 = quat4.create();
// 780 obf: e.eit.n
const field_7989 = quat4.create();
// 780 obf: e.eit.l
const field_7990 = [1, 0, 0];
// 780 obf: e.eit.c
const field_7991 = [0, 1, 0];
// 780 obf: e.eit.u
const field_7992 = [0, 0, 1];
// 780 obf: e.eit.r
const field_7993 = vec3.create();
// 780 obf: e.eit.D
const field_7994 = vec3.create();
// 780 obf: e.eit.F
const field_7995 = mat4_.identity();
// 780 obf: e.eit.y
const field_7996 = vec3.create();
// 780 obf: e.eit.o
const field_7997 = 0;
// 780 obf: e.eit.m
const field_7998 = 1;
// 780 obf: e.eit.H
const field_7999 = new Float32Array([0, 0, 0]);
// 780 obf: e.eit.q
const field_8000 = quat4.create();
quat4.calculateW(field_8000);
// 780 obf: e.eit.j
const field_8001 = new Float32Array([1, 1, 1]);
// 780 obf: e.eit.v
const field_8002 = AnimationConstants._internal_sst;
// 780 obf: e.eit.d
const field_8003 = 1;
// 780 obf: e.eit.b
const field_8004 = 2;
// 780 obf: e.eit.J
const field_8005 = 4;
// 780 obf: e.eit.C
const field_8006 = 8;
// 780 obf: e.eit.A
const field_8007 = 16;
// 780 obf: e.eit.z
const field_8008 = 32;
// 780 obf: e.eit.a
const field_8009 = 64;
// 780 obf: e.eit.I
const field_8010 = 128;
// 780 obf: e.eit.G
const field_8011 = 256;
// 780 obf: e.eit
export class AnimationFrameRT7 {
    // 780 obf: e.eit._sv
    field_7374!: number;
    // 780 obf: e.eit._lzy
    field_7362!: number;
    // 780 obf: e.eit._lzo
    field_7363: Float32Array | null;
    // 780 obf: e.eit._lzq
    field_7364: Float32Array | null;
    // 780 obf: e.eit._lzs
    field_7365: Float32Array | null;
    // 780 obf: e.eit._bvj
    modifiesAlpha: boolean;
    // 780 obf: e.eit._lzt
    field_7366: Uint8Array | null;
    // 780 obf: e.eit._lzv
    field_7367: Uint8Array | null;
    // 780 obf: e.eit._lzx
    field_7368: Uint8Array | null;
    // 780 obf: e.eit._re
    private readonly field_7375: boolean;

    // 780 obf: e.eit.<init>
    constructor(
        arg0?: {
            // 780 obf: e._cuf
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 780 obf: e._cug
            getTransformCount: () => number;

            // 780 obf: e._cuh
            getTransformIndex: (arg0: number) => number;

            // 780 obf: e._cuq
            getTransformParentOrigin: (arg0: number) => number;

            // 780 obf: e._cui
            getTransformX: (arg0: number) => number;

            // 780 obf: e._cuk
            getTransformY: (arg0: number) => number;

            // 780 obf: e._cum
            getTransformZ: (arg0: number) => number;

            // 780 obf: e._cuo
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 780 obf: e._pic
            method_5677: () => boolean;

            // 780 obf: e._pie
            method_5678: (arg0: number) => unknown[];

            // 780 obf: e._pib
            method_5679: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 780 obf: e._lzy
            field_7362: number;
            // 780 obf: e._lzo
            field_7363: Float32Array;
            // 780 obf: e._lzq
            field_7364: Float32Array;
            // 780 obf: e._lzs
            field_7365: Float32Array;
            // 780 obf: e._bvj
            modifiesAlpha: boolean;
            // 780 obf: e._lzt
            field_7366: Uint8Array;
            // 780 obf: e._lzv
            field_7367: Uint8Array;
            // 780 obf: e._lzx
            field_7368: Uint8Array;
        }
    ) {
        this.field_7363 = null;
        this.field_7364 = null;
        this.field_7365 = null;
        this.modifiesAlpha = false;
        this.field_7366 = null;
        this.field_7367 = null;
        this.field_7368 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1527 ');
                } else {
                    this.field_7362 = arg5.field_7362;
                    this.field_7363 = arg5.field_7363;
                    this.field_7364 = arg5.field_7364;
                    this.field_7365 = arg5.field_7365;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_7366 = arg5.field_7366;
                    this.field_7367 = arg5.field_7367;
                    this.field_7368 = arg5.field_7368;
                }
            } else {
                method_6095.call(this, arg3, arg4);
            }
        } else {
            method_6096.call(this, arg0, arg1, arg2);
        }

        this.field_7375 = true;
        if (this.field_7366 !== undefined && this.field_7366 !== null) {
            for (let var1 = 0; var1 < this.field_7366.length; ++var1) {
                if (this.field_7366[var1] !== 0) {
                    this.field_7375 = false;
                    break;
                }
            }
        }
    }

    // 780 obf: e.eit._rf
    method_5676(): boolean {
        return this.field_7375;
    }

    // 780 obf: e.eit._rg
    method_5684(): number {
        return this.field_7362;
    }

    // 780 obf: e.eit._rh
    method_5579(): Float32Array | null {
        return this.field_7363 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 780 obf: e.eit._ri
    method_5580(): Float32Array | null {
        return this.field_7364 ?? AnimationConstants.field_7010;
    }

    // 780 obf: e.eit._rk
    method_5685(): Float32Array | null {
        return this.field_7365 ?? AnimationConstants.field_7011;
    }

    // 780 obf: e.eit._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 780 obf: e.eit._ro
    method_5675(): Uint8Array | null {
        return this.field_7366 ?? AnimationConstants.field_7012;
    }

    // 780 obf: e.eit._rq
    method_5686(): Uint8Array | null {
        return this.field_7367 ?? AnimationConstants.field_7013;
    }

    // 780 obf: e.eit._rt
    method_5687(): Uint8Array | null {
        return this.field_7368 ?? AnimationConstants.field_7014;
    }

    // 780 obf: e.eit._rv
    serialize(arg0: unknown[]): {
        field_7362: number;
        field_7363: Float32Array | null;
        field_7364: Float32Array | null;
        field_7365: Float32Array | null;
        modifiesAlpha: boolean;
        field_7366: Uint8Array | null;
        field_7367: Uint8Array | null;
        field_7368: Uint8Array | null;
    } {
        if (this.field_7363 !== null) {
            arg0.push(this.field_7363.buffer);
        }
        if (this.field_7364 !== null) {
            arg0.push(this.field_7364.buffer);
        }
        if (this.field_7365 !== null) {
            arg0.push(this.field_7365.buffer);
        }
        if (this.field_7366 !== null) {
            arg0.push(this.field_7366.buffer);
        }
        if (this.field_7367 !== null) {
            arg0.push(this.field_7367.buffer);
        }
        if (this.field_7368 !== null) {
            arg0.push(this.field_7368.buffer);
        }
        return {
            field_7362: this.field_7362,
            field_7363: this.field_7363,
            field_7364: this.field_7364,
            field_7365: this.field_7365,
            modifiesAlpha: this.modifiesAlpha,
            field_7366: this.field_7366,
            field_7367: this.field_7367,
            field_7368: this.field_7368
        };
    }

    // 780 obf: e.eit._rx
    method_5688(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_5688(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_7374 === field_7998) {
            method_6094.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_7363;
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
            let var10: Float32Array | null = this.field_7363;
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

    // 780 obf: e.eit._sb
    method_5689(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_5689(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_7374 === field_7998) {
            (method_6094.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_6094.call)(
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
                this.method_5691(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_5690(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_7363;
            let var6 = this.field_7366;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7012;
            }
            let var7 = arg0.method_5579();
            let var8 = arg0.method_5675();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_7012;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_7007) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_7006) !== 0)) {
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

    // 780 obf: e.eit._sg
    method_5690(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 780 obf: e.length
            length: number;
            // 780 obf: e._sow
            field_7354?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_7363;
        let var3 = this.field_7366;
        const var4 = this.method_5676() && arg0.method_5676();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7012;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_5579();
        let var7 = arg0.method_5675();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_7012;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_7354 !== undefined) {
            const var9 = (arg2.field_7354.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_7354[var10 * 2 + 0] * 12;
                const var12 = arg2.field_7354[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_7012;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_7012;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_7007) !== 0 || (var7[var15] & AnimationConstants.field_7006) !== 0) {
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

    // 780 obf: e.eit._si
    method_5691(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_7363;
        let var3 = this.field_7366;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7012;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_5579();
        let var6 = arg0.method_5675();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_7012;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_7012;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7012;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_7007) !== 0 || (var6[var8] & AnimationConstants.field_7006) !== 0) {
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

// 780 obf: e.eit.p
method_6094 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 780 obf: e._rh
              method_5579: () => { field_7369: unknown; field_7370: unknown; field_7371: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_7369: unknown; field_7370: unknown; field_7371: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_5579();
    }
    for (let var4 = 0; var4 < this.field_7363!.length; var4++) {
        const var5 = (this.field_7363![var4] as number & { field_7369: unknown }).field_7369;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_7369;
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
        const var8 = (this.field_7363![var4] as number & { field_7370: unknown }).field_7370;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_7370;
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
        const var12 = (this.field_7363![var4] as number & { field_7371: unknown }).field_7371;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_7371;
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
            (this.field_7363![var4] as number & { field_7376: number[] | Float32Array<ArrayBufferLike> }).field_7376,
            var15,
            var15
        );
        const var16 = (this.field_7363![var4] as number & { field_7377: unknown }).field_7377;

        if (var16 !== -1) {
            const var17 = this.field_7363![var16 as number];
            var2 = (var17 as typeof var17 & { field_7378: unknown }).field_7378;
            if (var2 === undefined) {
                throw new Error('1528 ');
            }
        } else {
            var2 = mat4_.identity();
        }
        const var18 = mat4_.identity();
        mat4_.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_7363![var4] as number & { field_7378: number[] | Float32Array<ArrayBufferLike> }).field_7378 = var18;
        const var19 = mat4_.identity();
        mat4_.multiply(
            var18,
            (this.field_7363![var4] as number & { field_7379: number[] | Float32Array<ArrayBufferLike> }).field_7379,
            var19
        );
        (this.field_7363![var4] as number & { field_7380: number[] | Float32Array<ArrayBufferLike> }).field_7380 = var19;
    }
};

// 780 obf: e.eit.t
method_6095 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_7374 = field_7998;
    (this.field_7363 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_5680());
    arg1.method_5681();
    this.field_7362 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_7363!.length; var4++) {
        if (var4 === var2) {
            method_6097.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_6098.call(this, arg1, var4);
        }
    }
};

// 780 obf: e.eit.E
const method_6097 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: e._sel
        method_5682: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_8003) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8004) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8005) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8006) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8007) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8008) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8009) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8010) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8011) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_5682(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_7990, var3[0], var6);
    quat4.fromAngleAxis(field_7991, var3[1], field_7988);
    quat4.fromAngleAxis(field_7992, var3[2], field_7989);
    quat4.multiply(var6, field_7988);
    quat4.multiply(var6, field_7989);
    quat4.normalize(var6);
    (this.field_7363![arg1] as
        | number
        | {
              field_7377: number;
              field_7376: unknown;
              field_7381: unknown;
              field_7379: number[] | Float32Array<ArrayBufferLike>;
              field_7369: Float32Array<ArrayBufferLike>;
              field_7370: Float32Array<ArrayBufferLike>;
              field_7371: Float32Array<ArrayBufferLike>;
          }) = method_6099(
        var5 as {
            // 780 obf: e._fdh
            getParent: () => { method_5576: () => number };

            // 780 obf: e._fdn
            method_5683: () => unknown;

            // 780 obf: e._internal_fdd
            _internal_fdd: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 780 obf: e.eit.e
const method_6098 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: e._sel
        method_5682: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_5682(arg1);
    (this.field_7363![arg1] as
        | number
        | {
              field_7377: number;
              field_7376: unknown;
              field_7381: unknown;
              field_7379: number[] | Float32Array<ArrayBufferLike>;
              field_7369: Float32Array<ArrayBufferLike>;
              field_7370: Float32Array<ArrayBufferLike>;
              field_7371: Float32Array<ArrayBufferLike>;
          }) = method_6099(
        var1 as {
            // 780 obf: e._fdh
            getParent: () => { method_5576: () => number };

            // 780 obf: e._fdn
            method_5683: () => unknown;

            // 780 obf: e._internal_fdd
            _internal_fdd: () => unknown;
        },
        field_7999,
        field_8000,
        field_8001
    );
};

// 780 obf: e.eit.s
const method_6099 = (
    arg0: {
        // 780 obf: e._fdh
        getParent: () => { method_5576: () => number };

        // 780 obf: e._fdn
        method_5683: () => unknown;

        // 780 obf: e._internal_fdd
        _internal_fdd: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_5576();
    }
    const var3 = arg0.method_5683();
    const var4 = mat4_.identity();
    mat4_.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_7377: var2,
        field_7376: arg0._internal_fdd(),
        field_7381: var3,
        field_7379: var4,
        field_7369: arg1,
        field_7370: arg2,
        field_7371: arg3
    };
};

// 780 obf: e.eit.h
const method_6100 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 780 obf: e._tc
        field_7372: number;
        // 780 obf: e._mbl
        field_7319: number;
        // 780 obf: e._tf
        field_7373: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_7372) {
                    arg3.field_7372 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_7319) {
                    arg3.field_7319 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_7373) {
                    arg3.field_7373 = var3;
                }
            }
        }
    }
};

// 780 obf: e.eit.g
method_6096 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 780 obf: e._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 780 obf: e._cug
        getTransformCount: () => number;

        // 780 obf: e._cuh
        getTransformIndex: (arg0: number) => number;

        // 780 obf: e._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 780 obf: e._cui
        getTransformX: (arg0: number) => number;

        // 780 obf: e._cuk
        getTransformY: (arg0: number) => number;

        // 780 obf: e._cum
        getTransformZ: (arg0: number) => number;

        // 780 obf: e._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 780 obf: e._pic
        method_5677: () => boolean;

        // 780 obf: e._pie
        method_5678: (arg0: number) => unknown[];

        // 780 obf: e._pib
        method_5679: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_7374 = field_7997;
    this.field_7362 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_7372: 0,
        field_7319: 0,
        field_7373: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_6100(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_6100(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_7372;
    var4 = var6.field_7319;
    var5 = var6.field_7373;
    if (var3 >= 0) {
        this.field_7363 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_7363[var11 * 12] = 1;
            this.field_7363[var11 * 12 + 4] = 1;
            this.field_7363[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_7364 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_7365 = new Float32Array(AnimationConstants.field_6997 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_7365[var12 * AnimationConstants.field_6997 + 2] = 1;
            this.field_7365[var12 * AnimationConstants.field_6997 + 3] = 1;
        }
    }
    vec3.identity(field_7993);
    vec3.identity(field_7994);
    mat4_.identity(field_7995);
    vec3.identity(field_7996);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_7996[0] = arg0.getTransformX(var13);
        field_7996[1] = arg0.getTransformY(var13);
        field_7996[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_7006;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_7007;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_7993[0] = field_7993[1] = field_7993[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_5677() && this.field_7363 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_5678(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4_.method_5212(
                                this.field_7363,
                                arg2.method_5679(var25[var26], field_7987) as number[] | Float32Array<ArrayBufferLike>,
                                field_7986,
                                var24 * 12
                            );
                            field_7993[0] += field_7986[0];
                            field_7993[1] += field_7986[1];
                            field_7993[2] += field_7986[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_7993[0] /= var22;
                field_7993[1] /= var22;
                field_7993[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_7993, field_7996);
            }
            vec3.negate(field_7993, field_7994);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_7996[0] = ((field_7996[0] & 16383) / 16384) * (Math.PI * 2);
                field_7996[1] = ((field_7996[1] & 16383) / 16384) * (Math.PI * 2);
                field_7996[2] = ((field_7996[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_7996, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_7366 === null) {
                            this.field_7366 = new Uint8Array(var3 + 1);
                        }
                        this.field_7366[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_7367 === null) {
                            this.field_7367 = new Uint8Array(var4 + 1);
                        }
                        this.field_7367[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_7368 === null) {
                            this.field_7368 = new Uint8Array(var5 + 1);
                        }
                        this.field_7368[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4_.translate(field_8002, field_7996, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_7992, field_7996[2], field_7988);
                        quat4.fromAngleAxis(field_7990, field_7996[0], field_7989);
                        quat4.multiply(field_7989, field_7988, field_7988);
                        quat4.fromAngleAxis(field_7991, field_7996[1], field_7989);
                        quat4.multiply(field_7989, field_7988, field_7988);
                        mat4_.translate(field_8002, field_7994, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                        mat4_.fromRotationTranslation(field_7988, field_7993, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4_.translate(field_8002, field_7994, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                        mat4_.scale(field_8002, field_7996, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                        mat4_.translate(field_8002, field_7993, field_7995);
                        mat4_.method_5210(field_7995, this.field_7363!, this.field_7363, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_7364![var28 * 4 + 3] -= (field_7996[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_7364![var28 * 4 + 0] += field_7996[0];
                        this.field_7364![var28 * 4 + 1] += field_7996[1];
                        this.field_7364![var28 * 4 + 2] += field_7996[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_7365![var28 * AnimationConstants.field_6997 + 0] += field_7996[0];
                        this.field_7365![var28 * AnimationConstants.field_6997 + 1] += field_7996[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_7365![var28 * AnimationConstants.field_6997 + 4] += field_7996[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_7365![var28 * AnimationConstants.field_6997 + 2] *= field_7996[0];
                        this.field_7365![var28 * AnimationConstants.field_6997 + 3] *= field_7996[1];
                    }
                }
            }
        }
    }
};
