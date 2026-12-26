import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 855 obf: bootstrap.bpm.d
export type AABB = AABBDInstanceImpl;

// 855 obf: bootstrap.bpm.d

// 855 obf: bootstrap.bpm.a
let field_4852: FastPool<AABB>;

// 855 obf: bootstrap.bpm.i
const field_4853 = new Float32Array(3);
// 855 obf: bootstrap.bpm.t
const field_4854 = new Float32Array(3);
// 855 obf: bootstrap.bpm.r
const field_4855 = new Float32Array(3);
// 855 obf: bootstrap.bpm.o
const field_4856 = new Float32Array(3);
// 855 obf: bootstrap.bpm.m
const field_4857 = new Float32Array(3);
// 855 obf: bootstrap.bpm.j
const field_4858 = new Float32Array(3);
// 855 obf: bootstrap.bpm.g
const field_4859 = new Float32Array(3);
// 855 obf: bootstrap.bpm.h
const field_4860 = new Float32Array(4);
// 855 obf: bootstrap.bpm.s
const field_4861 = new Float32Array(4);
// 855 obf: bootstrap.bpm.b
const field_4862 = new Float32Array(16);
// 855 obf: bootstrap.bpm.e
const field_4863 = {
    // 855 obf: bootstrap.bpm.point
    point: new Float32Array(3),
    // 855 obf: bootstrap.bpm._ht
    field_1002: 0
};
// 855 obf: bootstrap.bpm.c
const field_4864 = {
    // 855 obf: bootstrap.bpm.point
    point: new Float32Array(3),
    // 855 obf: bootstrap.bpm._ht
    field_1002: 0
};
// 855 obf: bootstrap.bpm.k
const field_4865 = Math.pow(2, 32) - 1;
// 855 obf: bootstrap.bpm.d
class AABBDInstanceImpl {
    // 855 obf: bootstrap.bpm.d._byz
    minPoint: Float32Array | undefined;
    // 855 obf: bootstrap.bpm.d._bza
    maxPoint: Float32Array | undefined;
    // 855 obf: bootstrap.bpm.d._vkz
    private computedSize: number | undefined;

    // 855 obf: bootstrap.bpm.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 855 obf: bootstrap._qne
                  method_923?: () => unknown;

                  // 855 obf: bootstrap._qng
                  method_924?: () => unknown;
                  // 855 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 855 obf: bootstrap._bza
                  maxPoint?: Float32Array;
                  // 855 obf: bootstrap._gxv
                  field_1000?: Rect;
                  // 855 obf: bootstrap._jys
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: bootstrap._nsg
                  field_870?: { method_144: () => number };
                  // 855 obf: bootstrap._upv
                  field_1001?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_1(arg0, arg1);
    }

    // 855 obf: bootstrap.bpm.d._bg
    method_1(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 855 obf: bootstrap._qne
                  method_923?: () => unknown;

                  // 855 obf: bootstrap._qng
                  method_924?: () => unknown;
                  // 855 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 855 obf: bootstrap._bza
                  maxPoint?: Float32Array;
                  // 855 obf: bootstrap._gxv
                  field_1000?: Rect;
                  // 855 obf: bootstrap._jys
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: bootstrap._nsg
                  field_870?: { method_144: () => number };
                  // 855 obf: bootstrap._upv
                  field_1001?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 855 obf: bootstrap.bpm.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 855 obf: bootstrap._qne
                              method_923?: () => unknown;

                              // 855 obf: bootstrap._qng
                              method_924?: () => unknown;
                              // 855 obf: bootstrap._byz
                              minPoint?: Float32Array;
                              // 855 obf: bootstrap._bza
                              maxPoint?: Float32Array;
                              // 855 obf: bootstrap._gxv
                              field_1000?: Rect;
                              // 855 obf: bootstrap._jys
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 855 obf: bootstrap._nsg
                              field_870?: { method_144: () => number };
                              // 855 obf: bootstrap._upv
                              field_1001?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 855 obf: bootstrap.bpm.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 855 obf: bootstrap._qne
                              method_923?: () => unknown;

                              // 855 obf: bootstrap._qng
                              method_924?: () => unknown;
                              // 855 obf: bootstrap._byz
                              minPoint?: Float32Array;
                              // 855 obf: bootstrap._bza
                              maxPoint?: Float32Array;
                              // 855 obf: bootstrap._gxv
                              field_1000?: Rect;
                              // 855 obf: bootstrap._jys
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 855 obf: bootstrap._nsg
                              field_870?: { method_144: () => number };
                              // 855 obf: bootstrap._upv
                              field_1001?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 855 obf: bootstrap.bpm.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_1'
                    | 'method_925'
                    | 'serialize'
                    | 'method_201'
                    | 'method_380'
                    | 'method_926'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_927'
                    | 'method_928'
                    | 'method_923'
                    | 'method_924'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_449'
                    | 'method_929'
                    | 'method_930'
                    | 'method_931'
                    | 'method_932'
                    | 'method_933'
                    | 'method_934'
                    | 'method_935'
                    | 'method_936'
                    | 'method_937'
                    | 'method_938'
                    | 'method_939'
                    | 'method_940'
                    | 'method_941'
                    | 'method_321'
                    | 'method_942'
                >;

                // 855 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_923());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_924());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1000: unknown }).field_1000 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1000: { method_923: () => number[] | undefined } }).field_1000.method_923()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1000: { method_924: () => number[] | undefined } }).field_1000.method_924()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_870: unknown }).field_870 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_870: { method_144: () => number } }).field_870.method_144();
        } else if ((arg0 as typeof arg0 & { field_1001: unknown }).field_1001 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1001: { method_654: () => number } }).field_1001.method_654();
        } else {
            throw new Error('1646 ');
        }
    }

    // 855 obf: bootstrap.bpm.d._vla
    method_925(): void {
        this.computedSize = undefined;
    }

    // 855 obf: bootstrap.bpm.d._bcq
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 855 obf: bootstrap.bpm.d._fzm
    method_201(arg0: {
        // 855 obf: bootstrap._jdw
        method_641: (arg0: number) => void;
    }): void {
        arg0.method_641(this.minPoint![0]);
        arg0.method_641(this.minPoint![1]);
        arg0.method_641(this.minPoint![2]);
        arg0.method_641(this.maxPoint![0]);
        arg0.method_641(this.maxPoint![1]);
        arg0.method_641(this.maxPoint![2]);
    }

    // 855 obf: bootstrap.bpm.d._bel
    method_380(): void {
        this.minPoint![0] = +field_4865;
        this.minPoint![1] = +field_4865;
        this.minPoint![2] = +field_4865;
        this.maxPoint![0] = -field_4865;
        this.maxPoint![1] = -field_4865;
        this.maxPoint![2] = -field_4865;
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d._vlb
    method_926(arg0: {
        // 855 obf: bootstrap._qne
        method_923: () => unknown;

        // 855 obf: bootstrap._qng
        method_924: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_923() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_924() as unknown[],
            this.maxPoint
        );
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d.scale
    scale(arg0: number): void {
        this.method_930(field_4853);
        (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4853,
                arg2: typeof field_4854
            ) => number[]) &
                typeof vec3.method_325
        )(this.minPoint, field_4853, field_4854);
        (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4853,
                arg2: typeof field_4855
            ) => number[]) &
                typeof vec3.method_325
        )(this.maxPoint, field_4853, field_4855);
        (vec3.scale as ((arg0: typeof field_4854, arg1: number) => number[]) & typeof vec3.scale)(field_4854, arg0);
        (vec3.scale as ((arg0: typeof field_4855, arg1: number) => number[]) & typeof vec3.scale)(field_4855, arg0);
        (
            vec3.add as ((arg0: typeof field_4853, arg1: typeof field_4854, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4853, field_4854, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4853, arg1: typeof field_4855, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4853, field_4855, this.maxPoint);
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4853) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4853
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4854) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4854
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4853[var2];
                const var5 = var3 * field_4854[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d._vld
    method_927(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d._vlf
    method_928(arg0: Rect): void {
        const var1 = arg0.method_923();
        const var2 = arg0.method_924();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_925();
    }

    // 855 obf: bootstrap.bpm.d._qne
    method_923(): Float32Array | undefined {
        return this.minPoint;
    }

    // 855 obf: bootstrap.bpm.d._qng
    method_924(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 855 obf: bootstrap.bpm.d._ehq
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 855 obf: bootstrap.bpm.d._ehs
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 855 obf: bootstrap.bpm.d._blg
    method_449(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 855 obf: bootstrap.bpm.d._vlg
    method_929(): number | undefined {
        if (this.computedSize === undefined) {
            field_4853[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4853[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4853[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4853) => number | undefined) & typeof vec3.length)(field_4853);
        }
        return this.computedSize;
    }

    // 855 obf: bootstrap.bpm.d._qnh
    method_930(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 855 obf: bootstrap.bpm.d._vlh
    method_931(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: bootstrap.bpm.d._oqc
    method_932(arg0: Rect): boolean {
        const var1 = arg0.method_923();
        const var2 = arg0.method_924();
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

    // 855 obf: bootstrap.bpm.d._vlj
    method_933(arg0: Rect): boolean {
        const var1 = arg0.method_923();
        const var2 = arg0.method_924();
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

    // 855 obf: bootstrap.bpm.d._doe
    method_934(arg0: unknown, arg1: unknown): boolean {
        this.method_930(field_4853);
        const var1 = field_4854;
        (vec3.method_325 as ((arg0_2: typeof field_4853, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_325)(
            field_4853,
            arg0,
            var1
        );
        const var2 = field_4855;
        (vec3.method_325 as ((arg0: typeof field_4853, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_325)(
            field_4853,
            arg1,
            var2
        );
        const var3 = field_4856;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4857;
        (vec3.method_325 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_325)(
            var1,
            var3,
            var4
        );
        const var5 = field_4858;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4859;
        (
            vec3.method_325 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_325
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

    // 855 obf: bootstrap.bpm.d._qnk
    method_935(arg0: number[], arg1: Float32Array): void {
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

    // 855 obf: bootstrap.bpm.d._vlk
    method_936(arg0: number[]): number {
        if (this.method_931(arg0)) {
            return 0;
        } else {
            this.method_935(arg0, field_4853);
            (
                vec3.method_325 as ((arg0_2: typeof arg0, arg1: typeof field_4853, arg2: typeof field_4854) => number[]) &
                    typeof vec3.method_325
            )(arg0, field_4853, field_4854);
            return (vec3.length as ((arg0: typeof field_4854) => number) & typeof vec3.length)(field_4854);
        }
    }

    // 855 obf: bootstrap.bpm.d._vlm
    method_937(arg0: number[]): number {
        if (this.method_931(arg0)) {
            return 0;
        } else {
            this.method_935(arg0, field_4853);
            (
                vec3.method_325 as ((arg0_2: typeof arg0, arg1: typeof field_4853, arg2: typeof field_4854) => number[]) &
                    typeof vec3.method_325
            )(arg0, field_4853, field_4854);
            field_4854[1] = 0;
            return (vec3.length as ((arg0: typeof field_4854) => number) & typeof vec3.length)(field_4854);
        }
    }

    // 855 obf: bootstrap.bpm.d._vln
    method_938(arg0: number[]): number {
        if (this.method_931(arg0)) {
            return 0;
        } else {
            this.method_935(arg0, field_4853);
            (
                vec3.method_325 as ((arg0_2: typeof arg0, arg1: typeof field_4853, arg2: typeof field_4854) => number[]) &
                    typeof vec3.method_325
            )(arg0, field_4853, field_4854);
            field_4854[1] = 0;
            return (vec3.method_330 as ((arg0: typeof field_4854, arg1: typeof field_4854) => number) & typeof vec3.method_330)(
                field_4854,
                field_4854
            );
        }
    }

    // 855 obf: bootstrap.bpm.d._vlp
    method_939(
        arg0: number[],
        arg1: number[]
    ): {
        // 855 obf: bootstrap.point
        point: Float32Array;
        // 855 obf: bootstrap._ht
        field_1002: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4854;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4855;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_449();
        return method_4403(arg0, arg1, var1, var2, var3, field_4863);
    }

    // 855 obf: bootstrap.bpm.d._vlr
    method_940(
        arg0: number[],
        arg1: number[]
    ): {
        // 855 obf: bootstrap.point
        point: Float32Array;
        // 855 obf: bootstrap._ht
        field_1002: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4854;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4855;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_449();
        return method_4403(arg0, arg1, var1, var2, var3, field_4864);
    }

    // 855 obf: bootstrap.bpm.d._vls
    method_941(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_930(field_4853);
        field_4860[0] = var1[0];
        field_4860[1] = this.minPoint![1];
        field_4860[2] = var1[2];
        field_4860[3] = 1;
        field_4861[0] = var1[0];
        field_4861[1] = this.maxPoint![1];
        field_4861[2] = var1[2];
        field_4861[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_449() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_326(arg0, arg1, field_4862);
        mat4.method_336(field_4862, field_4860);
        mat4.method_336(field_4862, field_4861);
        if (field_4860[2] < -field_4860[3] || field_4861[2] < -field_4861[3]) {
            return false;
        }
        if (field_4860[2] / field_4860[3] > field_4861[2] / field_4861[3]) {
            const var4 = field_4860[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4860[3] + arg0[3] * var2 + arg0[15];
            field_4860[0] = Math.floor(((field_4860[0] / field_4860[3] + 1) / 2) * arg2);
            field_4860[1] = Math.floor(((field_4860[1] / field_4860[3] + 1) / 2) * arg3);
            field_4861[0] = Math.floor(((field_4861[0] / field_4861[3] + 1) / 2) * arg2);
            field_4861[1] = Math.floor(((field_4861[1] / field_4861[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4860[0];
        } else {
            const var6 = field_4861[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4861[3] + arg0[3] * var2 + arg0[15];
            field_4860[0] = Math.floor(((field_4860[0] / field_4860[3] + 1) / 2) * arg2);
            field_4860[1] = Math.floor(((field_4860[1] / field_4860[3] + 1) / 2) * arg3);
            field_4861[0] = Math.floor(((field_4861[0] / field_4861[3] + 1) / 2) * arg2);
            field_4861[1] = Math.floor(((field_4861[1] / field_4861[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4861[0];
        }
        const var8 = arg4.method_943();
        var8[0] = field_4860[0];
        var8[1] = field_4860[1];
        var8[2] = field_4860[2];
        const var9 = arg4.method_944();
        var9[0] = field_4861[0];
        var9[1] = field_4861[1];
        var9[2] = field_4861[2];
        arg4.method_945(var2);
        return true;
    }

    // 855 obf: bootstrap.bpm.d._elp
    method_321(): string {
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

    // 855 obf: bootstrap.bpm.d._ts
    method_942(): void;
    method_942(this: AABB): void {
        field_4852.method_3(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: bootstrap.bpm.n
const method_4402 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4853;
    (vec3.method_325 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_325)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4854;
    (vec3.method_325 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_325)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4855;
    (vec3.method_328 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_328)(var1, var2, var3);
    field_4860[0] = var3[0];
    field_4860[1] = var3[1];
    field_4860[2] = var3[2];
    field_4860[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4860;
};

// 855 obf: bootstrap.bpm.q
const method_4403 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 855 obf: bootstrap.point
        point: Float32Array;
        // 855 obf: bootstrap._ht
        field_1002: number;
    }
) => {
    const var1 = method_4402(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4853;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_1002 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 855 obf: bootstrap.bpm.a
field_4852 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 855 obf: bootstrap._qne
                      method_923?: () => unknown;

                      // 855 obf: bootstrap._qng
                      method_924?: () => unknown;
                      // 855 obf: bootstrap._byz
                      minPoint?: Float32Array;
                      // 855 obf: bootstrap._bza
                      maxPoint?: Float32Array;
                      // 855 obf: bootstrap._gxv
                      field_1000?: Rect;
                      // 855 obf: bootstrap._jys
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 855 obf: bootstrap._nsg
                      field_870?: { method_144: () => number };
                      // 855 obf: bootstrap._upv
                      field_1001?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 855 obf: bootstrap._qne
                      method_923?: () => unknown;

                      // 855 obf: bootstrap._qng
                      method_924?: () => unknown;
                      // 855 obf: bootstrap._byz
                      minPoint?: Float32Array;
                      // 855 obf: bootstrap._bza
                      maxPoint?: Float32Array;
                      // 855 obf: bootstrap._gxv
                      field_1000?: Rect;
                      // 855 obf: bootstrap._jys
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 855 obf: bootstrap._nsg
                      field_870?: { method_144: () => number };
                      // 855 obf: bootstrap._upv
                      field_1001?: Packet;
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
                  // 855 obf: bootstrap._qne
                  method_923?: () => unknown;

                  // 855 obf: bootstrap._qng
                  method_924?: () => unknown;
                  // 855 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 855 obf: bootstrap._bza
                  maxPoint?: Float32Array;
                  // 855 obf: bootstrap._gxv
                  field_1000?: Rect;
                  // 855 obf: bootstrap._jys
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: bootstrap._nsg
                  field_870?: { method_144: () => number };
                  // 855 obf: bootstrap._upv
                  field_1001?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_1,
    50
);

// 855 obf: bootstrap.bpm
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 855 obf: bootstrap._qne
              method_923?: () => unknown;

              // 855 obf: bootstrap._qng
              method_924?: () => unknown;
              // 855 obf: bootstrap._byz
              minPoint?: Float32Array;
              // 855 obf: bootstrap._bza
              maxPoint?: Float32Array;
              // 855 obf: bootstrap._gxv
              field_1000?: Rect;
              // 855 obf: bootstrap._jys
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 855 obf: bootstrap._nsg
              field_870?: { method_144: () => number };
              // 855 obf: bootstrap._upv
              field_1001?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4852.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4852.get>) & typeof field_4852.get)(
        arg0,
        arg1
    );
};
