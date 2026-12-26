import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 783 obf: bootstrap.ob.d
export type AABB = AABBDInstanceImpl;

// 783 obf: bootstrap.ob.d

// 783 obf: bootstrap.ob.a
let field_4836: FastPool<AABB>;

// 783 obf: bootstrap.ob.h
const field_4837 = new Float32Array(3);
// 783 obf: bootstrap.ob.s
const field_4838 = new Float32Array(3);
// 783 obf: bootstrap.ob.q
const field_4839 = new Float32Array(3);
// 783 obf: bootstrap.ob.n
const field_4840 = new Float32Array(3);
// 783 obf: bootstrap.ob.k
const field_4841 = new Float32Array(3);
// 783 obf: bootstrap.ob.i
const field_4842 = new Float32Array(3);
// 783 obf: bootstrap.ob.f
const field_4843 = new Float32Array(3);
// 783 obf: bootstrap.ob.g
const field_4844 = new Float32Array(4);
// 783 obf: bootstrap.ob.r
const field_4845 = new Float32Array(4);
// 783 obf: bootstrap.ob.b
const field_4846 = new Float32Array(16);
// 783 obf: bootstrap.ob.e
const field_4847 = {
    // 783 obf: bootstrap.ob.point
    point: new Float32Array(3),
    // 783 obf: bootstrap.ob._hq
    field_1387: 0
};
// 783 obf: bootstrap.ob.c
const field_4848 = {
    // 783 obf: bootstrap.ob.point
    point: new Float32Array(3),
    // 783 obf: bootstrap.ob._hq
    field_1387: 0
};
// 783 obf: bootstrap.ob.j
const field_4849 = Math.pow(2, 32) - 1;
// 783 obf: bootstrap.ob.d
class AABBDInstanceImpl {
    // 783 obf: bootstrap.ob.d._byz
    minPoint: Float32Array | undefined;
    // 783 obf: bootstrap.ob.d._bzb
    maxPoint: Float32Array | undefined;
    // 783 obf: bootstrap.ob.d._tyc
    private computedSize: number | undefined;

    // 783 obf: bootstrap.ob.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 783 obf: bootstrap._pnb
                  method_1242?: () => unknown;

                  // 783 obf: bootstrap._pnc
                  method_1243?: () => unknown;
                  // 783 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 783 obf: bootstrap._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: bootstrap._gqs
                  field_1385?: Rect;
                  // 783 obf: bootstrap._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: bootstrap._mxw
                  field_1208?: { method_481: () => number };
                  // 783 obf: bootstrap._tdl
                  field_1386?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_1(arg0, arg1);
    }

    // 783 obf: bootstrap.ob.d._bg
    method_1(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 783 obf: bootstrap._pnb
                  method_1242?: () => unknown;

                  // 783 obf: bootstrap._pnc
                  method_1243?: () => unknown;
                  // 783 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 783 obf: bootstrap._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: bootstrap._gqs
                  field_1385?: Rect;
                  // 783 obf: bootstrap._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: bootstrap._mxw
                  field_1208?: { method_481: () => number };
                  // 783 obf: bootstrap._tdl
                  field_1386?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 783 obf: bootstrap.ob.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 783 obf: bootstrap._pnb
                              method_1242?: () => unknown;

                              // 783 obf: bootstrap._pnc
                              method_1243?: () => unknown;
                              // 783 obf: bootstrap._byz
                              minPoint?: Float32Array;
                              // 783 obf: bootstrap._bzb
                              maxPoint?: Float32Array;
                              // 783 obf: bootstrap._gqs
                              field_1385?: Rect;
                              // 783 obf: bootstrap._jnw
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 783 obf: bootstrap._mxw
                              field_1208?: { method_481: () => number };
                              // 783 obf: bootstrap._tdl
                              field_1386?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 783 obf: bootstrap.ob.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 783 obf: bootstrap._pnb
                              method_1242?: () => unknown;

                              // 783 obf: bootstrap._pnc
                              method_1243?: () => unknown;
                              // 783 obf: bootstrap._byz
                              minPoint?: Float32Array;
                              // 783 obf: bootstrap._bzb
                              maxPoint?: Float32Array;
                              // 783 obf: bootstrap._gqs
                              field_1385?: Rect;
                              // 783 obf: bootstrap._jnw
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 783 obf: bootstrap._mxw
                              field_1208?: { method_481: () => number };
                              // 783 obf: bootstrap._tdl
                              field_1386?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 783 obf: bootstrap.ob.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_1'
                    | 'method_1244'
                    | 'serialize'
                    | 'method_798'
                    | 'method_388'
                    | 'method_1245'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_1246'
                    | 'method_1247'
                    | 'method_1242'
                    | 'method_1243'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_429'
                    | 'method_1248'
                    | 'method_1249'
                    | 'method_1250'
                    | 'method_1251'
                    | 'method_1252'
                    | 'method_1253'
                    | 'method_1254'
                    | 'method_1255'
                    | 'method_1256'
                    | 'method_1257'
                    | 'method_1258'
                    | 'method_1259'
                    | 'method_1260'
                    | 'method_593'
                    | 'method_1261'
                >;

                // 783 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_1242());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_1243());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1385: unknown }).field_1385 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1385: { method_1242: () => number[] | undefined } }).field_1385.method_1242()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1385: { method_1243: () => number[] | undefined } }).field_1385.method_1243()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1208: unknown }).field_1208 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1208: { method_481: () => number } }).field_1208.method_481();
        } else if ((arg0 as typeof arg0 & { field_1386: unknown }).field_1386 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1386: { method_475: () => number } }).field_1386.method_475();
        } else {
            throw new Error('1718 ');
        }
    }

    // 783 obf: bootstrap.ob.d._tye
    method_1244(): void {
        this.computedSize = undefined;
    }

    // 783 obf: bootstrap.ob.d._bcp
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 783 obf: bootstrap.ob.d._fve
    method_798(arg0: {
        // 783 obf: bootstrap._isq
        method_463: (arg0: number) => void;
    }): void {
        arg0.method_463(this.minPoint![0]);
        arg0.method_463(this.minPoint![1]);
        arg0.method_463(this.minPoint![2]);
        arg0.method_463(this.maxPoint![0]);
        arg0.method_463(this.maxPoint![1]);
        arg0.method_463(this.maxPoint![2]);
    }

    // 783 obf: bootstrap.ob.d._bki
    method_388(): void {
        this.minPoint![0] = +field_4849;
        this.minPoint![1] = +field_4849;
        this.minPoint![2] = +field_4849;
        this.maxPoint![0] = -field_4849;
        this.maxPoint![1] = -field_4849;
        this.maxPoint![2] = -field_4849;
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d._tyg
    method_1245(arg0: {
        // 783 obf: bootstrap._pnb
        method_1242: () => unknown;

        // 783 obf: bootstrap._pnc
        method_1243: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_1242() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_1243() as unknown[],
            this.maxPoint
        );
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d.scale
    scale(arg0: number): void {
        this.method_1249(field_4837);
        (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4837,
                arg2: typeof field_4838
            ) => number[]) &
                typeof vec3.method_597
        )(this.minPoint, field_4837, field_4838);
        (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4837,
                arg2: typeof field_4839
            ) => number[]) &
                typeof vec3.method_597
        )(this.maxPoint, field_4837, field_4839);
        (vec3.scale as ((arg0: typeof field_4838, arg1: number) => number[]) & typeof vec3.scale)(field_4838, arg0);
        (vec3.scale as ((arg0: typeof field_4839, arg1: number) => number[]) & typeof vec3.scale)(field_4839, arg0);
        (
            vec3.add as ((arg0: typeof field_4837, arg1: typeof field_4838, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4837, field_4838, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4837, arg1: typeof field_4839, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4837, field_4839, this.maxPoint);
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4837) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4837
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4838) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4838
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4837[var2];
                const var5 = var3 * field_4838[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d._tyi
    method_1246(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d._tyj
    method_1247(arg0: Rect): void {
        const var1 = arg0.method_1242();
        const var2 = arg0.method_1243();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_1244();
    }

    // 783 obf: bootstrap.ob.d._pnb
    method_1242(): Float32Array | undefined {
        return this.minPoint;
    }

    // 783 obf: bootstrap.ob.d._pnc
    method_1243(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 783 obf: bootstrap.ob.d._efr
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 783 obf: bootstrap.ob.d._eft
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 783 obf: bootstrap.ob.d._bkz
    method_429(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 783 obf: bootstrap.ob.d._tyl
    method_1248(): number | undefined {
        if (this.computedSize === undefined) {
            field_4837[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4837[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4837[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4837) => number | undefined) & typeof vec3.length)(field_4837);
        }
        return this.computedSize;
    }

    // 783 obf: bootstrap.ob.d._pne
    method_1249(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 783 obf: bootstrap.ob.d._tym
    method_1250(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: bootstrap.ob.d._nul
    method_1251(arg0: Rect): boolean {
        const var1 = arg0.method_1242();
        const var2 = arg0.method_1243();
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

    // 783 obf: bootstrap.ob.d._tyo
    method_1252(arg0: Rect): boolean {
        const var1 = arg0.method_1242();
        const var2 = arg0.method_1243();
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

    // 783 obf: bootstrap.ob.d._doj
    method_1253(arg0: unknown, arg1: unknown): boolean {
        this.method_1249(field_4837);
        const var1 = field_4838;
        (vec3.method_597 as ((arg0_2: typeof field_4837, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_597)(
            field_4837,
            arg0,
            var1
        );
        const var2 = field_4839;
        (vec3.method_597 as ((arg0: typeof field_4837, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_597)(
            field_4837,
            arg1,
            var2
        );
        const var3 = field_4840;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4841;
        (vec3.method_597 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_597)(
            var1,
            var3,
            var4
        );
        const var5 = field_4842;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4843;
        (
            vec3.method_597 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[]) &
                typeof vec3.method_597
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

    // 783 obf: bootstrap.ob.d._pnj
    method_1254(arg0: number[], arg1: Float32Array): void {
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

    // 783 obf: bootstrap.ob.d._tyq
    method_1255(arg0: number[]): number {
        if (this.method_1250(arg0)) {
            return 0;
        } else {
            this.method_1254(arg0, field_4837);
            (
                vec3.method_597 as ((arg0_2: typeof arg0, arg1: typeof field_4837, arg2: typeof field_4838) => number[]) &
                    typeof vec3.method_597
            )(arg0, field_4837, field_4838);
            return (vec3.length as ((arg0: typeof field_4838) => number) & typeof vec3.length)(field_4838);
        }
    }

    // 783 obf: bootstrap.ob.d._tys
    method_1256(arg0: number[]): number {
        if (this.method_1250(arg0)) {
            return 0;
        } else {
            this.method_1254(arg0, field_4837);
            (
                vec3.method_597 as ((arg0_2: typeof arg0, arg1: typeof field_4837, arg2: typeof field_4838) => number[]) &
                    typeof vec3.method_597
            )(arg0, field_4837, field_4838);
            field_4838[1] = 0;
            return (vec3.length as ((arg0: typeof field_4838) => number) & typeof vec3.length)(field_4838);
        }
    }

    // 783 obf: bootstrap.ob.d._tyu
    method_1257(arg0: number[]): number {
        if (this.method_1250(arg0)) {
            return 0;
        } else {
            this.method_1254(arg0, field_4837);
            (
                vec3.method_597 as ((arg0_2: typeof arg0, arg1: typeof field_4837, arg2: typeof field_4838) => number[]) &
                    typeof vec3.method_597
            )(arg0, field_4837, field_4838);
            field_4838[1] = 0;
            return (vec3.method_602 as ((arg0: typeof field_4838, arg1: typeof field_4838) => number) & typeof vec3.method_602)(
                field_4838,
                field_4838
            );
        }
    }

    // 783 obf: bootstrap.ob.d._tyw
    method_1258(
        arg0: number[],
        arg1: number[]
    ): {
        // 783 obf: bootstrap.point
        point: Float32Array;
        // 783 obf: bootstrap._hq
        field_1387: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4838;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4839;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_429();
        return method_4285(arg0, arg1, var1, var2, var3, field_4847);
    }

    // 783 obf: bootstrap.ob.d._tyy
    method_1259(
        arg0: number[],
        arg1: number[]
    ): {
        // 783 obf: bootstrap.point
        point: Float32Array;
        // 783 obf: bootstrap._hq
        field_1387: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4838;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4839;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_429();
        return method_4285(arg0, arg1, var1, var2, var3, field_4848);
    }

    // 783 obf: bootstrap.ob.d._tyz
    method_1260(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_1249(field_4837);
        field_4844[0] = var1[0];
        field_4844[1] = this.minPoint![1];
        field_4844[2] = var1[2];
        field_4844[3] = 1;
        field_4845[0] = var1[0];
        field_4845[1] = this.maxPoint![1];
        field_4845[2] = var1[2];
        field_4845[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_429() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_598(arg0, arg1, field_4846);
        mat4.method_608(field_4846, field_4844);
        mat4.method_608(field_4846, field_4845);
        if (field_4844[2] < -field_4844[3] || field_4845[2] < -field_4845[3]) {
            return false;
        }
        if (field_4844[2] / field_4844[3] > field_4845[2] / field_4845[3]) {
            const var4 = field_4844[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4844[3] + arg0[3] * var2 + arg0[15];
            field_4844[0] = Math.floor(((field_4844[0] / field_4844[3] + 1) / 2) * arg2);
            field_4844[1] = Math.floor(((field_4844[1] / field_4844[3] + 1) / 2) * arg3);
            field_4845[0] = Math.floor(((field_4845[0] / field_4845[3] + 1) / 2) * arg2);
            field_4845[1] = Math.floor(((field_4845[1] / field_4845[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4844[0];
        } else {
            const var6 = field_4845[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4845[3] + arg0[3] * var2 + arg0[15];
            field_4844[0] = Math.floor(((field_4844[0] / field_4844[3] + 1) / 2) * arg2);
            field_4844[1] = Math.floor(((field_4844[1] / field_4844[3] + 1) / 2) * arg3);
            field_4845[0] = Math.floor(((field_4845[0] / field_4845[3] + 1) / 2) * arg2);
            field_4845[1] = Math.floor(((field_4845[1] / field_4845[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4845[0];
        }
        const var8 = arg4.method_1262();
        var8[0] = field_4844[0];
        var8[1] = field_4844[1];
        var8[2] = field_4844[2];
        const var9 = arg4.method_1263();
        var9[0] = field_4845[0];
        var9[1] = field_4845[1];
        var9[2] = field_4845[2];
        arg4.method_1264(var2);
        return true;
    }

    // 783 obf: bootstrap.ob.d._ejr
    method_593(): string {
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

    // 783 obf: bootstrap.ob.d._tj
    method_1261(): void;
    method_1261(this: AABB): void {
        field_4836.method_3(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.ob.m
const method_4284 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4837;
    (vec3.method_597 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_597)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4838;
    (vec3.method_597 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_597)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4839;
    (vec3.method_600 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_600)(var1, var2, var3);
    field_4844[0] = var3[0];
    field_4844[1] = var3[1];
    field_4844[2] = var3[2];
    field_4844[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4844;
};

// 783 obf: bootstrap.ob.o
const method_4285 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 783 obf: bootstrap.point
        point: Float32Array;
        // 783 obf: bootstrap._hq
        field_1387: number;
    }
) => {
    const var1 = method_4284(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4837;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_1387 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 783 obf: bootstrap.ob.a
field_4836 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 783 obf: bootstrap._pnb
                      method_1242?: () => unknown;

                      // 783 obf: bootstrap._pnc
                      method_1243?: () => unknown;
                      // 783 obf: bootstrap._byz
                      minPoint?: Float32Array;
                      // 783 obf: bootstrap._bzb
                      maxPoint?: Float32Array;
                      // 783 obf: bootstrap._gqs
                      field_1385?: Rect;
                      // 783 obf: bootstrap._jnw
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 783 obf: bootstrap._mxw
                      field_1208?: { method_481: () => number };
                      // 783 obf: bootstrap._tdl
                      field_1386?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 783 obf: bootstrap._pnb
                      method_1242?: () => unknown;

                      // 783 obf: bootstrap._pnc
                      method_1243?: () => unknown;
                      // 783 obf: bootstrap._byz
                      minPoint?: Float32Array;
                      // 783 obf: bootstrap._bzb
                      maxPoint?: Float32Array;
                      // 783 obf: bootstrap._gqs
                      field_1385?: Rect;
                      // 783 obf: bootstrap._jnw
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 783 obf: bootstrap._mxw
                      field_1208?: { method_481: () => number };
                      // 783 obf: bootstrap._tdl
                      field_1386?: Packet;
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
                  // 783 obf: bootstrap._pnb
                  method_1242?: () => unknown;

                  // 783 obf: bootstrap._pnc
                  method_1243?: () => unknown;
                  // 783 obf: bootstrap._byz
                  minPoint?: Float32Array;
                  // 783 obf: bootstrap._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: bootstrap._gqs
                  field_1385?: Rect;
                  // 783 obf: bootstrap._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: bootstrap._mxw
                  field_1208?: { method_481: () => number };
                  // 783 obf: bootstrap._tdl
                  field_1386?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_1,
    50
);

// 783 obf: bootstrap.ob
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 783 obf: bootstrap._pnb
              method_1242?: () => unknown;

              // 783 obf: bootstrap._pnc
              method_1243?: () => unknown;
              // 783 obf: bootstrap._byz
              minPoint?: Float32Array;
              // 783 obf: bootstrap._bzb
              maxPoint?: Float32Array;
              // 783 obf: bootstrap._gqs
              field_1385?: Rect;
              // 783 obf: bootstrap._jnw
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 783 obf: bootstrap._mxw
              field_1208?: { method_481: () => number };
              // 783 obf: bootstrap._tdl
              field_1386?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4836.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4836.get>) & typeof field_4836.get)(
        arg0,
        arg1
    );
};
