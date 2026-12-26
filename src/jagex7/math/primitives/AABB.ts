import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 831 obf: bootstrap.cbd.d
export type AABB = AABBDInstanceImpl;

// 831 obf: bootstrap.cbd.d

// 831 obf: bootstrap.cbd.a
let field_4986: FastPool<AABB>;

// 831 obf: bootstrap.cbd.i
const field_4987 = new Float32Array(3);
// 831 obf: bootstrap.cbd.t
const field_4988 = new Float32Array(3);
// 831 obf: bootstrap.cbd.r
const field_4989 = new Float32Array(3);
// 831 obf: bootstrap.cbd.o
const field_4990 = new Float32Array(3);
// 831 obf: bootstrap.cbd.m
const field_4991 = new Float32Array(3);
// 831 obf: bootstrap.cbd.j
const field_4992 = new Float32Array(3);
// 831 obf: bootstrap.cbd.g
const field_4993 = new Float32Array(3);
// 831 obf: bootstrap.cbd.h
const field_4994 = new Float32Array(4);
// 831 obf: bootstrap.cbd.s
const field_4995 = new Float32Array(4);
// 831 obf: bootstrap.cbd.b
const field_4996 = new Float32Array(16);
// 831 obf: bootstrap.cbd.e
const field_4997 = {
    // 831 obf: bootstrap.cbd.point
    point: new Float32Array(3),
    // 831 obf: bootstrap.cbd._hu
    field_1499: 0
};
// 831 obf: bootstrap.cbd.c
const field_4998 = {
    // 831 obf: bootstrap.cbd.point
    point: new Float32Array(3),
    // 831 obf: bootstrap.cbd._hu
    field_1499: 0
};
// 831 obf: bootstrap.cbd.k
const field_4999 = Math.pow(2, 32) - 1;
// 831 obf: bootstrap.cbd.d
class AABBDInstanceImpl {
    // 831 obf: bootstrap.cbd.d._caf
    minPoint: Float32Array | undefined;
    // 831 obf: bootstrap.cbd.d._cag
    maxPoint: Float32Array | undefined;
    // 831 obf: bootstrap.cbd.d._vix
    private computedSize: number | undefined;

    // 831 obf: bootstrap.cbd.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 831 obf: bootstrap._qlp
                  method_989?: () => unknown;

                  // 831 obf: bootstrap._qlq
                  method_990?: () => unknown;
                  // 831 obf: bootstrap._caf
                  minPoint?: Float32Array;
                  // 831 obf: bootstrap._cag
                  maxPoint?: Float32Array;
                  // 831 obf: bootstrap._gzk
                  field_1497?: Rect;
                  // 831 obf: bootstrap._kat
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 831 obf: bootstrap._nti
                  field_1331?: { method_182: () => number };
                  // 831 obf: bootstrap._umz
                  field_1498?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_21(arg0, arg1);
    }

    // 831 obf: bootstrap.cbd.d._bg
    method_21(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 831 obf: bootstrap._qlp
                  method_989?: () => unknown;

                  // 831 obf: bootstrap._qlq
                  method_990?: () => unknown;
                  // 831 obf: bootstrap._caf
                  minPoint?: Float32Array;
                  // 831 obf: bootstrap._cag
                  maxPoint?: Float32Array;
                  // 831 obf: bootstrap._gzk
                  field_1497?: Rect;
                  // 831 obf: bootstrap._kat
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 831 obf: bootstrap._nti
                  field_1331?: { method_182: () => number };
                  // 831 obf: bootstrap._umz
                  field_1498?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 831 obf: bootstrap.cbd.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 831 obf: bootstrap._qlp
                              method_989?: () => unknown;

                              // 831 obf: bootstrap._qlq
                              method_990?: () => unknown;
                              // 831 obf: bootstrap._caf
                              minPoint?: Float32Array;
                              // 831 obf: bootstrap._cag
                              maxPoint?: Float32Array;
                              // 831 obf: bootstrap._gzk
                              field_1497?: Rect;
                              // 831 obf: bootstrap._kat
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 831 obf: bootstrap._nti
                              field_1331?: { method_182: () => number };
                              // 831 obf: bootstrap._umz
                              field_1498?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 831 obf: bootstrap.cbd.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 831 obf: bootstrap._qlp
                              method_989?: () => unknown;

                              // 831 obf: bootstrap._qlq
                              method_990?: () => unknown;
                              // 831 obf: bootstrap._caf
                              minPoint?: Float32Array;
                              // 831 obf: bootstrap._cag
                              maxPoint?: Float32Array;
                              // 831 obf: bootstrap._gzk
                              field_1497?: Rect;
                              // 831 obf: bootstrap._kat
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 831 obf: bootstrap._nti
                              field_1331?: { method_182: () => number };
                              // 831 obf: bootstrap._umz
                              field_1498?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 831 obf: bootstrap.cbd.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_21'
                    | 'method_991'
                    | 'serialize'
                    | 'method_780'
                    | 'method_154'
                    | 'method_992'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_993'
                    | 'method_994'
                    | 'method_989'
                    | 'method_990'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_155'
                    | 'method_995'
                    | 'method_996'
                    | 'method_997'
                    | 'method_998'
                    | 'method_999'
                    | 'intersectLine'
                    | 'method_1000'
                    | 'method_1001'
                    | 'method_1002'
                    | 'method_1003'
                    | 'method_1004'
                    | 'method_1005'
                    | 'method_1006'
                    | 'method_170'
                    | 'method_1007'
                >;

                // 831 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_989());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_990());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1497: unknown }).field_1497 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1497: { method_989: () => number[] | undefined } }).field_1497.method_989()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1497: { method_990: () => number[] | undefined } }).field_1497.method_990()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1331: unknown }).field_1331 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1331: { method_182: () => number } }).field_1331.method_182();
        } else if ((arg0 as typeof arg0 & { field_1498: unknown }).field_1498 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1498: { method_234: () => number } }).field_1498.method_234();
        } else {
            throw new Error('838 ');
        }
    }

    // 831 obf: bootstrap.cbd.d._viy
    method_991(): void {
        this.computedSize = undefined;
    }

    // 831 obf: bootstrap.cbd.d._bdo
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 831 obf: bootstrap.cbd.d._gbx
    method_780(arg0: {
        // 831 obf: bootstrap._jge
        method_219: (arg0: number) => void;
    }): void {
        arg0.method_219(this.minPoint![0]);
        arg0.method_219(this.minPoint![1]);
        arg0.method_219(this.minPoint![2]);
        arg0.method_219(this.maxPoint![0]);
        arg0.method_219(this.maxPoint![1]);
        arg0.method_219(this.maxPoint![2]);
    }

    // 831 obf: bootstrap.cbd.d._bfn
    method_154(): void {
        this.minPoint![0] = +field_4999;
        this.minPoint![1] = +field_4999;
        this.minPoint![2] = +field_4999;
        this.maxPoint![0] = -field_4999;
        this.maxPoint![1] = -field_4999;
        this.maxPoint![2] = -field_4999;
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d._vja
    method_992(arg0: {
        // 831 obf: bootstrap._qlp
        method_989: () => unknown;

        // 831 obf: bootstrap._qlq
        method_990: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_989() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_990() as unknown[],
            this.maxPoint
        );
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d.scale
    scale(arg0: number): void {
        this.method_996(field_4987);
        (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4987,
                arg2: typeof field_4988
            ) => number[]) &
                typeof vec3.method_184
        )(this.minPoint, field_4987, field_4988);
        (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4987,
                arg2: typeof field_4989
            ) => number[]) &
                typeof vec3.method_184
        )(this.maxPoint, field_4987, field_4989);
        (vec3.scale as ((arg0: typeof field_4988, arg1: number) => number[]) & typeof vec3.scale)(field_4988, arg0);
        (vec3.scale as ((arg0: typeof field_4989, arg1: number) => number[]) & typeof vec3.scale)(field_4989, arg0);
        (
            vec3.add as ((arg0: typeof field_4987, arg1: typeof field_4988, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4987, field_4988, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4987, arg1: typeof field_4989, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4987, field_4989, this.maxPoint);
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4987) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4987
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4988) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4988
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4987[var2];
                const var5 = var3 * field_4988[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d._vjc
    method_993(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d._vje
    method_994(arg0: Rect): void {
        const var1 = arg0.method_989();
        const var2 = arg0.method_990();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_991();
    }

    // 831 obf: bootstrap.cbd.d._qlp
    method_989(): Float32Array | undefined {
        return this.minPoint;
    }

    // 831 obf: bootstrap.cbd.d._qlq
    method_990(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 831 obf: bootstrap.cbd.d._eld
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 831 obf: bootstrap.cbd.d._ele
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 831 obf: bootstrap.cbd.d._bmi
    method_155(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 831 obf: bootstrap.cbd.d._vjf
    method_995(): number | undefined {
        if (this.computedSize === undefined) {
            field_4987[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4987[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4987[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4987) => number | undefined) & typeof vec3.length)(field_4987);
        }
        return this.computedSize;
    }

    // 831 obf: bootstrap.cbd.d._qls
    method_996(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 831 obf: bootstrap.cbd.d._vjh
    method_997(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 831 obf: bootstrap.cbd.d._opz
    method_998(arg0: Rect): boolean {
        const var1 = arg0.method_989();
        const var2 = arg0.method_990();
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

    // 831 obf: bootstrap.cbd.d._vji
    method_999(arg0: Rect): boolean {
        const var1 = arg0.method_989();
        const var2 = arg0.method_990();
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

    // 831 obf: bootstrap.cbd.d._drd
    intersectLine(arg0: unknown, arg1: unknown): boolean {
        this.method_996(field_4987);
        const var1 = field_4988;
        (vec3.method_184 as ((arg0_2: typeof field_4987, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_184)(
            field_4987,
            arg0,
            var1
        );
        const var2 = field_4989;
        (vec3.method_184 as ((arg0: typeof field_4987, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_184)(
            field_4987,
            arg1,
            var2
        );
        const var3 = field_4990;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4991;
        (vec3.method_184 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_184)(
            var1,
            var3,
            var4
        );
        const var5 = field_4992;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4993;
        (
            vec3.method_184 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_184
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

    // 831 obf: bootstrap.cbd.d._qlx
    method_1000(arg0: number[], arg1: Float32Array): void {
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

    // 831 obf: bootstrap.cbd.d._vjj
    method_1001(arg0: number[]): number {
        if (this.method_997(arg0)) {
            return 0;
        } else {
            this.method_1000(arg0, field_4987);
            (
                vec3.method_184 as ((arg0_2: typeof arg0, arg1: typeof field_4987, arg2: typeof field_4988) => number[]) &
                    typeof vec3.method_184
            )(arg0, field_4987, field_4988);
            return (vec3.length as ((arg0: typeof field_4988) => number) & typeof vec3.length)(field_4988);
        }
    }

    // 831 obf: bootstrap.cbd.d._vjk
    method_1002(arg0: number[]): number {
        if (this.method_997(arg0)) {
            return 0;
        } else {
            this.method_1000(arg0, field_4987);
            (
                vec3.method_184 as ((arg0_2: typeof arg0, arg1: typeof field_4987, arg2: typeof field_4988) => number[]) &
                    typeof vec3.method_184
            )(arg0, field_4987, field_4988);
            field_4988[1] = 0;
            return (vec3.length as ((arg0: typeof field_4988) => number) & typeof vec3.length)(field_4988);
        }
    }

    // 831 obf: bootstrap.cbd.d._vjm
    method_1003(arg0: number[]): number {
        if (this.method_997(arg0)) {
            return 0;
        } else {
            this.method_1000(arg0, field_4987);
            (
                vec3.method_184 as ((arg0_2: typeof arg0, arg1: typeof field_4987, arg2: typeof field_4988) => number[]) &
                    typeof vec3.method_184
            )(arg0, field_4987, field_4988);
            field_4988[1] = 0;
            return (vec3.method_189 as ((arg0: typeof field_4988, arg1: typeof field_4988) => number) & typeof vec3.method_189)(
                field_4988,
                field_4988
            );
        }
    }

    // 831 obf: bootstrap.cbd.d._vjn
    method_1004(
        arg0: number[],
        arg1: number[]
    ): {
        // 831 obf: bootstrap.point
        point: Float32Array;
        // 831 obf: bootstrap._hu
        field_1499: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4988;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4989;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_155();
        return method_4413(arg0, arg1, var1, var2, var3, field_4997);
    }

    // 831 obf: bootstrap.cbd.d._vjo
    method_1005(
        arg0: number[],
        arg1: number[]
    ): {
        // 831 obf: bootstrap.point
        point: Float32Array;
        // 831 obf: bootstrap._hu
        field_1499: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4988;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4989;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_155();
        return method_4413(arg0, arg1, var1, var2, var3, field_4998);
    }

    // 831 obf: bootstrap.cbd.d._vjp
    method_1006(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_996(field_4987);
        field_4994[0] = var1[0];
        field_4994[1] = this.minPoint![1];
        field_4994[2] = var1[2];
        field_4994[3] = 1;
        field_4995[0] = var1[0];
        field_4995[1] = this.maxPoint![1];
        field_4995[2] = var1[2];
        field_4995[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_155() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_185(arg0, arg1, field_4996);
        mat4.method_195(field_4996, field_4994);
        mat4.method_195(field_4996, field_4995);
        if (field_4994[2] < -field_4994[3] || field_4995[2] < -field_4995[3]) {
            return false;
        }
        if (field_4994[2] / field_4994[3] > field_4995[2] / field_4995[3]) {
            const var4 = field_4994[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4994[3] + arg0[3] * var2 + arg0[15];
            field_4994[0] = Math.floor(((field_4994[0] / field_4994[3] + 1) / 2) * arg2);
            field_4994[1] = Math.floor(((field_4994[1] / field_4994[3] + 1) / 2) * arg3);
            field_4995[0] = Math.floor(((field_4995[0] / field_4995[3] + 1) / 2) * arg2);
            field_4995[1] = Math.floor(((field_4995[1] / field_4995[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4994[0];
        } else {
            const var6 = field_4995[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4995[3] + arg0[3] * var2 + arg0[15];
            field_4994[0] = Math.floor(((field_4994[0] / field_4994[3] + 1) / 2) * arg2);
            field_4994[1] = Math.floor(((field_4994[1] / field_4994[3] + 1) / 2) * arg3);
            field_4995[0] = Math.floor(((field_4995[0] / field_4995[3] + 1) / 2) * arg2);
            field_4995[1] = Math.floor(((field_4995[1] / field_4995[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4995[0];
        }
        const var8 = arg4.method_1008();
        var8[0] = field_4994[0];
        var8[1] = field_4994[1];
        var8[2] = field_4994[2];
        const var9 = arg4.method_1009();
        var9[0] = field_4995[0];
        var9[1] = field_4995[1];
        var9[2] = field_4995[2];
        arg4.method_1010(var2);
        return true;
    }

    // 831 obf: bootstrap.cbd.d._epg
    method_170(): string {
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

    // 831 obf: bootstrap.cbd.d._ud
    method_1007(): void;
    method_1007(this: AABB): void {
        field_4986.method_23(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.cbd.n
const method_4412 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4987;
    (vec3.method_184 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_184)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4988;
    (vec3.method_184 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_184)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4989;
    (vec3.method_187 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_187)(var1, var2, var3);
    field_4994[0] = var3[0];
    field_4994[1] = var3[1];
    field_4994[2] = var3[2];
    field_4994[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4994;
};

// 831 obf: bootstrap.cbd.q
const method_4413 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 831 obf: bootstrap.point
        point: Float32Array;
        // 831 obf: bootstrap._hu
        field_1499: number;
    }
) => {
    const var1 = method_4412(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4987;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_1499 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 831 obf: bootstrap.cbd.a
field_4986 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 831 obf: bootstrap._qlp
                      method_989?: () => unknown;

                      // 831 obf: bootstrap._qlq
                      method_990?: () => unknown;
                      // 831 obf: bootstrap._caf
                      minPoint?: Float32Array;
                      // 831 obf: bootstrap._cag
                      maxPoint?: Float32Array;
                      // 831 obf: bootstrap._gzk
                      field_1497?: Rect;
                      // 831 obf: bootstrap._kat
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 831 obf: bootstrap._nti
                      field_1331?: { method_182: () => number };
                      // 831 obf: bootstrap._umz
                      field_1498?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 831 obf: bootstrap._qlp
                      method_989?: () => unknown;

                      // 831 obf: bootstrap._qlq
                      method_990?: () => unknown;
                      // 831 obf: bootstrap._caf
                      minPoint?: Float32Array;
                      // 831 obf: bootstrap._cag
                      maxPoint?: Float32Array;
                      // 831 obf: bootstrap._gzk
                      field_1497?: Rect;
                      // 831 obf: bootstrap._kat
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 831 obf: bootstrap._nti
                      field_1331?: { method_182: () => number };
                      // 831 obf: bootstrap._umz
                      field_1498?: Packet;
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
                  // 831 obf: bootstrap._qlp
                  method_989?: () => unknown;

                  // 831 obf: bootstrap._qlq
                  method_990?: () => unknown;
                  // 831 obf: bootstrap._caf
                  minPoint?: Float32Array;
                  // 831 obf: bootstrap._cag
                  maxPoint?: Float32Array;
                  // 831 obf: bootstrap._gzk
                  field_1497?: Rect;
                  // 831 obf: bootstrap._kat
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 831 obf: bootstrap._nti
                  field_1331?: { method_182: () => number };
                  // 831 obf: bootstrap._umz
                  field_1498?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_21,
    50
);

// 831 obf: bootstrap.cbd
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 831 obf: bootstrap._qlp
              method_989?: () => unknown;

              // 831 obf: bootstrap._qlq
              method_990?: () => unknown;
              // 831 obf: bootstrap._caf
              minPoint?: Float32Array;
              // 831 obf: bootstrap._cag
              maxPoint?: Float32Array;
              // 831 obf: bootstrap._gzk
              field_1497?: Rect;
              // 831 obf: bootstrap._kat
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 831 obf: bootstrap._nti
              field_1331?: { method_182: () => number };
              // 831 obf: bootstrap._umz
              field_1498?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4986.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4986.get>) & typeof field_4986.get)(
        arg0,
        arg1
    );
};
