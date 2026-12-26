import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 858 obf: f.deb.d
export type AABB = AABBDInstanceImpl;

// 858 obf: f.deb.d

// 858 obf: f.deb.a
let field_6560: FastPool<AABB>;

// 858 obf: f.deb.i
const field_6561 = new Float32Array(3);
// 858 obf: f.deb.r
const field_6562 = new Float32Array(3);
// 858 obf: f.deb.p
const field_6563 = new Float32Array(3);
// 858 obf: f.deb.n
const field_6564 = new Float32Array(3);
// 858 obf: f.deb.l
const field_6565 = new Float32Array(3);
// 858 obf: f.deb.j
const field_6566 = new Float32Array(3);
// 858 obf: f.deb.g
const field_6567 = new Float32Array(3);
// 858 obf: f.deb.h
const field_6568 = new Float32Array(4);
// 858 obf: f.deb.q
const field_6569 = new Float32Array(4);
// 858 obf: f.deb.b
const field_6570 = new Float32Array(16);
// 858 obf: f.deb.e
const field_6571 = {
    // 858 obf: f.deb.point
    point: new Float32Array(3),
    // 858 obf: f.deb._oso
    field_5935: 0
};
// 858 obf: f.deb.c
const field_6572 = {
    // 858 obf: f.deb.point
    point: new Float32Array(3),
    // 858 obf: f.deb._oso
    field_5935: 0
};
// 858 obf: f.deb.k
const field_6573 = Math.pow(2, 32) - 1;
// 858 obf: f.deb.d
class AABBDInstanceImpl {
    // 858 obf: f.deb.d._hjn
    minPoint: Float32Array | undefined;
    // 858 obf: f.deb.d._hjp
    maxPoint: Float32Array | undefined;
    // 858 obf: f.deb.d._osq
    private computedSize: number | undefined;

    // 858 obf: f.deb.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 858 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 858 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 858 obf: f._hjn
                  minPoint?: Float32Array;
                  // 858 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 858 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 858 obf: f._hqh
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 858 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 858 obf: f._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 858 obf: f.deb.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 858 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 858 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 858 obf: f._hjn
                  minPoint?: Float32Array;
                  // 858 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 858 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 858 obf: f._hqh
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 858 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 858 obf: f._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 858 obf: f.deb.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 858 obf: f._hjq
                              getMinPoint?: () => unknown;

                              // 858 obf: f._hjr
                              getMaxPoint?: () => unknown;
                              // 858 obf: f._hjn
                              minPoint?: Float32Array;
                              // 858 obf: f._hjp
                              maxPoint?: Float32Array;
                              // 858 obf: f._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 858 obf: f._hqh
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 858 obf: f._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 858 obf: f._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 858 obf: f.deb.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 858 obf: f._hjq
                              getMinPoint?: () => unknown;

                              // 858 obf: f._hjr
                              getMaxPoint?: () => unknown;
                              // 858 obf: f._hjn
                              minPoint?: Float32Array;
                              // 858 obf: f._hjp
                              maxPoint?: Float32Array;
                              // 858 obf: f._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 858 obf: f._hqh
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 858 obf: f._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 858 obf: f._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 858 obf: f.deb.d.prototype
                prototype: Pick<
                    AABB,
                    | 'init'
                    | 'makeSizeInvalid'
                    | 'serialize'
                    | 'serializeToPacket'
                    | 'reset'
                    | 'setAabb'
                    | 'translate'
                    | 'scale'
                    | 'transform'
                    | 'addPoint'
                    | 'addBox'
                    | 'getMinPoint'
                    | 'getMaxPoint'
                    | 'getWidth'
                    | 'getHeight'
                    | 'getLength'
                    | 'method_4688'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_4689'
                    | 'method_4690'
                    | 'method_4691'
                    | 'method_4692'
                    | 'method_4693'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 858 mapped synthetic member
                [Symbol.hasInstance](value: unknown): value is AABB;
            })
        ) {
            this.minPoint = vec3.create(arg0.getMinPoint());
            this.maxPoint = vec3.create(arg0.getMaxPoint());
        } else if (arg0 instanceof Float32Array && arg1 instanceof Float32Array) {
            this.minPoint = arg0;
            this.maxPoint = arg1;
        } else if ((arg0 as typeof arg0 & { minPoint: unknown }).minPoint !== undefined && (arg0 as typeof arg0 & { maxPoint: unknown }).maxPoint !== undefined) {
            this.minPoint = (arg0 as typeof arg0 & { minPoint: Float32Array<ArrayBufferLike> | undefined }).minPoint;
            this.maxPoint = (arg0 as typeof arg0 & { maxPoint: Float32Array<ArrayBufferLike> | undefined }).maxPoint;
        } else if ((arg0 as typeof arg0 & { aabb: unknown }).aabb !== undefined) {
            this.minPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBuffer>) & typeof vec3.create)(
                (
                    arg0 as typeof arg0 & { aabb: { getMinPoint: () => number[] | Float32Array<ArrayBufferLike> | undefined } }
                ).aabb.getMinPoint()
            );
            this.maxPoint = (vec3.create as ((arg0: unknown) => Float32Array<ArrayBuffer>) & typeof vec3.create)(
                (
                    arg0 as typeof arg0 & { aabb: { getMaxPoint: () => number[] | Float32Array<ArrayBufferLike> | undefined } }
                ).aabb.getMaxPoint()
            );
        } else if ((arg0 as typeof arg0 & { serializedModel: unknown }).serializedModel !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { serializedModel: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { serializedModel: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).serializedModel.maxPoint;
        } else if ((arg0 as typeof arg0 & { serialisedPacket: unknown }).serialisedPacket !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
            this.minPoint[1] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
            this.minPoint[2] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
            this.maxPoint[1] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
            this.maxPoint[2] = (arg0 as typeof arg0 & { serialisedPacket: { gFloat: () => number } }).serialisedPacket.gFloat();
        } else if ((arg0 as typeof arg0 & { clickboxPacket: unknown }).clickboxPacket !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = (arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
            this.minPoint[1] = -(arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
            this.minPoint[2] = (arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = (arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
            this.maxPoint[1] = -(arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
            this.maxPoint[2] = (arg0 as typeof arg0 & { clickboxPacket: { gSmart1or2s: () => number } }).clickboxPacket.gSmart1or2s();
        } else {
            throw new Error('2017 ');
        }
    }

    // 858 obf: f.deb.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 858 obf: f.deb.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 858 obf: f.deb.d._dsf
    serializeToPacket(arg0: {
        // 858 obf: f._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 858 obf: f.deb.d._yh
    reset(): void {
        this.minPoint![0] = +field_6573;
        this.minPoint![1] = +field_6573;
        this.minPoint![2] = +field_6573;
        this.maxPoint![0] = -field_6573;
        this.maxPoint![1] = -field_6573;
        this.maxPoint![2] = -field_6573;
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d._osu
    setAabb(arg0: {
        // 858 obf: f._hjq
        getMinPoint: () => Float32Array | number[];

        // 858 obf: f._hjr
        getMaxPoint: () => Float32Array | number[];
    }): void {
        (
            vec3.set as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: Float32Array<ArrayBufferLike> | undefined
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.set
        )(arg0.getMinPoint(), this.minPoint);
        (
            vec3.set as ((
                arg0: Float32Array<ArrayBufferLike> | number[],
                arg1: Float32Array<ArrayBufferLike> | undefined
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.set
        )(arg0.getMaxPoint(), this.maxPoint);
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d.scale
    scale(arg0: number): void {
        this.getCenter(field_6561);
        vec3.subtract(this.minPoint!, field_6561, field_6562);
        vec3.subtract(this.maxPoint!, field_6561, field_6563);
        vec3.scale(field_6562, arg0);
        vec3.scale(field_6563, arg0);
        vec3.add(field_6561, field_6562, this.minPoint);
        vec3.add(field_6561, field_6563, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_6561);
        vec3.set(this.maxPoint!, field_6562);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_6561[var2];
                const var5 = var3 * field_6562[var2];
                if (var4 < var5) {
                    this.minPoint![var1] += var4;
                    this.maxPoint![var1] += var5;
                } else {
                    this.minPoint![var1] += var5;
                    this.maxPoint![var1] += var4;
                }
            }
        }
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d._osw
    addPoint(arg0: number[]): void {
        for (let var1 = 0; var1 < 3; var1++) {
            if (arg0[var1] < this.minPoint![var1]) {
                this.minPoint![var1] = arg0[var1];
            }
            if (arg0[var1] > this.maxPoint![var1]) {
                this.maxPoint![var1] = arg0[var1];
            }
        }
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d._osy
    addBox(arg0: {
        // 858 obf: f._hjq
        getMinPoint: () => number[];

        // 858 obf: f._hjr
        getMaxPoint: () => number[];
    }): void {
        const var1 = arg0.getMinPoint();
        const var2 = arg0.getMaxPoint();
        for (let var3 = 0; var3 < 3; var3++) {
            if (var1[var3] < this.minPoint![var3]) {
                this.minPoint![var3] = var1[var3];
            }
            if (var2[var3] > this.maxPoint![var3]) {
                this.maxPoint![var3] = var2[var3];
            }
        }
        this.makeSizeInvalid();
    }

    // 858 obf: f.deb.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 858 obf: f.deb.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 858 obf: f.deb.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 858 obf: f.deb.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 858 obf: f.deb.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 858 obf: f.deb.d._ota
    method_4688(): number | undefined {
        if (this.computedSize === undefined) {
            field_6561[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_6561[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_6561[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_6561);
        }
        return this.computedSize;
    }

    // 858 obf: f.deb.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 858 obf: f.deb.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 858 obf: f.deb.d._eup
    intersectsBox(arg0: {
        // 858 obf: f._hjq
        getMinPoint: () => number[];

        // 858 obf: f._hjr
        getMaxPoint: () => number[];
    }): boolean {
        const var1 = arg0.getMinPoint();
        const var2 = arg0.getMaxPoint();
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

    // 858 obf: f.deb.d._otc
    withinBox(arg0: {
        // 858 obf: f._hjq
        getMinPoint: () => number[];

        // 858 obf: f._hjr
        getMaxPoint: () => number[];
    }): boolean {
        const var1 = arg0.getMinPoint();
        const var2 = arg0.getMaxPoint();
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

    // 858 obf: f.deb.d._ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_6561);
        const var1 = field_6562;
        vec3.subtract(field_6561, arg0, var1);
        const var2 = field_6563;
        vec3.subtract(field_6561, arg1, var2);
        const var3 = field_6564;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_6565;
        vec3.subtract(var1, var3, var4);
        const var5 = field_6566;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_6567;
        (
            vec3.subtract as ((
                arg0: Float32Array<ArrayBufferLike>,
                arg1: Float32Array<ArrayBufferLike> | undefined,
                arg2: typeof var6
            ) => number[] | Float32Array<ArrayBufferLike>) &
                typeof vec3.subtract
        )(this.maxPoint!, this.minPoint, var6);
        vec3.scale(var6, 0.5);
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

    // 858 obf: f.deb.d._hjw
    constrainPoint(arg0: number[], arg1: Float32Array): void {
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

    // 858 obf: f.deb.d._ote
    method_4689(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_6561);
            vec3.subtract(arg0, field_6561, field_6562);
            return vec3.length(field_6562);
        }
    }

    // 858 obf: f.deb.d._otf
    method_4690(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_6561);
            vec3.subtract(arg0, field_6561, field_6562);
            field_6562[1] = 0;
            return vec3.length(field_6562);
        }
    }

    // 858 obf: f.deb.d._oth
    method_4691(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_6561);
            vec3.subtract(arg0, field_6561, field_6562);
            field_6562[1] = 0;
            return vec3.dot(field_6562, field_6562);
        }
    }

    // 858 obf: f.deb.d._oti
    method_4692(
        arg0: number[],
        arg1: number[]
    ): {
        // 858 obf: f.point
        point: Float32Array;
        // 858 obf: f._oso
        field_5935: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_6562;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_6563;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_5154(arg0, arg1, var1, var2, var3, field_6571);
    }

    // 858 obf: f.deb.d._otj
    method_4693(
        arg0: number[],
        arg1: number[]
    ): {
        // 858 obf: f.point
        point: Float32Array;
        // 858 obf: f._oso
        field_5935: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_6562;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_6563;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_5154(arg0, arg1, var1, var2, var3, field_6572);
    }

    // 858 obf: f.deb.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 858 obf: f._lhk
            method_4686: () => number[];

            // 858 obf: f._lhm
            method_4687: () => number[];

            // 858 obf: f._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_6561);
        field_6568[0] = var1[0];
        field_6568[1] = this.minPoint![1];
        field_6568[2] = var1[2];
        field_6568[3] = 1;
        field_6569[0] = var1[0];
        field_6569[1] = this.maxPoint![1];
        field_6569[2] = var1[2];
        field_6569[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_6570);
        mat4_.multiplyVec4(field_6570, field_6568);
        mat4_.multiplyVec4(field_6570, field_6569);
        if (field_6568[2] < -field_6568[3] || field_6569[2] < -field_6569[3]) {
            return false;
        }
        if (field_6568[2] / field_6568[3] > field_6569[2] / field_6569[3]) {
            const var4 = field_6568[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_6568[3] + arg0[3] * var2 + arg0[15];
            field_6568[0] = Math.floor(((field_6568[0] / field_6568[3] + 1) / 2) * arg2);
            field_6568[1] = Math.floor(((field_6568[1] / field_6568[3] + 1) / 2) * arg3);
            field_6569[0] = Math.floor(((field_6569[0] / field_6569[3] + 1) / 2) * arg2);
            field_6569[1] = Math.floor(((field_6569[1] / field_6569[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_6568[0];
        } else {
            const var6 = field_6569[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_6569[3] + arg0[3] * var2 + arg0[15];
            field_6568[0] = Math.floor(((field_6568[0] / field_6568[3] + 1) / 2) * arg2);
            field_6568[1] = Math.floor(((field_6568[1] / field_6568[3] + 1) / 2) * arg3);
            field_6569[0] = Math.floor(((field_6569[0] / field_6569[3] + 1) / 2) * arg2);
            field_6569[1] = Math.floor(((field_6569[1] / field_6569[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_6569[0];
        }
        const var8 = arg4.method_4686();
        var8[0] = field_6568[0];
        var8[1] = field_6568[1];
        var8[2] = field_6568[2];
        const var9 = arg4.method_4687();
        var9[0] = field_6569[0];
        var9[1] = field_6569[1];
        var9[2] = field_6569[2];
        arg4.setRadius(var2);
        return true;
    }

    // 858 obf: f.deb.d._eja
    str(): string {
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

    // 858 obf: f.deb.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_6560.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: f.deb.m
const method_5153 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_6561;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_6562;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_6563;
    vec3.cross(var1, var2, var3);
    field_6568[0] = var3[0];
    field_6568[1] = var3[1];
    field_6568[2] = var3[2];
    field_6568[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_6568;
};

// 858 obf: f.deb.o
const method_5154 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 858 obf: f.point
        point: Float32Array;
        // 858 obf: f._oso
        field_5935: number;
    }
) => {
    const var1 = method_5153(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_6561;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_5935 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 858 obf: f.deb.a
field_6560 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 858 obf: f._hjq
                      getMinPoint?: () => unknown;

                      // 858 obf: f._hjr
                      getMaxPoint?: () => unknown;
                      // 858 obf: f._hjn
                      minPoint?: Float32Array;
                      // 858 obf: f._hjp
                      maxPoint?: Float32Array;
                      // 858 obf: f._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 858 obf: f._hqh
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 858 obf: f._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 858 obf: f._mlv
                      clickboxPacket?: { gSmart1or2s: () => number };
                  },
            arg1: Float32Array
        ) => AABB,
        arg1: undefined,
        arg2: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 858 obf: f._hjq
                      getMinPoint?: () => unknown;

                      // 858 obf: f._hjr
                      getMaxPoint?: () => unknown;
                      // 858 obf: f._hjn
                      minPoint?: Float32Array;
                      // 858 obf: f._hjp
                      maxPoint?: Float32Array;
                      // 858 obf: f._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 858 obf: f._hqh
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 858 obf: f._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 858 obf: f._mlv
                      clickboxPacket?: { gSmart1or2s: () => number };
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
                  // 858 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 858 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 858 obf: f._hjn
                  minPoint?: Float32Array;
                  // 858 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 858 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 858 obf: f._hqh
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 858 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 858 obf: f._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) => {
        return new AABBDInstanceImpl(arg0, arg1);
    },
    undefined,
    AABBDInstanceImpl.prototype.init,
    50
);

// 858 obf: f.deb
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 858 obf: f._hjq
              getMinPoint?: () => unknown;

              // 858 obf: f._hjr
              getMaxPoint?: () => unknown;
              // 858 obf: f._hjn
              minPoint?: Float32Array;
              // 858 obf: f._hjp
              maxPoint?: Float32Array;
              // 858 obf: f._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 858 obf: f._hqh
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 858 obf: f._dax
              serialisedPacket?: { gFloat: () => number };
              // 858 obf: f._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_6560.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_6560.get>) & typeof field_6560.get)(
        arg0,
        arg1
    );
};
