import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 855 obf: f.eit.p
let method_6349: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 855 obf: f._rh
              method_5839: () => { field_7704: unknown; field_7705: unknown; field_7706: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 855 obf: f.eit.t
let method_6350: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 855 obf: f.eit.g
let method_6351: (
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: f._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 855 obf: f._cug
        getTransformCount: () => number;

        // 855 obf: f._cuh
        getTransformIndex: (arg0: number) => number;

        // 855 obf: f._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 855 obf: f._internal_cui
        getTransformX: (arg0: number) => number;

        // 855 obf: f._cuk
        getTransformY: (arg0: number) => number;

        // 855 obf: f._cum
        getTransformZ: (arg0: number) => number;

        // 855 obf: f._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 855 obf: f._pic
        method_5932: () => boolean;

        // 855 obf: f._pie
        method_5933: (arg0: number) => unknown[];

        // 855 obf: f._pib
        method_5934: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 855 obf: f.eit.B
const field_8322 = vec3.create();
// 855 obf: f.eit.x
const field_8323 = vec3.create();
// 855 obf: f.eit.k
const field_8324 = quat4.create();
// 855 obf: f.eit.n
const field_8325 = quat4.create();
// 855 obf: f.eit.l
const field_8326 = [1, 0, 0];
// 855 obf: f.eit.c
const field_8327 = [0, 1, 0];
// 855 obf: f.eit.u
const field_8328 = [0, 0, 1];
// 855 obf: f.eit.r
const field_8329 = vec3.create();
// 855 obf: f.eit.D
const field_8330 = vec3.create();
// 855 obf: f.eit.F
const field_8331 = mat4_.identity();
// 855 obf: f.eit.y
const field_8332 = vec3.create();
// 855 obf: f.eit.o
const field_8333 = 0;
// 855 obf: f.eit.m
const field_8334 = 1;
// 855 obf: f.eit.H
const field_8335 = new Float32Array([0, 0, 0]);
// 855 obf: f.eit.q
const field_8336 = quat4.create();
quat4.calculateW(field_8336);
// 855 obf: f.eit.j
const field_8337 = new Float32Array([1, 1, 1]);
// 855 obf: f.eit.v
const field_8338 = AnimationConstants.field_7329;
// 855 obf: f.eit.d
const field_8339 = 1;
// 855 obf: f.eit.b
const field_8340 = 2;
// 855 obf: f.eit.J
const field_8341 = 4;
// 855 obf: f.eit.C
const field_8342 = 8;
// 855 obf: f.eit.A
const field_8343 = 16;
// 855 obf: f.eit.z
const field_8344 = 32;
// 855 obf: f.eit.a
const field_8345 = 64;
// 855 obf: f.eit.I
const field_8346 = 128;
// 855 obf: f.eit.G
const field_8347 = 256;
// 855 obf: f.eit
export class AnimationFrameRT7 {
    // 855 obf: f.eit._sv
    field_7709!: number;
    // 855 obf: f.eit._mol
    field_7697!: number;
    // 855 obf: f.eit._moe
    field_7698: Float32Array | null;
    // 855 obf: f.eit._mof
    field_7699: Float32Array | null;
    // 855 obf: f.eit._mog
    field_7700: Float32Array | null;
    // 855 obf: f.eit._bvj
    modifiesAlpha: boolean;
    // 855 obf: f.eit._moh
    field_7701: Uint8Array | null;
    // 855 obf: f.eit._moi
    field_7702: Uint8Array | null;
    // 855 obf: f.eit._mok
    field_7703: Uint8Array | null;
    // 855 obf: f.eit._re
    private readonly field_7710: boolean;

    // 855 obf: f.eit.<init>
    constructor(
        arg0?: {
            // 855 obf: f._cuf
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 855 obf: f._cug
            getTransformCount: () => number;

            // 855 obf: f._cuh
            getTransformIndex: (arg0: number) => number;

            // 855 obf: f._cuq
            getTransformParentOrigin: (arg0: number) => number;

            // 855 obf: f._internal_cui
            getTransformX: (arg0: number) => number;

            // 855 obf: f._cuk
            getTransformY: (arg0: number) => number;

            // 855 obf: f._cum
            getTransformZ: (arg0: number) => number;

            // 855 obf: f._cuo
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 855 obf: f._pic
            method_5932: () => boolean;

            // 855 obf: f._pie
            method_5933: (arg0: number) => unknown[];

            // 855 obf: f._pib
            method_5934: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 855 obf: f._mol
            field_7697: number;
            // 855 obf: f._moe
            field_7698: Float32Array;
            // 855 obf: f._mof
            field_7699: Float32Array;
            // 855 obf: f._mog
            field_7700: Float32Array;
            // 855 obf: f._bvj
            modifiesAlpha: boolean;
            // 855 obf: f._moh
            field_7701: Uint8Array;
            // 855 obf: f._moi
            field_7702: Uint8Array;
            // 855 obf: f._mok
            field_7703: Uint8Array;
        }
    ) {
        this.field_7698 = null;
        this.field_7699 = null;
        this.field_7700 = null;
        this.modifiesAlpha = false;
        this.field_7701 = null;
        this.field_7702 = null;
        this.field_7703 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1527 ');
                } else {
                    this.field_7697 = arg5.field_7697;
                    this.field_7698 = arg5.field_7698;
                    this.field_7699 = arg5.field_7699;
                    this.field_7700 = arg5.field_7700;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_7701 = arg5.field_7701;
                    this.field_7702 = arg5.field_7702;
                    this.field_7703 = arg5.field_7703;
                }
            } else {
                method_6350.call(this, arg3, arg4);
            }
        } else {
            method_6351.call(this, arg0, arg1, arg2);
        }

        this.field_7710 = true;
        if (this.field_7701 !== undefined && this.field_7701 !== null) {
            for (let var1 = 0; var1 < this.field_7701.length; ++var1) {
                if (this.field_7701[var1] !== 0) {
                    this.field_7710 = false;
                    break;
                }
            }
        }
    }

    // 855 obf: f.eit._rf
    method_5931(): boolean {
        return this.field_7710;
    }

    // 855 obf: f.eit._rg
    method_5940(): number {
        return this.field_7697;
    }

    // 855 obf: f.eit._rh
    method_5839(): Float32Array | null {
        return this.field_7698 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 855 obf: f.eit._ri
    method_5840(): Float32Array | null {
        return this.field_7699 ?? AnimationConstants.field_7344;
    }

    // 855 obf: f.eit._rk
    method_5941(): Float32Array | null {
        return this.field_7700 ?? AnimationConstants.field_7345;
    }

    // 855 obf: f.eit._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 855 obf: f.eit._ro
    method_5930(): Uint8Array | null {
        return this.field_7701 ?? AnimationConstants.field_7346;
    }

    // 855 obf: f.eit._rq
    method_5942(): Uint8Array | null {
        return this.field_7702 ?? AnimationConstants.field_7347;
    }

    // 855 obf: f.eit._rt
    method_5943(): Uint8Array | null {
        return this.field_7703 ?? AnimationConstants.field_7348;
    }

    // 855 obf: f.eit._rv
    serialize(arg0: unknown[]): {
        field_7697: number;
        field_7698: Float32Array | null;
        field_7699: Float32Array | null;
        field_7700: Float32Array | null;
        modifiesAlpha: boolean;
        field_7701: Uint8Array | null;
        field_7702: Uint8Array | null;
        field_7703: Uint8Array | null;
    } {
        if (this.field_7698 !== null) {
            arg0.push(this.field_7698.buffer);
        }
        if (this.field_7699 !== null) {
            arg0.push(this.field_7699.buffer);
        }
        if (this.field_7700 !== null) {
            arg0.push(this.field_7700.buffer);
        }
        if (this.field_7701 !== null) {
            arg0.push(this.field_7701.buffer);
        }
        if (this.field_7702 !== null) {
            arg0.push(this.field_7702.buffer);
        }
        if (this.field_7703 !== null) {
            arg0.push(this.field_7703.buffer);
        }
        return {
            field_7697: this.field_7697,
            field_7698: this.field_7698,
            field_7699: this.field_7699,
            field_7700: this.field_7700,
            modifiesAlpha: this.modifiesAlpha,
            field_7701: this.field_7701,
            field_7702: this.field_7702,
            field_7703: this.field_7703
        };
    }

    // 855 obf: f.eit._rx
    method_5944(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_5944(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_7709 === field_8334) {
            method_6349.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_7698;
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
            let var10: Float32Array | null = this.field_7698;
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

    // 855 obf: f.eit._sb
    method_5945(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_5945(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_7709 === field_8334) {
            (method_6349.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_6349.call)(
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
                this.method_5947(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_5946(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_7698;
            let var6 = this.field_7701;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7346;
            }
            let var7 = arg0.method_5839();
            let var8 = arg0.method_5930();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_7346;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_7341) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_7340) !== 0)) {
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

    // 855 obf: f.eit._sg
    method_5946(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 855 obf: f.length
            length: number;
            // 855 obf: f._sow
            field_7689?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_7698;
        let var3 = this.field_7701;
        const var4 = this.method_5931() && arg0.method_5931();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7346;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_5839();
        let var7 = arg0.method_5930();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_7346;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_7689 !== undefined) {
            const var9 = (arg2.field_7689.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_7689[var10 * 2 + 0] * 12;
                const var12 = arg2.field_7689[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_7346;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_7346;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_7341) !== 0 || (var7[var15] & AnimationConstants.field_7340) !== 0) {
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

    // 855 obf: f.eit._si
    method_5947(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_7698;
        let var3 = this.field_7701;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_7346;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_5839();
        let var6 = arg0.method_5930();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_7346;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_7346;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_7346;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_7341) !== 0 || (var6[var8] & AnimationConstants.field_7340) !== 0) {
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

// 855 obf: f.eit.p
method_6349 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 855 obf: f._rh
              method_5839: () => { field_7704: unknown; field_7705: unknown; field_7706: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_7704: unknown; field_7705: unknown; field_7706: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_5839();
    }
    for (let var4 = 0; var4 < this.field_7698!.length; var4++) {
        const var5 = (this.field_7698![var4] as number & { field_7704: unknown }).field_7704;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_7704;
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
        const var8 = (this.field_7698![var4] as number & { field_7705: unknown }).field_7705;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_7705;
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
        const var12 = (this.field_7698![var4] as number & { field_7706: unknown }).field_7706;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_7706;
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
            (this.field_7698![var4] as number & { field_7711: number[] | Float32Array<ArrayBufferLike> }).field_7711,
            var15,
            var15
        );
        const var16 = (this.field_7698![var4] as number & { field_7712: unknown }).field_7712;

        if (var16 !== -1) {
            const var17 = this.field_7698![var16 as number];
            var2 = (var17 as typeof var17 & { field_7713: unknown }).field_7713;
            if (var2 === undefined) {
                throw new Error('1528 ');
            }
        } else {
            var2 = mat4_.identity();
        }
        const var18 = mat4_.identity();
        mat4_.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_7698![var4] as number & { field_7713: number[] | Float32Array<ArrayBufferLike> }).field_7713 = var18;
        const var19 = mat4_.identity();
        mat4_.multiply(
            var18,
            (this.field_7698![var4] as number & { field_7714: number[] | Float32Array<ArrayBufferLike> }).field_7714,
            var19
        );
        (this.field_7698![var4] as number & { field_7715: number[] | Float32Array<ArrayBufferLike> }).field_7715 = var19;
    }
};

// 855 obf: f.eit.t
method_6350 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_7709 = field_8334;
    (this.field_7698 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_5935());
    arg1.method_5936();
    this.field_7697 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_7698!.length; var4++) {
        if (var4 === var2) {
            method_6352.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_6353.call(this, arg1, var4);
        }
    }
};

// 855 obf: f.eit.E
const method_6352 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: f._sel
        method_5937: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_8339) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8340) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8341) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_8342) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8343) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8344) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_8345) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8346) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_8347) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_5937(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_8326, var3[0], var6);
    quat4.fromAngleAxis(field_8327, var3[1], field_8324);
    quat4.fromAngleAxis(field_8328, var3[2], field_8325);
    quat4.multiply(var6, field_8324);
    quat4.multiply(var6, field_8325);
    quat4.normalize(var6);
    (this.field_7698![arg1] as
        | number
        | {
              field_7712: number;
              field_7711: unknown;
              field_7716: unknown;
              field_7714: number[] | Float32Array<ArrayBufferLike>;
              field_7704: Float32Array<ArrayBufferLike>;
              field_7705: Float32Array<ArrayBufferLike>;
              field_7706: Float32Array<ArrayBufferLike>;
          }) = method_6354(
        var5 as {
            // 855 obf: f._fdh
            getParent: () => { method_5836: () => number };

            // 855 obf: f._fdn
            method_5938: () => unknown;

            // 855 obf: f._fdd
            method_5939: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 855 obf: f.eit.e
const method_6353 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: f._sel
        method_5937: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_5937(arg1);
    (this.field_7698![arg1] as
        | number
        | {
              field_7712: number;
              field_7711: unknown;
              field_7716: unknown;
              field_7714: number[] | Float32Array<ArrayBufferLike>;
              field_7704: Float32Array<ArrayBufferLike>;
              field_7705: Float32Array<ArrayBufferLike>;
              field_7706: Float32Array<ArrayBufferLike>;
          }) = method_6354(
        var1 as {
            // 855 obf: f._fdh
            getParent: () => { method_5836: () => number };

            // 855 obf: f._fdn
            method_5938: () => unknown;

            // 855 obf: f._fdd
            method_5939: () => unknown;
        },
        field_8335,
        field_8336,
        field_8337
    );
};

// 855 obf: f.eit.s
const method_6354 = (
    arg0: {
        // 855 obf: f._fdh
        getParent: () => { method_5836: () => number };

        // 855 obf: f._fdn
        method_5938: () => unknown;

        // 855 obf: f._fdd
        method_5939: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_5836();
    }
    const var3 = arg0.method_5938();
    const var4 = mat4_.identity();
    mat4_.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_7712: var2,
        field_7711: arg0.method_5939(),
        field_7716: var3,
        field_7714: var4,
        field_7704: arg1,
        field_7705: arg2,
        field_7706: arg3
    };
};

// 855 obf: f.eit.h
const method_6355 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 855 obf: f._tc
        field_7707: number;
        // 855 obf: f._mpv
        field_7654: number;
        // 855 obf: f._tf
        field_7708: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_7707) {
                    arg3.field_7707 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_7654) {
                    arg3.field_7654 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_7708) {
                    arg3.field_7708 = var3;
                }
            }
        }
    }
};

// 855 obf: f.eit.g
method_6351 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 855 obf: f._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 855 obf: f._cug
        getTransformCount: () => number;

        // 855 obf: f._cuh
        getTransformIndex: (arg0: number) => number;

        // 855 obf: f._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 855 obf: f._internal_cui
        getTransformX: (arg0: number) => number;

        // 855 obf: f._cuk
        getTransformY: (arg0: number) => number;

        // 855 obf: f._cum
        getTransformZ: (arg0: number) => number;

        // 855 obf: f._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 855 obf: f._pic
        method_5932: () => boolean;

        // 855 obf: f._pie
        method_5933: (arg0: number) => unknown[];

        // 855 obf: f._pib
        method_5934: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_7709 = field_8333;
    this.field_7697 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_7707: 0,
        field_7654: 0,
        field_7708: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_6355(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_6355(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_7707;
    var4 = var6.field_7654;
    var5 = var6.field_7708;
    if (var3 >= 0) {
        this.field_7698 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_7698[var11 * 12] = 1;
            this.field_7698[var11 * 12 + 4] = 1;
            this.field_7698[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_7699 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_7700 = new Float32Array(AnimationConstants.field_7331 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_7700[var12 * AnimationConstants.field_7331 + 2] = 1;
            this.field_7700[var12 * AnimationConstants.field_7331 + 3] = 1;
        }
    }
    vec3.identity(field_8329);
    vec3.identity(field_8330);
    mat4_.identity(field_8331);
    vec3.identity(field_8332);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_8332[0] = arg0.getTransformX(var13);
        field_8332[1] = arg0.getTransformY(var13);
        field_8332[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_7340;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_7341;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_8329[0] = field_8329[1] = field_8329[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_5932() && this.field_7698 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_5933(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4_.method_5473(
                                this.field_7698,
                                arg2.method_5934(var25[var26], field_8323) as number[] | Float32Array<ArrayBufferLike>,
                                field_8322,
                                var24 * 12
                            );
                            field_8329[0] += field_8322[0];
                            field_8329[1] += field_8322[1];
                            field_8329[2] += field_8322[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_8329[0] /= var22;
                field_8329[1] /= var22;
                field_8329[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_8329, field_8332);
            }
            vec3.negate(field_8329, field_8330);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_8332[0] = ((field_8332[0] & 16383) / 16384) * (Math.PI * 2);
                field_8332[1] = ((field_8332[1] & 16383) / 16384) * (Math.PI * 2);
                field_8332[2] = ((field_8332[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_8332, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_7701 === null) {
                            this.field_7701 = new Uint8Array(var3 + 1);
                        }
                        this.field_7701[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_7702 === null) {
                            this.field_7702 = new Uint8Array(var4 + 1);
                        }
                        this.field_7702[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_7703 === null) {
                            this.field_7703 = new Uint8Array(var5 + 1);
                        }
                        this.field_7703[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4_.translate(field_8338, field_8332, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_8328, field_8332[2], field_8324);
                        quat4.fromAngleAxis(field_8326, field_8332[0], field_8325);
                        quat4.multiply(field_8325, field_8324, field_8324);
                        quat4.fromAngleAxis(field_8327, field_8332[1], field_8325);
                        quat4.multiply(field_8325, field_8324, field_8324);
                        mat4_.translate(field_8338, field_8330, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                        mat4_.fromRotationTranslation(field_8324, field_8329, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4_.translate(field_8338, field_8330, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                        mat4_.scale(field_8338, field_8332, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                        mat4_.translate(field_8338, field_8329, field_8331);
                        mat4_.method_5471(field_8331, this.field_7698!, this.field_7698, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_7699![var28 * 4 + 3] -= (field_8332[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_7699![var28 * 4 + 0] += field_8332[0];
                        this.field_7699![var28 * 4 + 1] += field_8332[1];
                        this.field_7699![var28 * 4 + 2] += field_8332[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_7700![var28 * AnimationConstants.field_7331 + 0] += field_8332[0];
                        this.field_7700![var28 * AnimationConstants.field_7331 + 1] += field_8332[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_7700![var28 * AnimationConstants.field_7331 + 4] += field_8332[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_7700![var28 * AnimationConstants.field_7331 + 2] *= field_8332[0];
                        this.field_7700![var28 * AnimationConstants.field_7331 + 3] *= field_8332[1];
                    }
                }
            }
        }
    }
};
