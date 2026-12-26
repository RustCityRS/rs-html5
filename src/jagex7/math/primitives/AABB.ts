import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 822 obf: bootstrap.bvl.d
export type AABB = AABBDInstanceImpl;

// 822 obf: bootstrap.bvl.d

// 822 obf: bootstrap.bvl.a
let field_4587: FastPool<AABB>;

// 822 obf: bootstrap.bvl.i
const field_4588 = new Float32Array(3);
// 822 obf: bootstrap.bvl.t
const field_4589 = new Float32Array(3);
// 822 obf: bootstrap.bvl.r
const field_4590 = new Float32Array(3);
// 822 obf: bootstrap.bvl.o
const field_4591 = new Float32Array(3);
// 822 obf: bootstrap.bvl.m
const field_4592 = new Float32Array(3);
// 822 obf: bootstrap.bvl.j
const field_4593 = new Float32Array(3);
// 822 obf: bootstrap.bvl.g
const field_4594 = new Float32Array(3);
// 822 obf: bootstrap.bvl.h
const field_4595 = new Float32Array(4);
// 822 obf: bootstrap.bvl.s
const field_4596 = new Float32Array(4);
// 822 obf: bootstrap.bvl.b
const field_4597 = new Float32Array(16);
// 822 obf: bootstrap.bvl.e
const field_4598 = {
    // 822 obf: bootstrap.bvl.point
    point: new Float32Array(3),
    // 822 obf: bootstrap.bvl._ht
    field_711: 0
};
// 822 obf: bootstrap.bvl.c
const field_4599 = {
    // 822 obf: bootstrap.bvl.point
    point: new Float32Array(3),
    // 822 obf: bootstrap.bvl._ht
    field_711: 0
};
// 822 obf: bootstrap.bvl.k
const field_4600 = Math.pow(2, 32) - 1;
// 822 obf: bootstrap.bvl.d
class AABBDInstanceImpl {
    // 822 obf: bootstrap.bvl.d._bzo
    minPoint: Float32Array | undefined;
    // 822 obf: bootstrap.bvl.d._bzp
    maxPoint: Float32Array | undefined;
    // 822 obf: bootstrap.bvl.d._uyr
    private computedSize: number | undefined;

    // 822 obf: bootstrap.bvl.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 822 obf: bootstrap._qeg
                  method_619?: () => unknown;

                  // 822 obf: bootstrap._qei
                  method_620?: () => unknown;
                  // 822 obf: bootstrap._bzo
                  minPoint?: Float32Array;
                  // 822 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: bootstrap._gxl
                  field_709?: Rect;
                  // 822 obf: bootstrap._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: bootstrap._nng
                  field_678?: { method_130: () => number };
                  // 822 obf: bootstrap._uct
                  field_710?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_1(arg0, arg1);
    }

    // 822 obf: bootstrap.bvl.d._bg
    method_1(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 822 obf: bootstrap._qeg
                  method_619?: () => unknown;

                  // 822 obf: bootstrap._qei
                  method_620?: () => unknown;
                  // 822 obf: bootstrap._bzo
                  minPoint?: Float32Array;
                  // 822 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: bootstrap._gxl
                  field_709?: Rect;
                  // 822 obf: bootstrap._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: bootstrap._nng
                  field_678?: { method_130: () => number };
                  // 822 obf: bootstrap._uct
                  field_710?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 822 obf: bootstrap.bvl.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 822 obf: bootstrap._qeg
                              method_619?: () => unknown;

                              // 822 obf: bootstrap._qei
                              method_620?: () => unknown;
                              // 822 obf: bootstrap._bzo
                              minPoint?: Float32Array;
                              // 822 obf: bootstrap._bzp
                              maxPoint?: Float32Array;
                              // 822 obf: bootstrap._gxl
                              field_709?: Rect;
                              // 822 obf: bootstrap._jvb
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 822 obf: bootstrap._nng
                              field_678?: { method_130: () => number };
                              // 822 obf: bootstrap._uct
                              field_710?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 822 obf: bootstrap.bvl.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 822 obf: bootstrap._qeg
                              method_619?: () => unknown;

                              // 822 obf: bootstrap._qei
                              method_620?: () => unknown;
                              // 822 obf: bootstrap._bzo
                              minPoint?: Float32Array;
                              // 822 obf: bootstrap._bzp
                              maxPoint?: Float32Array;
                              // 822 obf: bootstrap._gxl
                              field_709?: Rect;
                              // 822 obf: bootstrap._jvb
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 822 obf: bootstrap._nng
                              field_678?: { method_130: () => number };
                              // 822 obf: bootstrap._uct
                              field_710?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 822 obf: bootstrap.bvl.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_1'
                    | 'method_622'
                    | 'serialize'
                    | 'method_117'
                    | 'method_33'
                    | 'method_623'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_624'
                    | 'method_625'
                    | 'method_619'
                    | 'method_620'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_481'
                    | 'method_626'
                    | 'method_627'
                    | 'method_628'
                    | 'method_629'
                    | 'method_630'
                    | 'method_631'
                    | 'method_632'
                    | 'method_633'
                    | 'method_634'
                    | 'method_635'
                    | 'method_636'
                    | 'method_637'
                    | 'method_638'
                    | 'method_236'
                    | 'method_639'
                >;

                // 822 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_619());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_620());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_709: unknown }).field_709 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_709: { method_619: () => number[] | undefined } }).field_709.method_619()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_709: { method_620: () => number[] | undefined } }).field_709.method_620()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_678: unknown }).field_678 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_678: { method_130: () => number } }).field_678.method_130();
        } else if ((arg0 as typeof arg0 & { field_710: unknown }).field_710 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_710: { method_640: () => number } }).field_710.method_640();
        } else {
            throw new Error('1576 ');
        }
    }

    // 822 obf: bootstrap.bvl.d._uyt
    method_622(): void {
        this.computedSize = undefined;
    }

    // 822 obf: bootstrap.bvl.d._bdd
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 822 obf: bootstrap.bvl.d._gay
    method_117(arg0: {
        // 822 obf: bootstrap._jad
        method_621: (arg0: number) => void;
    }): void {
        arg0.method_621(this.minPoint![0]);
        arg0.method_621(this.minPoint![1]);
        arg0.method_621(this.minPoint![2]);
        arg0.method_621(this.maxPoint![0]);
        arg0.method_621(this.maxPoint![1]);
        arg0.method_621(this.maxPoint![2]);
    }

    // 822 obf: bootstrap.bvl.d._bkr
    method_33(): void {
        this.minPoint![0] = +field_4600;
        this.minPoint![1] = +field_4600;
        this.minPoint![2] = +field_4600;
        this.maxPoint![0] = -field_4600;
        this.maxPoint![1] = -field_4600;
        this.maxPoint![2] = -field_4600;
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d._uyu
    method_623(arg0: {
        // 822 obf: bootstrap._qeg
        method_619: () => unknown;

        // 822 obf: bootstrap._qei
        method_620: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_619() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_620() as unknown[],
            this.maxPoint
        );
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d.scale
    scale(arg0: number): void {
        this.method_627(field_4588);
        (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4588,
                arg2: typeof field_4589
            ) => number[]) &
                typeof vec3.method_226
        )(this.minPoint, field_4588, field_4589);
        (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4588,
                arg2: typeof field_4590
            ) => number[]) &
                typeof vec3.method_226
        )(this.maxPoint, field_4588, field_4590);
        (vec3.scale as ((arg0: typeof field_4589, arg1: number) => number[]) & typeof vec3.scale)(field_4589, arg0);
        (vec3.scale as ((arg0: typeof field_4590, arg1: number) => number[]) & typeof vec3.scale)(field_4590, arg0);
        (
            vec3.add as ((arg0: typeof field_4588, arg1: typeof field_4589, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4588, field_4589, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4588, arg1: typeof field_4590, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4588, field_4590, this.maxPoint);
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4588) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4588
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4589) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4589
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4588[var2];
                const var5 = var3 * field_4589[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d._uyv
    method_624(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d._uyw
    method_625(arg0: Rect): void {
        const var1 = arg0.method_619();
        const var2 = arg0.method_620();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_622();
    }

    // 822 obf: bootstrap.bvl.d._qeg
    method_619(): Float32Array | undefined {
        return this.minPoint;
    }

    // 822 obf: bootstrap.bvl.d._qei
    method_620(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 822 obf: bootstrap.bvl.d._eku
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 822 obf: bootstrap.bvl.d._ekw
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 822 obf: bootstrap.bvl.d._bln
    method_481(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 822 obf: bootstrap.bvl.d._uyx
    method_626(): number | undefined {
        if (this.computedSize === undefined) {
            field_4588[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4588[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4588[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4588) => number | undefined) & typeof vec3.length)(field_4588);
        }
        return this.computedSize;
    }

    // 822 obf: bootstrap.bvl.d._qek
    method_627(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 822 obf: bootstrap.bvl.d._uyz
    method_628(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: bootstrap.bvl.d._ojl
    method_629(arg0: Rect): boolean {
        const var1 = arg0.method_619();
        const var2 = arg0.method_620();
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

    // 822 obf: bootstrap.bvl.d._uzb
    method_630(arg0: Rect): boolean {
        const var1 = arg0.method_619();
        const var2 = arg0.method_620();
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

    // 822 obf: bootstrap.bvl.d._drc
    method_631(arg0: unknown, arg1: unknown): boolean {
        this.method_627(field_4588);
        const var1 = field_4589;
        (vec3.method_226 as ((arg0_2: typeof field_4588, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_226)(
            field_4588,
            arg0,
            var1
        );
        const var2 = field_4590;
        (vec3.method_226 as ((arg0: typeof field_4588, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_226)(
            field_4588,
            arg1,
            var2
        );
        const var3 = field_4591;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4592;
        (vec3.method_226 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_226)(
            var1,
            var3,
            var4
        );
        const var5 = field_4593;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4594;
        (
            vec3.method_226 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_226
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

    // 822 obf: bootstrap.bvl.d._qeo
    method_632(arg0: number[], arg1: Float32Array): void {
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

    // 822 obf: bootstrap.bvl.d._uzc
    method_633(arg0: number[]): number {
        if (this.method_628(arg0)) {
            return 0;
        } else {
            this.method_632(arg0, field_4588);
            (
                vec3.method_226 as ((arg0_2: typeof arg0, arg1: typeof field_4588, arg2: typeof field_4589) => number[]) &
                    typeof vec3.method_226
            )(arg0, field_4588, field_4589);
            return (vec3.length as ((arg0: typeof field_4589) => number) & typeof vec3.length)(field_4589);
        }
    }

    // 822 obf: bootstrap.bvl.d._uze
    method_634(arg0: number[]): number {
        if (this.method_628(arg0)) {
            return 0;
        } else {
            this.method_632(arg0, field_4588);
            (
                vec3.method_226 as ((arg0_2: typeof arg0, arg1: typeof field_4588, arg2: typeof field_4589) => number[]) &
                    typeof vec3.method_226
            )(arg0, field_4588, field_4589);
            field_4589[1] = 0;
            return (vec3.length as ((arg0: typeof field_4589) => number) & typeof vec3.length)(field_4589);
        }
    }

    // 822 obf: bootstrap.bvl.d._uzf
    method_635(arg0: number[]): number {
        if (this.method_628(arg0)) {
            return 0;
        } else {
            this.method_632(arg0, field_4588);
            (
                vec3.method_226 as ((arg0_2: typeof arg0, arg1: typeof field_4588, arg2: typeof field_4589) => number[]) &
                    typeof vec3.method_226
            )(arg0, field_4588, field_4589);
            field_4589[1] = 0;
            return (vec3.method_231 as ((arg0: typeof field_4589, arg1: typeof field_4589) => number) & typeof vec3.method_231)(
                field_4589,
                field_4589
            );
        }
    }

    // 822 obf: bootstrap.bvl.d._uzh
    method_636(
        arg0: number[],
        arg1: number[]
    ): {
        // 822 obf: bootstrap.point
        point: Float32Array;
        // 822 obf: bootstrap._ht
        field_711: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4589;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4590;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_481();
        return method_4238(arg0, arg1, var1, var2, var3, field_4598);
    }

    // 822 obf: bootstrap.bvl.d._uzi
    method_637(
        arg0: number[],
        arg1: number[]
    ): {
        // 822 obf: bootstrap.point
        point: Float32Array;
        // 822 obf: bootstrap._ht
        field_711: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4589;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4590;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_481();
        return method_4238(arg0, arg1, var1, var2, var3, field_4599);
    }

    // 822 obf: bootstrap.bvl.d._uzj
    method_638(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_627(field_4588);
        field_4595[0] = var1[0];
        field_4595[1] = this.minPoint![1];
        field_4595[2] = var1[2];
        field_4595[3] = 1;
        field_4596[0] = var1[0];
        field_4596[1] = this.maxPoint![1];
        field_4596[2] = var1[2];
        field_4596[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_481() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_227(arg0, arg1, field_4597);
        mat4.method_238(field_4597, field_4595);
        mat4.method_238(field_4597, field_4596);
        if (field_4595[2] < -field_4595[3] || field_4596[2] < -field_4596[3]) {
            return false;
        }
        if (field_4595[2] / field_4595[3] > field_4596[2] / field_4596[3]) {
            const var4 = field_4595[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4595[3] + arg0[3] * var2 + arg0[15];
            field_4595[0] = Math.floor(((field_4595[0] / field_4595[3] + 1) / 2) * arg2);
            field_4595[1] = Math.floor(((field_4595[1] / field_4595[3] + 1) / 2) * arg3);
            field_4596[0] = Math.floor(((field_4596[0] / field_4596[3] + 1) / 2) * arg2);
            field_4596[1] = Math.floor(((field_4596[1] / field_4596[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4595[0];
        } else {
            const var6 = field_4596[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4596[3] + arg0[3] * var2 + arg0[15];
            field_4595[0] = Math.floor(((field_4595[0] / field_4595[3] + 1) / 2) * arg2);
            field_4595[1] = Math.floor(((field_4595[1] / field_4595[3] + 1) / 2) * arg3);
            field_4596[0] = Math.floor(((field_4596[0] / field_4596[3] + 1) / 2) * arg2);
            field_4596[1] = Math.floor(((field_4596[1] / field_4596[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4596[0];
        }
        const var8 = arg4.method_641();
        var8[0] = field_4595[0];
        var8[1] = field_4595[1];
        var8[2] = field_4595[2];
        const var9 = arg4.method_642();
        var9[0] = field_4596[0];
        var9[1] = field_4596[1];
        var9[2] = field_4596[2];
        arg4.method_643(var2);
        return true;
    }

    // 822 obf: bootstrap.bvl.d._eox
    method_236(): string {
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

    // 822 obf: bootstrap.bvl.d._th
    method_639(): void;
    method_639(this: AABB): void {
        field_4587.method_3(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bvl.n
const method_4237 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4588;
    (vec3.method_226 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_226)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4589;
    (vec3.method_226 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_226)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4590;
    (vec3.method_229 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_229)(var1, var2, var3);
    field_4595[0] = var3[0];
    field_4595[1] = var3[1];
    field_4595[2] = var3[2];
    field_4595[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4595;
};

// 822 obf: bootstrap.bvl.q
const method_4238 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 822 obf: bootstrap.point
        point: Float32Array;
        // 822 obf: bootstrap._ht
        field_711: number;
    }
) => {
    const var1 = method_4237(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4588;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_711 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 822 obf: bootstrap.bvl.a
field_4587 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 822 obf: bootstrap._qeg
                      method_619?: () => unknown;

                      // 822 obf: bootstrap._qei
                      method_620?: () => unknown;
                      // 822 obf: bootstrap._bzo
                      minPoint?: Float32Array;
                      // 822 obf: bootstrap._bzp
                      maxPoint?: Float32Array;
                      // 822 obf: bootstrap._gxl
                      field_709?: Rect;
                      // 822 obf: bootstrap._jvb
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 822 obf: bootstrap._nng
                      field_678?: { method_130: () => number };
                      // 822 obf: bootstrap._uct
                      field_710?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 822 obf: bootstrap._qeg
                      method_619?: () => unknown;

                      // 822 obf: bootstrap._qei
                      method_620?: () => unknown;
                      // 822 obf: bootstrap._bzo
                      minPoint?: Float32Array;
                      // 822 obf: bootstrap._bzp
                      maxPoint?: Float32Array;
                      // 822 obf: bootstrap._gxl
                      field_709?: Rect;
                      // 822 obf: bootstrap._jvb
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 822 obf: bootstrap._nng
                      field_678?: { method_130: () => number };
                      // 822 obf: bootstrap._uct
                      field_710?: Packet;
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
                  // 822 obf: bootstrap._qeg
                  method_619?: () => unknown;

                  // 822 obf: bootstrap._qei
                  method_620?: () => unknown;
                  // 822 obf: bootstrap._bzo
                  minPoint?: Float32Array;
                  // 822 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: bootstrap._gxl
                  field_709?: Rect;
                  // 822 obf: bootstrap._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: bootstrap._nng
                  field_678?: { method_130: () => number };
                  // 822 obf: bootstrap._uct
                  field_710?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_1,
    50
);

// 822 obf: bootstrap.bvl
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 822 obf: bootstrap._qeg
              method_619?: () => unknown;

              // 822 obf: bootstrap._qei
              method_620?: () => unknown;
              // 822 obf: bootstrap._bzo
              minPoint?: Float32Array;
              // 822 obf: bootstrap._bzp
              maxPoint?: Float32Array;
              // 822 obf: bootstrap._gxl
              field_709?: Rect;
              // 822 obf: bootstrap._jvb
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 822 obf: bootstrap._nng
              field_678?: { method_130: () => number };
              // 822 obf: bootstrap._uct
              field_710?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4587.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4587.get>) & typeof field_4587.get)(
        arg0,
        arg1
    );
};
