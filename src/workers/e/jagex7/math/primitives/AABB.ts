import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 783 obf: e.deb.d
export type AABB = AABBDInstanceImpl;

// 783 obf: e.deb.d

// 783 obf: e.deb.a
let field_7968: FastPool<AABB>;

// 783 obf: e.deb.i
const field_7969 = new Float32Array(3);
// 783 obf: e.deb.r
const field_7970 = new Float32Array(3);
// 783 obf: e.deb.p
const field_7971 = new Float32Array(3);
// 783 obf: e.deb.n
const field_7972 = new Float32Array(3);
// 783 obf: e.deb.l
const field_7973 = new Float32Array(3);
// 783 obf: e.deb.j
const field_7974 = new Float32Array(3);
// 783 obf: e.deb.g
const field_7975 = new Float32Array(3);
// 783 obf: e.deb.h
const field_7976 = new Float32Array(4);
// 783 obf: e.deb.q
const field_7977 = new Float32Array(4);
// 783 obf: e.deb.b
const field_7978 = new Float32Array(16);
// 783 obf: e.deb.e
const field_7979 = {
    // 783 obf: e.deb.point
    point: new Float32Array(3),
    // 783 obf: e.deb._oso
    field_7348: 0
};
// 783 obf: e.deb.c
const field_7980 = {
    // 783 obf: e.deb.point
    point: new Float32Array(3),
    // 783 obf: e.deb._oso
    field_7348: 0
};
// 783 obf: e.deb.k
const field_7981 = Math.pow(2, 32) - 1;
// 783 obf: e.deb.d
class AABBDInstanceImpl {
    // 783 obf: e.deb.d._byz
    minPoint: Float32Array | undefined;
    // 783 obf: e.deb.d._bzb
    maxPoint: Float32Array | undefined;
    // 783 obf: e.deb.d._tyc
    private computedSize: number | undefined;

    // 783 obf: e.deb.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 783 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 783 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 783 obf: e._byz
                  minPoint?: Float32Array;
                  // 783 obf: e._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 783 obf: e._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 783 obf: e._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 783 obf: e.deb.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 783 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 783 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 783 obf: e._byz
                  minPoint?: Float32Array;
                  // 783 obf: e._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 783 obf: e._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 783 obf: e._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 783 obf: e.deb.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 783 obf: e._hjq
                              getMinPoint?: () => unknown;

                              // 783 obf: e._hjr
                              getMaxPoint?: () => unknown;
                              // 783 obf: e._byz
                              minPoint?: Float32Array;
                              // 783 obf: e._bzb
                              maxPoint?: Float32Array;
                              // 783 obf: e._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 783 obf: e._jnw
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 783 obf: e._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 783 obf: e._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 783 obf: e.deb.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 783 obf: e._hjq
                              getMinPoint?: () => unknown;

                              // 783 obf: e._hjr
                              getMaxPoint?: () => unknown;
                              // 783 obf: e._byz
                              minPoint?: Float32Array;
                              // 783 obf: e._bzb
                              maxPoint?: Float32Array;
                              // 783 obf: e._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 783 obf: e._jnw
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 783 obf: e._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 783 obf: e._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 783 obf: e.deb.d.prototype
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
                    | 'method_5654'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_5655'
                    | 'method_5656'
                    | 'method_5657'
                    | 'method_5658'
                    | 'method_5659'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 783 mapped synthetic member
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

    // 783 obf: e.deb.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 783 obf: e.deb.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 783 obf: e.deb.d._dsf
    serializeToPacket(arg0: {
        // 783 obf: e._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 783 obf: e.deb.d._yh
    reset(): void {
        this.minPoint![0] = +field_7981;
        this.minPoint![1] = +field_7981;
        this.minPoint![2] = +field_7981;
        this.maxPoint![0] = -field_7981;
        this.maxPoint![1] = -field_7981;
        this.maxPoint![2] = -field_7981;
        this.makeSizeInvalid();
    }

    // 783 obf: e.deb.d._osu
    setAabb(arg0: {
        // 783 obf: e._hjq
        getMinPoint: () => Float32Array | number[];

        // 783 obf: e._hjr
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

    // 783 obf: e.deb.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 783 obf: e.deb.d.scale
    scale(arg0: number): void {
        this.getCenter(field_7969);
        vec3.subtract(this.minPoint!, field_7969, field_7970);
        vec3.subtract(this.maxPoint!, field_7969, field_7971);
        vec3.scale(field_7970, arg0);
        vec3.scale(field_7971, arg0);
        vec3.add(field_7969, field_7970, this.minPoint);
        vec3.add(field_7969, field_7971, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 783 obf: e.deb.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_7969);
        vec3.set(this.maxPoint!, field_7970);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_7969[var2];
                const var5 = var3 * field_7970[var2];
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

    // 783 obf: e.deb.d._osw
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

    // 783 obf: e.deb.d._osy
    addBox(arg0: {
        // 783 obf: e._hjq
        getMinPoint: () => number[];

        // 783 obf: e._hjr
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

    // 783 obf: e.deb.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 783 obf: e.deb.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 783 obf: e.deb.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 783 obf: e.deb.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 783 obf: e.deb.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 783 obf: e.deb.d._ota
    method_5654(): number | undefined {
        if (this.computedSize === undefined) {
            field_7969[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_7969[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_7969[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_7969);
        }
        return this.computedSize;
    }

    // 783 obf: e.deb.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 783 obf: e.deb.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 783 obf: e.deb.d._eup
    intersectsBox(arg0: {
        // 783 obf: e._hjq
        getMinPoint: () => number[];

        // 783 obf: e._hjr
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

    // 783 obf: e.deb.d._otc
    withinBox(arg0: {
        // 783 obf: e._hjq
        getMinPoint: () => number[];

        // 783 obf: e._hjr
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

    // 783 obf: e.deb.d._internal_ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_7969);
        const var1 = field_7970;
        vec3.subtract(field_7969, arg0, var1);
        const var2 = field_7971;
        vec3.subtract(field_7969, arg1, var2);
        const var3 = field_7972;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_7973;
        vec3.subtract(var1, var3, var4);
        const var5 = field_7974;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_7975;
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

    // 783 obf: e.deb.d._hjw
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

    // 783 obf: e.deb.d._ote
    method_5655(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_7969);
            vec3.subtract(arg0, field_7969, field_7970);
            return vec3.length(field_7970);
        }
    }

    // 783 obf: e.deb.d._otf
    method_5656(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_7969);
            vec3.subtract(arg0, field_7969, field_7970);
            field_7970[1] = 0;
            return vec3.length(field_7970);
        }
    }

    // 783 obf: e.deb.d._oth
    method_5657(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_7969);
            vec3.subtract(arg0, field_7969, field_7970);
            field_7970[1] = 0;
            return vec3.dot(field_7970, field_7970);
        }
    }

    // 783 obf: e.deb.d._oti
    method_5658(
        arg0: number[],
        arg1: number[]
    ): {
        // 783 obf: e.point
        point: Float32Array;
        // 783 obf: e._oso
        field_7348: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_7970;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_7971;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_6114(arg0, arg1, var1, var2, var3, field_7979);
    }

    // 783 obf: e.deb.d._otj
    method_5659(
        arg0: number[],
        arg1: number[]
    ): {
        // 783 obf: e.point
        point: Float32Array;
        // 783 obf: e._oso
        field_7348: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_7970;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_7971;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_6114(arg0, arg1, var1, var2, var3, field_7980);
    }

    // 783 obf: e.deb.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 783 obf: e._lhk
            method_5652: () => number[];

            // 783 obf: e._lhm
            method_5653: () => number[];

            // 783 obf: e._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_7969);
        field_7976[0] = var1[0];
        field_7976[1] = this.minPoint![1];
        field_7976[2] = var1[2];
        field_7976[3] = 1;
        field_7977[0] = var1[0];
        field_7977[1] = this.maxPoint![1];
        field_7977[2] = var1[2];
        field_7977[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_7978);
        mat4_.multiplyVec4(field_7978, field_7976);
        mat4_.multiplyVec4(field_7978, field_7977);
        if (field_7976[2] < -field_7976[3] || field_7977[2] < -field_7977[3]) {
            return false;
        }
        if (field_7976[2] / field_7976[3] > field_7977[2] / field_7977[3]) {
            const var4 = field_7976[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_7976[3] + arg0[3] * var2 + arg0[15];
            field_7976[0] = Math.floor(((field_7976[0] / field_7976[3] + 1) / 2) * arg2);
            field_7976[1] = Math.floor(((field_7976[1] / field_7976[3] + 1) / 2) * arg3);
            field_7977[0] = Math.floor(((field_7977[0] / field_7977[3] + 1) / 2) * arg2);
            field_7977[1] = Math.floor(((field_7977[1] / field_7977[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_7976[0];
        } else {
            const var6 = field_7977[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_7977[3] + arg0[3] * var2 + arg0[15];
            field_7976[0] = Math.floor(((field_7976[0] / field_7976[3] + 1) / 2) * arg2);
            field_7976[1] = Math.floor(((field_7976[1] / field_7976[3] + 1) / 2) * arg3);
            field_7977[0] = Math.floor(((field_7977[0] / field_7977[3] + 1) / 2) * arg2);
            field_7977[1] = Math.floor(((field_7977[1] / field_7977[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_7977[0];
        }
        const var8 = arg4.method_5652();
        var8[0] = field_7976[0];
        var8[1] = field_7976[1];
        var8[2] = field_7976[2];
        const var9 = arg4.method_5653();
        var9[0] = field_7977[0];
        var9[1] = field_7977[1];
        var9[2] = field_7977[2];
        arg4.setRadius(var2);
        return true;
    }

    // 783 obf: e.deb.d._eja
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

    // 783 obf: e.deb.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_7968.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.deb.m
const method_6113 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_7969;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_7970;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_7971;
    vec3.cross(var1, var2, var3);
    field_7976[0] = var3[0];
    field_7976[1] = var3[1];
    field_7976[2] = var3[2];
    field_7976[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_7976;
};

// 783 obf: e.deb.o
const method_6114 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 783 obf: e.point
        point: Float32Array;
        // 783 obf: e._oso
        field_7348: number;
    }
) => {
    const var1 = method_6113(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_7969;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_7348 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 783 obf: e.deb.a
field_7968 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 783 obf: e._hjq
                      getMinPoint?: () => unknown;

                      // 783 obf: e._hjr
                      getMaxPoint?: () => unknown;
                      // 783 obf: e._byz
                      minPoint?: Float32Array;
                      // 783 obf: e._bzb
                      maxPoint?: Float32Array;
                      // 783 obf: e._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 783 obf: e._jnw
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 783 obf: e._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 783 obf: e._mlv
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
                      // 783 obf: e._hjq
                      getMinPoint?: () => unknown;

                      // 783 obf: e._hjr
                      getMaxPoint?: () => unknown;
                      // 783 obf: e._byz
                      minPoint?: Float32Array;
                      // 783 obf: e._bzb
                      maxPoint?: Float32Array;
                      // 783 obf: e._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 783 obf: e._jnw
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 783 obf: e._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 783 obf: e._mlv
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
                  // 783 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 783 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 783 obf: e._byz
                  minPoint?: Float32Array;
                  // 783 obf: e._bzb
                  maxPoint?: Float32Array;
                  // 783 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 783 obf: e._jnw
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 783 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 783 obf: e._mlv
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

// 783 obf: e.deb
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 783 obf: e._hjq
              getMinPoint?: () => unknown;

              // 783 obf: e._hjr
              getMaxPoint?: () => unknown;
              // 783 obf: e._byz
              minPoint?: Float32Array;
              // 783 obf: e._bzb
              maxPoint?: Float32Array;
              // 783 obf: e._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 783 obf: e._jnw
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 783 obf: e._dax
              serialisedPacket?: { gFloat: () => number };
              // 783 obf: e._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_7968.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_7968.get>) & typeof field_7968.get)(
        arg0,
        arg1
    );
};
