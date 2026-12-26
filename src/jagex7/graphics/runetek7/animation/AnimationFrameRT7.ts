import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 854 obf: bootstrap.rc.r
let method_4297: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 854 obf: bootstrap._ghi
              method_734: () => { field_801: unknown; field_802: unknown; field_803: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 854 obf: bootstrap.rc.v
let method_4298: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 854 obf: bootstrap.rc.g
let method_4299: (
    this: AnimationFrameRT7,
    arg0: {
        // 854 obf: bootstrap._cjn
        method_763: () => { method_764: (arg0: number) => number; method_765: (arg0: number) => number[] };

        // 854 obf: bootstrap._cjp
        getTransformCount: () => number;

        // 854 obf: bootstrap._cjq
        method_766: (arg0: number) => number;

        // 854 obf: bootstrap._cjy
        method_767: (arg0: number) => number;

        // 854 obf: bootstrap._cjs
        method_768: (arg0: number) => number;

        // 854 obf: bootstrap._cju
        method_769: (arg0: number) => number;

        // 854 obf: bootstrap._cjw
        method_770: (arg0: number) => number;

        // 854 obf: bootstrap._cjx
        method_771: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._jon
        method_772: () => boolean;

        // 854 obf: bootstrap._joq
        method_773: (arg0: number) => unknown[];

        // 854 obf: bootstrap._jom
        method_774: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 854 obf: bootstrap.rc.E
const field_4701 = vec3.create();
// 854 obf: bootstrap.rc.A
const field_4702 = vec3.create();
// 854 obf: bootstrap.rc.k
const field_4703 = quat4.create();
// 854 obf: bootstrap.rc.o
const field_4704 = quat4.create();
// 854 obf: bootstrap.rc.m
const field_4705 = [1, 0, 0];
// 854 obf: bootstrap.rc.c
const field_4706 = [0, 1, 0];
// 854 obf: bootstrap.rc.x
const field_4707 = [0, 0, 1];
// 854 obf: bootstrap.rc.t
const field_4708 = vec3.create();
// 854 obf: bootstrap.rc.G
const field_4709 = vec3.create();
// 854 obf: bootstrap.rc.z
const field_4710 = mat4.method_22();
// 854 obf: bootstrap.rc.B
const field_4711 = vec3.create();
// 854 obf: bootstrap.rc.q
const field_4712 = 0;
// 854 obf: bootstrap.rc.n
const field_4713 = 1;
// 854 obf: bootstrap.rc.J
const field_4714 = new Float32Array([0, 0, 0]);
// 854 obf: bootstrap.rc.s
const field_4715 = quat4.create();
quat4.method_706(field_4715);
// 854 obf: bootstrap.rc.j
const field_4716 = new Float32Array([1, 1, 1]);
// 854 obf: bootstrap.rc.y
const field_4717 = AnimationConstants.field_349;
// 854 obf: bootstrap.rc.d
const field_4718 = 1;
// 854 obf: bootstrap.rc.b
const field_4719 = 2;
// 854 obf: bootstrap.rc.L
const field_4720 = 4;
// 854 obf: bootstrap.rc.F
const field_4721 = 8;
// 854 obf: bootstrap.rc.D
const field_4722 = 16;
// 854 obf: bootstrap.rc.C
const field_4723 = 32;
// 854 obf: bootstrap.rc.a
const field_4724 = 64;
// 854 obf: bootstrap.rc.K
const field_4725 = 128;
// 854 obf: bootstrap.rc.I
const field_4726 = 256;
// 854 obf: bootstrap.rc
export class AnimationFrameRT7 {
    // 854 obf: bootstrap.rc._moz
    field_807!: number;
    // 854 obf: bootstrap.rc._moa
    field_794: unknown;
    // 854 obf: bootstrap.rc._mns
    field_795: Float32Array | null;
    // 854 obf: bootstrap.rc._mnt
    field_796: Float32Array | null;
    // 854 obf: bootstrap.rc._mnv
    field_797: Float32Array | null;
    // 854 obf: bootstrap.rc._bvw
    modifiesAlpha: boolean;
    // 854 obf: bootstrap.rc._mnw
    field_798: Uint8Array | null;
    // 854 obf: bootstrap.rc._mnx
    field_799: Uint8Array | null;
    // 854 obf: bootstrap.rc._mnz
    field_800: Uint8Array | null;
    // 854 obf: bootstrap.rc._mob
    private readonly field_808: boolean;

    // 854 obf: bootstrap.rc.<init>
    constructor(
        arg0?: {
            // 854 obf: bootstrap._cjn
            method_763: () => { method_764: (arg0: number) => number; method_765: (arg0: number) => number[] };

            // 854 obf: bootstrap._cjp
            getTransformCount: () => number;

            // 854 obf: bootstrap._cjq
            method_766: (arg0: number) => number;

            // 854 obf: bootstrap._cjy
            method_767: (arg0: number) => number;

            // 854 obf: bootstrap._cjs
            method_768: (arg0: number) => number;

            // 854 obf: bootstrap._cju
            method_769: (arg0: number) => number;

            // 854 obf: bootstrap._cjw
            method_770: (arg0: number) => number;

            // 854 obf: bootstrap._cjx
            method_771: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 854 obf: bootstrap._jon
            method_772: () => boolean;

            // 854 obf: bootstrap._joq
            method_773: (arg0: number) => unknown[];

            // 854 obf: bootstrap._jom
            method_774: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 854 obf: bootstrap._moa
            field_794: unknown;
            // 854 obf: bootstrap._mns
            field_795: Float32Array;
            // 854 obf: bootstrap._mnt
            field_796: Float32Array;
            // 854 obf: bootstrap._mnv
            field_797: Float32Array;
            // 854 obf: bootstrap._bvw
            modifiesAlpha: boolean;
            // 854 obf: bootstrap._mnw
            field_798: Uint8Array;
            // 854 obf: bootstrap._mnx
            field_799: Uint8Array;
            // 854 obf: bootstrap._mnz
            field_800: Uint8Array;
        }
    ) {
        this.field_795 = null;
        this.field_796 = null;
        this.field_797 = null;
        this.modifiesAlpha = false;
        this.field_798 = null;
        this.field_799 = null;
        this.field_800 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1482 ');
                } else {
                    this.field_794 = arg5.field_794;
                    this.field_795 = arg5.field_795;
                    this.field_796 = arg5.field_796;
                    this.field_797 = arg5.field_797;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_798 = arg5.field_798;
                    this.field_799 = arg5.field_799;
                    this.field_800 = arg5.field_800;
                }
            } else {
                method_4298.call(this, arg3, arg4);
            }
        } else {
            method_4299.call(this, arg0, arg1, arg2);
        }

        this.field_808 = true;
        if (this.field_798 !== undefined && this.field_798 !== null) {
            for (let var1 = 0; var1 < this.field_798.length; ++var1) {
                if (this.field_798[var1] !== 0) {
                    this.field_808 = false;
                    break;
                }
            }
        }
    }

    // 854 obf: bootstrap.rc._moc
    method_762(): boolean {
        return this.field_808;
    }

    // 854 obf: bootstrap.rc._moe
    method_781(): unknown {
        return this.field_794;
    }

    // 854 obf: bootstrap.rc._ghi
    method_734(): Float32Array | null {
        return this.field_795 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 854 obf: bootstrap.rc._ghj
    method_735(): Float32Array | null {
        return this.field_796 ?? AnimationConstants.field_364;
    }

    // 854 obf: bootstrap.rc._mog
    method_782(): Float32Array | null {
        return this.field_797 ?? AnimationConstants.field_365;
    }

    // 854 obf: bootstrap.rc._bkw
    method_729(): boolean {
        return this.modifiesAlpha;
    }

    // 854 obf: bootstrap.rc._moh
    method_761(): Uint8Array | null {
        return this.field_798 ?? AnimationConstants.field_366;
    }

    // 854 obf: bootstrap.rc._moj
    method_783(): Uint8Array | null {
        return this.field_799 ?? AnimationConstants.field_367;
    }

    // 854 obf: bootstrap.rc._mok
    method_784(): Uint8Array | null {
        return this.field_800 ?? AnimationConstants.field_368;
    }

    // 854 obf: bootstrap.rc._bcw
    serialize(arg0: unknown[]): {
        field_794: unknown;
        field_795: Float32Array | null;
        field_796: Float32Array | null;
        field_797: Float32Array | null;
        modifiesAlpha: boolean;
        field_798: Uint8Array | null;
        field_799: Uint8Array | null;
        field_800: Uint8Array | null;
    } {
        if (this.field_795 !== null) {
            arg0.push(this.field_795.buffer);
        }
        if (this.field_796 !== null) {
            arg0.push(this.field_796.buffer);
        }
        if (this.field_797 !== null) {
            arg0.push(this.field_797.buffer);
        }
        if (this.field_798 !== null) {
            arg0.push(this.field_798.buffer);
        }
        if (this.field_799 !== null) {
            arg0.push(this.field_799.buffer);
        }
        if (this.field_800 !== null) {
            arg0.push(this.field_800.buffer);
        }
        return {
            field_794: this.field_794,
            field_795: this.field_795,
            field_796: this.field_796,
            field_797: this.field_797,
            modifiesAlpha: this.modifiesAlpha,
            field_798: this.field_798,
            field_799: this.field_799,
            field_800: this.field_800
        };
    }

    // 854 obf: bootstrap.rc._mom
    method_785(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_785(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_807 === field_4713) {
            method_4297.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_795;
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
            let var10: Float32Array | null = this.field_795;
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

    // 854 obf: bootstrap.rc._mop
    method_786(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_786(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_807 === field_4713) {
            (method_4297.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4297.call)(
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
                this.method_788(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_787(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_795;
            let var6 = this.field_798;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_366;
            }
            let var7 = arg0.method_734();
            let var8 = arg0.method_761();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_366;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_361) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_360) !== 0)) {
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

    // 854 obf: bootstrap.rc._mor
    method_787(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 854 obf: bootstrap.length
            length: number;
            // 854 obf: bootstrap._xva
            field_779?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_795;
        let var3 = this.field_798;
        const var4 = this.method_762() && arg0.method_762();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_366;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_734();
        let var7 = arg0.method_761();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_366;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_779 !== undefined) {
            const var9 = (arg2.field_779.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_779[var10 * 2 + 0] * 12;
                const var12 = arg2.field_779[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_366;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_366;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_361) !== 0 || (var7[var15] & AnimationConstants.field_360) !== 0) {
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

    // 854 obf: bootstrap.rc._mos
    method_788(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_795;
        let var3 = this.field_798;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_366;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_734();
        let var6 = arg0.method_761();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_366;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_366;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_366;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_361) !== 0 || (var6[var8] & AnimationConstants.field_360) !== 0) {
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

// 854 obf: bootstrap.rc.r
method_4297 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 854 obf: bootstrap._ghi
              method_734: () => { field_801: unknown; field_802: unknown; field_803: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_801: unknown; field_802: unknown; field_803: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_734();
    }
    for (let var4 = 0; var4 < this.field_795!.length; var4++) {
        const var5 = (this.field_795![var4] as number & { field_801: unknown }).field_801;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_801;
        }
        const var7 = new Float32Array(3);
        (vec3.method_30 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_30)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_795![var4] as number & { field_802: unknown }).field_802;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_802;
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
            quat4.method_708 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_708
        )(var8, var1, arg1, var11);
        const var12 = (this.field_795![var4] as number & { field_803: unknown }).field_803;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_803;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_30 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_30
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_22();
        mat4.method_55(var11, var7, var15);
        mat4.method_24((this.field_795![var4] as number & { field_809: number[] | Float32Array<ArrayBufferLike> }).field_809, var15, var15);
        const var16 = (this.field_795![var4] as number & { field_810: unknown }).field_810;

        if (var16 !== -1) {
            const var17 = this.field_795![var16 as number];
            var2 = (var17 as typeof var17 & { field_811: unknown }).field_811;
            if (var2 === undefined) {
                throw new Error('1483 ');
            }
        } else {
            var2 = mat4.method_22();
        }
        const var18 = mat4.method_22();
        mat4.method_24(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_795![var4] as number & { field_811: number[] | Float32Array<ArrayBufferLike> }).field_811 = var18;
        const var19 = mat4.method_22();
        mat4.method_24(var18, (this.field_795![var4] as number & { field_812: number[] | Float32Array<ArrayBufferLike> }).field_812, var19);
        (this.field_795![var4] as number & { field_813: number[] | Float32Array<ArrayBufferLike> }).field_813 = var19;
    }
};

// 854 obf: bootstrap.rc.v
method_4298 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_807 = field_4713;
    (this.field_795 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_775());
    arg1.method_776();
    this.field_794 = arg0.method_167();
    const var1 = arg0.method_167();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_167();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_795!.length; var4++) {
        if (var4 === var2) {
            method_4300.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_167();
            } else {
                var2 = -1;
            }
        } else {
            method_4301.call(this, arg1, var4);
        }
    }
};

// 854 obf: bootstrap.rc.H
const method_4300 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 854 obf: bootstrap._lwb
        method_777: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_167();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4718) !== 0) {
        var2[0] = arg2.method_83();
    }
    if ((var1 & field_4719) !== 0) {
        var2[1] = arg2.method_83();
    }
    if ((var1 & field_4720) !== 0) {
        var2[2] = arg2.method_83();
    }
    if ((var1 & field_4721) !== 0) {
        var3[0] = arg2.method_83() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4722) !== 0) {
        var3[1] = arg2.method_83() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4723) !== 0) {
        var3[2] = arg2.method_83() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4724) !== 0) {
        var4[0] = arg2.method_83() / 4095;
    }
    if ((var1 & field_4725) !== 0) {
        var4[1] = arg2.method_83() / 4095;
    }
    if ((var1 & field_4726) !== 0) {
        var4[2] = arg2.method_83() / 4095;
    }
    const var5 = arg0.method_777(arg1);
    const var6 = quat4.create();
    quat4.method_705(field_4705, var3[0], var6);
    quat4.method_705(field_4706, var3[1], field_4703);
    quat4.method_705(field_4707, var3[2], field_4704);
    quat4.method_24(var6, field_4703);
    quat4.method_24(var6, field_4704);
    quat4.normalize(var6);
    (this.field_795![arg1] as
        | number
        | {
              field_810: number;
              field_809: unknown;
              field_814: unknown;
              field_812: number[] | Float32Array<ArrayBufferLike>;
              field_801: Float32Array<ArrayBufferLike>;
              field_802: Float32Array<ArrayBufferLike>;
              field_803: Float32Array<ArrayBufferLike>;
          }) = method_4302(
        var5 as {
            // 854 obf: bootstrap._fug
            method_778: () => { method_727: () => number };

            // 854 obf: bootstrap._ozv
            method_779: () => unknown;

            // 854 obf: bootstrap._ozs
            method_780: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 854 obf: bootstrap.rc.e
const method_4301 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 854 obf: bootstrap._lwb
        method_777: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_777(arg1);
    (this.field_795![arg1] as
        | number
        | {
              field_810: number;
              field_809: unknown;
              field_814: unknown;
              field_812: number[] | Float32Array<ArrayBufferLike>;
              field_801: Float32Array<ArrayBufferLike>;
              field_802: Float32Array<ArrayBufferLike>;
              field_803: Float32Array<ArrayBufferLike>;
          }) = method_4302(
        var1 as {
            // 854 obf: bootstrap._fug
            method_778: () => { method_727: () => number };

            // 854 obf: bootstrap._ozv
            method_779: () => unknown;

            // 854 obf: bootstrap._ozs
            method_780: () => unknown;
        },
        field_4714,
        field_4715,
        field_4716
    );
};

// 854 obf: bootstrap.rc.u
const method_4302 = (
    arg0: {
        // 854 obf: bootstrap._fug
        method_778: () => { method_727: () => number };

        // 854 obf: bootstrap._ozv
        method_779: () => unknown;

        // 854 obf: bootstrap._ozs
        method_780: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_778();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_727();
    }
    const var3 = arg0.method_779();
    const var4 = mat4.method_22();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_810: var2,
        field_809: arg0.method_780(),
        field_814: var3,
        field_812: var4,
        field_801: arg1,
        field_802: arg2,
        field_803: arg3
    };
};

// 854 obf: bootstrap.rc.h
const method_4303 = (
    arg0: { method_765: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 854 obf: bootstrap._mpg
        field_804: number;
        // 854 obf: bootstrap._mpi
        field_805: number;
        // 854 obf: bootstrap._mpj
        field_806: number;
    }
): void => {
    const var1 = arg0.method_765(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_785 || arg2 === AnimTransformType.field_786 || arg2 === AnimTransformType.field_787 || arg2 === AnimTransformType.field_784) {
                if (var3 > arg3.field_804) {
                    arg3.field_804 = var3;
                }
            } else if (arg2 === AnimTransformType.field_788 || arg2 === AnimTransformType.field_790) {
                if (var3 > arg3.field_805) {
                    arg3.field_805 = var3;
                }
            } else if (arg2 === AnimTransformType.field_791 || arg2 === AnimTransformType.field_792 || arg2 === AnimTransformType.field_793) {
                if (var3 > arg3.field_806) {
                    arg3.field_806 = var3;
                }
            }
        }
    }
};

// 854 obf: bootstrap.rc.g
method_4299 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 854 obf: bootstrap._cjn
        method_763: () => { method_764: (arg0: number) => number; method_765: (arg0: number) => number[] };

        // 854 obf: bootstrap._cjp
        getTransformCount: () => number;

        // 854 obf: bootstrap._cjq
        method_766: (arg0: number) => number;

        // 854 obf: bootstrap._cjy
        method_767: (arg0: number) => number;

        // 854 obf: bootstrap._cjs
        method_768: (arg0: number) => number;

        // 854 obf: bootstrap._cju
        method_769: (arg0: number) => number;

        // 854 obf: bootstrap._cjw
        method_770: (arg0: number) => number;

        // 854 obf: bootstrap._cjx
        method_771: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 854 obf: bootstrap._jon
        method_772: () => boolean;

        // 854 obf: bootstrap._joq
        method_773: (arg0: number) => unknown[];

        // 854 obf: bootstrap._jom
        method_774: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_807 = field_4712;
    this.field_794 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_763();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_804: 0,
        field_805: 0,
        field_806: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_766(var7);
        const var9 = arg0.method_767(var7);
        const var10 = var1.method_764(var8);
        method_4303(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4303(var1, var9, AnimTransformType.field_784, var6);
        }
    }
    var3 = var6.field_804;
    var4 = var6.field_805;
    var5 = var6.field_806;
    if (var3 >= 0) {
        this.field_795 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_795[var11 * 12] = 1;
            this.field_795[var11 * 12 + 4] = 1;
            this.field_795[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_796 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_797 = new Float32Array(AnimationConstants.field_351 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_797[var12 * AnimationConstants.field_351 + 2] = 1;
            this.field_797[var12 * AnimationConstants.field_351 + 3] = 1;
        }
    }
    (vec3.method_22 as ((arg0: typeof field_4708) => number[]) & typeof vec3.method_22)(field_4708);
    (vec3.method_22 as ((arg0: typeof field_4709) => number[]) & typeof vec3.method_22)(field_4709);
    mat4.method_22(field_4710);
    (vec3.method_22 as ((arg0: typeof field_4711) => number[]) & typeof vec3.method_22)(field_4711);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_766(var13);
        const var15 = arg0.method_767(var13);
        const var16 = var1.method_764(var14);
        const var17 = var1.method_765(var14);
        field_4711[0] = arg0.method_768(var13);
        field_4711[1] = arg0.method_769(var13);
        field_4711[2] = arg0.method_770(var13);
        const var18 = arg0.method_771(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_360;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_361;
        }
        if (var16 === AnimTransformType.field_784 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_765(var20);
            field_4708[0] = field_4708[1] = field_4708[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_772() && this.field_795 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_773(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_47(
                                this.field_795,
                                arg2.method_774(var25[var26], field_4702) as number[] | Float32Array<ArrayBufferLike>,
                                field_4701,
                                var24 * 12
                            );
                            field_4708[0] += field_4701[0];
                            field_4708[1] += field_4701[1];
                            field_4708[2] += field_4701[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4708[0] /= var22;
                field_4708[1] /= var22;
                field_4708[2] /= var22;
            }
            if (var16 === AnimTransformType.field_784) {
                (vec3.add as ((arg0: typeof field_4708, arg1: typeof field_4711) => unknown[]) & typeof vec3.add)(field_4708, field_4711);
            }
            (vec3.method_25 as ((arg0: typeof field_4708, arg1: typeof field_4709) => number[]) & typeof vec3.method_25)(
                field_4708,
                field_4709
            );
        }
        if (var16 !== AnimTransformType.field_784) {
            if (var16 === AnimTransformType.field_786) {
                field_4711[0] = ((field_4711[0] & 16383) / 16384) * (Math.PI * 2);
                field_4711[1] = ((field_4711[1] & 16383) / 16384) * (Math.PI * 2);
                field_4711[2] = ((field_4711[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_787 || var16 === AnimTransformType.field_793) {
                (vec3.scale as ((arg0: typeof field_4711, arg1: number) => number[]) & typeof vec3.scale)(field_4711, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_785 || var16 === AnimTransformType.field_786 || var16 === AnimTransformType.field_787) {
                        if (this.field_798 === null) {
                            this.field_798 = new Uint8Array(var3 + 1);
                        }
                        this.field_798[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_788 || var16 === AnimTransformType.field_790) {
                        if (this.field_799 === null) {
                            this.field_799 = new Uint8Array(var4 + 1);
                        }
                        this.field_799[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_791 || var16 === AnimTransformType.field_792 || var16 === AnimTransformType.field_793) {
                        if (this.field_800 === null) {
                            this.field_800 = new Uint8Array(var5 + 1);
                        }
                        this.field_800[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_785) {
                        mat4.translate(field_4717, field_4711, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                    } else if (var16 === AnimTransformType.field_786) {
                        quat4.method_705(field_4707, field_4711[2], field_4703);
                        quat4.method_705(field_4705, field_4711[0], field_4704);
                        quat4.method_24(field_4704, field_4703, field_4703);
                        quat4.method_705(field_4706, field_4711[1], field_4704);
                        quat4.method_24(field_4704, field_4703, field_4703);
                        mat4.translate(field_4717, field_4709, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                        mat4.method_55(field_4703, field_4708, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                    } else if (var16 === AnimTransformType.field_787) {
                        mat4.translate(field_4717, field_4709, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                        mat4.scale(field_4717, field_4711, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                        mat4.translate(field_4717, field_4708, field_4710);
                        mat4.method_44(field_4710, this.field_795!, this.field_795, var28 * 12);
                    } else if (var16 === AnimTransformType.field_788) {
                        this.field_796![var28 * 4 + 3] -= (field_4711[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_790) {
                        this.field_796![var28 * 4 + 0] += field_4711[0];
                        this.field_796![var28 * 4 + 1] += field_4711[1];
                        this.field_796![var28 * 4 + 2] += field_4711[2];
                    } else if (var16 === AnimTransformType.field_791) {
                        this.field_797![var28 * AnimationConstants.field_351 + 0] += field_4711[0];
                        this.field_797![var28 * AnimationConstants.field_351 + 1] += field_4711[1];
                    } else if (var16 === AnimTransformType.field_792) {
                        this.field_797![var28 * AnimationConstants.field_351 + 4] += field_4711[0];
                    } else if (var16 === AnimTransformType.field_793) {
                        this.field_797![var28 * AnimationConstants.field_351 + 2] *= field_4711[0];
                        this.field_797![var28 * AnimationConstants.field_351 + 3] *= field_4711[1];
                    }
                }
            }
        }
    }
};
