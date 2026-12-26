import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 854 obf: bootstrap.bxn.d
export type AABB = AABBDInstanceImpl;

// 854 obf: bootstrap.bxn.d

// 854 obf: bootstrap.bxn.a
let field_4251: FastPool<AABB>;

// 854 obf: bootstrap.bxn.i
const field_4252 = new Float32Array(3);
// 854 obf: bootstrap.bxn.t
const field_4253 = new Float32Array(3);
// 854 obf: bootstrap.bxn.r
const field_4254 = new Float32Array(3);
// 854 obf: bootstrap.bxn.o
const field_4255 = new Float32Array(3);
// 854 obf: bootstrap.bxn.m
const field_4256 = new Float32Array(3);
// 854 obf: bootstrap.bxn.j
const field_4257 = new Float32Array(3);
// 854 obf: bootstrap.bxn.g
const field_4258 = new Float32Array(3);
// 854 obf: bootstrap.bxn.h
const field_4259 = new Float32Array(4);
// 854 obf: bootstrap.bxn.s
const field_4260 = new Float32Array(4);
// 854 obf: bootstrap.bxn.b
const field_4261 = new Float32Array(16);
// 854 obf: bootstrap.bxn.e
const field_4262 = {
    // 854 obf: bootstrap.bxn.point
    point: new Float32Array(3),
    // 854 obf: bootstrap.bxn._hy
    field_51: 0
};
// 854 obf: bootstrap.bxn.c
const field_4263 = {
    // 854 obf: bootstrap.bxn.point
    point: new Float32Array(3),
    // 854 obf: bootstrap.bxn._hy
    field_51: 0
};
// 854 obf: bootstrap.bxn.k
const field_4264 = Math.pow(2, 32) - 1;
// 854 obf: bootstrap.bxn.d
class AABBDInstanceImpl {
    // 854 obf: bootstrap.bxn.d._bzk
    minPoint: Float32Array | undefined;
    // 854 obf: bootstrap.bxn.d._bzm
    maxPoint: Float32Array | undefined;
    // 854 obf: bootstrap.bxn.d._vlj
    private computedSize: number | undefined;

    // 854 obf: bootstrap.bxn.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 854 obf: bootstrap._qnb
                  method_59?: () => unknown;

                  // 854 obf: bootstrap._qnc
                  method_60?: () => unknown;
                  // 854 obf: bootstrap._bzk
                  minPoint?: Float32Array;
                  // 854 obf: bootstrap._bzm
                  maxPoint?: Float32Array;
                  // 854 obf: bootstrap._gxs
                  field_48?: Rect;
                  // 854 obf: bootstrap._jyf
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: bootstrap._nrx
                  field_49?: { method_20: () => number };
                  // 854 obf: bootstrap._upu
                  field_50?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_1(arg0, arg1);
    }

    // 854 obf: bootstrap.bxn.d._bg
    method_1(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 854 obf: bootstrap._qnb
                  method_59?: () => unknown;

                  // 854 obf: bootstrap._qnc
                  method_60?: () => unknown;
                  // 854 obf: bootstrap._bzk
                  minPoint?: Float32Array;
                  // 854 obf: bootstrap._bzm
                  maxPoint?: Float32Array;
                  // 854 obf: bootstrap._gxs
                  field_48?: Rect;
                  // 854 obf: bootstrap._jyf
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: bootstrap._nrx
                  field_49?: { method_20: () => number };
                  // 854 obf: bootstrap._upu
                  field_50?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 854 obf: bootstrap.bxn.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 854 obf: bootstrap._qnb
                              method_59?: () => unknown;

                              // 854 obf: bootstrap._qnc
                              method_60?: () => unknown;
                              // 854 obf: bootstrap._bzk
                              minPoint?: Float32Array;
                              // 854 obf: bootstrap._bzm
                              maxPoint?: Float32Array;
                              // 854 obf: bootstrap._gxs
                              field_48?: Rect;
                              // 854 obf: bootstrap._jyf
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 854 obf: bootstrap._nrx
                              field_49?: { method_20: () => number };
                              // 854 obf: bootstrap._upu
                              field_50?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 854 obf: bootstrap.bxn.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 854 obf: bootstrap._qnb
                              method_59?: () => unknown;

                              // 854 obf: bootstrap._qnc
                              method_60?: () => unknown;
                              // 854 obf: bootstrap._bzk
                              minPoint?: Float32Array;
                              // 854 obf: bootstrap._bzm
                              maxPoint?: Float32Array;
                              // 854 obf: bootstrap._gxs
                              field_48?: Rect;
                              // 854 obf: bootstrap._jyf
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 854 obf: bootstrap._nrx
                              field_49?: { method_20: () => number };
                              // 854 obf: bootstrap._upu
                              field_50?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 854 obf: bootstrap.bxn.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_1'
                    | 'method_62'
                    | 'serialize'
                    | 'method_63'
                    | 'method_64'
                    | 'method_65'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_66'
                    | 'method_67'
                    | 'method_59'
                    | 'method_60'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_68'
                    | 'method_69'
                    | 'method_70'
                    | 'method_71'
                    | 'method_72'
                    | 'method_73'
                    | 'method_74'
                    | 'method_75'
                    | 'method_76'
                    | 'method_77'
                    | 'method_78'
                    | 'method_79'
                    | 'method_80'
                    | 'method_81'
                    | 'method_33'
                    | 'method_82'
                >;

                // 854 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_59());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_60());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_48: unknown }).field_48 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_48: { method_59: () => number[] | undefined } }).field_48.method_59()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_48: { method_60: () => number[] | undefined } }).field_48.method_60()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_49: unknown }).field_49 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_49: { method_20: () => number } }).field_49.method_20();
        } else if ((arg0 as typeof arg0 & { field_50: unknown }).field_50 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_50: { method_83: () => number } }).field_50.method_83();
        } else {
            throw new Error('1855 ');
        }
    }

    // 854 obf: bootstrap.bxn.d._vlk
    method_62(): void {
        this.computedSize = undefined;
    }

    // 854 obf: bootstrap.bxn.d._bcw
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 854 obf: bootstrap.bxn.d._fzm
    method_63(arg0: {
        // 854 obf: bootstrap._jdv
        method_61: (arg0: number) => void;
    }): void {
        arg0.method_61(this.minPoint![0]);
        arg0.method_61(this.minPoint![1]);
        arg0.method_61(this.minPoint![2]);
        arg0.method_61(this.maxPoint![0]);
        arg0.method_61(this.maxPoint![1]);
        arg0.method_61(this.maxPoint![2]);
    }

    // 854 obf: bootstrap.bxn.d._beq
    method_64(): void {
        this.minPoint![0] = +field_4264;
        this.minPoint![1] = +field_4264;
        this.minPoint![2] = +field_4264;
        this.maxPoint![0] = -field_4264;
        this.maxPoint![1] = -field_4264;
        this.maxPoint![2] = -field_4264;
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d._vlm
    method_65(arg0: {
        // 854 obf: bootstrap._qnb
        method_59: () => unknown;

        // 854 obf: bootstrap._qnc
        method_60: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_59() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_60() as unknown[],
            this.maxPoint
        );
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d.scale
    scale(arg0: number): void {
        this.method_70(field_4252);
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4252,
                arg2: typeof field_4253
            ) => number[]) &
                typeof vec3.method_23
        )(this.minPoint, field_4252, field_4253);
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4252,
                arg2: typeof field_4254
            ) => number[]) &
                typeof vec3.method_23
        )(this.maxPoint, field_4252, field_4254);
        (vec3.scale as ((arg0: typeof field_4253, arg1: number) => number[]) & typeof vec3.scale)(field_4253, arg0);
        (vec3.scale as ((arg0: typeof field_4254, arg1: number) => number[]) & typeof vec3.scale)(field_4254, arg0);
        (
            vec3.add as ((arg0: typeof field_4252, arg1: typeof field_4253, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4252, field_4253, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4252, arg1: typeof field_4254, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4252, field_4254, this.maxPoint);
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4252) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4252
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4253) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4253
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4252[var2];
                const var5 = var3 * field_4253[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d._vlo
    method_66(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d._vlq
    method_67(arg0: Rect): void {
        const var1 = arg0.method_59();
        const var2 = arg0.method_60();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_62();
    }

    // 854 obf: bootstrap.bxn.d._qnb
    method_59(): Float32Array | undefined {
        return this.minPoint;
    }

    // 854 obf: bootstrap.bxn.d._qnc
    method_60(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 854 obf: bootstrap.bxn.d._eil
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 854 obf: bootstrap.bxn.d._eim
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 854 obf: bootstrap.bxn.d._blk
    method_68(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 854 obf: bootstrap.bxn.d._vlr
    method_69(): number | undefined {
        if (this.computedSize === undefined) {
            field_4252[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4252[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4252[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4252) => number | undefined) & typeof vec3.length)(field_4252);
        }
        return this.computedSize;
    }

    // 854 obf: bootstrap.bxn.d._qnd
    method_70(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 854 obf: bootstrap.bxn.d._vls
    method_71(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: bootstrap.bxn.d._oox
    method_72(arg0: Rect): boolean {
        const var1 = arg0.method_59();
        const var2 = arg0.method_60();
        if (this.minPoint![0] > var2[0] || this.maxPoint![0] < var1[0]) {
            return false;
        }
        if (this.minPoint![2] > var2[2] || this.maxPoint![2] < var1[2]) {
            return false;
        }
        if (this.minPoint![1] > var2[1] || this.maxPoint![1] < var1[1]) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bxn.d._vlt
    method_73(arg0: Rect): boolean {
        const var1 = arg0.method_59();
        const var2 = arg0.method_60();
        if (this.minPoint![0] < var1[0] || this.maxPoint![0] > var2[0]) {
            return false;
        }
        if (this.minPoint![1] < var1[1] || this.maxPoint![1] > var2[1]) {
            return false;
        }
        if (this.minPoint![2] < var1[2] || this.maxPoint![2] > var2[2]) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bxn.d._doz
    method_74(arg0: unknown, arg1: unknown): boolean {
        this.method_70(field_4252);
        const var1 = field_4253;
        (vec3.method_23 as ((arg0_2: typeof field_4252, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_23)(
            field_4252,
            arg0,
            var1
        );
        const var2 = field_4254;
        (vec3.method_23 as ((arg0: typeof field_4252, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_23)(
            field_4252,
            arg1,
            var2
        );
        const var3 = field_4255;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4256;
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_23)(
            var1,
            var3,
            var4
        );
        const var5 = field_4257;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4258;
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_23
        )(this.maxPoint, this.minPoint, var6);
        (vec3.scale as ((arg0: typeof var6, arg1: number) => number[]) & typeof vec3.scale)(var6, 0.5);
        if (Math.abs(var3[0]) > var6[0] + var5[0]) {
            return false;
        }
        if (Math.abs(var3[1]) > var6[1] + var5[1]) {
            return false;
        }
        if (Math.abs(var3[2]) > var6[2] + var5[2]) {
            return false;
        }
        if (Math.abs(var3[1] * var4[2] - var3[2] * var4[1]) > var6[1] * var5[2] + var6[2] * var5[1]) {
            return false;
        }
        if (Math.abs(var3[0] * var4[2] - var3[2] * var4[0]) > var6[0] * var5[2] + var6[2] * var5[0]) {
            return false;
        }
        if (Math.abs(var3[0] * var4[1] - var3[1] * var4[0]) > var6[0] * var5[1] + var6[1] * var5[0]) {
            return false;
        }
        return true;
    }

    // 854 obf: bootstrap.bxn.d._qnj
    method_75(arg0: number[], arg1: Float32Array): void {
        let var1 = arg0[0];
        if (var1 < this.minPoint![0]) {
            var1 = this.minPoint![0];
        } else if (var1 > this.maxPoint![0]) {
            var1 = this.maxPoint![0];
        }

        arg1[0] = var1;
        let var2 = arg0[1];
        if (var2 < this.minPoint![1]) {
            var2 = this.minPoint![1];
        } else if (var2 > this.maxPoint![1]) {
            var2 = this.maxPoint![1];
        }

        arg1[1] = var2;
        let var3 = arg0[2];
        if (var3 < this.minPoint![2]) {
            var3 = this.minPoint![2];
        } else if (var3 > this.maxPoint![2]) {
            var3 = this.maxPoint![2];
        }

        arg1[2] = var3;
    }

    // 854 obf: bootstrap.bxn.d._vlv
    method_76(arg0: number[]): number {
        if (this.method_71(arg0)) {
            return 0;
        } else {
            this.method_75(arg0, field_4252);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4252, arg2: typeof field_4253) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4252, field_4253);
            return (vec3.length as ((arg0: typeof field_4253) => number) & typeof vec3.length)(field_4253);
        }
    }

    // 854 obf: bootstrap.bxn.d._vlx
    method_77(arg0: number[]): number {
        if (this.method_71(arg0)) {
            return 0;
        } else {
            this.method_75(arg0, field_4252);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4252, arg2: typeof field_4253) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4252, field_4253);
            field_4253[1] = 0;
            return (vec3.length as ((arg0: typeof field_4253) => number) & typeof vec3.length)(field_4253);
        }
    }

    // 854 obf: bootstrap.bxn.d._vlz
    method_78(arg0: number[]): number {
        if (this.method_71(arg0)) {
            return 0;
        } else {
            this.method_75(arg0, field_4252);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4252, arg2: typeof field_4253) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4252, field_4253);
            field_4253[1] = 0;
            return (vec3.method_28 as ((arg0: typeof field_4253, arg1: typeof field_4253) => number) & typeof vec3.method_28)(
                field_4253,
                field_4253
            );
        }
    }

    // 854 obf: bootstrap.bxn.d._vma
    method_79(
        arg0: number[],
        arg1: number[]
    ): {
        // 854 obf: bootstrap.point
        point: Float32Array;
        // 854 obf: bootstrap._hy
        field_51: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4253;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4254;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_68();
        return method_4094(arg0, arg1, var1, var2, var3, field_4262);
    }

    // 854 obf: bootstrap.bxn.d._vmc
    method_80(
        arg0: number[],
        arg1: number[]
    ): {
        // 854 obf: bootstrap.point
        point: Float32Array;
        // 854 obf: bootstrap._hy
        field_51: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4253;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4254;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_68();
        return method_4094(arg0, arg1, var1, var2, var3, field_4263);
    }

    // 854 obf: bootstrap.bxn.d._vmd
    method_81(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_70(field_4252);
        field_4259[0] = var1[0];
        field_4259[1] = this.minPoint![1];
        field_4259[2] = var1[2];
        field_4259[3] = 1;
        field_4260[0] = var1[0];
        field_4260[1] = this.maxPoint![1];
        field_4260[2] = var1[2];
        field_4260[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_68() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_24(arg0, arg1, field_4261);
        mat4.method_35(field_4261, field_4259);
        mat4.method_35(field_4261, field_4260);
        if (field_4259[2] < -field_4259[3] || field_4260[2] < -field_4260[3]) {
            return false;
        }
        if (field_4259[2] / field_4259[3] > field_4260[2] / field_4260[3]) {
            const var4 = field_4259[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4259[3] + arg0[3] * var2 + arg0[15];
            field_4259[0] = Math.floor(((field_4259[0] / field_4259[3] + 1) / 2) * arg2);
            field_4259[1] = Math.floor(((field_4259[1] / field_4259[3] + 1) / 2) * arg3);
            field_4260[0] = Math.floor(((field_4260[0] / field_4260[3] + 1) / 2) * arg2);
            field_4260[1] = Math.floor(((field_4260[1] / field_4260[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4259[0];
        } else {
            const var6 = field_4260[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4260[3] + arg0[3] * var2 + arg0[15];
            field_4259[0] = Math.floor(((field_4259[0] / field_4259[3] + 1) / 2) * arg2);
            field_4259[1] = Math.floor(((field_4259[1] / field_4259[3] + 1) / 2) * arg3);
            field_4260[0] = Math.floor(((field_4260[0] / field_4260[3] + 1) / 2) * arg2);
            field_4260[1] = Math.floor(((field_4260[1] / field_4260[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4260[0];
        }
        const var8 = arg4.method_84();
        var8[0] = field_4259[0];
        var8[1] = field_4259[1];
        var8[2] = field_4259[2];
        const var9 = arg4.method_85();
        var9[0] = field_4260[0];
        var9[1] = field_4260[1];
        var9[2] = field_4260[2];
        arg4.method_86(var2);
        return true;
    }

    // 854 obf: bootstrap.bxn.d._ems
    method_33(): string {
        return (
            '([' +
            this.minPoint![0] +
            ', ' +
            this.minPoint![1] +
            ', ' +
            this.minPoint![2] +
            '] -> [' +
            this.maxPoint![0] +
            ', ' +
            this.maxPoint![1] +
            ', ' +
            this.maxPoint![2] +
            '])'
        );
    }

    // 854 obf: bootstrap.bxn.d._tn
    method_82(): void;
    method_82(this: AABB): void {
        field_4251.method_3(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bxn.n
const method_4093 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4252;
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_23)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4253;
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_23)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4254;
    (vec3.method_26 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_26)(var1, var2, var3);
    field_4259[0] = var3[0];
    field_4259[1] = var3[1];
    field_4259[2] = var3[2];
    field_4259[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4259;
};

// 854 obf: bootstrap.bxn.q
const method_4094 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 854 obf: bootstrap.point
        point: Float32Array;
        // 854 obf: bootstrap._hy
        field_51: number;
    }
) => {
    const var1 = method_4093(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4252;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_51 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 854 obf: bootstrap.bxn.a
field_4251 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 854 obf: bootstrap._qnb
                      method_59?: () => unknown;

                      // 854 obf: bootstrap._qnc
                      method_60?: () => unknown;
                      // 854 obf: bootstrap._bzk
                      minPoint?: Float32Array;
                      // 854 obf: bootstrap._bzm
                      maxPoint?: Float32Array;
                      // 854 obf: bootstrap._gxs
                      field_48?: Rect;
                      // 854 obf: bootstrap._jyf
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 854 obf: bootstrap._nrx
                      field_49?: { method_20: () => number };
                      // 854 obf: bootstrap._upu
                      field_50?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 854 obf: bootstrap._qnb
                      method_59?: () => unknown;

                      // 854 obf: bootstrap._qnc
                      method_60?: () => unknown;
                      // 854 obf: bootstrap._bzk
                      minPoint?: Float32Array;
                      // 854 obf: bootstrap._bzm
                      maxPoint?: Float32Array;
                      // 854 obf: bootstrap._gxs
                      field_48?: Rect;
                      // 854 obf: bootstrap._jyf
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 854 obf: bootstrap._nrx
                      field_49?: { method_20: () => number };
                      // 854 obf: bootstrap._upu
                      field_50?: Packet;
                  },
            arg1: Float32Array
        ) => void,
        arg3: number
    ) => FastPool<AABB>) &
        typeof FastPool
)(
    (
        arg0:
            | AABB
            | Float32Array
            | {
                  // 854 obf: bootstrap._qnb
                  method_59?: () => unknown;

                  // 854 obf: bootstrap._qnc
                  method_60?: () => unknown;
                  // 854 obf: bootstrap._bzk
                  minPoint?: Float32Array;
                  // 854 obf: bootstrap._bzm
                  maxPoint?: Float32Array;
                  // 854 obf: bootstrap._gxs
                  field_48?: Rect;
                  // 854 obf: bootstrap._jyf
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: bootstrap._nrx
                  field_49?: { method_20: () => number };
                  // 854 obf: bootstrap._upu
                  field_50?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_1,
    50
);

// 854 obf: bootstrap.bxn
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 854 obf: bootstrap._qnb
              method_59?: () => unknown;

              // 854 obf: bootstrap._qnc
              method_60?: () => unknown;
              // 854 obf: bootstrap._bzk
              minPoint?: Float32Array;
              // 854 obf: bootstrap._bzm
              maxPoint?: Float32Array;
              // 854 obf: bootstrap._gxs
              field_48?: Rect;
              // 854 obf: bootstrap._jyf
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 854 obf: bootstrap._nrx
              field_49?: { method_20: () => number };
              // 854 obf: bootstrap._upu
              field_50?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4251.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4251.get>) & typeof field_4251.get)(
        arg0,
        arg1
    );
};
