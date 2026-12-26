import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4_ } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 858 obf: f.eit.p
let method_5161: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 858 obf: f._rh
              method_4641: () => { field_5987: unknown; field_5988: unknown; field_5989: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 858 obf: f.eit.t
let method_5162: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 858 obf: f.eit.g
let method_5163: (
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: f._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 858 obf: f._cug
        getTransformCount: () => number;

        // 858 obf: f._cuh
        getTransformIndex: (arg0: number) => number;

        // 858 obf: f._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 858 obf: f._cui
        getTransformX: (arg0: number) => number;

        // 858 obf: f._cuk
        getTransformY: (arg0: number) => number;

        // 858 obf: f._cum
        getTransformZ: (arg0: number) => number;

        // 858 obf: f._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 858 obf: f._pic
        method_4739: () => boolean;

        // 858 obf: f._pie
        method_4740: (arg0: number) => unknown[];

        // 858 obf: f._pib
        method_4741: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 858 obf: f.eit.B
const field_6606 = vec3.create();
// 858 obf: f.eit.x
const field_6607 = vec3.create();
// 858 obf: f.eit.k
const field_6608 = quat4.create();
// 858 obf: f.eit.n
const field_6609 = quat4.create();
// 858 obf: f.eit.l
const field_6610 = [1, 0, 0];
// 858 obf: f.eit.c
const field_6611 = [0, 1, 0];
// 858 obf: f.eit.u
const field_6612 = [0, 0, 1];
// 858 obf: f.eit.r
const field_6613 = vec3.create();
// 858 obf: f.eit.D
const field_6614 = vec3.create();
// 858 obf: f.eit.F
const field_6615 = mat4_.identity();
// 858 obf: f.eit.y
const field_6616 = vec3.create();
// 858 obf: f.eit.o
const field_6617 = 0;
// 858 obf: f.eit.m
const field_6618 = 1;
// 858 obf: f.eit.H
const field_6619 = new Float32Array([0, 0, 0]);
// 858 obf: f.eit.q
const field_6620 = quat4.create();
quat4.calculateW(field_6620);
// 858 obf: f.eit.j
const field_6621 = new Float32Array([1, 1, 1]);
// 858 obf: f.eit.v
const field_6622 = AnimationConstants.field_5610;
// 858 obf: f.eit.d
const field_6623 = 1;
// 858 obf: f.eit.b
const field_6624 = 2;
// 858 obf: f.eit.J
const field_6625 = 4;
// 858 obf: f.eit.C
const field_6626 = 8;
// 858 obf: f.eit.A
const field_6627 = 16;
// 858 obf: f.eit.z
const field_6628 = 32;
// 858 obf: f.eit.a
const field_6629 = 64;
// 858 obf: f.eit.I
const field_6630 = 128;
// 858 obf: f.eit.G
const field_6631 = 256;
// 858 obf: f.eit
export class AnimationFrameRT7 {
    // 858 obf: f.eit._sv
    field_5992!: number;
    // 858 obf: f.eit._rd
    field_5980!: number;
    // 858 obf: f.eit._qq
    field_5981: Float32Array | null;
    // 858 obf: f.eit._qr
    field_5982: Float32Array | null;
    // 858 obf: f.eit._qs
    field_5983: Float32Array | null;
    // 858 obf: f.eit._qt
    modifiesAlpha: boolean;
    // 858 obf: f.eit._qv
    field_5984: Uint8Array | null;
    // 858 obf: f.eit._ra
    field_5985: Uint8Array | null;
    // 858 obf: f.eit._rb
    field_5986: Uint8Array | null;
    // 858 obf: f.eit._re
    private readonly field_5993: boolean;

    // 858 obf: f.eit.<init>
    constructor(
        arg0?: {
            // 858 obf: f._cuf
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 858 obf: f._cug
            getTransformCount: () => number;

            // 858 obf: f._cuh
            getTransformIndex: (arg0: number) => number;

            // 858 obf: f._cuq
            getTransformParentOrigin: (arg0: number) => number;

            // 858 obf: f._cui
            getTransformX: (arg0: number) => number;

            // 858 obf: f._cuk
            getTransformY: (arg0: number) => number;

            // 858 obf: f._cum
            getTransformZ: (arg0: number) => number;

            // 858 obf: f._cuo
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 858 obf: f._pic
            method_4739: () => boolean;

            // 858 obf: f._pie
            method_4740: (arg0: number) => unknown[];

            // 858 obf: f._pib
            method_4741: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 858 obf: f._rd
            field_5980: number;
            // 858 obf: f._qq
            field_5981: Float32Array;
            // 858 obf: f._qr
            field_5982: Float32Array;
            // 858 obf: f._qs
            field_5983: Float32Array;
            // 858 obf: f._qt
            modifiesAlpha: boolean;
            // 858 obf: f._qv
            field_5984: Uint8Array;
            // 858 obf: f._ra
            field_5985: Uint8Array;
            // 858 obf: f._rb
            field_5986: Uint8Array;
        }
    ) {
        this.field_5981 = null;
        this.field_5982 = null;
        this.field_5983 = null;
        this.modifiesAlpha = false;
        this.field_5984 = null;
        this.field_5985 = null;
        this.field_5986 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1527 ');
                } else {
                    this.field_5980 = arg5.field_5980;
                    this.field_5981 = arg5.field_5981;
                    this.field_5982 = arg5.field_5982;
                    this.field_5983 = arg5.field_5983;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_5984 = arg5.field_5984;
                    this.field_5985 = arg5.field_5985;
                    this.field_5986 = arg5.field_5986;
                }
            } else {
                method_5162.call(this, arg3, arg4);
            }
        } else {
            method_5163.call(this, arg0, arg1, arg2);
        }

        this.field_5993 = true;
        if (this.field_5984 !== undefined && this.field_5984 !== null) {
            for (let var1 = 0; var1 < this.field_5984.length; ++var1) {
                if (this.field_5984[var1] !== 0) {
                    this.field_5993 = false;
                    break;
                }
            }
        }
    }

    // 858 obf: f.eit._rf
    method_4738(): boolean {
        return this.field_5993;
    }

    // 858 obf: f.eit._rg
    method_4747(): number {
        return this.field_5980;
    }

    // 858 obf: f.eit._rh
    method_4641(): Float32Array | null {
        return this.field_5981 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 858 obf: f.eit._ri
    method_4642(): Float32Array | null {
        return this.field_5982 ?? AnimationConstants.field_5625;
    }

    // 858 obf: f.eit._rk
    method_4748(): Float32Array | null {
        return this.field_5983 ?? AnimationConstants.field_5626;
    }

    // 858 obf: f.eit._rm
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: f.eit._ro
    method_4737(): Uint8Array | null {
        return this.field_5984 ?? AnimationConstants.field_5627;
    }

    // 858 obf: f.eit._rq
    method_4749(): Uint8Array | null {
        return this.field_5985 ?? AnimationConstants.field_5628;
    }

    // 858 obf: f.eit._rt
    method_4750(): Uint8Array | null {
        return this.field_5986 ?? AnimationConstants.field_5629;
    }

    // 858 obf: f.eit._rv
    serialize(arg0: unknown[]): {
        field_5980: number;
        field_5981: Float32Array | null;
        field_5982: Float32Array | null;
        field_5983: Float32Array | null;
        modifiesAlpha: boolean;
        field_5984: Uint8Array | null;
        field_5985: Uint8Array | null;
        field_5986: Uint8Array | null;
    } {
        if (this.field_5981 !== null) {
            arg0.push(this.field_5981.buffer);
        }
        if (this.field_5982 !== null) {
            arg0.push(this.field_5982.buffer);
        }
        if (this.field_5983 !== null) {
            arg0.push(this.field_5983.buffer);
        }
        if (this.field_5984 !== null) {
            arg0.push(this.field_5984.buffer);
        }
        if (this.field_5985 !== null) {
            arg0.push(this.field_5985.buffer);
        }
        if (this.field_5986 !== null) {
            arg0.push(this.field_5986.buffer);
        }
        return {
            field_5980: this.field_5980,
            field_5981: this.field_5981,
            field_5982: this.field_5982,
            field_5983: this.field_5983,
            modifiesAlpha: this.modifiesAlpha,
            field_5984: this.field_5984,
            field_5985: this.field_5985,
            field_5986: this.field_5986
        };
    }

    // 858 obf: f.eit._rx
    method_4751(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_4751(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_5992 === field_6618) {
            method_5161.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_5981;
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
            let var10: Float32Array | null = this.field_5981;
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

    // 858 obf: f.eit._sb
    method_4752(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_4752(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_5992 === field_6618) {
            (method_5161.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_5161.call)(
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
                this.method_4754(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_4753(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_5981;
            let var6 = this.field_5984;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_5627;
            }
            let var7 = arg0.method_4641();
            let var8 = arg0.method_4737();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_5627;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_5622) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_5621) !== 0)) {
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

    // 858 obf: f.eit._sg
    method_4753(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 858 obf: f.length
            length: number;
            // 858 obf: f._sow
            field_5972?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_5981;
        let var3 = this.field_5984;
        const var4 = this.method_4738() && arg0.method_4738();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_5627;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_4641();
        let var7 = arg0.method_4737();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_5627;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_5972 !== undefined) {
            const var9 = (arg2.field_5972.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_5972[var10 * 2 + 0] * 12;
                const var12 = arg2.field_5972[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_5627;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_5627;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_5622) !== 0 || (var7[var15] & AnimationConstants.field_5621) !== 0) {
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

    // 858 obf: f.eit._si
    method_4754(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_5981;
        let var3 = this.field_5984;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_5627;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_4641();
        let var6 = arg0.method_4737();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_5627;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_5627;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_5627;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_5622) !== 0 || (var6[var8] & AnimationConstants.field_5621) !== 0) {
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

// 858 obf: f.eit.p
method_5161 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 858 obf: f._rh
              method_4641: () => { field_5987: unknown; field_5988: unknown; field_5989: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_5987: unknown; field_5988: unknown; field_5989: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_4641();
    }
    for (let var4 = 0; var4 < this.field_5981!.length; var4++) {
        const var5 = (this.field_5981![var4] as number & { field_5987: unknown }).field_5987;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_5987;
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
        const var8 = (this.field_5981![var4] as number & { field_5988: unknown }).field_5988;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_5988;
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
        const var12 = (this.field_5981![var4] as number & { field_5989: unknown }).field_5989;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_5989;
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
            (this.field_5981![var4] as number & { field_5994: number[] | Float32Array<ArrayBufferLike> }).field_5994,
            var15,
            var15
        );
        const var16 = (this.field_5981![var4] as number & { field_5995: unknown }).field_5995;

        if (var16 !== -1) {
            const var17 = this.field_5981![var16 as number];
            var2 = (var17 as typeof var17 & { field_5996: unknown }).field_5996;
            if (var2 === undefined) {
                throw new Error('1528 ');
            }
        } else {
            var2 = mat4_.identity();
        }
        const var18 = mat4_.identity();
        mat4_.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_5981![var4] as number & { field_5996: number[] | Float32Array<ArrayBufferLike> }).field_5996 = var18;
        const var19 = mat4_.identity();
        mat4_.multiply(
            var18,
            (this.field_5981![var4] as number & { field_5997: number[] | Float32Array<ArrayBufferLike> }).field_5997,
            var19
        );
        (this.field_5981![var4] as number & { field_5998: number[] | Float32Array<ArrayBufferLike> }).field_5998 = var19;
    }
};

// 858 obf: f.eit.t
method_5162 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_5992 = field_6618;
    (this.field_5981 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_4742());
    arg1.method_4743();
    this.field_5980 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_5981!.length; var4++) {
        if (var4 === var2) {
            method_5164.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_5165.call(this, arg1, var4);
        }
    }
};

// 858 obf: f.eit.E
const method_5164 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: f._sel
        method_4744: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_6623) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_6624) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_6625) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_6626) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_6627) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_6628) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_6629) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_6630) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_6631) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_4744(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_6610, var3[0], var6);
    quat4.fromAngleAxis(field_6611, var3[1], field_6608);
    quat4.fromAngleAxis(field_6612, var3[2], field_6609);
    quat4.multiply(var6, field_6608);
    quat4.multiply(var6, field_6609);
    quat4.normalize(var6);
    (this.field_5981![arg1] as
        | number
        | {
              field_5995: number;
              field_5994: unknown;
              field_5999: unknown;
              field_5997: number[] | Float32Array<ArrayBufferLike>;
              field_5987: Float32Array<ArrayBufferLike>;
              field_5988: Float32Array<ArrayBufferLike>;
              field_5989: Float32Array<ArrayBufferLike>;
          }) = method_5166(
        var5 as {
            // 858 obf: f._fdh
            getParent: () => { method_4638: () => number };

            // 858 obf: f._fdn
            method_4745: () => unknown;

            // 858 obf: f._fdd
            method_4746: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 858 obf: f.eit.e
const method_5165 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: f._sel
        method_4744: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_4744(arg1);
    (this.field_5981![arg1] as
        | number
        | {
              field_5995: number;
              field_5994: unknown;
              field_5999: unknown;
              field_5997: number[] | Float32Array<ArrayBufferLike>;
              field_5987: Float32Array<ArrayBufferLike>;
              field_5988: Float32Array<ArrayBufferLike>;
              field_5989: Float32Array<ArrayBufferLike>;
          }) = method_5166(
        var1 as {
            // 858 obf: f._fdh
            getParent: () => { method_4638: () => number };

            // 858 obf: f._fdn
            method_4745: () => unknown;

            // 858 obf: f._fdd
            method_4746: () => unknown;
        },
        field_6619,
        field_6620,
        field_6621
    );
};

// 858 obf: f.eit.s
const method_5166 = (
    arg0: {
        // 858 obf: f._fdh
        getParent: () => { method_4638: () => number };

        // 858 obf: f._fdn
        method_4745: () => unknown;

        // 858 obf: f._fdd
        method_4746: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_4638();
    }
    const var3 = arg0.method_4745();
    const var4 = mat4_.identity();
    mat4_.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_5995: var2,
        field_5994: arg0.method_4746(),
        field_5999: var3,
        field_5997: var4,
        field_5987: arg1,
        field_5988: arg2,
        field_5989: arg3
    };
};

// 858 obf: f.eit.h
const method_5167 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 858 obf: f._tc
        field_5990: number;
        // 858 obf: f._te
        field_5937: number;
        // 858 obf: f._tf
        field_5991: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_5990) {
                    arg3.field_5990 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_5937) {
                    arg3.field_5937 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_5991) {
                    arg3.field_5991 = var3;
                }
            }
        }
    }
};

// 858 obf: f.eit.g
method_5163 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: f._cuf
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 858 obf: f._cug
        getTransformCount: () => number;

        // 858 obf: f._cuh
        getTransformIndex: (arg0: number) => number;

        // 858 obf: f._cuq
        getTransformParentOrigin: (arg0: number) => number;

        // 858 obf: f._cui
        getTransformX: (arg0: number) => number;

        // 858 obf: f._cuk
        getTransformY: (arg0: number) => number;

        // 858 obf: f._cum
        getTransformZ: (arg0: number) => number;

        // 858 obf: f._cuo
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 858 obf: f._pic
        method_4739: () => boolean;

        // 858 obf: f._pie
        method_4740: (arg0: number) => unknown[];

        // 858 obf: f._pib
        method_4741: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_5992 = field_6617;
    this.field_5980 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_5990: 0,
        field_5937: 0,
        field_5991: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_5167(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_5167(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_5990;
    var4 = var6.field_5937;
    var5 = var6.field_5991;
    if (var3 >= 0) {
        this.field_5981 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_5981[var11 * 12] = 1;
            this.field_5981[var11 * 12 + 4] = 1;
            this.field_5981[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_5982 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_5983 = new Float32Array(AnimationConstants.field_5612 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_5983[var12 * AnimationConstants.field_5612 + 2] = 1;
            this.field_5983[var12 * AnimationConstants.field_5612 + 3] = 1;
        }
    }
    vec3.identity(field_6613);
    vec3.identity(field_6614);
    mat4_.identity(field_6615);
    vec3.identity(field_6616);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_6616[0] = arg0.getTransformX(var13);
        field_6616[1] = arg0.getTransformY(var13);
        field_6616[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_5621;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_5622;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_6613[0] = field_6613[1] = field_6613[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_4739() && this.field_5981 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_4740(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4_.method_4272(
                                this.field_5981,
                                arg2.method_4741(var25[var26], field_6607) as number[] | Float32Array<ArrayBufferLike>,
                                field_6606,
                                var24 * 12
                            );
                            field_6613[0] += field_6606[0];
                            field_6613[1] += field_6606[1];
                            field_6613[2] += field_6606[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_6613[0] /= var22;
                field_6613[1] /= var22;
                field_6613[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_6613, field_6616);
            }
            vec3.negate(field_6613, field_6614);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_6616[0] = ((field_6616[0] & 16383) / 16384) * (Math.PI * 2);
                field_6616[1] = ((field_6616[1] & 16383) / 16384) * (Math.PI * 2);
                field_6616[2] = ((field_6616[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_6616, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_5984 === null) {
                            this.field_5984 = new Uint8Array(var3 + 1);
                        }
                        this.field_5984[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_5985 === null) {
                            this.field_5985 = new Uint8Array(var4 + 1);
                        }
                        this.field_5985[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_5986 === null) {
                            this.field_5986 = new Uint8Array(var5 + 1);
                        }
                        this.field_5986[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4_.translate(field_6622, field_6616, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_6612, field_6616[2], field_6608);
                        quat4.fromAngleAxis(field_6610, field_6616[0], field_6609);
                        quat4.multiply(field_6609, field_6608, field_6608);
                        quat4.fromAngleAxis(field_6611, field_6616[1], field_6609);
                        quat4.multiply(field_6609, field_6608, field_6608);
                        mat4_.translate(field_6622, field_6614, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                        mat4_.fromRotationTranslation(field_6608, field_6613, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4_.translate(field_6622, field_6614, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                        mat4_.scale(field_6622, field_6616, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                        mat4_.translate(field_6622, field_6613, field_6615);
                        mat4_.method_4270(field_6615, this.field_5981!, this.field_5981, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_5982![var28 * 4 + 3] -= (field_6616[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_5982![var28 * 4 + 0] += field_6616[0];
                        this.field_5982![var28 * 4 + 1] += field_6616[1];
                        this.field_5982![var28 * 4 + 2] += field_6616[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_5983![var28 * AnimationConstants.field_5612 + 0] += field_6616[0];
                        this.field_5983![var28 * AnimationConstants.field_5612 + 1] += field_6616[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_5983![var28 * AnimationConstants.field_5612 + 4] += field_6616[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_5983![var28 * AnimationConstants.field_5612 + 2] *= field_6616[0];
                        this.field_5983![var28 * AnimationConstants.field_5612 + 3] *= field_6616[1];
                    }
                }
            }
        }
    }
};
