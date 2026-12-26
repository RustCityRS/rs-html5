import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 822 obf: bootstrap.btd.r
let method_4469: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 822 obf: bootstrap._gig
              method_598: () => { field_1117: unknown; field_1118: unknown; field_1119: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 822 obf: bootstrap.btd.v
let method_4470: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 822 obf: bootstrap.btd.g
let method_4471: (
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: bootstrap._cjd
        method_1133: () => { method_1134: (arg0: number) => number; method_1135: (arg0: number) => number[] };

        // 822 obf: bootstrap._cje
        getTransformCount: () => number;

        // 822 obf: bootstrap._cjf
        method_1136: (arg0: number) => number;

        // 822 obf: bootstrap._cjm
        method_1137: (arg0: number) => number;

        // 822 obf: bootstrap._cjg
        method_1138: (arg0: number) => number;

        // 822 obf: bootstrap._cjh
        method_1139: (arg0: number) => number;

        // 822 obf: bootstrap._cjj
        method_1140: (arg0: number) => number;

        // 822 obf: bootstrap._cjl
        method_1141: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._jlc
        method_1096: () => boolean;

        // 822 obf: bootstrap._jlg
        method_1097: (arg0: number) => unknown[];

        // 822 obf: bootstrap._jla
        method_1095: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 822 obf: bootstrap.btd.D
const field_4980 = vec3.create();
// 822 obf: bootstrap.btd.z
const field_4981 = vec3.create();
// 822 obf: bootstrap.btd.k
const field_4982 = quat4.create();
// 822 obf: bootstrap.btd.o
const field_4983 = quat4.create();
// 822 obf: bootstrap.btd.m
const field_4984 = [1, 0, 0];
// 822 obf: bootstrap.btd.c
const field_4985 = [0, 1, 0];
// 822 obf: bootstrap.btd.x
const field_4986 = [0, 0, 1];
// 822 obf: bootstrap.btd.t
const field_4987 = vec3.create();
// 822 obf: bootstrap.btd.F
const field_4988 = vec3.create();
// 822 obf: bootstrap.btd.G
const field_4989 = mat4.method_225();
// 822 obf: bootstrap.btd.A
const field_4990 = vec3.create();
// 822 obf: bootstrap.btd.q
const field_4991 = 0;
// 822 obf: bootstrap.btd.n
const field_4992 = 1;
// 822 obf: bootstrap.btd.J
const field_4993 = new Float32Array([0, 0, 0]);
// 822 obf: bootstrap.btd.s
const field_4994 = quat4.create();
quat4.method_547(field_4994);
// 822 obf: bootstrap.btd.j
const field_4995 = new Float32Array([1, 1, 1]);
// 822 obf: bootstrap.btd.y
const field_4996 = AnimationConstants.field_419;
// 822 obf: bootstrap.btd.d
const field_4997 = 1;
// 822 obf: bootstrap.btd.b
const field_4998 = 2;
// 822 obf: bootstrap.btd.L
const field_4999 = 4;
// 822 obf: bootstrap.btd.E
const field_5000 = 8;
// 822 obf: bootstrap.btd.C
const field_5001 = 16;
// 822 obf: bootstrap.btd.B
const field_5002 = 32;
// 822 obf: bootstrap.btd.a
const field_5003 = 64;
// 822 obf: bootstrap.btd.K
const field_5004 = 128;
// 822 obf: bootstrap.btd.I
const field_5005 = 256;
// 822 obf: bootstrap.btd
export class AnimationFrameRT7 {
    // 822 obf: bootstrap.btd._mko
    field_1123!: number;
    // 822 obf: bootstrap.btd._mjn
    field_1110: unknown;
    // 822 obf: bootstrap.btd._mjg
    field_1111: Float32Array | null;
    // 822 obf: bootstrap.btd._mji
    field_1112: Float32Array | null;
    // 822 obf: bootstrap.btd._mjj
    field_1113: Float32Array | null;
    // 822 obf: bootstrap.btd._bvs
    modifiesAlpha: boolean;
    // 822 obf: bootstrap.btd._mjk
    field_1114: Uint8Array | null;
    // 822 obf: bootstrap.btd._mjl
    field_1115: Uint8Array | null;
    // 822 obf: bootstrap.btd._mjm
    field_1116: Uint8Array | null;
    // 822 obf: bootstrap.btd._mjo
    private readonly field_1124: boolean;

    // 822 obf: bootstrap.btd.<init>
    constructor(
        arg0?: {
            // 822 obf: bootstrap._cjd
            method_1133: () => { method_1134: (arg0: number) => number; method_1135: (arg0: number) => number[] };

            // 822 obf: bootstrap._cje
            getTransformCount: () => number;

            // 822 obf: bootstrap._cjf
            method_1136: (arg0: number) => number;

            // 822 obf: bootstrap._cjm
            method_1137: (arg0: number) => number;

            // 822 obf: bootstrap._cjg
            method_1138: (arg0: number) => number;

            // 822 obf: bootstrap._cjh
            method_1139: (arg0: number) => number;

            // 822 obf: bootstrap._cjj
            method_1140: (arg0: number) => number;

            // 822 obf: bootstrap._cjl
            method_1141: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 822 obf: bootstrap._jlc
            method_1096: () => boolean;

            // 822 obf: bootstrap._jlg
            method_1097: (arg0: number) => unknown[];

            // 822 obf: bootstrap._jla
            method_1095: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 822 obf: bootstrap._mjn
            field_1110: unknown;
            // 822 obf: bootstrap._mjg
            field_1111: Float32Array;
            // 822 obf: bootstrap._mji
            field_1112: Float32Array;
            // 822 obf: bootstrap._mjj
            field_1113: Float32Array;
            // 822 obf: bootstrap._bvs
            modifiesAlpha: boolean;
            // 822 obf: bootstrap._mjk
            field_1114: Uint8Array;
            // 822 obf: bootstrap._mjl
            field_1115: Uint8Array;
            // 822 obf: bootstrap._mjm
            field_1116: Uint8Array;
        }
    ) {
        this.field_1111 = null;
        this.field_1112 = null;
        this.field_1113 = null;
        this.modifiesAlpha = false;
        this.field_1114 = null;
        this.field_1115 = null;
        this.field_1116 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1218 ');
                } else {
                    this.field_1110 = arg5.field_1110;
                    this.field_1111 = arg5.field_1111;
                    this.field_1112 = arg5.field_1112;
                    this.field_1113 = arg5.field_1113;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1114 = arg5.field_1114;
                    this.field_1115 = arg5.field_1115;
                    this.field_1116 = arg5.field_1116;
                }
            } else {
                method_4470.call(this, arg3, arg4);
            }
        } else {
            method_4471.call(this, arg0, arg1, arg2);
        }

        this.field_1124 = true;
        if (this.field_1114 !== undefined && this.field_1114 !== null) {
            for (let var1 = 0; var1 < this.field_1114.length; ++var1) {
                if (this.field_1114[var1] !== 0) {
                    this.field_1124 = false;
                    break;
                }
            }
        }
    }

    // 822 obf: bootstrap.btd._mjp
    method_1132(): boolean {
        return this.field_1124;
    }

    // 822 obf: bootstrap.btd._mjq
    method_1148(): unknown {
        return this.field_1110;
    }

    // 822 obf: bootstrap.btd._gig
    method_598(): Float32Array | null {
        return this.field_1111 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 822 obf: bootstrap.btd._gih
    method_599(): Float32Array | null {
        return this.field_1112 ?? AnimationConstants.field_434;
    }

    // 822 obf: bootstrap.btd._mjs
    method_1149(): Float32Array | null {
        return this.field_1113 ?? AnimationConstants.field_435;
    }

    // 822 obf: bootstrap.btd._bky
    method_739(): boolean {
        return this.modifiesAlpha;
    }

    // 822 obf: bootstrap.btd._mju
    method_1131(): Uint8Array | null {
        return this.field_1114 ?? AnimationConstants.field_436;
    }

    // 822 obf: bootstrap.btd._mjw
    method_1150(): Uint8Array | null {
        return this.field_1115 ?? AnimationConstants.field_437;
    }

    // 822 obf: bootstrap.btd._mjx
    method_1151(): Uint8Array | null {
        return this.field_1116 ?? AnimationConstants.field_438;
    }

    // 822 obf: bootstrap.btd._bdd
    serialize(arg0: unknown[]): {
        field_1110: unknown;
        field_1111: Float32Array | null;
        field_1112: Float32Array | null;
        field_1113: Float32Array | null;
        modifiesAlpha: boolean;
        field_1114: Uint8Array | null;
        field_1115: Uint8Array | null;
        field_1116: Uint8Array | null;
    } {
        if (this.field_1111 !== null) {
            arg0.push(this.field_1111.buffer);
        }
        if (this.field_1112 !== null) {
            arg0.push(this.field_1112.buffer);
        }
        if (this.field_1113 !== null) {
            arg0.push(this.field_1113.buffer);
        }
        if (this.field_1114 !== null) {
            arg0.push(this.field_1114.buffer);
        }
        if (this.field_1115 !== null) {
            arg0.push(this.field_1115.buffer);
        }
        if (this.field_1116 !== null) {
            arg0.push(this.field_1116.buffer);
        }
        return {
            field_1110: this.field_1110,
            field_1111: this.field_1111,
            field_1112: this.field_1112,
            field_1113: this.field_1113,
            modifiesAlpha: this.modifiesAlpha,
            field_1114: this.field_1114,
            field_1115: this.field_1115,
            field_1116: this.field_1116
        };
    }

    // 822 obf: bootstrap.btd._mjz
    method_1152(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_1152(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1123 === field_4992) {
            method_4469.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_1111;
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
            let var10: Float32Array | null = this.field_1111;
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

    // 822 obf: bootstrap.btd._mkb
    method_1153(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_1153(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1123 === field_4992) {
            (method_4469.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4469.call)(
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
                this.method_1155(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_1154(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1111;
            let var6 = this.field_1114;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_436;
            }
            let var7 = arg0.method_598();
            let var8 = arg0.method_1131();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_436;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_431) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_430) !== 0)) {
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

    // 822 obf: bootstrap.btd._mkd
    method_1154(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 822 obf: bootstrap.length
            length: number;
            // 822 obf: bootstrap._xgv
            field_825?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1111;
        let var3 = this.field_1114;
        const var4 = this.method_1132() && arg0.method_1132();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_436;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_598();
        let var7 = arg0.method_1131();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_436;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_825 !== undefined) {
            const var9 = (arg2.field_825.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_825[var10 * 2 + 0] * 12;
                const var12 = arg2.field_825[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_436;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_436;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_431) !== 0 || (var7[var15] & AnimationConstants.field_430) !== 0) {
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

    // 822 obf: bootstrap.btd._mke
    method_1155(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1111;
        let var3 = this.field_1114;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_436;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_598();
        let var6 = arg0.method_1131();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_436;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_436;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_436;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_431) !== 0 || (var6[var8] & AnimationConstants.field_430) !== 0) {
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

// 822 obf: bootstrap.btd.r
method_4469 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 822 obf: bootstrap._gig
              method_598: () => { field_1117: unknown; field_1118: unknown; field_1119: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1117: unknown; field_1118: unknown; field_1119: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_598();
    }
    for (let var4 = 0; var4 < this.field_1111!.length; var4++) {
        const var5 = (this.field_1111![var4] as number & { field_1117: unknown }).field_1117;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1117;
        }
        const var7 = new Float32Array(3);
        (vec3.method_233 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_233)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1111![var4] as number & { field_1118: unknown }).field_1118;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1118;
        }
        const var10 = (quat4.method_231 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_231)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_228 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_228
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_549 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_549
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1111![var4] as number & { field_1119: unknown }).field_1119;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1119;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_233 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_233
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_225();
        mat4.method_258(var11, var7, var15);
        mat4.method_227(
            (this.field_1111![var4] as number & { field_1125: number[] | Float32Array<ArrayBufferLike> }).field_1125,
            var15,
            var15
        );
        const var16 = (this.field_1111![var4] as number & { field_1126: unknown }).field_1126;

        if (var16 !== -1) {
            const var17 = this.field_1111![var16 as number];
            var2 = (var17 as typeof var17 & { field_1127: unknown }).field_1127;
            if (var2 === undefined) {
                throw new Error('1219 ');
            }
        } else {
            var2 = mat4.method_225();
        }
        const var18 = mat4.method_225();
        mat4.method_227(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1111![var4] as number & { field_1127: number[] | Float32Array<ArrayBufferLike> }).field_1127 = var18;
        const var19 = mat4.method_225();
        mat4.method_227(
            var18,
            (this.field_1111![var4] as number & { field_1128: number[] | Float32Array<ArrayBufferLike> }).field_1128,
            var19
        );
        (this.field_1111![var4] as number & { field_1129: number[] | Float32Array<ArrayBufferLike> }).field_1129 = var19;
    }
};

// 822 obf: bootstrap.btd.v
method_4470 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1123 = field_4992;
    (this.field_1111 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_1142());
    arg1.method_1143();
    this.field_1110 = arg0.method_833();
    const var1 = arg0.method_833();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_833();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1111!.length; var4++) {
        if (var4 === var2) {
            method_4472.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_833();
            } else {
                var2 = -1;
            }
        } else {
            method_4473.call(this, arg1, var4);
        }
    }
};

// 822 obf: bootstrap.btd.H
const method_4472 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: bootstrap._lqu
        method_1144: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_833();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4997) !== 0) {
        var2[0] = arg2.method_640();
    }
    if ((var1 & field_4998) !== 0) {
        var2[1] = arg2.method_640();
    }
    if ((var1 & field_4999) !== 0) {
        var2[2] = arg2.method_640();
    }
    if ((var1 & field_5000) !== 0) {
        var3[0] = arg2.method_640() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_5001) !== 0) {
        var3[1] = arg2.method_640() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_5002) !== 0) {
        var3[2] = arg2.method_640() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_5003) !== 0) {
        var4[0] = arg2.method_640() / 4095;
    }
    if ((var1 & field_5004) !== 0) {
        var4[1] = arg2.method_640() / 4095;
    }
    if ((var1 & field_5005) !== 0) {
        var4[2] = arg2.method_640() / 4095;
    }
    const var5 = arg0.method_1144(arg1);
    const var6 = quat4.create();
    quat4.method_546(field_4984, var3[0], var6);
    quat4.method_546(field_4985, var3[1], field_4982);
    quat4.method_546(field_4986, var3[2], field_4983);
    quat4.method_227(var6, field_4982);
    quat4.method_227(var6, field_4983);
    quat4.normalize(var6);
    (this.field_1111![arg1] as
        | number
        | {
              field_1126: number;
              field_1125: unknown;
              field_1130: unknown;
              field_1128: number[] | Float32Array<ArrayBufferLike>;
              field_1117: Float32Array<ArrayBufferLike>;
              field_1118: Float32Array<ArrayBufferLike>;
              field_1119: Float32Array<ArrayBufferLike>;
          }) = method_4474(
        var5 as {
            // 822 obf: bootstrap._fvy
            method_1145: () => { method_592: () => number };

            // 822 obf: bootstrap._osw
            method_1146: () => unknown;

            // 822 obf: bootstrap._oss
            method_1147: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 822 obf: bootstrap.btd.e
const method_4473 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: bootstrap._lqu
        method_1144: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_1144(arg1);
    (this.field_1111![arg1] as
        | number
        | {
              field_1126: number;
              field_1125: unknown;
              field_1130: unknown;
              field_1128: number[] | Float32Array<ArrayBufferLike>;
              field_1117: Float32Array<ArrayBufferLike>;
              field_1118: Float32Array<ArrayBufferLike>;
              field_1119: Float32Array<ArrayBufferLike>;
          }) = method_4474(
        var1 as {
            // 822 obf: bootstrap._fvy
            method_1145: () => { method_592: () => number };

            // 822 obf: bootstrap._osw
            method_1146: () => unknown;

            // 822 obf: bootstrap._oss
            method_1147: () => unknown;
        },
        field_4993,
        field_4994,
        field_4995
    );
};

// 822 obf: bootstrap.btd.u
const method_4474 = (
    arg0: {
        // 822 obf: bootstrap._fvy
        method_1145: () => { method_592: () => number };

        // 822 obf: bootstrap._osw
        method_1146: () => unknown;

        // 822 obf: bootstrap._oss
        method_1147: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_1145();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_592();
    }
    const var3 = arg0.method_1146();
    const var4 = mat4.method_225();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1126: var2,
        field_1125: arg0.method_1147(),
        field_1130: var3,
        field_1128: var4,
        field_1117: arg1,
        field_1118: arg2,
        field_1119: arg3
    };
};

// 822 obf: bootstrap.btd.h
const method_4475 = (
    arg0: { method_1135: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 822 obf: bootstrap._mkw
        field_1120: number;
        // 822 obf: bootstrap._mky
        field_1121: number;
        // 822 obf: bootstrap._mkz
        field_1122: number;
    }
): void => {
    const var1 = arg0.method_1135(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_1101 || arg2 === AnimTransformType.field_1102 || arg2 === AnimTransformType.field_1103 || arg2 === AnimTransformType.field_1100) {
                if (var3 > arg3.field_1120) {
                    arg3.field_1120 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1104 || arg2 === AnimTransformType.field_1106) {
                if (var3 > arg3.field_1121) {
                    arg3.field_1121 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1107 || arg2 === AnimTransformType.field_1108 || arg2 === AnimTransformType.field_1109) {
                if (var3 > arg3.field_1122) {
                    arg3.field_1122 = var3;
                }
            }
        }
    }
};

// 822 obf: bootstrap.btd.g
method_4471 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 822 obf: bootstrap._cjd
        method_1133: () => { method_1134: (arg0: number) => number; method_1135: (arg0: number) => number[] };

        // 822 obf: bootstrap._cje
        getTransformCount: () => number;

        // 822 obf: bootstrap._cjf
        method_1136: (arg0: number) => number;

        // 822 obf: bootstrap._cjm
        method_1137: (arg0: number) => number;

        // 822 obf: bootstrap._cjg
        method_1138: (arg0: number) => number;

        // 822 obf: bootstrap._cjh
        method_1139: (arg0: number) => number;

        // 822 obf: bootstrap._cjj
        method_1140: (arg0: number) => number;

        // 822 obf: bootstrap._cjl
        method_1141: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 822 obf: bootstrap._jlc
        method_1096: () => boolean;

        // 822 obf: bootstrap._jlg
        method_1097: (arg0: number) => unknown[];

        // 822 obf: bootstrap._jla
        method_1095: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1123 = field_4991;
    this.field_1110 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_1133();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1120: 0,
        field_1121: 0,
        field_1122: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_1136(var7);
        const var9 = arg0.method_1137(var7);
        const var10 = var1.method_1134(var8);
        method_4475(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4475(var1, var9, AnimTransformType.field_1100, var6);
        }
    }
    var3 = var6.field_1120;
    var4 = var6.field_1121;
    var5 = var6.field_1122;
    if (var3 >= 0) {
        this.field_1111 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1111[var11 * 12] = 1;
            this.field_1111[var11 * 12 + 4] = 1;
            this.field_1111[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1112 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1113 = new Float32Array(AnimationConstants.field_421 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1113[var12 * AnimationConstants.field_421 + 2] = 1;
            this.field_1113[var12 * AnimationConstants.field_421 + 3] = 1;
        }
    }
    (vec3.method_225 as ((arg0: typeof field_4987) => number[]) & typeof vec3.method_225)(field_4987);
    (vec3.method_225 as ((arg0: typeof field_4988) => number[]) & typeof vec3.method_225)(field_4988);
    mat4.method_225(field_4989);
    (vec3.method_225 as ((arg0: typeof field_4990) => number[]) & typeof vec3.method_225)(field_4990);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_1136(var13);
        const var15 = arg0.method_1137(var13);
        const var16 = var1.method_1134(var14);
        const var17 = var1.method_1135(var14);
        field_4990[0] = arg0.method_1138(var13);
        field_4990[1] = arg0.method_1139(var13);
        field_4990[2] = arg0.method_1140(var13);
        const var18 = arg0.method_1141(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_430;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_431;
        }
        if (var16 === AnimTransformType.field_1100 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_1135(var20);
            field_4987[0] = field_4987[1] = field_4987[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_1096() && this.field_1111 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_1097(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_250(
                                this.field_1111,
                                arg2.method_1095(var25[var26], field_4981) as number[] | Float32Array<ArrayBufferLike>,
                                field_4980,
                                var24 * 12
                            );
                            field_4987[0] += field_4980[0];
                            field_4987[1] += field_4980[1];
                            field_4987[2] += field_4980[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4987[0] /= var22;
                field_4987[1] /= var22;
                field_4987[2] /= var22;
            }
            if (var16 === AnimTransformType.field_1100) {
                (vec3.add as ((arg0: typeof field_4987, arg1: typeof field_4990) => unknown[]) & typeof vec3.add)(field_4987, field_4990);
            }
            (vec3.method_228 as ((arg0: typeof field_4987, arg1: typeof field_4988) => number[]) & typeof vec3.method_228)(
                field_4987,
                field_4988
            );
        }
        if (var16 !== AnimTransformType.field_1100) {
            if (var16 === AnimTransformType.field_1102) {
                field_4990[0] = ((field_4990[0] & 16383) / 16384) * (Math.PI * 2);
                field_4990[1] = ((field_4990[1] & 16383) / 16384) * (Math.PI * 2);
                field_4990[2] = ((field_4990[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_1103 || var16 === AnimTransformType.field_1109) {
                (vec3.scale as ((arg0: typeof field_4990, arg1: number) => number[]) & typeof vec3.scale)(field_4990, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_1101 || var16 === AnimTransformType.field_1102 || var16 === AnimTransformType.field_1103) {
                        if (this.field_1114 === null) {
                            this.field_1114 = new Uint8Array(var3 + 1);
                        }
                        this.field_1114[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1104 || var16 === AnimTransformType.field_1106) {
                        if (this.field_1115 === null) {
                            this.field_1115 = new Uint8Array(var4 + 1);
                        }
                        this.field_1115[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1107 || var16 === AnimTransformType.field_1108 || var16 === AnimTransformType.field_1109) {
                        if (this.field_1116 === null) {
                            this.field_1116 = new Uint8Array(var5 + 1);
                        }
                        this.field_1116[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_1101) {
                        mat4.translate(field_4996, field_4990, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1102) {
                        quat4.method_546(field_4986, field_4990[2], field_4982);
                        quat4.method_546(field_4984, field_4990[0], field_4983);
                        quat4.method_227(field_4983, field_4982, field_4982);
                        quat4.method_546(field_4985, field_4990[1], field_4983);
                        quat4.method_227(field_4983, field_4982, field_4982);
                        mat4.translate(field_4996, field_4988, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                        mat4.method_258(field_4982, field_4987, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1103) {
                        mat4.translate(field_4996, field_4988, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                        mat4.scale(field_4996, field_4990, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                        mat4.translate(field_4996, field_4987, field_4989);
                        mat4.method_247(field_4989, this.field_1111!, this.field_1111, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1104) {
                        this.field_1112![var28 * 4 + 3] -= (field_4990[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_1106) {
                        this.field_1112![var28 * 4 + 0] += field_4990[0];
                        this.field_1112![var28 * 4 + 1] += field_4990[1];
                        this.field_1112![var28 * 4 + 2] += field_4990[2];
                    } else if (var16 === AnimTransformType.field_1107) {
                        this.field_1113![var28 * AnimationConstants.field_421 + 0] += field_4990[0];
                        this.field_1113![var28 * AnimationConstants.field_421 + 1] += field_4990[1];
                    } else if (var16 === AnimTransformType.field_1108) {
                        this.field_1113![var28 * AnimationConstants.field_421 + 4] += field_4990[0];
                    } else if (var16 === AnimTransformType.field_1109) {
                        this.field_1113![var28 * AnimationConstants.field_421 + 2] *= field_4990[0];
                        this.field_1113![var28 * AnimationConstants.field_421 + 3] *= field_4990[1];
                    }
                }
            }
        }
    }
};
