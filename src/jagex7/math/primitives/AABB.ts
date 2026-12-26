import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import type { Rect } from './Rect';
import { FastPool } from '../../datastructure/FastPool';
import { mat4 } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 780 obf: bootstrap.bkg.d
export type AABB = AABBDInstanceImpl;

// 780 obf: bootstrap.bkg.d

// 780 obf: bootstrap.bkg.a
let field_4817: FastPool<AABB>;

// 780 obf: bootstrap.bkg.h
const field_4818 = new Float32Array(3);
// 780 obf: bootstrap.bkg.r
const field_4819 = new Float32Array(3);
// 780 obf: bootstrap.bkg.p
const field_4820 = new Float32Array(3);
// 780 obf: bootstrap.bkg.n
const field_4821 = new Float32Array(3);
// 780 obf: bootstrap.bkg.k
const field_4822 = new Float32Array(3);
// 780 obf: bootstrap.bkg.i
const field_4823 = new Float32Array(3);
// 780 obf: bootstrap.bkg.f
const field_4824 = new Float32Array(3);
// 780 obf: bootstrap.bkg.g
const field_4825 = new Float32Array(4);
// 780 obf: bootstrap.bkg.q
const field_4826 = new Float32Array(4);
// 780 obf: bootstrap.bkg.b
const field_4827 = new Float32Array(16);
// 780 obf: bootstrap.bkg.e
const field_4828 = {
    // 780 obf: bootstrap.bkg.point
    point: new Float32Array(3),
    // 780 obf: bootstrap.bkg._hk
    field_1127: 0
};
// 780 obf: bootstrap.bkg.c
const field_4829 = {
    // 780 obf: bootstrap.bkg.point
    point: new Float32Array(3),
    // 780 obf: bootstrap.bkg._hk
    field_1127: 0
};
// 780 obf: bootstrap.bkg.j
const field_4830 = Math.pow(2, 32) - 1;
// 780 obf: bootstrap.bkg.d
class AABBDInstanceImpl {
    // 780 obf: bootstrap.bkg.d._bze
    minPoint: Float32Array | undefined;
    // 780 obf: bootstrap.bkg.d._bzg
    maxPoint: Float32Array | undefined;
    // 780 obf: bootstrap.bkg.d._twx
    private computedSize: number | undefined;

    // 780 obf: bootstrap.bkg.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 780 obf: bootstrap._pna
                  method_1019?: () => unknown;

                  // 780 obf: bootstrap._pnb
                  method_1020?: () => unknown;
                  // 780 obf: bootstrap._bze
                  minPoint?: Float32Array;
                  // 780 obf: bootstrap._bzg
                  maxPoint?: Float32Array;
                  // 780 obf: bootstrap._grc
                  field_1125?: Rect;
                  // 780 obf: bootstrap._jnt
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 780 obf: bootstrap._myr
                  field_1071?: { method_20: () => number };
                  // 780 obf: bootstrap._tcb
                  field_1126?: Packet;
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.method_7(arg0, arg1);
    }

    // 780 obf: bootstrap.bkg.d._bi
    method_7(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 780 obf: bootstrap._pna
                  method_1019?: () => unknown;

                  // 780 obf: bootstrap._pnb
                  method_1020?: () => unknown;
                  // 780 obf: bootstrap._bze
                  minPoint?: Float32Array;
                  // 780 obf: bootstrap._bzg
                  maxPoint?: Float32Array;
                  // 780 obf: bootstrap._grc
                  field_1125?: Rect;
                  // 780 obf: bootstrap._jnt
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 780 obf: bootstrap._myr
                  field_1071?: { method_20: () => number };
                  // 780 obf: bootstrap._tcb
                  field_1126?: Packet;
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 780 obf: bootstrap.bkg.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 780 obf: bootstrap._pna
                              method_1019?: () => unknown;

                              // 780 obf: bootstrap._pnb
                              method_1020?: () => unknown;
                              // 780 obf: bootstrap._bze
                              minPoint?: Float32Array;
                              // 780 obf: bootstrap._bzg
                              maxPoint?: Float32Array;
                              // 780 obf: bootstrap._grc
                              field_1125?: Rect;
                              // 780 obf: bootstrap._jnt
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 780 obf: bootstrap._myr
                              field_1071?: { method_20: () => number };
                              // 780 obf: bootstrap._tcb
                              field_1126?: Packet;
                          },
                    arg1: Float32Array
                ): AABB;

                // 780 obf: bootstrap.bkg.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 780 obf: bootstrap._pna
                              method_1019?: () => unknown;

                              // 780 obf: bootstrap._pnb
                              method_1020?: () => unknown;
                              // 780 obf: bootstrap._bze
                              minPoint?: Float32Array;
                              // 780 obf: bootstrap._bzg
                              maxPoint?: Float32Array;
                              // 780 obf: bootstrap._grc
                              field_1125?: Rect;
                              // 780 obf: bootstrap._jnt
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 780 obf: bootstrap._myr
                              field_1071?: { method_20: () => number };
                              // 780 obf: bootstrap._tcb
                              field_1126?: Packet;
                          },
                    arg1: Float32Array
                ): void;
                // 780 obf: bootstrap.bkg.d.prototype
                prototype: Pick<
                    AABB,
                    | 'method_7'
                    | 'method_1021'
                    | 'serialize'
                    | 'method_764'
                    | 'method_179'
                    | 'method_1022'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'method_1023'
                    | 'method_1024'
                    | 'method_1019'
                    | 'method_1020'
                    | 'getWidth'
                    | 'getHeight'
                    | 'method_515'
                    | 'method_1025'
                    | 'method_1026'
                    | 'method_1027'
                    | 'method_1028'
                    | 'method_1029'
                    | 'method_1030'
                    | 'method_1031'
                    | 'method_1032'
                    | 'method_1033'
                    | 'method_1034'
                    | 'method_1035'
                    | 'method_1036'
                    | 'method_1037'
                    | 'method_33'
                    | 'method_1038'
                >;

                // 780 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_1019());
            this.maxPoint = (
                vec3.create as ((arg0: Float32Array<ArrayBufferLike> | undefined) => Float32Array<ArrayBufferLike>) & typeof vec3.create
            )(arg0.method_1020());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1125: unknown }).field_1125 !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1125: { method_1019: () => number[] | undefined } }).field_1125.method_1019()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBufferLike>) & typeof vec3.create)(
                (arg0 as typeof arg0 & { field_1125: { method_1020: () => number[] | undefined } }).field_1125.method_1020()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { field_1071: unknown }).field_1071 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
            this.minPoint[1] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
            this.maxPoint[1] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1071: { method_20: () => number } }).field_1071.method_20();
        } else if ((arg0 as typeof arg0 & { field_1126: unknown }).field_1126 !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
            this.minPoint[1] = -(arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
            this.minPoint[2] = (arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
            this.maxPoint[2] = (arg0 as typeof arg0 & { field_1126: { method_308: () => number } }).field_1126.method_308();
        } else {
            throw new Error('1433 ');
        }
    }

    // 780 obf: bootstrap.bkg.d._twy
    method_1021(): void {
        this.computedSize = undefined;
    }

    // 780 obf: bootstrap.bkg.d._bcy
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 780 obf: bootstrap.bkg.d._fvq
    method_764(arg0: {
        // 780 obf: bootstrap._isz
        method_295: (arg0: number) => void;
    }): void {
        arg0.method_295(this.minPoint![0]);
        arg0.method_295(this.minPoint![1]);
        arg0.method_295(this.minPoint![2]);
        arg0.method_295(this.maxPoint![0]);
        arg0.method_295(this.maxPoint![1]);
        arg0.method_295(this.maxPoint![2]);
    }

    // 780 obf: bootstrap.bkg.d._bkr
    method_179(): void {
        this.minPoint![0] = +field_4830;
        this.minPoint![1] = +field_4830;
        this.minPoint![2] = +field_4830;
        this.maxPoint![0] = -field_4830;
        this.maxPoint![1] = -field_4830;
        this.maxPoint![2] = -field_4830;
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d._twz
    method_1022(arg0: {
        // 780 obf: bootstrap._pna
        method_1019: () => unknown;

        // 780 obf: bootstrap._pnb
        method_1020: () => unknown;
    }): void {
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_1019() as unknown[],
            this.minPoint
        );
        (vec3.set as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike> | undefined) => unknown[]) & typeof vec3.set)(
            arg0.method_1020() as unknown[],
            this.maxPoint
        );
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.minPoint,
            arg0
        );
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike> | undefined, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(
            this.maxPoint,
            arg0
        );
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d.scale
    scale(arg0: number): void {
        this.method_1026(field_4818);
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4818,
                arg2: typeof field_4819
            ) => number[]) &
                typeof vec3.method_23
        )(this.minPoint, field_4818, field_4819);
        (
            vec3.method_23 as ((
                arg0: Float32Array<ArrayBufferLike> | undefined,
                arg1: typeof field_4818,
                arg2: typeof field_4820
            ) => number[]) &
                typeof vec3.method_23
        )(this.maxPoint, field_4818, field_4820);
        (vec3.scale as ((arg0: typeof field_4819, arg1: number) => number[]) & typeof vec3.scale)(field_4819, arg0);
        (vec3.scale as ((arg0: typeof field_4820, arg1: number) => number[]) & typeof vec3.scale)(field_4820, arg0);
        (
            vec3.add as ((arg0: typeof field_4818, arg1: typeof field_4819, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4818, field_4819, this.minPoint);
        (
            vec3.add as ((arg0: typeof field_4818, arg1: typeof field_4820, arg2: Float32Array<ArrayBufferLike> | undefined) => unknown[]) &
                typeof vec3.add
        )(field_4818, field_4820, this.maxPoint);
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d.transform
    transform(arg0: number[] | Float32Array): void {
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4818) => unknown[]) & typeof vec3.set)(
            this.minPoint,
            field_4818
        );
        (vec3.set as ((arg0: Float32Array<ArrayBufferLike> | undefined, arg1: typeof field_4819) => unknown[]) & typeof vec3.set)(
            this.maxPoint,
            field_4819
        );
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_4818[var2];
                const var5 = var3 * field_4819[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d._txa
    method_1023(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d._txc
    method_1024(arg0: Rect): void {
        const var1 = arg0.method_1019();
        const var2 = arg0.method_1020();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.method_1021();
    }

    // 780 obf: bootstrap.bkg.d._pna
    method_1019(): Float32Array | undefined {
        return this.minPoint;
    }

    // 780 obf: bootstrap.bkg.d._pnb
    method_1020(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 780 obf: bootstrap.bkg.d._ege
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 780 obf: bootstrap.bkg.d._egg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 780 obf: bootstrap.bkg.d._blj
    method_515(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 780 obf: bootstrap.bkg.d._txd
    method_1025(): number | undefined {
        if (this.computedSize === undefined) {
            field_4818[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_4818[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_4818[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = (vec3.length as ((arg0: typeof field_4818) => number | undefined) & typeof vec3.length)(field_4818);
        }
        return this.computedSize;
    }

    // 780 obf: bootstrap.bkg.d._pnd
    method_1026(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 780 obf: bootstrap.bkg.d._txe
    method_1027(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 780 obf: bootstrap.bkg.d._nuq
    method_1028(arg0: Rect): boolean {
        const var1 = arg0.method_1019();
        const var2 = arg0.method_1020();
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

    // 780 obf: bootstrap.bkg.d._txf
    method_1029(arg0: Rect): boolean {
        const var1 = arg0.method_1019();
        const var2 = arg0.method_1020();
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

    // 780 obf: bootstrap.bkg.d._dpf
    method_1030(arg0: unknown, arg1: unknown): boolean {
        this.method_1026(field_4818);
        const var1 = field_4819;
        (vec3.method_23 as ((arg0_2: typeof field_4818, arg1: typeof arg0, arg2: typeof var1) => number[]) & typeof vec3.method_23)(
            field_4818,
            arg0,
            var1
        );
        const var2 = field_4820;
        (vec3.method_23 as ((arg0: typeof field_4818, arg1_2: typeof arg1, arg2: typeof var2) => number[]) & typeof vec3.method_23)(
            field_4818,
            arg1,
            var2
        );
        const var3 = field_4821;
        (vec3.add as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => unknown[]) & typeof vec3.add)(var1, var2, var3);
        (vec3.scale as ((arg0: typeof var3, arg1: number) => number[]) & typeof vec3.scale)(var3, 0.5);
        const var4 = field_4822;
        (vec3.method_23 as ((arg0: typeof var1, arg1: typeof var3, arg2: typeof var4) => number[]) & typeof vec3.method_23)(
            var1,
            var3,
            var4
        );
        const var5 = field_4823;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_4824;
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

    // 780 obf: bootstrap.bkg.d._pni
    method_1031(arg0: number[], arg1: Float32Array): void {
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

    // 780 obf: bootstrap.bkg.d._txh
    method_1032(arg0: number[]): number {
        if (this.method_1027(arg0)) {
            return 0;
        } else {
            this.method_1031(arg0, field_4818);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4818, arg2: typeof field_4819) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4818, field_4819);
            return (vec3.length as ((arg0: typeof field_4819) => number) & typeof vec3.length)(field_4819);
        }
    }

    // 780 obf: bootstrap.bkg.d._txi
    method_1033(arg0: number[]): number {
        if (this.method_1027(arg0)) {
            return 0;
        } else {
            this.method_1031(arg0, field_4818);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4818, arg2: typeof field_4819) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4818, field_4819);
            field_4819[1] = 0;
            return (vec3.length as ((arg0: typeof field_4819) => number) & typeof vec3.length)(field_4819);
        }
    }

    // 780 obf: bootstrap.bkg.d._txj
    method_1034(arg0: number[]): number {
        if (this.method_1027(arg0)) {
            return 0;
        } else {
            this.method_1031(arg0, field_4818);
            (
                vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof field_4818, arg2: typeof field_4819) => number[]) &
                    typeof vec3.method_23
            )(arg0, field_4818, field_4819);
            field_4819[1] = 0;
            return (vec3.method_28 as ((arg0: typeof field_4819, arg1: typeof field_4819) => number) & typeof vec3.method_28)(
                field_4819,
                field_4819
            );
        }
    }

    // 780 obf: bootstrap.bkg.d._txk
    method_1035(
        arg0: number[],
        arg1: number[]
    ): {
        // 780 obf: bootstrap.point
        point: Float32Array;
        // 780 obf: bootstrap._hk
        field_1127: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_4819;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_4820;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.method_515();
        return method_4271(arg0, arg1, var1, var2, var3, field_4828);
    }

    // 780 obf: bootstrap.bkg.d._txl
    method_1036(
        arg0: number[],
        arg1: number[]
    ): {
        // 780 obf: bootstrap.point
        point: Float32Array;
        // 780 obf: bootstrap._hk
        field_1127: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_4819;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_4820;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.method_515();
        return method_4271(arg0, arg1, var1, var2, var3, field_4829);
    }

    // 780 obf: bootstrap.bkg.d._txp
    method_1037(arg0: number[], arg1: number[] | Float32Array<ArrayBufferLike>, arg2: number, arg3: number, arg4: Capsule): boolean {
        const var1 = this.method_1026(field_4818);
        field_4825[0] = var1[0];
        field_4825[1] = this.minPoint![1];
        field_4825[2] = var1[2];
        field_4825[3] = 1;
        field_4826[0] = var1[0];
        field_4826[1] = this.maxPoint![1];
        field_4826[2] = var1[2];
        field_4826[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.method_515() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4.method_24(arg0, arg1, field_4827);
        mat4.method_35(field_4827, field_4825);
        mat4.method_35(field_4827, field_4826);
        if (field_4825[2] < -field_4825[3] || field_4826[2] < -field_4826[3]) {
            return false;
        }
        if (field_4825[2] / field_4825[3] > field_4826[2] / field_4826[3]) {
            const var4 = field_4825[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_4825[3] + arg0[3] * var2 + arg0[15];
            field_4825[0] = Math.floor(((field_4825[0] / field_4825[3] + 1) / 2) * arg2);
            field_4825[1] = Math.floor(((field_4825[1] / field_4825[3] + 1) / 2) * arg3);
            field_4826[0] = Math.floor(((field_4826[0] / field_4826[3] + 1) / 2) * arg2);
            field_4826[1] = Math.floor(((field_4826[1] / field_4826[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_4825[0];
        } else {
            const var6 = field_4826[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_4826[3] + arg0[3] * var2 + arg0[15];
            field_4825[0] = Math.floor(((field_4825[0] / field_4825[3] + 1) / 2) * arg2);
            field_4825[1] = Math.floor(((field_4825[1] / field_4825[3] + 1) / 2) * arg3);
            field_4826[0] = Math.floor(((field_4826[0] / field_4826[3] + 1) / 2) * arg2);
            field_4826[1] = Math.floor(((field_4826[1] / field_4826[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_4826[0];
        }
        const var8 = arg4.method_738();
        var8[0] = field_4825[0];
        var8[1] = field_4825[1];
        var8[2] = field_4825[2];
        const var9 = arg4.method_739();
        var9[0] = field_4826[0];
        var9[1] = field_4826[1];
        var9[2] = field_4826[2];
        arg4.method_740(var2);
        return true;
    }

    // 780 obf: bootstrap.bkg.d._eki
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

    // 780 obf: bootstrap.bkg.d._tf
    method_1038(): void;
    method_1038(this: AABB): void {
        field_4817.method_9(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.bkg.m
const method_4270 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_4818;
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof var1) => number[]) & typeof vec3.method_23)(
        arg0,
        arg1,
        var1
    );
    const var2 = field_4819;
    (vec3.method_23 as ((arg0_2: typeof arg0, arg1: typeof arg2, arg2_2: typeof var2) => number[]) & typeof vec3.method_23)(
        arg0,
        arg2,
        var2
    );
    const var3 = field_4820;
    (vec3.method_26 as ((arg0: typeof var1, arg1: typeof var2, arg2: typeof var3) => number[]) & typeof vec3.method_26)(var1, var2, var3);
    field_4825[0] = var3[0];
    field_4825[1] = var3[1];
    field_4825[2] = var3[2];
    field_4825[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_4825;
};

// 780 obf: bootstrap.bkg.o
const method_4271 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 780 obf: bootstrap.point
        point: Float32Array;
        // 780 obf: bootstrap._hk
        field_1127: number;
    }
) => {
    const var1 = method_4270(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_4818;
    (vec3.scale as ((arg0: typeof arg1, arg1_2: number, arg2: typeof var3) => number[]) & typeof vec3.scale)(arg1, var2, var3);
    (vec3.add as ((arg0_2: typeof arg0, arg1: typeof var3, arg2: Float32Array<ArrayBufferLike>) => unknown[]) & typeof vec3.add)(
        arg0,
        var3,
        arg5.point
    );
    arg5.field_1127 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 780 obf: bootstrap.bkg.a
field_4817 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 780 obf: bootstrap._pna
                      method_1019?: () => unknown;

                      // 780 obf: bootstrap._pnb
                      method_1020?: () => unknown;
                      // 780 obf: bootstrap._bze
                      minPoint?: Float32Array;
                      // 780 obf: bootstrap._bzg
                      maxPoint?: Float32Array;
                      // 780 obf: bootstrap._grc
                      field_1125?: Rect;
                      // 780 obf: bootstrap._jnt
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 780 obf: bootstrap._myr
                      field_1071?: { method_20: () => number };
                      // 780 obf: bootstrap._tcb
                      field_1126?: Packet;
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 780 obf: bootstrap._pna
                      method_1019?: () => unknown;

                      // 780 obf: bootstrap._pnb
                      method_1020?: () => unknown;
                      // 780 obf: bootstrap._bze
                      minPoint?: Float32Array;
                      // 780 obf: bootstrap._bzg
                      maxPoint?: Float32Array;
                      // 780 obf: bootstrap._grc
                      field_1125?: Rect;
                      // 780 obf: bootstrap._jnt
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 780 obf: bootstrap._myr
                      field_1071?: { method_20: () => number };
                      // 780 obf: bootstrap._tcb
                      field_1126?: Packet;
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
                  // 780 obf: bootstrap._pna
                  method_1019?: () => unknown;

                  // 780 obf: bootstrap._pnb
                  method_1020?: () => unknown;
                  // 780 obf: bootstrap._bze
                  minPoint?: Float32Array;
                  // 780 obf: bootstrap._bzg
                  maxPoint?: Float32Array;
                  // 780 obf: bootstrap._grc
                  field_1125?: Rect;
                  // 780 obf: bootstrap._jnt
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 780 obf: bootstrap._myr
                  field_1071?: { method_20: () => number };
                  // 780 obf: bootstrap._tcb
                  field_1126?: Packet;
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.method_7,
    50
);

// 780 obf: bootstrap.bkg
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 780 obf: bootstrap._pna
              method_1019?: () => unknown;

              // 780 obf: bootstrap._pnb
              method_1020?: () => unknown;
              // 780 obf: bootstrap._bze
              minPoint?: Float32Array;
              // 780 obf: bootstrap._bzg
              maxPoint?: Float32Array;
              // 780 obf: bootstrap._grc
              field_1125?: Rect;
              // 780 obf: bootstrap._jnt
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 780 obf: bootstrap._myr
              field_1071?: { method_20: () => number };
              // 780 obf: bootstrap._tcb
              field_1126?: Packet;
          },
    arg1?: Float32Array
) => {
    return (field_4817.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_4817.get>) & typeof field_4817.get)(
        arg0,
        arg1
    );
};
