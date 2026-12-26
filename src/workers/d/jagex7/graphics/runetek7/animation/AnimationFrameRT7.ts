import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 831 obf: d.eit.p
let method_6337: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 831 obf: d._rh
              method_5817: () => { field_7775: unknown; field_7776: unknown; field_7777: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 831 obf: d.eit.t
let method_6338: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 831 obf: d.eit.g
let method_6339: (
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: d._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 831 obf: d._cug
        getTransformCount: () => number;

        // 831 obf: d._cuh
        getTransformIndex: (arg0: number) => number;

        // 831 obf: d._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 831 obf: d._cui
        getTransformX: (arg0: number) => number;

        // 831 obf: d._cuk
        getTransformY: (arg0: number) => number;

        // 831 obf: d._cum
        getTransformZ: (arg0: number) => number;

        // 831 obf: d._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 831 obf: d._pic
        method_5915: () => boolean;

        // 831 obf: d._pie
        method_5916: (arg0: number) => unknown[];

        // 831 obf: d._pib
        method_5917: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 831 obf: d.eit.B
const field_8394 = vec3.create();
// 831 obf: d.eit.x
const field_8395 = vec3.create();
// 831 obf: d.eit.k
const field_8396 = quat4.create();
// 831 obf: d.eit.n
const field_8397 = quat4.create();
// 831 obf: d.eit.l
const field_8398 = [1, 0, 0];
// 831 obf: d.eit.c
const field_8399 = [0, 1, 0];
// 831 obf: d.eit.u
const field_8400 = [0, 0, 1];
// 831 obf: d.eit.r
const field_8401 = vec3.create();
// 831 obf: d.eit.D
const field_8402 = vec3.create();
// 831 obf: d.eit.F
const field_8403 = mat4_.identity();
// 831 obf: d.eit.y
const field_8404 = vec3.create();
// 831 obf: d.eit.o
const field_8405 = 0;
// 831 obf: d.eit.m
const field_8406 = 1;
// 831 obf: d.eit.H
const field_8407 = new Float32Array([0, 0, 0]);
// 831 obf: d.eit.q
const field_8408 = quat4.create();
quat4.calculateW(field_8408);
// 831 obf: d.eit.j
const field_8409 = new Float32Array([1, 1, 1]);
// 831 obf: d.eit.v
const field_8410 = AnimationConstants.field_7406;
// 831 obf: d.eit.d
const field_8411 = 1;
// 831 obf: d.eit.b
const field_8412 = 2;
// 831 obf: d.eit.J
const field_8413 = 4;
// 831 obf: d.eit.C
const field_8414 = 8;
// 831 obf: d.eit.A
const field_8415 = 16;
// 831 obf: d.eit.z
const field_8416 = 32;
// 831 obf: d.eit.a
const field_8417 = 64;
// 831 obf: d.eit.I
const field_8418 = 128;
// 831 obf: d.eit.G
const field_8419 = 256;
// 831 obf: d.eit
export class AnimationFrameRT7 {
    // 831 obf: d.eit._sv
    field_7780!: number;
    // 831 obf: d.eit._mpn
    field_7768!: number;
    // 831 obf: d.eit._mpe
    field_7769: Float32Array | null;
    // 831 obf: d.eit._mpg
    field_7770: Float32Array | null;
    // 831 obf: d.eit._mpi
    field_7771: Float32Array | null;
    // 831 obf: d.eit._bwl
    modifiesAlpha: boolean;
    // 831 obf: d.eit._mpk
    field_7772: Uint8Array | null;
    // 831 obf: d.eit._mpl
    field_7773: Uint8Array | null;
    // 831 obf: d.eit._mpm
    field_7774: Uint8Array | null;
    // 831 obf: d.eit._re
    private readonly field_7781: boolean;

    // 831 obf: d.eit.<init>
    constructor(
        arg0?: {
            // 831 obf: d._cuf
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 831 obf: d._cug
            getTransformCount: () => number;

            // 831 obf: d._cuh
            getTransformIndex: (arg0: number) => number;

            // 831 obf: d._cuq
            getTransformParentOrigin: (arg0: number) => number;

            // 831 obf: d._cui
            getTransformX: (arg0: number) => number;

            // 831 obf: d._cuk
            getTransformY: (arg0: number) => number;

            // 831 obf: d._cum
            getTransformZ: (arg0: number) => number;

            // 831 obf: d._cuo
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 831 obf: d._pic
            method_5915: () => boolean;

            // 831 obf: d._pie
            method_5916: (arg0: number) => unknown[];

            // 831 obf: d._pib
            method_5917: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 831 obf: d._mpn
            field_7768: number;
            // 831 obf: d._mpe
            field_7769: Float32Array;
            // 831 obf: d._mpg
            field_7770: Float32Array;
            // 831 obf: d._mpi
            field_7771: Float32Array;
            // 831 obf: d._bwl
            modifiesAlpha: boolean;
            // 831 obf: d._mpk
            field_7772: Uint8Array;
            // 831 obf: d._mpl
            field_7773: Uint8Array;
            // 831 obf: d._mpm
            field_7774: Uint8Array;
        }
    ) {
        this.field_7769 = null;
        this.field_7770 = null;
        this.field_7771 = null;
        this.modifiesAlpha = false;
        this.field_7772 = null;
        this.field_7773 = null;
        this.field_7774 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1527 ');
                } else {
                    this.field_7768 = arg5.field_7768;
                    this.field_7769 = arg5.field_7769;
                    this.field_7770 = arg5.field_7770;
                    this.field_7771 = arg5.field_7771;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_7772 = arg5.field_7772;
                    this.field_7773 = arg5.field_7773;
                    this.field_7774 = arg5.field_7774;
                }
            } else {
                method_6338.call(this, arg3, arg4);
            }
        } else {
            method_6339.call(this, arg0, arg1, arg2);
        }

        this.field_7781 = true;
        if (this.field_7772 !== undefined && this.field_7772 !== null) {
            for (let var1 = 0; var1 < this.field_7772.length; ++var1) {
                if (this.field_7772[var1] !== 0) {
                    this.field_7781 = false;
                    break;
                }
            }
        }
    }

    // 831 obf: d.eit._rf
    method_5914(): boolean {
        return this.field_7781;
    }

    // 831 obf: d.eit._rg
    method_5923(): number {
        return this.field_7768;
    }

    // 831 obf: d.eit._rh
    method_5817(): Float32Array | null {
        return this.field_7769 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 831 obf: d.eit._ri
    method_5818(): Float32Array | null {
        return this.field_7770 ?? AnimationConstants.field_7421;
    }

    // 831 obf: d.eit._rk
    method_5924(): Float32Array | null {
        return this.field_7771 ?? AnimationConstants.field_7422;
    }

    // 831 obf: d.eit._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 831 obf: d.eit._ro
    method_5913(): Uint8Array | null {
        return this.field_7772 ?? AnimationConstants.field_7423;
    }

    // 831 obf: d.eit._rq
    method_5925(): Uint8Array | null {
        return this.field_7773 ?? AnimationConstants.field_7424;
    }

    // 831 obf: d.eit._rt
    method_5926(): Uint8Array | null {
        return this.field_7774 ?? AnimationConstants.field_7425;
    }

    // 831 obf: d.eit._rv
    serialize(arg0: unknown[]): {
        field_7768: number;
        field_7769: Float32Array | null;
        field_7770: Float32Array | null;
        field_7771: Float32Array | null;
        modifiesAlpha: boolean;
        field_7772: Uint8Array | null;
        field_7773: Uint8Array | null;
        field_7774: Uint8Array | null;
    } {
        if (this.field_7769 !== null) {
            arg0.push(this.field_7769.buffer);
        }
        if (this.field_7770 !== null) {
            arg0.push(this.field_7770.buffer);
        }
        if (this.field_7771 !== null) {
            arg0.push(this.field_7771.buffer);
        }
        if (this.field_7772 !== null) {
            arg0.push(this.field_7772.buffer);
        }
        if (this.field_7773 !== null) {
            arg0.push(this.field_7773.buffer);
        }
        if (this.field_7774 !== null) {
            arg0.push(this.field_7774.buffer);
        }
        return {
            field_7768: this.field_7768,
            field_7769: this.field_7769,
            field_7770: this.field_7770,
            field_7771: this.field_7771,
            modifiesAlpha: this.modifiesAlpha,
            field_7772: this.field_7772,
            field_7773: this.field_7773,
            field_7774: this.field_7774
        };
    }

    // 831 obf: d.eit._rx
    method_5927(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_5927(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_7780 === field_8406) {
            method_6337.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_7769;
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
            let var10: Float32Array | null = this.field_7769;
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

    // 831 obf: d.eit._sb
    method_5928(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_5928(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_7780 === field_8406) {
            (method_6337.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_6337.call)(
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
                this.method_5930(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_5929(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_7769;
            let var6 = this.field_7772;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7423;
            }
            let var7 = arg0.method_5817();
            let var8 = arg0.method_5913();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_7423;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_7418) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_7417) !== 0)) {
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

    // 831 obf: d.eit._sg
    method_5929(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 831 obf: d.length
            length: number;
            // 831 obf: d._sow
            field_7760?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_7769;
        let var3 = this.field_7772;
        const var4 = this.method_5914() && arg0.method_5914();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7423;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_5817();
        let var7 = arg0.method_5913();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_7423;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_7760 !== undefined) {
            const var9 = (arg2.field_7760.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_7760[var10 * 2 + 0] * 12;
                const var12 = arg2.field_7760[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_7423;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_7423;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_7418) !== 0 || (var7[var15] & AnimationConstants.field_7417) !== 0) {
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

    // 831 obf: d.eit._si
    method_5930(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_7769;
        let var3 = this.field_7772;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7423;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_5817();
        let var6 = arg0.method_5913();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_7423;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_7423;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7423;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_7418) !== 0 || (var6[var8] & AnimationConstants.field_7417) !== 0) {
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

// 831 obf: d.eit.p
method_6337 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 831 obf: d._rh
              method_5817: () => { field_7775: unknown; field_7776: unknown; field_7777: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_7775: unknown; field_7776: unknown; field_7777: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_5817();
    }
    for (let var4 = 0; var4 < this.field_7769!.length; var4++) {
        const var5 = (this.field_7769![var4] as number & { field_7775: unknown }).field_7775;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_7775;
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
        const var8 = (this.field_7769![var4] as number & { field_7776: unknown }).field_7776;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_7776;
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
        const var12 = (this.field_7769![var4] as number & { field_7777: unknown }).field_7777;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_7777;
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
            (this.field_7769![var4] as number & { field_7782: number[] | Float32Array<ArrayBufferLike> }).field_7782,
            var15,
            var15
        );
        const var16 = (this.field_7769![var4] as number & { field_7783: unknown }).field_7783;

        if (var16 !== -1) {
            const var17 = this.field_7769![var16 as number];
            var2 = (var17 as typeof var17 & { field_7784: unknown }).field_7784;
            if (var2 === undefined) {
                throw new Error('1528 ');
            }
        } else {
            var2 = mat4_.identity();
        }
        const var18 = mat4_.identity();
        mat4_.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_7769![var4] as number & { field_7784: number[] | Float32Array<ArrayBufferLike> }).field_7784 = var18;
        const var19 = mat4_.identity();
        mat4_.multiply(
            var18,
            (this.field_7769![var4] as number & { field_7785: number[] | Float32Array<ArrayBufferLike> }).field_7785,
            var19
        );
        (this.field_7769![var4] as number & { field_7786: number[] | Float32Array<ArrayBufferLike> }).field_7786 = var19;
    }
};

// 831 obf: d.eit.t
method_6338 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_7780 = field_8406;
    (this.field_7769 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_5918());
    arg1.method_5919();
    this.field_7768 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_7769!.length; var4++) {
        if (var4 === var2) {
            method_6340.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_6341.call(this, arg1, var4);
        }
    }
};

// 831 obf: d.eit.E
const method_6340 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: d._sel
        method_5920: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_8411) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8412) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8413) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8414) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8415) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8416) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8417) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8418) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8419) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_5920(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_8398, var3[0], var6);
    quat4.fromAngleAxis(field_8399, var3[1], field_8396);
    quat4.fromAngleAxis(field_8400, var3[2], field_8397);
    quat4.multiply(var6, field_8396);
    quat4.multiply(var6, field_8397);
    quat4.normalize(var6);
    (this.field_7769![arg1] as
        | number
        | {
              field_7783: number;
              field_7782: unknown;
              field_7787: unknown;
              field_7785: number[] | Float32Array<ArrayBufferLike>;
              field_7775: Float32Array<ArrayBufferLike>;
              field_7776: Float32Array<ArrayBufferLike>;
              field_7777: Float32Array<ArrayBufferLike>;
          }) = method_6342(
        var5 as {
            // 831 obf: d._fdh
            getParent: () => { method_5814: () => number };

            // 831 obf: d._fdn
            method_5921: () => unknown;

            // 831 obf: d._fdd
            method_5922: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 831 obf: d.eit.e
const method_6341 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: d._sel
        method_5920: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_5920(arg1);
    (this.field_7769![arg1] as
        | number
        | {
              field_7783: number;
              field_7782: unknown;
              field_7787: unknown;
              field_7785: number[] | Float32Array<ArrayBufferLike>;
              field_7775: Float32Array<ArrayBufferLike>;
              field_7776: Float32Array<ArrayBufferLike>;
              field_7777: Float32Array<ArrayBufferLike>;
          }) = method_6342(
        var1 as {
            // 831 obf: d._fdh
            getParent: () => { method_5814: () => number };

            // 831 obf: d._fdn
            method_5921: () => unknown;

            // 831 obf: d._fdd
            method_5922: () => unknown;
        },
        field_8407,
        field_8408,
        field_8409
    );
};

// 831 obf: d.eit.s
const method_6342 = (
    arg0: {
        // 831 obf: d._fdh
        getParent: () => { method_5814: () => number };

        // 831 obf: d._fdn
        method_5921: () => unknown;

        // 831 obf: d._fdd
        method_5922: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_5814();
    }
    const var3 = arg0.method_5921();
    const var4 = mat4_.identity();
    mat4_.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_7783: var2,
        field_7782: arg0.method_5922(),
        field_7787: var3,
        field_7785: var4,
        field_7775: arg1,
        field_7776: arg2,
        field_7777: arg3
    };
};

// 831 obf: d.eit.h
const method_6343 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 831 obf: d._tc
        field_7778: number;
        // 831 obf: d._mrg
        field_7725: number;
        // 831 obf: d._tf
        field_7779: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_7778) {
                    arg3.field_7778 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_7725) {
                    arg3.field_7725 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_7779) {
                    arg3.field_7779 = var3;
                }
            }
        }
    }
};

// 831 obf: d.eit.g
method_6339 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 831 obf: d._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 831 obf: d._cug
        getTransformCount: () => number;

        // 831 obf: d._cuh
        getTransformIndex: (arg0: number) => number;

        // 831 obf: d._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 831 obf: d._cui
        getTransformX: (arg0: number) => number;

        // 831 obf: d._cuk
        getTransformY: (arg0: number) => number;

        // 831 obf: d._cum
        getTransformZ: (arg0: number) => number;

        // 831 obf: d._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 831 obf: d._pic
        method_5915: () => boolean;

        // 831 obf: d._pie
        method_5916: (arg0: number) => unknown[];

        // 831 obf: d._pib
        method_5917: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_7780 = field_8405;
    this.field_7768 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_7778: 0,
        field_7725: 0,
        field_7779: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_6343(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_6343(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_7778;
    var4 = var6.field_7725;
    var5 = var6.field_7779;
    if (var3 >= 0) {
        this.field_7769 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_7769[var11 * 12] = 1;
            this.field_7769[var11 * 12 + 4] = 1;
            this.field_7769[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_7770 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_7771 = new Float32Array(AnimationConstants.field_7408 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_7771[var12 * AnimationConstants.field_7408 + 2] = 1;
            this.field_7771[var12 * AnimationConstants.field_7408 + 3] = 1;
        }
    }
    vec3.identity(field_8401);
    vec3.identity(field_8402);
    mat4_.identity(field_8403);
    vec3.identity(field_8404);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_8404[0] = arg0.getTransformX(var13);
        field_8404[1] = arg0.getTransformY(var13);
        field_8404[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_7417;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_7418;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_8401[0] = field_8401[1] = field_8401[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_5915() && this.field_7769 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_5916(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4_.method_5455(
                                this.field_7769,
                                arg2.method_5917(var25[var26], field_8395) as number[] | Float32Array<ArrayBufferLike>,
                                field_8394,
                                var24 * 12
                            );
                            field_8401[0] += field_8394[0];
                            field_8401[1] += field_8394[1];
                            field_8401[2] += field_8394[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_8401[0] /= var22;
                field_8401[1] /= var22;
                field_8401[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_8401, field_8404);
            }
            vec3.negate(field_8401, field_8402);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_8404[0] = ((field_8404[0] & 16383) / 16384) * (Math.PI * 2);
                field_8404[1] = ((field_8404[1] & 16383) / 16384) * (Math.PI * 2);
                field_8404[2] = ((field_8404[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_8404, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_7772 === null) {
                            this.field_7772 = new Uint8Array(var3 + 1);
                        }
                        this.field_7772[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_7773 === null) {
                            this.field_7773 = new Uint8Array(var4 + 1);
                        }
                        this.field_7773[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_7774 === null) {
                            this.field_7774 = new Uint8Array(var5 + 1);
                        }
                        this.field_7774[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4_.translate(field_8410, field_8404, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_8400, field_8404[2], field_8396);
                        quat4.fromAngleAxis(field_8398, field_8404[0], field_8397);
                        quat4.multiply(field_8397, field_8396, field_8396);
                        quat4.fromAngleAxis(field_8399, field_8404[1], field_8397);
                        quat4.multiply(field_8397, field_8396, field_8396);
                        mat4_.translate(field_8410, field_8402, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                        mat4_.fromRotationTranslation(field_8396, field_8401, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4_.translate(field_8410, field_8402, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                        mat4_.scale(field_8410, field_8404, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                        mat4_.translate(field_8410, field_8401, field_8403);
                        mat4_.method_5453(field_8403, this.field_7769!, this.field_7769, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_7770![var28 * 4 + 3] -= (field_8404[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_7770![var28 * 4 + 0] += field_8404[0];
                        this.field_7770![var28 * 4 + 1] += field_8404[1];
                        this.field_7770![var28 * 4 + 2] += field_8404[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_7771![var28 * AnimationConstants.field_7408 + 0] += field_8404[0];
                        this.field_7771![var28 * AnimationConstants.field_7408 + 1] += field_8404[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_7771![var28 * AnimationConstants.field_7408 + 4] += field_8404[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_7771![var28 * AnimationConstants.field_7408 + 2] *= field_8404[0];
                        this.field_7771![var28 * AnimationConstants.field_7408 + 3] *= field_8404[1];
                    }
                }
            }
        }
    }
};
