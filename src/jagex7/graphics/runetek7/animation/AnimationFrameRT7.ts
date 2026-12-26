import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 858 obf: bootstrap.bgj.s
let method_3104: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 858 obf: bootstrap._gfy
              method_466: () => { field_582: unknown; field_583: unknown; field_584: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 858 obf: bootstrap.bgj.x
let method_3105: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 858 obf: bootstrap.bgj.g
let method_3106: (
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: bootstrap._ckj
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 858 obf: bootstrap._ckl
        getTransformCount: () => number;

        // 858 obf: bootstrap._ckm
        getTransformIndex: (arg0: number) => number;

        // 858 obf: bootstrap._cku
        getTransformParentOrigin: (arg0: number) => number;

        // 858 obf: bootstrap._cko
        getTransformX: (arg0: number) => number;

        // 858 obf: bootstrap._ckp
        getTransformY: (arg0: number) => number;

        // 858 obf: bootstrap._ckr
        getTransformZ: (arg0: number) => number;

        // 858 obf: bootstrap._ckt
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 858 obf: bootstrap._joy
        method_576: () => boolean;

        // 858 obf: bootstrap._jpb
        method_577: (arg0: number) => unknown[];

        // 858 obf: bootstrap._jox
        method_578: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 858 obf: bootstrap.bgj.E
const field_2995 = vec3.create();
// 858 obf: bootstrap.bgj.A
const field_2996 = vec3.create();
// 858 obf: bootstrap.bgj.m
const field_2997 = quat4.create();
// 858 obf: bootstrap.bgj.q
const field_2998 = quat4.create();
// 858 obf: bootstrap.bgj.n
const field_2999 = [1, 0, 0];
// 858 obf: bootstrap.bgj.c
const field_3000 = [0, 1, 0];
// 858 obf: bootstrap.bgj.y
const field_3001 = [0, 0, 1];
// 858 obf: bootstrap.bgj.u
const field_3002 = vec3.create();
// 858 obf: bootstrap.bgj.G
const field_3003 = vec3.create();
// 858 obf: bootstrap.bgj.k
const field_3004 = mat4.identity();
// 858 obf: bootstrap.bgj.B
const field_3005 = vec3.create();
// 858 obf: bootstrap.bgj.r
const field_3006 = 0;
// 858 obf: bootstrap.bgj.o
const field_3007 = 1;
// 858 obf: bootstrap.bgj.J
const field_3008 = new Float32Array([0, 0, 0]);
// 858 obf: bootstrap.bgj.t
const field_3009 = quat4.create();
quat4.calculateW(field_3009);
// 858 obf: bootstrap.bgj.j
const field_3010 = new Float32Array([1, 1, 1]);
// 858 obf: bootstrap.bgj.z
const field_3011 = AnimationConstants.field_271;
// 858 obf: bootstrap.bgj.d
const field_3012 = 1;
// 858 obf: bootstrap.bgj.b
const field_3013 = 2;
// 858 obf: bootstrap.bgj.L
const field_3014 = 4;
// 858 obf: bootstrap.bgj.F
const field_3015 = 8;
// 858 obf: bootstrap.bgj.D
const field_3016 = 16;
// 858 obf: bootstrap.bgj.C
const field_3017 = 32;
// 858 obf: bootstrap.bgj.a
const field_3018 = 64;
// 858 obf: bootstrap.bgj.K
const field_3019 = 128;
// 858 obf: bootstrap.bgj.I
const field_3020 = 256;
// 858 obf: bootstrap.bgj
export class AnimationFrameRT7 {
    // 858 obf: bootstrap.bgj._mpe
    field_588!: number;
    // 858 obf: bootstrap.bgj._mob
    field_575!: number;
    // 858 obf: bootstrap.bgj._mnt
    field_576: Float32Array | null;
    // 858 obf: bootstrap.bgj._mnu
    field_577: Float32Array | null;
    // 858 obf: bootstrap.bgj._mnw
    field_578: Float32Array | null;
    // 858 obf: bootstrap.bgj._bwo
    modifiesAlpha: boolean;
    // 858 obf: bootstrap.bgj._mnx
    field_579: Uint8Array | null;
    // 858 obf: bootstrap.bgj._mny
    field_580: Uint8Array | null;
    // 858 obf: bootstrap.bgj._mnz
    field_581: Uint8Array | null;
    // 858 obf: bootstrap.bgj._mof
    private readonly field_589: boolean;

    // 858 obf: bootstrap.bgj.<init>
    constructor(
        arg0?: {
            // 858 obf: bootstrap._ckj
            getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

            // 858 obf: bootstrap._ckl
            getTransformCount: () => number;

            // 858 obf: bootstrap._ckm
            getTransformIndex: (arg0: number) => number;

            // 858 obf: bootstrap._cku
            getTransformParentOrigin: (arg0: number) => number;

            // 858 obf: bootstrap._cko
            getTransformX: (arg0: number) => number;

            // 858 obf: bootstrap._ckp
            getTransformY: (arg0: number) => number;

            // 858 obf: bootstrap._ckr
            getTransformZ: (arg0: number) => number;

            // 858 obf: bootstrap._ckt
            getTransformTweenFlags: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 858 obf: bootstrap._joy
            method_576: () => boolean;

            // 858 obf: bootstrap._jpb
            method_577: (arg0: number) => unknown[];

            // 858 obf: bootstrap._jox
            method_578: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 858 obf: bootstrap._mob
            field_575: number;
            // 858 obf: bootstrap._mnt
            field_576: Float32Array;
            // 858 obf: bootstrap._mnu
            field_577: Float32Array;
            // 858 obf: bootstrap._mnw
            field_578: Float32Array;
            // 858 obf: bootstrap._bwo
            modifiesAlpha: boolean;
            // 858 obf: bootstrap._mnx
            field_579: Uint8Array;
            // 858 obf: bootstrap._mny
            field_580: Uint8Array;
            // 858 obf: bootstrap._mnz
            field_581: Uint8Array;
        }
    ) {
        this.field_576 = null;
        this.field_577 = null;
        this.field_578 = null;
        this.modifiesAlpha = false;
        this.field_579 = null;
        this.field_580 = null;
        this.field_581 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1346 ');
                } else {
                    this.field_575 = arg5.field_575;
                    this.field_576 = arg5.field_576;
                    this.field_577 = arg5.field_577;
                    this.field_578 = arg5.field_578;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_579 = arg5.field_579;
                    this.field_580 = arg5.field_580;
                    this.field_581 = arg5.field_581;
                }
            } else {
                method_3105.call(this, arg3, arg4);
            }
        } else {
            method_3106.call(this, arg0, arg1, arg2);
        }

        this.field_589 = true;
        if (this.field_579 !== undefined && this.field_579 !== null) {
            for (let var1 = 0; var1 < this.field_579.length; ++var1) {
                if (this.field_579[var1] !== 0) {
                    this.field_589 = false;
                    break;
                }
            }
        }
    }

    // 858 obf: bootstrap.bgj._mog
    method_575(): boolean {
        return this.field_589;
    }

    // 858 obf: bootstrap.bgj._moh
    method_579(): number {
        return this.field_575;
    }

    // 858 obf: bootstrap.bgj._gfy
    method_466(): Float32Array | null {
        return this.field_576 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 858 obf: bootstrap.bgj._gga
    method_467(): Float32Array | null {
        return this.field_577 ?? AnimationConstants.field_286;
    }

    // 858 obf: bootstrap.bgj._moj
    method_580(): Float32Array | null {
        return this.field_578 ?? AnimationConstants.field_287;
    }

    // 858 obf: bootstrap.bgj._blr
    isModifiesAlpha(): boolean {
        return this.modifiesAlpha;
    }

    // 858 obf: bootstrap.bgj._mol
    method_574(): Uint8Array | null {
        return this.field_579 ?? AnimationConstants.field_288;
    }

    // 858 obf: bootstrap.bgj._mon
    method_581(): Uint8Array | null {
        return this.field_580 ?? AnimationConstants.field_289;
    }

    // 858 obf: bootstrap.bgj._mop
    method_582(): Uint8Array | null {
        return this.field_581 ?? AnimationConstants.field_290;
    }

    // 858 obf: bootstrap.bgj._bdb
    serialize(arg0: unknown[]): {
        field_575: number;
        field_576: Float32Array | null;
        field_577: Float32Array | null;
        field_578: Float32Array | null;
        modifiesAlpha: boolean;
        field_579: Uint8Array | null;
        field_580: Uint8Array | null;
        field_581: Uint8Array | null;
    } {
        if (this.field_576 !== null) {
            arg0.push(this.field_576.buffer);
        }
        if (this.field_577 !== null) {
            arg0.push(this.field_577.buffer);
        }
        if (this.field_578 !== null) {
            arg0.push(this.field_578.buffer);
        }
        if (this.field_579 !== null) {
            arg0.push(this.field_579.buffer);
        }
        if (this.field_580 !== null) {
            arg0.push(this.field_580.buffer);
        }
        if (this.field_581 !== null) {
            arg0.push(this.field_581.buffer);
        }
        return {
            field_575: this.field_575,
            field_576: this.field_576,
            field_577: this.field_577,
            field_578: this.field_578,
            modifiesAlpha: this.modifiesAlpha,
            field_579: this.field_579,
            field_580: this.field_580,
            field_581: this.field_581
        };
    }

    // 858 obf: bootstrap.bgj._moq
    method_583(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_583(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_588 === field_3007) {
            method_3104.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_576;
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
            let var10: Float32Array | null = this.field_576;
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

    // 858 obf: bootstrap.bgj._mot
    method_584(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_584(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_588 === field_3007) {
            (method_3104.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_3104.call)(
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
                this.method_586(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_585(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_576;
            let var6 = this.field_579;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_288;
            }
            let var7 = arg0.method_466();
            let var8 = arg0.method_574();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_288;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_283) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_282) !== 0)) {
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

    // 858 obf: bootstrap.bgj._mov
    method_585(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 858 obf: bootstrap.length
            length: number;
            // 858 obf: bootstrap._xve
            field_532?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_576;
        let var3 = this.field_579;
        const var4 = this.method_575() && arg0.method_575();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_288;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_466();
        let var7 = arg0.method_574();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_288;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_532 !== undefined) {
            const var9 = (arg2.field_532.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_532[var10 * 2 + 0] * 12;
                const var12 = arg2.field_532[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_288;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_288;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_283) !== 0 || (var7[var15] & AnimationConstants.field_282) !== 0) {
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

    // 858 obf: bootstrap.bgj._mox
    method_586(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_576;
        let var3 = this.field_579;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_288;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_466();
        let var6 = arg0.method_574();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_288;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_288;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_288;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_283) !== 0 || (var6[var8] & AnimationConstants.field_282) !== 0) {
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

// 858 obf: bootstrap.bgj.s
method_3104 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 858 obf: bootstrap._gfy
              method_466: () => { field_582: unknown; field_583: unknown; field_584: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_582: unknown; field_583: unknown; field_584: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_466();
    }
    for (let var4 = 0; var4 < this.field_576!.length; var4++) {
        const var5 = (this.field_576![var4] as number & { field_582: unknown }).field_582;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_582;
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
        const var8 = (this.field_576![var4] as number & { field_583: unknown }).field_583;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_583;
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
        const var12 = (this.field_576![var4] as number & { field_584: unknown }).field_584;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_584;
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
        const var15 = mat4.identity();
        mat4.fromRotationTranslation(var11, var7, var15);
        mat4.multiply((this.field_576![var4] as number & { field_590: number[] | Float32Array<ArrayBufferLike> }).field_590, var15, var15);
        const var16 = (this.field_576![var4] as number & { field_591: unknown }).field_591;

        if (var16 !== -1) {
            const var17 = this.field_576![var16 as number];
            var2 = (var17 as typeof var17 & { field_592: unknown }).field_592;
            if (var2 === undefined) {
                throw new Error('1347 ');
            }
        } else {
            var2 = mat4.identity();
        }
        const var18 = mat4.identity();
        mat4.multiply(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_576![var4] as number & { field_592: number[] | Float32Array<ArrayBufferLike> }).field_592 = var18;
        const var19 = mat4.identity();
        mat4.multiply(var18, (this.field_576![var4] as number & { field_593: number[] | Float32Array<ArrayBufferLike> }).field_593, var19);
        (this.field_576![var4] as number & { field_594: number[] | Float32Array<ArrayBufferLike> }).field_594 = var19;
    }
};

// 858 obf: bootstrap.bgj.x
method_3105 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_588 = field_3007;
    (this.field_576 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_571());
    arg1.method_572();
    this.field_575 = arg0.gSmart1or2();
    const var1 = arg0.gSmart1or2();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.gSmart1or2();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_576!.length; var4++) {
        if (var4 === var2) {
            method_3107.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.gSmart1or2();
            } else {
                var2 = -1;
            }
        } else {
            method_3108.call(this, arg1, var4);
        }
    }
};

// 858 obf: bootstrap.bgj.H
const method_3107 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: bootstrap._lvr
        method_570: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.gSmart1or2();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_3012) !== 0) {
        var2[0] = arg2.gSmart1or2s();
    }
    if ((var1 & field_3013) !== 0) {
        var2[1] = arg2.gSmart1or2s();
    }
    if ((var1 & field_3014) !== 0) {
        var2[2] = arg2.gSmart1or2s();
    }
    if ((var1 & field_3015) !== 0) {
        var3[0] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_3016) !== 0) {
        var3[1] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_3017) !== 0) {
        var3[2] = arg2.gSmart1or2s() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_3018) !== 0) {
        var4[0] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_3019) !== 0) {
        var4[1] = arg2.gSmart1or2s() / 4095;
    }
    if ((var1 & field_3020) !== 0) {
        var4[2] = arg2.gSmart1or2s() / 4095;
    }
    const var5 = arg0.method_570(arg1);
    const var6 = quat4.create();
    quat4.fromAngleAxis(field_2999, var3[0], var6);
    quat4.fromAngleAxis(field_3000, var3[1], field_2997);
    quat4.fromAngleAxis(field_3001, var3[2], field_2998);
    quat4.multiply(var6, field_2997);
    quat4.multiply(var6, field_2998);
    quat4.normalize(var6);
    (this.field_576![arg1] as
        | number
        | {
              field_591: number;
              field_590: unknown;
              field_595: unknown;
              field_593: number[] | Float32Array<ArrayBufferLike>;
              field_582: Float32Array<ArrayBufferLike>;
              field_583: Float32Array<ArrayBufferLike>;
              field_584: Float32Array<ArrayBufferLike>;
          }) = method_3109(
        var5 as {
            // 858 obf: bootstrap._ftt
            getParent: () => { method_236: () => number };

            // 858 obf: bootstrap._ozt
            method_240: () => unknown;

            // 858 obf: bootstrap._ozo
            method_237: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 858 obf: bootstrap.bgj.e
const method_3108 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: bootstrap._lvr
        method_570: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_570(arg1);
    (this.field_576![arg1] as
        | number
        | {
              field_591: number;
              field_590: unknown;
              field_595: unknown;
              field_593: number[] | Float32Array<ArrayBufferLike>;
              field_582: Float32Array<ArrayBufferLike>;
              field_583: Float32Array<ArrayBufferLike>;
              field_584: Float32Array<ArrayBufferLike>;
          }) = method_3109(
        var1 as {
            // 858 obf: bootstrap._ftt
            getParent: () => { method_236: () => number };

            // 858 obf: bootstrap._ozt
            method_240: () => unknown;

            // 858 obf: bootstrap._ozo
            method_237: () => unknown;
        },
        field_3008,
        field_3009,
        field_3010
    );
};

// 858 obf: bootstrap.bgj.v
const method_3109 = (
    arg0: {
        // 858 obf: bootstrap._ftt
        getParent: () => { method_236: () => number };

        // 858 obf: bootstrap._ozt
        method_240: () => unknown;

        // 858 obf: bootstrap._ozo
        method_237: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.getParent();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_236();
    }
    const var3 = arg0.method_240();
    const var4 = mat4.identity();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_591: var2,
        field_590: arg0.method_237(),
        field_595: var3,
        field_593: var4,
        field_582: arg1,
        field_583: arg2,
        field_584: arg3
    };
};

// 858 obf: bootstrap.bgj.h
const method_3110 = (
    arg0: { getTransformLabels: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 858 obf: bootstrap._mpl
        field_585: number;
        // 858 obf: bootstrap._mpn
        field_586: number;
        // 858 obf: bootstrap._mpp
        field_587: number;
    }
): void => {
    const var1 = arg0.getTransformLabels(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.TRANSLATE || arg2 === AnimTransformType.ROTATE$0 || arg2 === AnimTransformType.SCALE || arg2 === AnimTransformType.ORIGIN) {
                if (var3 > arg3.field_585) {
                    arg3.field_585 = var3;
                }
            } else if (arg2 === AnimTransformType.TRANSPARENCY || arg2 === AnimTransformType.COLOUR) {
                if (var3 > arg3.field_586) {
                    arg3.field_586 = var3;
                }
            } else if (arg2 === AnimTransformType.BILLBOARD_TRANSLATE || arg2 === AnimTransformType.BILLBOARD_ROTATE || arg2 === AnimTransformType.BILLBOARD_SCALE) {
                if (var3 > arg3.field_587) {
                    arg3.field_587 = var3;
                }
            }
        }
    }
};

// 858 obf: bootstrap.bgj.g
method_3106 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 858 obf: bootstrap._ckj
        getBase: () => { getTransformType: (arg0: number) => number; getTransformLabels: (arg0: number) => number[] };

        // 858 obf: bootstrap._ckl
        getTransformCount: () => number;

        // 858 obf: bootstrap._ckm
        getTransformIndex: (arg0: number) => number;

        // 858 obf: bootstrap._cku
        getTransformParentOrigin: (arg0: number) => number;

        // 858 obf: bootstrap._cko
        getTransformX: (arg0: number) => number;

        // 858 obf: bootstrap._ckp
        getTransformY: (arg0: number) => number;

        // 858 obf: bootstrap._ckr
        getTransformZ: (arg0: number) => number;

        // 858 obf: bootstrap._ckt
        getTransformTweenFlags: (arg0: number) => number;
    },
    arg1: number,
    arg2: {
        // 858 obf: bootstrap._joy
        method_576: () => boolean;

        // 858 obf: bootstrap._jpb
        method_577: (arg0: number) => unknown[];

        // 858 obf: bootstrap._jox
        method_578: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_588 = field_3006;
    this.field_575 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.getBase();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_585: 0,
        field_586: 0,
        field_587: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.getTransformIndex(var7);
        const var9 = arg0.getTransformParentOrigin(var7);
        const var10 = var1.getTransformType(var8);
        method_3110(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_3110(var1, var9, AnimTransformType.ORIGIN, var6);
        }
    }
    var3 = var6.field_585;
    var4 = var6.field_586;
    var5 = var6.field_587;
    if (var3 >= 0) {
        this.field_576 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_576[var11 * 12] = 1;
            this.field_576[var11 * 12 + 4] = 1;
            this.field_576[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_577 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_578 = new Float32Array(AnimationConstants.field_273 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_578[var12 * AnimationConstants.field_273 + 2] = 1;
            this.field_578[var12 * AnimationConstants.field_273 + 3] = 1;
        }
    }
    vec3.identity(field_3002);
    vec3.identity(field_3003);
    mat4.identity(field_3004);
    vec3.identity(field_3005);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.getTransformIndex(var13);
        const var15 = arg0.getTransformParentOrigin(var13);
        const var16 = var1.getTransformType(var14);
        const var17 = var1.getTransformLabels(var14);
        field_3005[0] = arg0.getTransformX(var13);
        field_3005[1] = arg0.getTransformY(var13);
        field_3005[2] = arg0.getTransformZ(var13);
        const var18 = arg0.getTransformTweenFlags(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_282;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_283;
        }
        if (var16 === AnimTransformType.ORIGIN || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.getTransformLabels(var20);
            field_3002[0] = field_3002[1] = field_3002[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_576() && this.field_576 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_577(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_146(
                                this.field_576,
                                arg2.method_578(var25[var26], field_2996) as number[] | Float32Array<ArrayBufferLike>,
                                field_2995,
                                var24 * 12
                            );
                            field_3002[0] += field_2995[0];
                            field_3002[1] += field_2995[1];
                            field_3002[2] += field_2995[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_3002[0] /= var22;
                field_3002[1] /= var22;
                field_3002[2] /= var22;
            }
            if (var16 === AnimTransformType.ORIGIN) {
                vec3.add(field_3002, field_3005);
            }
            vec3.negate(field_3002, field_3003);
        }
        if (var16 !== AnimTransformType.ORIGIN) {
            if (var16 === AnimTransformType.ROTATE$0) {
                field_3005[0] = ((field_3005[0] & 16383) / 16384) * (Math.PI * 2);
                field_3005[1] = ((field_3005[1] & 16383) / 16384) * (Math.PI * 2);
                field_3005[2] = ((field_3005[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.SCALE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                vec3.scale(field_3005, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.TRANSLATE || var16 === AnimTransformType.ROTATE$0 || var16 === AnimTransformType.SCALE) {
                        if (this.field_579 === null) {
                            this.field_579 = new Uint8Array(var3 + 1);
                        }
                        this.field_579[var28] |= var19;
                    } else if (var16 === AnimTransformType.TRANSPARENCY || var16 === AnimTransformType.COLOUR) {
                        if (this.field_580 === null) {
                            this.field_580 = new Uint8Array(var4 + 1);
                        }
                        this.field_580[var28] |= var19;
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE || var16 === AnimTransformType.BILLBOARD_ROTATE || var16 === AnimTransformType.BILLBOARD_SCALE) {
                        if (this.field_581 === null) {
                            this.field_581 = new Uint8Array(var5 + 1);
                        }
                        this.field_581[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.TRANSLATE) {
                        mat4.translate(field_3011, field_3005, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                    } else if (var16 === AnimTransformType.ROTATE$0) {
                        quat4.fromAngleAxis(field_3001, field_3005[2], field_2997);
                        quat4.fromAngleAxis(field_2999, field_3005[0], field_2998);
                        quat4.multiply(field_2998, field_2997, field_2997);
                        quat4.fromAngleAxis(field_3000, field_3005[1], field_2998);
                        quat4.multiply(field_2998, field_2997, field_2997);
                        mat4.translate(field_3011, field_3003, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                        mat4.fromRotationTranslation(field_2997, field_3002, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                    } else if (var16 === AnimTransformType.SCALE) {
                        mat4.translate(field_3011, field_3003, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                        mat4.scale(field_3011, field_3005, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                        mat4.translate(field_3011, field_3002, field_3004);
                        mat4.method_143(field_3004, this.field_576!, this.field_576, var28 * 12);
                    } else if (var16 === AnimTransformType.TRANSPARENCY) {
                        this.field_577![var28 * 4 + 3] -= (field_3005[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.COLOUR) {
                        this.field_577![var28 * 4 + 0] += field_3005[0];
                        this.field_577![var28 * 4 + 1] += field_3005[1];
                        this.field_577![var28 * 4 + 2] += field_3005[2];
                    } else if (var16 === AnimTransformType.BILLBOARD_TRANSLATE) {
                        this.field_578![var28 * AnimationConstants.field_273 + 0] += field_3005[0];
                        this.field_578![var28 * AnimationConstants.field_273 + 1] += field_3005[1];
                    } else if (var16 === AnimTransformType.BILLBOARD_ROTATE) {
                        this.field_578![var28 * AnimationConstants.field_273 + 4] += field_3005[0];
                    } else if (var16 === AnimTransformType.BILLBOARD_SCALE) {
                        this.field_578![var28 * AnimationConstants.field_273 + 2] *= field_3005[0];
                        this.field_578![var28 * AnimationConstants.field_273 + 3] *= field_3005[1];
                    }
                }
            }
        }
    }
};
