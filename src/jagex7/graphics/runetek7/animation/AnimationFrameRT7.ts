import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 789 obf: bootstrap.bcy.q
let method_4382: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 789 obf: bootstrap._gen
              method_867: () => { field_1201: unknown; field_1202: unknown; field_1203: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 789 obf: bootstrap.bcy.u
let method_4383: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 789 obf: bootstrap.bcy.f
let method_4384: (
    this: AnimationFrameRT7,
    arg0: {
        // 789 obf: bootstrap._cix
        method_1104: () => { method_1105: (arg0: number) => number; method_1106: (arg0: number) => number[] };

        // 789 obf: bootstrap._ciz
        getTransformCount: () => number;

        // 789 obf: bootstrap._cjb
        method_1107: (arg0: number) => number;

        // 789 obf: bootstrap._cjj
        method_1108: (arg0: number) => number;

        // 789 obf: bootstrap._cjc
        method_1109: (arg0: number) => number;

        // 789 obf: bootstrap._cjd
        method_1110: (arg0: number) => number;

        // 789 obf: bootstrap._cjf
        method_1111: (arg0: number) => number;

        // 789 obf: bootstrap._cjh
        method_1112: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._jfv
        method_1113: () => boolean;

        // 789 obf: bootstrap._jfy
        method_1114: (arg0: number) => unknown[];

        // 789 obf: bootstrap._jfu
        method_1115: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 789 obf: bootstrap.bcy.C
const field_4911 = vec3.create();
// 789 obf: bootstrap.bcy.y
const field_4912 = vec3.create();
// 789 obf: bootstrap.bcy.j
const field_4913 = quat4.create();
// 789 obf: bootstrap.bcy.n
const field_4914 = quat4.create();
// 789 obf: bootstrap.bcy.k
const field_4915 = [1, 0, 0];
// 789 obf: bootstrap.bcy.c
const field_4916 = [0, 1, 0];
// 789 obf: bootstrap.bcy.v
const field_4917 = [0, 0, 1];
// 789 obf: bootstrap.bcy.s
const field_4918 = vec3.create();
// 789 obf: bootstrap.bcy.E
const field_4919 = vec3.create();
// 789 obf: bootstrap.bcy.G
const field_4920 = mat4.method_369();
// 789 obf: bootstrap.bcy.z
const field_4921 = vec3.create();
// 789 obf: bootstrap.bcy.o
const field_4922 = 0;
// 789 obf: bootstrap.bcy.m
const field_4923 = 1;
// 789 obf: bootstrap.bcy.I
const field_4924 = new Float32Array([0, 0, 0]);
// 789 obf: bootstrap.bcy.r
const field_4925 = quat4.create();
quat4.method_568(field_4925);
// 789 obf: bootstrap.bcy.i
const field_4926 = new Float32Array([1, 1, 1]);
// 789 obf: bootstrap.bcy.x
const field_4927 = AnimationConstants.field_640;
// 789 obf: bootstrap.bcy.d
const field_4928 = 1;
// 789 obf: bootstrap.bcy.b
const field_4929 = 2;
// 789 obf: bootstrap.bcy.K
const field_4930 = 4;
// 789 obf: bootstrap.bcy.D
const field_4931 = 8;
// 789 obf: bootstrap.bcy.B
const field_4932 = 16;
// 789 obf: bootstrap.bcy.A
const field_4933 = 32;
// 789 obf: bootstrap.bcy.a
const field_4934 = 64;
// 789 obf: bootstrap.bcy.J
const field_4935 = 128;
// 789 obf: bootstrap.bcy.H
const field_4936 = 256;
// 789 obf: bootstrap.bcy
export class AnimationFrameRT7 {
    // 789 obf: bootstrap.bcy._mfm
    field_1207!: number;
    // 789 obf: bootstrap.bcy._mee
    field_1194: unknown;
    // 789 obf: bootstrap.bcy._mdw
    field_1195: Float32Array | null;
    // 789 obf: bootstrap.bcy._mdy
    field_1196: Float32Array | null;
    // 789 obf: bootstrap.bcy._mea
    field_1197: Float32Array | null;
    // 789 obf: bootstrap.bcy._bvt
    modifiesAlpha: boolean;
    // 789 obf: bootstrap.bcy._meb
    field_1198: Uint8Array | null;
    // 789 obf: bootstrap.bcy._mec
    field_1199: Uint8Array | null;
    // 789 obf: bootstrap.bcy._med
    field_1200: Uint8Array | null;
    // 789 obf: bootstrap.bcy._mef
    private readonly field_1208: boolean;

    // 789 obf: bootstrap.bcy.<init>
    constructor(
        arg0?: {
            // 789 obf: bootstrap._cix
            method_1104: () => { method_1105: (arg0: number) => number; method_1106: (arg0: number) => number[] };

            // 789 obf: bootstrap._ciz
            getTransformCount: () => number;

            // 789 obf: bootstrap._cjb
            method_1107: (arg0: number) => number;

            // 789 obf: bootstrap._cjj
            method_1108: (arg0: number) => number;

            // 789 obf: bootstrap._cjc
            method_1109: (arg0: number) => number;

            // 789 obf: bootstrap._cjd
            method_1110: (arg0: number) => number;

            // 789 obf: bootstrap._cjf
            method_1111: (arg0: number) => number;

            // 789 obf: bootstrap._cjh
            method_1112: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 789 obf: bootstrap._jfv
            method_1113: () => boolean;

            // 789 obf: bootstrap._jfy
            method_1114: (arg0: number) => unknown[];

            // 789 obf: bootstrap._jfu
            method_1115: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 789 obf: bootstrap._mee
            field_1194: unknown;
            // 789 obf: bootstrap._mdw
            field_1195: Float32Array;
            // 789 obf: bootstrap._mdy
            field_1196: Float32Array;
            // 789 obf: bootstrap._mea
            field_1197: Float32Array;
            // 789 obf: bootstrap._bvt
            modifiesAlpha: boolean;
            // 789 obf: bootstrap._meb
            field_1198: Uint8Array;
            // 789 obf: bootstrap._mec
            field_1199: Uint8Array;
            // 789 obf: bootstrap._med
            field_1200: Uint8Array;
        }
    ) {
        this.field_1195 = null;
        this.field_1196 = null;
        this.field_1197 = null;
        this.modifiesAlpha = false;
        this.field_1198 = null;
        this.field_1199 = null;
        this.field_1200 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('913 ');
                } else {
                    this.field_1194 = arg5.field_1194;
                    this.field_1195 = arg5.field_1195;
                    this.field_1196 = arg5.field_1196;
                    this.field_1197 = arg5.field_1197;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1198 = arg5.field_1198;
                    this.field_1199 = arg5.field_1199;
                    this.field_1200 = arg5.field_1200;
                }
            } else {
                method_4383.call(this, arg3, arg4);
            }
        } else {
            method_4384.call(this, arg0, arg1, arg2);
        }

        this.field_1208 = true;
        if (this.field_1198 !== undefined && this.field_1198 !== null) {
            for (let var1 = 0; var1 < this.field_1198.length; ++var1) {
                if (this.field_1198[var1] !== 0) {
                    this.field_1208 = false;
                    break;
                }
            }
        }
    }

    // 789 obf: bootstrap.bcy._meh
    method_1103(): boolean {
        return this.field_1208;
    }

    // 789 obf: bootstrap.bcy._mei
    method_1116(): unknown {
        return this.field_1194;
    }

    // 789 obf: bootstrap.bcy._gen
    method_867(): Float32Array | null {
        return this.field_1195 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 789 obf: bootstrap.bcy._geo
    method_868(): Float32Array | null {
        return this.field_1196 ?? AnimationConstants.field_655;
    }

    // 789 obf: bootstrap.bcy._mek
    method_1117(): Float32Array | null {
        return this.field_1197 ?? AnimationConstants.field_656;
    }

    // 789 obf: bootstrap.bcy._bkn
    method_977(): boolean {
        return this.modifiesAlpha;
    }

    // 789 obf: bootstrap.bcy._meo
    method_1102(): Uint8Array | null {
        return this.field_1198 ?? AnimationConstants.field_657;
    }

    // 789 obf: bootstrap.bcy._mep
    method_1118(): Uint8Array | null {
        return this.field_1199 ?? AnimationConstants.field_658;
    }

    // 789 obf: bootstrap.bcy._mer
    method_1119(): Uint8Array | null {
        return this.field_1200 ?? AnimationConstants.field_659;
    }

    // 789 obf: bootstrap.bcy._bch
    serialize(arg0: unknown[]): {
        field_1194: unknown;
        field_1195: Float32Array | null;
        field_1196: Float32Array | null;
        field_1197: Float32Array | null;
        modifiesAlpha: boolean;
        field_1198: Uint8Array | null;
        field_1199: Uint8Array | null;
        field_1200: Uint8Array | null;
    } {
        if (this.field_1195 !== null) {
            arg0.push(this.field_1195.buffer);
        }
        if (this.field_1196 !== null) {
            arg0.push(this.field_1196.buffer);
        }
        if (this.field_1197 !== null) {
            arg0.push(this.field_1197.buffer);
        }
        if (this.field_1198 !== null) {
            arg0.push(this.field_1198.buffer);
        }
        if (this.field_1199 !== null) {
            arg0.push(this.field_1199.buffer);
        }
        if (this.field_1200 !== null) {
            arg0.push(this.field_1200.buffer);
        }
        return {
            field_1194: this.field_1194,
            field_1195: this.field_1195,
            field_1196: this.field_1196,
            field_1197: this.field_1197,
            modifiesAlpha: this.modifiesAlpha,
            field_1198: this.field_1198,
            field_1199: this.field_1199,
            field_1200: this.field_1200
        };
    }

    // 789 obf: bootstrap.bcy._met
    method_1120(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_1120(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1207 === field_4923) {
            method_4382.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_1195;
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
            let var10: Float32Array | null = this.field_1195;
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

    // 789 obf: bootstrap.bcy._mex
    method_1121(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_1121(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1207 === field_4923) {
            (method_4382.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4382.call)(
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
                this.method_1123(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_1122(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1195;
            let var6 = this.field_1198;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_657;
            }
            let var7 = arg0.method_867();
            let var8 = arg0.method_1102();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_657;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_652) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_651) !== 0)) {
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

    // 789 obf: bootstrap.bcy._mfa
    method_1122(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 789 obf: bootstrap.length
            length: number;
            // 789 obf: bootstrap._wpb
            field_1076?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1195;
        let var3 = this.field_1198;
        const var4 = this.method_1103() && arg0.method_1103();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_657;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_867();
        let var7 = arg0.method_1102();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_657;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_1076 !== undefined) {
            const var9 = (arg2.field_1076.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_1076[var10 * 2 + 0] * 12;
                const var12 = arg2.field_1076[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_657;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_657;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_652) !== 0 || (var7[var15] & AnimationConstants.field_651) !== 0) {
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

    // 789 obf: bootstrap.bcy._mfc
    method_1123(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1195;
        let var3 = this.field_1198;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_657;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_867();
        let var6 = arg0.method_1102();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_657;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_657;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_657;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_652) !== 0 || (var6[var8] & AnimationConstants.field_651) !== 0) {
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

// 789 obf: bootstrap.bcy.q
method_4382 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 789 obf: bootstrap._gen
              method_867: () => { field_1201: unknown; field_1202: unknown; field_1203: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1201: unknown; field_1202: unknown; field_1203: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_867();
    }
    for (let var4 = 0; var4 < this.field_1195!.length; var4++) {
        const var5 = (this.field_1195![var4] as number & { field_1201: unknown }).field_1201;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1201;
        }
        const var7 = new Float32Array(3);
        (vec3.method_377 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_377)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1195![var4] as number & { field_1202: unknown }).field_1202;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1202;
        }
        const var10 = (quat4.method_375 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_375)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_372 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_372
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_570 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_570
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1195![var4] as number & { field_1203: unknown }).field_1203;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1203;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_377 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_377
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_369();
        mat4.method_429(var11, var7, var15);
        mat4.method_371(
            (this.field_1195![var4] as number & { field_1209: number[] | Float32Array<ArrayBufferLike> }).field_1209,
            var15,
            var15
        );
        const var16 = (this.field_1195![var4] as number & { field_1210: unknown }).field_1210;

        if (var16 !== -1) {
            const var17 = this.field_1195![var16 as number];
            var2 = (var17 as typeof var17 & { field_1211: unknown }).field_1211;
            if (var2 === undefined) {
                throw new Error('914 ');
            }
        } else {
            var2 = mat4.method_369();
        }
        const var18 = mat4.method_369();
        mat4.method_371(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1195![var4] as number & { field_1211: number[] | Float32Array<ArrayBufferLike> }).field_1211 = var18;
        const var19 = mat4.method_369();
        mat4.method_371(
            var18,
            (this.field_1195![var4] as number & { field_1212: number[] | Float32Array<ArrayBufferLike> }).field_1212,
            var19
        );
        (this.field_1195![var4] as number & { field_1213: number[] | Float32Array<ArrayBufferLike> }).field_1213 = var19;
    }
};

// 789 obf: bootstrap.bcy.u
method_4383 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1207 = field_4923;
    (this.field_1195 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_1065());
    arg1.method_1066();
    this.field_1194 = arg0.method_296();
    const var1 = arg0.method_296();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_296();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1195!.length; var4++) {
        if (var4 === var2) {
            method_4385.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_296();
            } else {
                var2 = -1;
            }
        } else {
            method_4386.call(this, arg1, var4);
        }
    }
};

// 789 obf: bootstrap.bcy.F
const method_4385 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 789 obf: bootstrap._lml
        method_1064: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_296();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4928) !== 0) {
        var2[0] = arg2.method_298();
    }
    if ((var1 & field_4929) !== 0) {
        var2[1] = arg2.method_298();
    }
    if ((var1 & field_4930) !== 0) {
        var2[2] = arg2.method_298();
    }
    if ((var1 & field_4931) !== 0) {
        var3[0] = arg2.method_298() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4932) !== 0) {
        var3[1] = arg2.method_298() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4933) !== 0) {
        var3[2] = arg2.method_298() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4934) !== 0) {
        var4[0] = arg2.method_298() / 4095;
    }
    if ((var1 & field_4935) !== 0) {
        var4[1] = arg2.method_298() / 4095;
    }
    if ((var1 & field_4936) !== 0) {
        var4[2] = arg2.method_298() / 4095;
    }
    const var5 = arg0.method_1064(arg1);
    const var6 = quat4.create();
    quat4.method_567(field_4915, var3[0], var6);
    quat4.method_567(field_4916, var3[1], field_4913);
    quat4.method_567(field_4917, var3[2], field_4914);
    quat4.method_371(var6, field_4913);
    quat4.method_371(var6, field_4914);
    quat4.normalize(var6);
    (this.field_1195![arg1] as
        | number
        | {
              field_1210: number;
              field_1209: unknown;
              field_1214: unknown;
              field_1212: number[] | Float32Array<ArrayBufferLike>;
              field_1201: Float32Array<ArrayBufferLike>;
              field_1202: Float32Array<ArrayBufferLike>;
              field_1203: Float32Array<ArrayBufferLike>;
          }) = method_4387(
        var5 as {
            // 789 obf: bootstrap._fsr
            method_435: () => { method_394: () => number };

            // 789 obf: bootstrap._oln
            method_439: () => unknown;

            // 789 obf: bootstrap._oli
            method_433: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 789 obf: bootstrap.bcy.e
const method_4386 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 789 obf: bootstrap._lml
        method_1064: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_1064(arg1);
    (this.field_1195![arg1] as
        | number
        | {
              field_1210: number;
              field_1209: unknown;
              field_1214: unknown;
              field_1212: number[] | Float32Array<ArrayBufferLike>;
              field_1201: Float32Array<ArrayBufferLike>;
              field_1202: Float32Array<ArrayBufferLike>;
              field_1203: Float32Array<ArrayBufferLike>;
          }) = method_4387(
        var1 as {
            // 789 obf: bootstrap._fsr
            method_435: () => { method_394: () => number };

            // 789 obf: bootstrap._oln
            method_439: () => unknown;

            // 789 obf: bootstrap._oli
            method_433: () => unknown;
        },
        field_4924,
        field_4925,
        field_4926
    );
};

// 789 obf: bootstrap.bcy.t
const method_4387 = (
    arg0: {
        // 789 obf: bootstrap._fsr
        method_435: () => { method_394: () => number };

        // 789 obf: bootstrap._oln
        method_439: () => unknown;

        // 789 obf: bootstrap._oli
        method_433: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_435();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_394();
    }
    const var3 = arg0.method_439();
    const var4 = mat4.method_369();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1210: var2,
        field_1209: arg0.method_433(),
        field_1214: var3,
        field_1212: var4,
        field_1201: arg1,
        field_1202: arg2,
        field_1203: arg3
    };
};

// 789 obf: bootstrap.bcy.g
const method_4388 = (
    arg0: { method_1106: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 789 obf: bootstrap._mfs
        field_1204: number;
        // 789 obf: bootstrap._mfu
        field_1205: number;
        // 789 obf: bootstrap._mfv
        field_1206: number;
    }
): void => {
    const var1 = arg0.method_1106(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_1185 || arg2 === AnimTransformType.field_1186 || arg2 === AnimTransformType.field_1187 || arg2 === AnimTransformType.field_1184) {
                if (var3 > arg3.field_1204) {
                    arg3.field_1204 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1188 || arg2 === AnimTransformType.field_1190) {
                if (var3 > arg3.field_1205) {
                    arg3.field_1205 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1191 || arg2 === AnimTransformType.field_1192 || arg2 === AnimTransformType.field_1193) {
                if (var3 > arg3.field_1206) {
                    arg3.field_1206 = var3;
                }
            }
        }
    }
};

// 789 obf: bootstrap.bcy.f
method_4384 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 789 obf: bootstrap._cix
        method_1104: () => { method_1105: (arg0: number) => number; method_1106: (arg0: number) => number[] };

        // 789 obf: bootstrap._ciz
        getTransformCount: () => number;

        // 789 obf: bootstrap._cjb
        method_1107: (arg0: number) => number;

        // 789 obf: bootstrap._cjj
        method_1108: (arg0: number) => number;

        // 789 obf: bootstrap._cjc
        method_1109: (arg0: number) => number;

        // 789 obf: bootstrap._cjd
        method_1110: (arg0: number) => number;

        // 789 obf: bootstrap._cjf
        method_1111: (arg0: number) => number;

        // 789 obf: bootstrap._cjh
        method_1112: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 789 obf: bootstrap._jfv
        method_1113: () => boolean;

        // 789 obf: bootstrap._jfy
        method_1114: (arg0: number) => unknown[];

        // 789 obf: bootstrap._jfu
        method_1115: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1207 = field_4922;
    this.field_1194 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_1104();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1204: 0,
        field_1205: 0,
        field_1206: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_1107(var7);
        const var9 = arg0.method_1108(var7);
        const var10 = var1.method_1105(var8);
        method_4388(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4388(var1, var9, AnimTransformType.field_1184, var6);
        }
    }
    var3 = var6.field_1204;
    var4 = var6.field_1205;
    var5 = var6.field_1206;
    if (var3 >= 0) {
        this.field_1195 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1195[var11 * 12] = 1;
            this.field_1195[var11 * 12 + 4] = 1;
            this.field_1195[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1196 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1197 = new Float32Array(AnimationConstants.field_642 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1197[var12 * AnimationConstants.field_642 + 2] = 1;
            this.field_1197[var12 * AnimationConstants.field_642 + 3] = 1;
        }
    }
    (vec3.method_369 as ((arg0: typeof field_4918) => number[]) & typeof vec3.method_369)(field_4918);
    (vec3.method_369 as ((arg0: typeof field_4919) => number[]) & typeof vec3.method_369)(field_4919);
    mat4.method_369(field_4920);
    (vec3.method_369 as ((arg0: typeof field_4921) => number[]) & typeof vec3.method_369)(field_4921);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_1107(var13);
        const var15 = arg0.method_1108(var13);
        const var16 = var1.method_1105(var14);
        const var17 = var1.method_1106(var14);
        field_4921[0] = arg0.method_1109(var13);
        field_4921[1] = arg0.method_1110(var13);
        field_4921[2] = arg0.method_1111(var13);
        const var18 = arg0.method_1112(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_651;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_652;
        }
        if (var16 === AnimTransformType.field_1184 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_1106(var20);
            field_4918[0] = field_4918[1] = field_4918[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_1113() && this.field_1195 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_1114(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_421(
                                this.field_1195,
                                arg2.method_1115(var25[var26], field_4912) as number[] | Float32Array<ArrayBufferLike>,
                                field_4911,
                                var24 * 12
                            );
                            field_4918[0] += field_4911[0];
                            field_4918[1] += field_4911[1];
                            field_4918[2] += field_4911[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4918[0] /= var22;
                field_4918[1] /= var22;
                field_4918[2] /= var22;
            }
            if (var16 === AnimTransformType.field_1184) {
                (vec3.add as ((arg0: typeof field_4918, arg1: typeof field_4921) => unknown[]) & typeof vec3.add)(field_4918, field_4921);
            }
            (vec3.method_372 as ((arg0: typeof field_4918, arg1: typeof field_4919) => number[]) & typeof vec3.method_372)(
                field_4918,
                field_4919
            );
        }
        if (var16 !== AnimTransformType.field_1184) {
            if (var16 === AnimTransformType.field_1186) {
                field_4921[0] = ((field_4921[0] & 16383) / 16384) * (Math.PI * 2);
                field_4921[1] = ((field_4921[1] & 16383) / 16384) * (Math.PI * 2);
                field_4921[2] = ((field_4921[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_1187 || var16 === AnimTransformType.field_1193) {
                (vec3.scale as ((arg0: typeof field_4921, arg1: number) => number[]) & typeof vec3.scale)(field_4921, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_1185 || var16 === AnimTransformType.field_1186 || var16 === AnimTransformType.field_1187) {
                        if (this.field_1198 === null) {
                            this.field_1198 = new Uint8Array(var3 + 1);
                        }
                        this.field_1198[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1188 || var16 === AnimTransformType.field_1190) {
                        if (this.field_1199 === null) {
                            this.field_1199 = new Uint8Array(var4 + 1);
                        }
                        this.field_1199[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1191 || var16 === AnimTransformType.field_1192 || var16 === AnimTransformType.field_1193) {
                        if (this.field_1200 === null) {
                            this.field_1200 = new Uint8Array(var5 + 1);
                        }
                        this.field_1200[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_1185) {
                        mat4.translate(field_4927, field_4921, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1186) {
                        quat4.method_567(field_4917, field_4921[2], field_4913);
                        quat4.method_567(field_4915, field_4921[0], field_4914);
                        quat4.method_371(field_4914, field_4913, field_4913);
                        quat4.method_567(field_4916, field_4921[1], field_4914);
                        quat4.method_371(field_4914, field_4913, field_4913);
                        mat4.translate(field_4927, field_4919, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                        mat4.method_429(field_4913, field_4918, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1187) {
                        mat4.translate(field_4927, field_4919, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                        mat4.scale(field_4927, field_4921, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                        mat4.translate(field_4927, field_4918, field_4920);
                        mat4.method_418(field_4920, this.field_1195!, this.field_1195, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1188) {
                        this.field_1196![var28 * 4 + 3] -= (field_4921[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_1190) {
                        this.field_1196![var28 * 4 + 0] += field_4921[0];
                        this.field_1196![var28 * 4 + 1] += field_4921[1];
                        this.field_1196![var28 * 4 + 2] += field_4921[2];
                    } else if (var16 === AnimTransformType.field_1191) {
                        this.field_1197![var28 * AnimationConstants.field_642 + 0] += field_4921[0];
                        this.field_1197![var28 * AnimationConstants.field_642 + 1] += field_4921[1];
                    } else if (var16 === AnimTransformType.field_1192) {
                        this.field_1197![var28 * AnimationConstants.field_642 + 4] += field_4921[0];
                    } else if (var16 === AnimTransformType.field_1193) {
                        this.field_1197![var28 * AnimationConstants.field_642 + 2] *= field_4921[0];
                        this.field_1197![var28 * AnimationConstants.field_642 + 3] *= field_4921[1];
                    }
                }
            }
        }
    }
};
