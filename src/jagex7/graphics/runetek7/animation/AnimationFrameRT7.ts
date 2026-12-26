import type { Skeleton } from './Skeleton';
import type { Packet } from '../../../bytepacking/Packet';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AnimTransformType } from '../../runetek5/AnimTransformType';
import { AnimationConstants } from './AnimationConstants';

// 783 obf: bootstrap.biz.r
let method_4348: (
    this: AnimationFrameRT7,
    arg0:
        | {
              // 783 obf: bootstrap._gbh
              method_1099: () => { field_1543: unknown; field_1544: unknown; field_1545: unknown }[];
          }
        | undefined,
    arg1: number
) => void;
// 783 obf: bootstrap.biz.v
let method_4349: (this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton) => void;
// 783 obf: bootstrap.biz.f
let method_4350: (
    this: AnimationFrameRT7,
    arg0: {
        // 783 obf: bootstrap._cid
        method_1503: () => { method_1504: (arg0: number) => number; method_1505: (arg0: number) => number[] };

        // 783 obf: bootstrap._cif
        getTransformCount: () => number;

        // 783 obf: bootstrap._cig
        method_1506: (arg0: number) => number;

        // 783 obf: bootstrap._cin
        method_1507: (arg0: number) => number;

        // 783 obf: bootstrap._cih
        method_1508: (arg0: number) => number;

        // 783 obf: bootstrap._cii
        method_1509: (arg0: number) => number;

        // 783 obf: bootstrap._cik
        method_1510: (arg0: number) => number;

        // 783 obf: bootstrap._cil
        method_1511: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._jdu
        method_1512: () => boolean;

        // 783 obf: bootstrap._jdx
        method_1513: (arg0: number) => unknown[];

        // 783 obf: bootstrap._jdt
        method_1514: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) => void;

// 783 obf: bootstrap.biz.D
const field_4912 = vec3.create();
// 783 obf: bootstrap.biz.z
const field_4913 = vec3.create();
// 783 obf: bootstrap.biz.j
const field_4914 = quat4.create();
// 783 obf: bootstrap.biz.o
const field_4915 = quat4.create();
// 783 obf: bootstrap.biz.m
const field_4916 = [1, 0, 0];
// 783 obf: bootstrap.biz.c
const field_4917 = [0, 1, 0];
// 783 obf: bootstrap.biz.x
const field_4918 = [0, 0, 1];
// 783 obf: bootstrap.biz.t
const field_4919 = vec3.create();
// 783 obf: bootstrap.biz.F
const field_4920 = vec3.create();
// 783 obf: bootstrap.biz.k
const field_4921 = mat4.method_590();
// 783 obf: bootstrap.biz.A
const field_4922 = vec3.create();
// 783 obf: bootstrap.biz.q
const field_4923 = 0;
// 783 obf: bootstrap.biz.n
const field_4924 = 1;
// 783 obf: bootstrap.biz.I
const field_4925 = new Float32Array([0, 0, 0]);
// 783 obf: bootstrap.biz.s
const field_4926 = quat4.create();
quat4.method_627(field_4926);
// 783 obf: bootstrap.biz.i
const field_4927 = new Float32Array([1, 1, 1]);
// 783 obf: bootstrap.biz.y
const field_4928 = AnimationConstants.field_857;
// 783 obf: bootstrap.biz.d
const field_4929 = 1;
// 783 obf: bootstrap.biz.b
const field_4930 = 2;
// 783 obf: bootstrap.biz.K
const field_4931 = 4;
// 783 obf: bootstrap.biz.E
const field_4932 = 8;
// 783 obf: bootstrap.biz.C
const field_4933 = 16;
// 783 obf: bootstrap.biz.B
const field_4934 = 32;
// 783 obf: bootstrap.biz.a
const field_4935 = 64;
// 783 obf: bootstrap.biz.J
const field_4936 = 128;
// 783 obf: bootstrap.biz.H
const field_4937 = 256;
// 783 obf: bootstrap.biz
export class AnimationFrameRT7 {
    // 783 obf: bootstrap.biz._mae
    field_1549!: number;
    // 783 obf: bootstrap.biz._lzd
    field_1536: unknown;
    // 783 obf: bootstrap.biz._lyu
    field_1537: Float32Array | null;
    // 783 obf: bootstrap.biz._lyw
    field_1538: Float32Array | null;
    // 783 obf: bootstrap.biz._lyx
    field_1539: Float32Array | null;
    // 783 obf: bootstrap.biz._bvh
    modifiesAlpha: boolean;
    // 783 obf: bootstrap.biz._lyy
    field_1540: Uint8Array | null;
    // 783 obf: bootstrap.biz._lyz
    field_1541: Uint8Array | null;
    // 783 obf: bootstrap.biz._lzb
    field_1542: Uint8Array | null;
    // 783 obf: bootstrap.biz._lzf
    private readonly field_1550: boolean;

    // 783 obf: bootstrap.biz.<init>
    constructor(
        arg0?: {
            // 783 obf: bootstrap._cid
            method_1503: () => { method_1504: (arg0: number) => number; method_1505: (arg0: number) => number[] };

            // 783 obf: bootstrap._cif
            getTransformCount: () => number;

            // 783 obf: bootstrap._cig
            method_1506: (arg0: number) => number;

            // 783 obf: bootstrap._cin
            method_1507: (arg0: number) => number;

            // 783 obf: bootstrap._cih
            method_1508: (arg0: number) => number;

            // 783 obf: bootstrap._cii
            method_1509: (arg0: number) => number;

            // 783 obf: bootstrap._cik
            method_1510: (arg0: number) => number;

            // 783 obf: bootstrap._cil
            method_1511: (arg0: number) => number;
        },
        arg1?: number,
        arg2?: {
            // 783 obf: bootstrap._jdu
            method_1512: () => boolean;

            // 783 obf: bootstrap._jdx
            method_1513: (arg0: number) => unknown[];

            // 783 obf: bootstrap._jdt
            method_1514: (arg0: unknown, arg1: Float32Array) => unknown;
        },
        arg3?: Packet,
        arg4?: Skeleton,
        arg5?: {
            // 783 obf: bootstrap._lzd
            field_1536: unknown;
            // 783 obf: bootstrap._lyu
            field_1537: Float32Array;
            // 783 obf: bootstrap._lyw
            field_1538: Float32Array;
            // 783 obf: bootstrap._lyx
            field_1539: Float32Array;
            // 783 obf: bootstrap._bvh
            modifiesAlpha: boolean;
            // 783 obf: bootstrap._lyy
            field_1540: Uint8Array;
            // 783 obf: bootstrap._lyz
            field_1541: Uint8Array;
            // 783 obf: bootstrap._lzb
            field_1542: Uint8Array;
        }
    ) {
        this.field_1537 = null;
        this.field_1538 = null;
        this.field_1539 = null;
        this.modifiesAlpha = false;
        this.field_1540 = null;
        this.field_1541 = null;
        this.field_1542 = null;
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined) {
            if (arg3 === undefined || arg4 === undefined) {
                if (arg5 === undefined) {
                    throw new Error('1375 ');
                } else {
                    this.field_1536 = arg5.field_1536;
                    this.field_1537 = arg5.field_1537;
                    this.field_1538 = arg5.field_1538;
                    this.field_1539 = arg5.field_1539;
                    this.modifiesAlpha = arg5.modifiesAlpha;
                    this.field_1540 = arg5.field_1540;
                    this.field_1541 = arg5.field_1541;
                    this.field_1542 = arg5.field_1542;
                }
            } else {
                method_4349.call(this, arg3, arg4);
            }
        } else {
            method_4350.call(this, arg0, arg1, arg2);
        }

        this.field_1550 = true;
        if (this.field_1540 !== undefined && this.field_1540 !== null) {
            for (let var1 = 0; var1 < this.field_1540.length; ++var1) {
                if (this.field_1540[var1] !== 0) {
                    this.field_1550 = false;
                    break;
                }
            }
        }
    }

    // 783 obf: bootstrap.biz._lzg
    method_1502(): boolean {
        return this.field_1550;
    }

    // 783 obf: bootstrap.biz._lzh
    method_1515(): unknown {
        return this.field_1536;
    }

    // 783 obf: bootstrap.biz._gbh
    method_1099(): Float32Array | null {
        return this.field_1537 ?? AnimationConstants.boneMatrixBuffer;
    }

    // 783 obf: bootstrap.biz._gbj
    method_1100(): Float32Array | null {
        return this.field_1538 ?? AnimationConstants.field_872;
    }

    // 783 obf: bootstrap.biz._lzi
    method_1516(): Float32Array | null {
        return this.field_1539 ?? AnimationConstants.field_873;
    }

    // 783 obf: bootstrap.biz._bkn
    method_1094(): boolean {
        return this.modifiesAlpha;
    }

    // 783 obf: bootstrap.biz._lzj
    method_1501(): Uint8Array | null {
        return this.field_1540 ?? AnimationConstants.field_874;
    }

    // 783 obf: bootstrap.biz._lzk
    method_1517(): Uint8Array | null {
        return this.field_1541 ?? AnimationConstants.field_875;
    }

    // 783 obf: bootstrap.biz._lzl
    method_1518(): Uint8Array | null {
        return this.field_1542 ?? AnimationConstants.field_876;
    }

    // 783 obf: bootstrap.biz._bcp
    serialize(arg0: unknown[]): {
        field_1536: unknown;
        field_1537: Float32Array | null;
        field_1538: Float32Array | null;
        field_1539: Float32Array | null;
        modifiesAlpha: boolean;
        field_1540: Uint8Array | null;
        field_1541: Uint8Array | null;
        field_1542: Uint8Array | null;
    } {
        if (this.field_1537 !== null) {
            arg0.push(this.field_1537.buffer);
        }
        if (this.field_1538 !== null) {
            arg0.push(this.field_1538.buffer);
        }
        if (this.field_1539 !== null) {
            arg0.push(this.field_1539.buffer);
        }
        if (this.field_1540 !== null) {
            arg0.push(this.field_1540.buffer);
        }
        if (this.field_1541 !== null) {
            arg0.push(this.field_1541.buffer);
        }
        if (this.field_1542 !== null) {
            arg0.push(this.field_1542.buffer);
        }
        return {
            field_1536: this.field_1536,
            field_1537: this.field_1537,
            field_1538: this.field_1538,
            field_1539: this.field_1539,
            modifiesAlpha: this.modifiesAlpha,
            field_1540: this.field_1540,
            field_1541: this.field_1541,
            field_1542: this.field_1542
        };
    }

    // 783 obf: bootstrap.biz._lzn
    method_1519(arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[];
    method_1519(this: AnimationFrameRT7, arg0: number[], arg1: number, arg2: number[], arg3?: number[]): number[] {
        let var1 = 1;
        if (this.field_1549 === field_4924) {
            method_4348.call(this, undefined, 0);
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
                let var7: Float32Array | null = this.field_1537;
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
            let var10: Float32Array | null = this.field_1537;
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

    // 783 obf: bootstrap.biz._lzr
    method_1520(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number, arg4: number[], arg5?: number[]): number[];
    method_1520(
        this: AnimationFrameRT7,
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: number[],
        arg3: number,
        arg4: number[],
        arg5?: number[]
    ): number[] {
        if (this.field_1549 === field_4924) {
            (method_4348.call as ((arg0_2: AnimationFrameRT7, arg1: typeof arg0, arg2: number) => void) & typeof method_4348.call)(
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
                this.method_1522(arg0, arg1, arg2, arg4, arg5);
            } else {
                this.method_1521(arg0, arg1, arg2, arg4);
            }
        } else {
            let var4 = 1;
            let var5 = this.field_1537;
            let var6 = this.field_1540;
            if (var5 === null || arg3 * 12 >= var5.length) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_874;
            }
            let var7 = arg0.method_1099();
            let var8 = arg0.method_1501();
            if (var7 === null || arg3 * 12 >= var7.length) {
                var7 = AnimationConstants.boneMatrixBuffer;
                var8 = AnimationConstants.field_874;
            }
            if (arg5 !== undefined) {
                var4 = arg5[arg3];
            }
            if ((var6 !== null && (var6[arg3] & AnimationConstants.field_869) !== 0) || (var8 !== null && (var8[arg3] & AnimationConstants.field_868) !== 0)) {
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

    // 783 obf: bootstrap.biz._lzu
    method_1521(
        arg0: AnimationFrameRT7,
        arg1: number,
        arg2: {
            // 783 obf: bootstrap.length
            length: number;
            // 783 obf: bootstrap._wbj
            field_1258?: number[];
        },
        arg3: number[]
    ): void {
        const var1 = arg2.length;
        let var2 = this.field_1537;
        let var3 = this.field_1540;
        const var4 = this.method_1502() && arg0.method_1502();
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_874;
        }
        const var5 = var2.length / 12;
        let var6 = arg0.method_1099();
        let var7 = arg0.method_1501();
        if (var6 === null) {
            var6 = AnimationConstants.boneMatrixBuffer;
        }
        if (var7 === null) {
            var7 = AnimationConstants.field_874;
        }
        const var8 = var6.length / 12;
        if (var1 < var5 && var1 < var8 && var4 && arg2.field_1258 !== undefined) {
            const var9 = (arg2.field_1258.length / 2) | 0;
            for (let var10 = 0; var10 < var9; var10++) {
                const var11 = arg2.field_1258[var10 * 2 + 0] * 12;
                const var12 = arg2.field_1258[var10 * 2 + 1] * 12;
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
                    var3 = AnimationConstants.field_874;
                }
                if (var15 >= var8) {
                    var6 = AnimationConstants.boneMatrixBuffer;
                    var7 = AnimationConstants.field_874;
                }
                const var16 = (arg2 as typeof arg2 & number[])[var15] * 12;
                const var17 = var15 * 12;
                if ((var3[var15] & AnimationConstants.field_869) !== 0 || (var7[var15] & AnimationConstants.field_868) !== 0) {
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

    // 783 obf: bootstrap.biz._lzv
    method_1522(arg0: AnimationFrameRT7, arg1: number, arg2: number[], arg3: number[], arg4: number[]): void {
        const var1 = arg2.length;
        let var2 = this.field_1537;
        let var3 = this.field_1540;
        if (var2 === null) {
            var2 = AnimationConstants.boneMatrixBuffer;
        }
        if (var3 === null) {
            var3 = AnimationConstants.field_874;
        }
        const var4 = var2.length / 12;
        let var5 = arg0.method_1099();
        let var6 = arg0.method_1501();
        if (var5 === null) {
            var5 = AnimationConstants.boneMatrixBuffer;
        }
        if (var6 === null) {
            var6 = AnimationConstants.field_874;
        }
        const var7 = var5.length / 12;
        for (let var8 = 0; var8 < var1; var8++) {
            if (arg2[var8] === undefined) {
                continue;
            }
            if (var8 >= var4) {
                var2 = AnimationConstants.boneMatrixBuffer;
                var3 = AnimationConstants.field_874;
            }
            if (var8 >= var7) {
                var5 = AnimationConstants.boneMatrixBuffer;
                var6 = AnimationConstants.field_874;
            }
            const var9 = arg2[var8] * 12;
            const var10 = arg4[var8];
            const var11 = 1 - var10;
            const var12 = var8 * 12;
            if ((var3[var8] & AnimationConstants.field_869) !== 0 || (var6[var8] & AnimationConstants.field_868) !== 0) {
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

// 783 obf: bootstrap.biz.r
method_4348 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0:
        | {
              // 783 obf: bootstrap._gbh
              method_1099: () => { field_1543: unknown; field_1544: unknown; field_1545: unknown }[];
          }
        | undefined,
    arg1: number
): void {
    let var1: Float32Array;
    let var2: unknown;

    let var3: { field_1543: unknown; field_1544: unknown; field_1545: unknown }[] | undefined;
    if (arg0 !== undefined) {
        var3 = arg0.method_1099();
    }
    for (let var4 = 0; var4 < this.field_1537!.length; var4++) {
        const var5 = (this.field_1537![var4] as number & { field_1543: unknown }).field_1543;
        let var6 = var5;
        if (var3 !== undefined) {
            var6 = var3[var4].field_1543;
        }
        const var7 = new Float32Array(3);
        (vec3.method_604 as ((arg0: typeof var5, arg1: typeof var6, arg2: number, arg3: typeof var7) => number[]) & typeof vec3.method_604)(
            var5,
            var6,
            arg1,
            var7
        );
        const var8 = (this.field_1537![var4] as number & { field_1544: unknown }).field_1544;
        let var9 = var8;
        if (var3 !== undefined) {
            var9 = var3[var4].field_1544;
        }
        const var10 = (quat4.method_602 as ((arg0: typeof var8, arg1: typeof var9) => number) & typeof quat4.method_602)(var8, var9);

        if (var10 < 0) {
            var1 = quat4.create();
            (
                quat4.method_599 as ((arg0: typeof var9, arg1: typeof var1) => number[] | Float32Array<ArrayBufferLike>) &
                    typeof quat4.method_599
            )(var9, var1);
        } else {
            var1 = var9 as Float32Array<ArrayBufferLike>;
        }
        const var11 = quat4.create();
        (
            quat4.method_629 as ((
                arg0: typeof var8,
                arg1: typeof var1,
                arg2: number,
                arg3: typeof var11
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof quat4.method_629
        )(var8, var1, arg1, var11);
        const var12 = (this.field_1537![var4] as number & { field_1545: unknown }).field_1545;
        let var13 = var12;
        if (var3 !== undefined) {
            var13 = var3[var4].field_1545;
        }
        const var14 = new Float32Array(3);
        (
            vec3.method_604 as ((arg0: typeof var12, arg1: typeof var13, arg2: number, arg3: typeof var14) => number[]) &
                typeof vec3.method_604
        )(var12, var13, arg1, var14);
        const var15 = mat4.method_590();
        mat4.method_622(var11, var7, var15);
        mat4.method_598(
            (this.field_1537![var4] as number & { field_1551: number[] | Float32Array<ArrayBufferLike> }).field_1551,
            var15,
            var15
        );
        const var16 = (this.field_1537![var4] as number & { field_1552: unknown }).field_1552;

        if (var16 !== -1) {
            const var17 = this.field_1537![var16 as number];
            var2 = (var17 as typeof var17 & { field_1553: unknown }).field_1553;
            if (var2 === undefined) {
                throw new Error('1376 ');
            }
        } else {
            var2 = mat4.method_590();
        }
        const var18 = mat4.method_590();
        mat4.method_598(var2 as number[] | Float32Array<ArrayBufferLike>, var15, var18);
        (this.field_1537![var4] as number & { field_1553: number[] | Float32Array<ArrayBufferLike> }).field_1553 = var18;
        const var19 = mat4.method_590();
        mat4.method_598(
            var18,
            (this.field_1537![var4] as number & { field_1554: number[] | Float32Array<ArrayBufferLike> }).field_1554,
            var19
        );
        (this.field_1537![var4] as number & { field_1555: number[] | Float32Array<ArrayBufferLike> }).field_1555 = var19;
    }
};

// 783 obf: bootstrap.biz.v
method_4349 = function initializeAnimationFrameRT7(this: AnimationFrameRT7, arg0: Packet, arg1: Skeleton): void {
    this.field_1549 = field_4924;
    (this.field_1537 as Float32Array<ArrayBufferLike> | number[] | null) = new Array<number>(arg1.method_1487());
    arg1.method_1488();
    this.field_1536 = arg0.method_473();
    const var1 = arg0.method_473();
    let var2 = -1;
    if (var1 > 0) {
        var2 = arg0.method_473();
    }
    let var3 = 0;
    for (let var4 = 0; var4 < this.field_1537!.length; var4++) {
        if (var4 === var2) {
            method_4351.call(this, arg1, var4, arg0);
            var3++;
            if (var3 < var1) {
                var2 = arg0.method_473();
            } else {
                var2 = -1;
            }
        } else {
            method_4352.call(this, arg1, var4);
        }
    }
};

// 783 obf: bootstrap.biz.G
const method_4351 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 783 obf: bootstrap._lhw
        method_1486: (arg0: number) => unknown;
    },
    arg1: number,
    arg2: Packet
): void {
    const var1 = arg2.method_473();
    const var2 = new Float32Array(3);
    const var3 = new Float32Array(3);
    const var4 = new Float32Array(3);
    var4[0] = var4[1] = var4[2] = 1;
    if ((var1 & field_4929) !== 0) {
        var2[0] = arg2.method_475();
    }
    if ((var1 & field_4930) !== 0) {
        var2[1] = arg2.method_475();
    }
    if ((var1 & field_4931) !== 0) {
        var2[2] = arg2.method_475();
    }
    if ((var1 & field_4932) !== 0) {
        var3[0] = arg2.method_475() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4933) !== 0) {
        var3[1] = arg2.method_475() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4934) !== 0) {
        var3[2] = arg2.method_475() / (16383 / (Math.PI * 2));
    }
    if ((var1 & field_4935) !== 0) {
        var4[0] = arg2.method_475() / 4095;
    }
    if ((var1 & field_4936) !== 0) {
        var4[1] = arg2.method_475() / 4095;
    }
    if ((var1 & field_4937) !== 0) {
        var4[2] = arg2.method_475() / 4095;
    }
    const var5 = arg0.method_1486(arg1);
    const var6 = quat4.create();
    quat4.method_626(field_4916, var3[0], var6);
    quat4.method_626(field_4917, var3[1], field_4914);
    quat4.method_626(field_4918, var3[2], field_4915);
    quat4.method_598(var6, field_4914);
    quat4.method_598(var6, field_4915);
    quat4.normalize(var6);
    (this.field_1537![arg1] as
        | number
        | {
              field_1552: number;
              field_1551: unknown;
              field_1556: unknown;
              field_1554: number[] | Float32Array<ArrayBufferLike>;
              field_1543: Float32Array<ArrayBufferLike>;
              field_1544: Float32Array<ArrayBufferLike>;
              field_1545: Float32Array<ArrayBufferLike>;
          }) = method_4353(
        var5 as {
            // 783 obf: bootstrap._fqf
            method_1458: () => { method_1092: () => number };

            // 783 obf: bootstrap._oew
            method_1460: () => unknown;

            // 783 obf: bootstrap._oet
            method_1456: () => unknown;
        },
        var2,
        var6,
        var4
    );
};

// 783 obf: bootstrap.biz.e
const method_4352 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 783 obf: bootstrap._lhw
        method_1486: (arg0: number) => unknown;
    },
    arg1: number
): void {
    const var1 = arg0.method_1486(arg1);
    (this.field_1537![arg1] as
        | number
        | {
              field_1552: number;
              field_1551: unknown;
              field_1556: unknown;
              field_1554: number[] | Float32Array<ArrayBufferLike>;
              field_1543: Float32Array<ArrayBufferLike>;
              field_1544: Float32Array<ArrayBufferLike>;
              field_1545: Float32Array<ArrayBufferLike>;
          }) = method_4353(
        var1 as {
            // 783 obf: bootstrap._fqf
            method_1458: () => { method_1092: () => number };

            // 783 obf: bootstrap._oew
            method_1460: () => unknown;

            // 783 obf: bootstrap._oet
            method_1456: () => unknown;
        },
        field_4925,
        field_4926,
        field_4927
    );
};

// 783 obf: bootstrap.biz.u
const method_4353 = (
    arg0: {
        // 783 obf: bootstrap._fqf
        method_1458: () => { method_1092: () => number };

        // 783 obf: bootstrap._oew
        method_1460: () => unknown;

        // 783 obf: bootstrap._oet
        method_1456: () => unknown;
    },
    arg1: Float32Array,
    arg2: Float32Array,
    arg3: Float32Array
) => {
    const var1 = arg0.method_1458();
    let var2 = -1;
    if (var1 !== undefined) {
        var2 = var1.method_1092();
    }
    const var3 = arg0.method_1460();
    const var4 = mat4.method_590();
    mat4.inverse(var3 as number[] | Float32Array<ArrayBufferLike>, var4);
    return {
        field_1552: var2,
        field_1551: arg0.method_1456(),
        field_1556: var3,
        field_1554: var4,
        field_1543: arg1,
        field_1544: arg2,
        field_1545: arg3
    };
};

// 783 obf: bootstrap.biz.g
const method_4354 = (
    arg0: { method_1505: (arg0: number) => number[] },
    arg1: number,
    arg2: number,
    arg3: {
        // 783 obf: bootstrap._mar
        field_1546: number;
        // 783 obf: bootstrap._mas
        field_1547: number;
        // 783 obf: bootstrap._mau
        field_1548: number;
    }
): void => {
    const var1 = arg0.method_1505(arg1);
    if (var1 !== undefined) {
        for (let var2 = 0; var2 < var1.length; var2++) {
            const var3 = var1[var2];
            if (arg2 === AnimTransformType.field_1527 || arg2 === AnimTransformType.field_1528 || arg2 === AnimTransformType.field_1529 || arg2 === AnimTransformType.field_1526) {
                if (var3 > arg3.field_1546) {
                    arg3.field_1546 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1530 || arg2 === AnimTransformType.field_1532) {
                if (var3 > arg3.field_1547) {
                    arg3.field_1547 = var3;
                }
            } else if (arg2 === AnimTransformType.field_1533 || arg2 === AnimTransformType.field_1534 || arg2 === AnimTransformType.field_1535) {
                if (var3 > arg3.field_1548) {
                    arg3.field_1548 = var3;
                }
            }
        }
    }
};

// 783 obf: bootstrap.biz.f
method_4350 = function initializeAnimationFrameRT7(
    this: AnimationFrameRT7,
    arg0: {
        // 783 obf: bootstrap._cid
        method_1503: () => { method_1504: (arg0: number) => number; method_1505: (arg0: number) => number[] };

        // 783 obf: bootstrap._cif
        getTransformCount: () => number;

        // 783 obf: bootstrap._cig
        method_1506: (arg0: number) => number;

        // 783 obf: bootstrap._cin
        method_1507: (arg0: number) => number;

        // 783 obf: bootstrap._cih
        method_1508: (arg0: number) => number;

        // 783 obf: bootstrap._cii
        method_1509: (arg0: number) => number;

        // 783 obf: bootstrap._cik
        method_1510: (arg0: number) => number;

        // 783 obf: bootstrap._cil
        method_1511: (arg0: number) => number;
    },
    arg1: unknown,
    arg2: {
        // 783 obf: bootstrap._jdu
        method_1512: () => boolean;

        // 783 obf: bootstrap._jdx
        method_1513: (arg0: number) => unknown[];

        // 783 obf: bootstrap._jdt
        method_1514: (arg0: unknown, arg1: Float32Array) => unknown;
    }
) {
    this.field_1549 = field_4923;
    this.field_1536 = arg1;
    if (arg0 === undefined) {
        return;
    }
    const var1 = arg0.method_1503();
    const var2 = arg0.getTransformCount();
    let var3 = -1;
    let var4 = -1;
    let var5 = -1;
    const var6 = {
        field_1546: 0,
        field_1547: 0,
        field_1548: 0
    };
    for (let var7 = 0; var7 < var2; var7++) {
        const var8 = arg0.method_1506(var7);
        const var9 = arg0.method_1507(var7);
        const var10 = var1.method_1504(var8);
        method_4354(var1, var8, var10, var6);
        if (var9 !== -1) {
            method_4354(var1, var9, AnimTransformType.field_1526, var6);
        }
    }
    var3 = var6.field_1546;
    var4 = var6.field_1547;
    var5 = var6.field_1548;
    if (var3 >= 0) {
        this.field_1537 = new Float32Array(12 * (var3 + 1));
        for (let var11 = 0; var11 <= var3; var11++) {
            this.field_1537[var11 * 12] = 1;
            this.field_1537[var11 * 12 + 4] = 1;
            this.field_1537[var11 * 12 + 8] = 1;
        }
    }
    if (var4 >= 0) {
        this.field_1538 = new Float32Array(4 * (var4 + 1));
    }
    if (var5 >= 0) {
        this.field_1539 = new Float32Array(AnimationConstants.field_859 * (var5 + 1));
        for (let var12 = 0; var12 <= var5; var12++) {
            this.field_1539[var12 * AnimationConstants.field_859 + 2] = 1;
            this.field_1539[var12 * AnimationConstants.field_859 + 3] = 1;
        }
    }
    (vec3.method_590 as ((arg0: typeof field_4919) => number[]) & typeof vec3.method_590)(field_4919);
    (vec3.method_590 as ((arg0: typeof field_4920) => number[]) & typeof vec3.method_590)(field_4920);
    mat4.method_590(field_4921);
    (vec3.method_590 as ((arg0: typeof field_4922) => number[]) & typeof vec3.method_590)(field_4922);
    for (let var13 = 0; var13 < var2; var13++) {
        const var14 = arg0.method_1506(var13);
        const var15 = arg0.method_1507(var13);
        const var16 = var1.method_1504(var14);
        const var17 = var1.method_1505(var14);
        field_4922[0] = arg0.method_1508(var13);
        field_4922[1] = arg0.method_1509(var13);
        field_4922[2] = arg0.method_1510(var13);
        const var18 = arg0.method_1511(var13);
        let var19 = 0;
        if ((var18 & 1) === 1) {
            var19 |= AnimationConstants.field_868;
        }
        if ((var18 & 2) === 2) {
            var19 |= AnimationConstants.field_869;
        }
        if (var16 === AnimTransformType.field_1526 || var15 !== -1) {
            let var20 = var14;
            if (var15 !== -1) {
                var20 = var15;
            }
            const var21 = var1.method_1505(var20);
            field_4919[0] = field_4919[1] = field_4919[2] = 0;
            let var22 = 0;
            if (var21 !== undefined && arg2.method_1512() && this.field_1537 !== null) {
                for (let var23 = 0; var23 < var21.length; var23++) {
                    const var24 = var21[var23];
                    const var25 = arg2.method_1513(var24);
                    if (var25 !== undefined) {
                        for (let var26 = 0; var26 < var25.length; var26++) {
                            mat4.method_614(
                                this.field_1537,
                                arg2.method_1514(var25[var26], field_4913) as number[] | Float32Array<ArrayBufferLike>,
                                field_4912,
                                var24 * 12
                            );
                            field_4919[0] += field_4912[0];
                            field_4919[1] += field_4912[1];
                            field_4919[2] += field_4912[2];
                            var22++;
                        }
                    }
                }
            }
            if (var22 > 0) {
                field_4919[0] /= var22;
                field_4919[1] /= var22;
                field_4919[2] /= var22;
            }
            if (var16 === AnimTransformType.field_1526) {
                (vec3.add as ((arg0: typeof field_4919, arg1: typeof field_4922) => unknown[]) & typeof vec3.add)(field_4919, field_4922);
            }
            (vec3.method_599 as ((arg0: typeof field_4919, arg1: typeof field_4920) => number[]) & typeof vec3.method_599)(
                field_4919,
                field_4920
            );
        }
        if (var16 !== AnimTransformType.field_1526) {
            if (var16 === AnimTransformType.field_1528) {
                field_4922[0] = ((field_4922[0] & 16383) / 16384) * (Math.PI * 2);
                field_4922[1] = ((field_4922[1] & 16383) / 16384) * (Math.PI * 2);
                field_4922[2] = ((field_4922[2] & 16383) / 16384) * (Math.PI * 2);
            } else if (var16 === AnimTransformType.field_1529 || var16 === AnimTransformType.field_1535) {
                (vec3.scale as ((arg0: typeof field_4922, arg1: number) => number[]) & typeof vec3.scale)(field_4922, 1 / 128);
            }

            if (var17 !== undefined) {
                for (let var27 = 0; var27 < var17.length; var27++) {
                    const var28 = var17[var27];
                    if (var16 === AnimTransformType.field_1527 || var16 === AnimTransformType.field_1528 || var16 === AnimTransformType.field_1529) {
                        if (this.field_1540 === null) {
                            this.field_1540 = new Uint8Array(var3 + 1);
                        }
                        this.field_1540[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1530 || var16 === AnimTransformType.field_1532) {
                        if (this.field_1541 === null) {
                            this.field_1541 = new Uint8Array(var4 + 1);
                        }
                        this.field_1541[var28] |= var19;
                    } else if (var16 === AnimTransformType.field_1533 || var16 === AnimTransformType.field_1534 || var16 === AnimTransformType.field_1535) {
                        if (this.field_1542 === null) {
                            this.field_1542 = new Uint8Array(var5 + 1);
                        }
                        this.field_1542[var28] |= var19;
                    }

                    if (var16 === AnimTransformType.field_1527) {
                        mat4.translate(field_4928, field_4922, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1528) {
                        quat4.method_626(field_4918, field_4922[2], field_4914);
                        quat4.method_626(field_4916, field_4922[0], field_4915);
                        quat4.method_598(field_4915, field_4914, field_4914);
                        quat4.method_626(field_4917, field_4922[1], field_4915);
                        quat4.method_598(field_4915, field_4914, field_4914);
                        mat4.translate(field_4928, field_4920, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                        mat4.method_622(field_4914, field_4919, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1529) {
                        mat4.translate(field_4928, field_4920, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                        mat4.scale(field_4928, field_4922, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                        mat4.translate(field_4928, field_4919, field_4921);
                        mat4.method_611(field_4921, this.field_1537!, this.field_1537, var28 * 12);
                    } else if (var16 === AnimTransformType.field_1530) {
                        this.field_1538![var28 * 4 + 3] -= (field_4922[0] * 8) / 255;
                        this.modifiesAlpha = true;
                    } else if (var16 === AnimTransformType.field_1532) {
                        this.field_1538![var28 * 4 + 0] += field_4922[0];
                        this.field_1538![var28 * 4 + 1] += field_4922[1];
                        this.field_1538![var28 * 4 + 2] += field_4922[2];
                    } else if (var16 === AnimTransformType.field_1533) {
                        this.field_1539![var28 * AnimationConstants.field_859 + 0] += field_4922[0];
                        this.field_1539![var28 * AnimationConstants.field_859 + 1] += field_4922[1];
                    } else if (var16 === AnimTransformType.field_1534) {
                        this.field_1539![var28 * AnimationConstants.field_859 + 4] += field_4922[0];
                    } else if (var16 === AnimTransformType.field_1535) {
                        this.field_1539![var28 * AnimationConstants.field_859 + 2] *= field_4922[0];
                        this.field_1539![var28 * AnimationConstants.field_859 + 3] *= field_4922[1];
                    }
                }
            }
        }
    }
};
