import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 789 obf: bootstrap.dk.d
export type AABB = AABBDInstanceImpl;

// 789 obf: bootstrap.dk.d

// 789 obf: bootstrap.dk.a
let field_4573: FastPool<AABB>;

// 789 obf: bootstrap.dk.h
const field_4574 = new Float32Array(3);
// 789 obf: bootstrap.dk.s
const field_4575 = new Float32Array(3);
// 789 obf: bootstrap.dk.q
const field_4576 = new Float32Array(3);
// 789 obf: bootstrap.dk.n
const field_4577 = new Float32Array(3);
// 789 obf: bootstrap.dk.k
const field_4578 = new Float32Array(3);
// 789 obf: bootstrap.dk.i
const field_4579 = new Float32Array(3);
// 789 obf: bootstrap.dk.f
const field_4580 = new Float32Array(3);
// 789 obf: bootstrap.dk.g
const field_4581 = new Float32Array(4);
// 789 obf: bootstrap.dk.r
const field_4582 = new Float32Array(4);
// 789 obf: bootstrap.dk.b
const field_4583 = new Float32Array(16);
// 789 obf: bootstrap.dk.e
const field_4584 = {
    // 789 obf: bootstrap.dk.point
    point: new Float32Array(3),
    // 789 obf: bootstrap.dk._hr
    field_717: 0
};
// 789 obf: bootstrap.dk.c
const field_4585 = {
    // 789 obf: bootstrap.dk.point
    point: new Float32Array(3),
    // 789 obf: bootstrap.dk._hr
    field_717: 0
};
// 789 obf: bootstrap.dk.j
const field_4586 = Math.pow(2, 32) - 1;
// 789 obf: bootstrap.dk.d
class AABBDInstanceImpl {
    // 789 obf: bootstrap.dk.d._bzn
    minPoint: Float32Array | undefined;
    // 789 obf: bootstrap.dk.d._bzp
    maxPoint: Float32Array | undefined;
    // 789 obf: bootstrap.dk.d._uiz
    private computedSize: number | undefined;

    // 789 obf: bootstrap.dk.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 789 obf: bootstrap._pvf
                  method_521?: () => unknown;

                  // 789 obf: bootstrap._pvg
                  method_522?: () => unknown;
                  // 789 obf: bootstrap._bzn
                  minPoint?: Float32Array;
                  // 789 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 789 obf: bootstrap._gtg
                  field_714?: Rect;
                  // 789 obf: bootstrap._jqj
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: bootstrap._nfv
                  field_715?: { method_47: () => number };
                  // 789 obf: bootstrap._tnz
                  field_716?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_27(arg0, arg1);
    }

    // 789 obf: bootstrap.dk.d._bi
    method_27(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 789 obf: bootstrap._pvf
                  method_521?: () => unknown;

                  // 789 obf: bootstrap._pvg
                  method_522?: () => unknown;
                  // 789 obf: bootstrap._bzn
                  minPoint?: Float32Array;
                  // 789 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 789 obf: bootstrap._gtg
                  field_714?: Rect;
                  // 789 obf: bootstrap._jqj
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: bootstrap._nfv
                  field_715?: { method_47: () => number };
                  // 789 obf: bootstrap._tnz
                  field_716?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 789 obf: bootstrap.dk.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 789 obf: bootstrap._pvf
                              method_521?: () => unknown;

                              // 789 obf: bootstrap._pvg
                              method_522?: () => unknown;
                              // 789 obf: bootstrap._bzn
                              minPoint?: Float32Array;
                              // 789 obf: bootstrap._bzp
                              maxPoint?: Float32Array;
                              // 789 obf: bootstrap._gtg
                              field_714?: Rect;
                              // 789 obf: bootstrap._jqj
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 789 obf: bootstrap._nfv
                              field_715?: { method_47: () => number };
                              // 789 obf: bootstrap._tnz
                              field_716?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 789 obf: bootstrap.dk.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 789 obf: bootstrap._pvf
                              method_521?: () => unknown;

                              // 789 obf: bootstrap._pvg
                              method_522?: () => unknown;
                              // 789 obf: bootstrap._bzn
                              minPoint?: Float32Array;
                              // 789 obf: bootstrap._bzp
                              maxPoint?: Float32Array;
                              // 789 obf: bootstrap._gtg
                              field_714?: Rect;
                              // 789 obf: bootstrap._jqj
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 789 obf: bootstrap._nfv
                              field_715?: { method_47: () => number };
                              // 789 obf: bootstrap._tnz
                              field_716?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 789 obf: bootstrap.dk.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_27'
                    | 'method_523'
                    | 'serialize'
                    | 'method_209'
                    | 'method_444'
                    | 'method_524'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_525'
                    | 'method_526'
                    | 'method_521'
                    | 'method_522'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_527'
                    | 'method_528'
                    | 'method_529'
                    | 'method_530'
                    | 'method_531'
                    | 'method_532'
                    | 'method_533'
                    | 'method_534'
                    | 'method_535'
                    | 'method_536'
                    | 'method_537'
                    | 'method_538'
                    | 'method_539'
                    | 'method_540'
                    | 'method_380'
                    | 'method_541'
                >;

                // 789 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_521());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_522());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_714: unknown }).field_714 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_714: { method_521: () => number[] | undefined } }).field_714.method_521()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_714: { method_522: () => number[] | undefined } }).field_714.method_522()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_715: unknown }).field_715 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_715: { method_47: () => number } }).field_715.method_47();
        } else if ((arg0 as typeof arg0 & { field_716: unknown }).field_716 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_716: { method_298: () => number } }).field_716.method_298();
        } else {
            throw new Error('1259 ');
        }
    }

    // 789 obf: bootstrap.dk.d._uja
    method_523(): void {
        this.computedSize = undefined;
    }

    // 789 obf: bootstrap.dk.d._bch
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 789 obf: bootstrap.dk.d._fyf
    method_209(arg0: {
        // 789 obf: bootstrap._ivb
        method_285: (arg0: number) => void;
    }): void {
        arg0.method_285(this.minPoint![0]);
        arg0.method_285(this.minPoint![1]);
        arg0.method_285(this.minPoint![2]);
        arg0.method_285(this.maxPoint![0]);
        arg0.method_285(this.maxPoint![1]);
        arg0.method_285(this.maxPoint![2]);
    }

    // 789 obf: bootstrap.dk.d._bkh
    method_444(): void {
        this.minPoint![0] = +field_4586;
        this.minPoint![1] = +field_4586;
        this.minPoint![2] = +field_4586;
        this.maxPoint![0] = -field_4586;
        this.maxPoint![1] = -field_4586;
        this.maxPoint![2] = -field_4586;
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d._ujc
    method_524(arg0: {
        // 789 obf: bootstrap._pvf
        method_521: () => unknown;

        // 789 obf: bootstrap._pvg
        method_522: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_521() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_522() as unknown[],
            this.maxPoint
        );
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d.scale
    scale(arg0: number): void {
        this.method_529(field_4574);
        (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4574,
                arg2: typeof field_4575
            ) => number[]) &
                typeof vec3.method_370
        )(this.minPoint, field_4574, field_4575);
        (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4574,
                arg2: typeof field_4576
            ) => number[]) &
                typeof vec3.method_370
        )(this.maxPoint, field_4574, field_4576);
        (vec3.scale as ((arg0: typeof field_4575, arg1: number) => number[]) & typeof vec3.scale)(field_4575, arg0);
        (vec3.scale as ((arg0: typeof field_4576, arg1: number) => number[]) & typeof vec3.scale)(field_4576, arg0);
        (
            vec3.add as ((arg0: typeof field_4574, arg1: typeof field_4575, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4574, field_4575, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4574, arg1: typeof field_4576, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4574, field_4576, this.maxPoint);
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4574) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4574
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4575) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4575
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4574[var2];
                const var5 = var3 * field_4575[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d._uje
    method_525(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d._ujg
    method_526(arg0: Rect): void {
        const var1 = arg0.method_521();
        const var2 = arg0.method_522();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_523();
    }

    // 789 obf: bootstrap.dk.d._pvf
    method_521(): Float32Array | undefined {
        return this.minPoint;
    }

    // 789 obf: bootstrap.dk.d._pvg
    method_522(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 789 obf: bootstrap.dk.d._eif
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 789 obf: bootstrap.dk.d._eih
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 789 obf: bootstrap.dk.d._blb
    method_527(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 789 obf: bootstrap.dk.d._ujh
    method_528(): number | undefined {
        if (this.computedSize === undefined) {
            field_4574[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4574[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4574[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4574) => number | undefined) & typeof vec3.length)(field_4574);
        }
        return this.computedSize;
    }

    // 789 obf: bootstrap.dk.d._pvh
    method_529(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 789 obf: bootstrap.dk.d._uji
    method_530(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: bootstrap.dk.d._obs
    method_531(arg0: Rect): boolean {
        const var1 = arg0.method_521();
        const var2 = arg0.method_522();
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

    // 789 obf: bootstrap.dk.d._ujj
    method_532(arg0: Rect): boolean {
        const var1 = arg0.method_521();
        const var2 = arg0.method_522();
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

    // 789 obf: bootstrap.dk.d._dpn
    method_533(arg0: unknown, arg1: unknown): boolean {
        this.method_529(field_4574);
        const var1 = field_4575;
        (vec3.method_370 as ((arg0_2: typeof field_4574, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_370)(
            field_4574,
            arg0,
            var1
        );
        const var2 = field_4576;
        (vec3.method_370 as ((arg0: typeof field_4574, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_370)(
            field_4574,
            arg1,
            var2
        );
        const var3 = field_4577;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4578;
        (vec3.method_370 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_370)(
            var1,
            var3,
            var4
        );
        const var5 = field_4579;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4580;
        (
            vec3.method_370 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_370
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

    // 789 obf: bootstrap.dk.d._pvl
    method_534(arg0: number[], arg1: Float32Array): void {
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

    // 789 obf: bootstrap.dk.d._ujl
    method_535(arg0: number[]): number {
        if (this.method_530(arg0)) {
            return 0;
        } else {
            this.method_534(arg0, field_4574);
            (
                vec3.method_370 as ((arg0_2: typeof arg0, arg1: typeof field_4574, arg2: typeof field_4575) => number[]) &
                    typeof vec3.method_370
            )(arg0, field_4574, field_4575);
            return (vec3.length as ((arg0: typeof field_4575) => number) & typeof vec3.length)(field_4575);
        }
    }

    // 789 obf: bootstrap.dk.d._ujn
    method_536(arg0: number[]): number {
        if (this.method_530(arg0)) {
            return 0;
        } else {
            this.method_534(arg0, field_4574);
            (
                vec3.method_370 as ((arg0_2: typeof arg0, arg1: typeof field_4574, arg2: typeof field_4575) => number[]) &
                    typeof vec3.method_370
            )(arg0, field_4574, field_4575);
            field_4575[1] = 0;
            return (vec3.length as ((arg0: typeof field_4575) => number) & typeof vec3.length)(field_4575);
        }
    }

    // 789 obf: bootstrap.dk.d._ujo
    method_537(arg0: number[]): number {
        if (this.method_530(arg0)) {
            return 0;
        } else {
            this.method_534(arg0, field_4574);
            (
                vec3.method_370 as ((arg0_2: typeof arg0, arg1: typeof field_4574, arg2: typeof field_4575) => number[]) &
                    typeof vec3.method_370
            )(arg0, field_4574, field_4575);
            field_4575[1] = 0;
            return (vec3.method_375 as ((arg0: typeof field_4575, arg1: typeof field_4575) => number) & typeof vec3.method_375)(
                field_4575,
                field_4575
            );
        }
    }

    // 789 obf: bootstrap.dk.d._ujq
    method_538(
        arg0: number[],
        arg1: number[]
    ): {
        // 789 obf: bootstrap.point
        point: Float32Array;
        // 789 obf: bootstrap._hr
        field_717: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4575;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4576;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_527();
        return method_4156(arg0, arg1, var1, var2, var3, field_4584);
    }

    // 789 obf: bootstrap.dk.d._ujr
    method_539(
        arg0: number[],
        arg1: number[]
    ): {
        // 789 obf: bootstrap.point
        point: Float32Array;
        // 789 obf: bootstrap._hr
        field_717: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4575;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4576;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_527();
        return method_4156(arg0, arg1, var1, var2, var3, field_4585);
    }

    // 789 obf: bootstrap.dk.d._ujs
    method_540(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_529(field_4574);
        field_4581[0] = var1[0];
        field_4581[1] = this.minPoint![1];
        field_4581[2] = var1[2];
        field_4581[3] = 1;
        field_4582[0] = var1[0];
        field_4582[1] = this.maxPoint![1];
        field_4582[2] = var1[2];
        field_4582[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_527() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_371(arg0, arg1, field_4583);
        mat4.method_382(field_4583, field_4581);
        mat4.method_382(field_4583, field_4582);
        if (field_4581[2] < -field_4581[3] || field_4582[2] < -field_4582[3]) {
            return false;
        }
        if (field_4581[2] / field_4581[3] > field_4582[2] / field_4582[3]) {
            const var4 = field_4581[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4581[3] + arg0[3] * var2 + arg0[15];
            field_4581[0] = Math.floor(((field_4581[0] / field_4581[3] + 1) / 2) * arg2);
            field_4581[1] = Math.floor(((field_4581[1] / field_4581[3] + 1) / 2) * arg3);
            field_4582[0] = Math.floor(((field_4582[0] / field_4582[3] + 1) / 2) * arg2);
            field_4582[1] = Math.floor(((field_4582[1] / field_4582[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4581[0];
        } else {
            const var6 = field_4582[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4582[3] + arg0[3] * var2 + arg0[15];
            field_4581[0] = Math.floor(((field_4581[0] / field_4581[3] + 1) / 2) * arg2);
            field_4581[1] = Math.floor(((field_4581[1] / field_4581[3] + 1) / 2) * arg3);
            field_4582[0] = Math.floor(((field_4582[0] / field_4582[3] + 1) / 2) * arg2);
            field_4582[1] = Math.floor(((field_4582[1] / field_4582[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4582[0];
        }
        const var8 = arg4.method_542();
        var8[0] = field_4581[0];
        var8[1] = field_4581[1];
        var8[2] = field_4581[2];
        const var9 = arg4.method_543();
        var9[0] = field_4582[0];
        var9[1] = field_4582[1];
        var9[2] = field_4582[2];
        arg4.method_544(var2);
        return true;
    }

    // 789 obf: bootstrap.dk.d._emc
    method_380(): string {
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

    // 789 obf: bootstrap.dk.d._sz
    method_541(): void;
    method_541(this: AABB): void {
        field_4573.method_29(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.dk.m
const method_4155 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4574;
    (vec3.method_370 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_370)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4575;
    (vec3.method_370 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_370)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4576;
    (vec3.method_373 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_373)(var1, var2, var3);
    field_4581[0] = var3[0];
    field_4581[1] = var3[1];
    field_4581[2] = var3[2];
    field_4581[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4581;
};

// 789 obf: bootstrap.dk.o
const method_4156 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 789 obf: bootstrap.point
        point: Float32Array;
        // 789 obf: bootstrap._hr
        field_717: number;
    }
) => {
    const var1 = method_4155(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4574;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_717 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 789 obf: bootstrap.dk.a
field_4573 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 789 obf: bootstrap._pvf
                      method_521?: () => unknown;

                      // 789 obf: bootstrap._pvg
                      method_522?: () => unknown;
                      // 789 obf: bootstrap._bzn
                      minPoint?: Float32Array;
                      // 789 obf: bootstrap._bzp
                      maxPoint?: Float32Array;
                      // 789 obf: bootstrap._gtg
                      field_714?: Rect;
                      // 789 obf: bootstrap._jqj
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 789 obf: bootstrap._nfv
                      field_715?: { method_47: () => number };
                      // 789 obf: bootstrap._tnz
                      field_716?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 789 obf: bootstrap._pvf
                      method_521?: () => unknown;

                      // 789 obf: bootstrap._pvg
                      method_522?: () => unknown;
                      // 789 obf: bootstrap._bzn
                      minPoint?: Float32Array;
                      // 789 obf: bootstrap._bzp
                      maxPoint?: Float32Array;
                      // 789 obf: bootstrap._gtg
                      field_714?: Rect;
                      // 789 obf: bootstrap._jqj
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 789 obf: bootstrap._nfv
                      field_715?: { method_47: () => number };
                      // 789 obf: bootstrap._tnz
                      field_716?: Packet;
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
                  // 789 obf: bootstrap._pvf
                  method_521?: () => unknown;

                  // 789 obf: bootstrap._pvg
                  method_522?: () => unknown;
                  // 789 obf: bootstrap._bzn
                  minPoint?: Float32Array;
                  // 789 obf: bootstrap._bzp
                  maxPoint?: Float32Array;
                  // 789 obf: bootstrap._gtg
                  field_714?: Rect;
                  // 789 obf: bootstrap._jqj
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: bootstrap._nfv
                  field_715?: { method_47: () => number };
                  // 789 obf: bootstrap._tnz
                  field_716?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_27,
    50
);

// 789 obf: bootstrap.dk
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 789 obf: bootstrap._pvf
              method_521?: () => unknown;

              // 789 obf: bootstrap._pvg
              method_522?: () => unknown;
              // 789 obf: bootstrap._bzn
              minPoint?: Float32Array;
              // 789 obf: bootstrap._bzp
              maxPoint?: Float32Array;
              // 789 obf: bootstrap._gtg
              field_714?: Rect;
              // 789 obf: bootstrap._jqj
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 789 obf: bootstrap._nfv
              field_715?: { method_47: () => number };
              // 789 obf: bootstrap._tnz
              field_716?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4573.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4573.get>) & typeof field_4573.get)(
        arg0,
        arg1
    );
};
