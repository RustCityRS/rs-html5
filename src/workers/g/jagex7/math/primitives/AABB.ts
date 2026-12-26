import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 854 obf: g.eqd.d
export type AABB = AABBDInstanceImpl;

// 854 obf: g.eqd.d

// 854 obf: g.eqd.a
let field_9246: FastPool<AABB>;

// 854 obf: g.eqd.i
const field_9247 = new Float32Array(3);
// 854 obf: g.eqd.r
const field_9248 = new Float32Array(3);
// 854 obf: g.eqd.p
const field_9249 = new Float32Array(3);
// 854 obf: g.eqd.n
const field_9250 = new Float32Array(3);
// 854 obf: g.eqd.l
const field_9251 = new Float32Array(3);
// 854 obf: g.eqd.j
const field_9252 = new Float32Array(3);
// 854 obf: g.eqd.g
const field_9253 = new Float32Array(3);
// 854 obf: g.eqd.h
const field_9254 = new Float32Array(4);
// 854 obf: g.eqd.q
const field_9255 = new Float32Array(4);
// 854 obf: g.eqd.b
const field_9256 = new Float32Array(16);
// 854 obf: g.eqd.e
const field_9257 = {
    // 854 obf: g.eqd.point
    point: new Float32Array(3),
    // 854 obf: g.eqd._oso
    field_8525: 0
};
// 854 obf: g.eqd.c
const field_9258 = {
    // 854 obf: g.eqd.point
    point: new Float32Array(3),
    // 854 obf: g.eqd._oso
    field_8525: 0
};
// 854 obf: g.eqd.k
const field_9259 = Math.pow(2, 32) - 1;
// 854 obf: g.eqd.d
class AABBDInstanceImpl {
    // 854 obf: g.eqd.d._hjn
    minPoint: Float32Array | undefined;
    // 854 obf: g.eqd.d._hjp
    maxPoint: Float32Array | undefined;
    // 854 obf: g.eqd.d._osq
    private computedSize: number | undefined;

    // 854 obf: g.eqd.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 854 obf: g._hjq
                  getMinPoint?: () => unknown;

                  // 854 obf: g._hjr
                  getMaxPoint?: () => unknown;
                  // 854 obf: g._hjn
                  minPoint?: Float32Array;
                  // 854 obf: g._hjp
                  maxPoint?: Float32Array;
                  // 854 obf: g._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 854 obf: g._hqh
                  field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: g._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 854 obf: g._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 854 obf: g.eqd.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 854 obf: g._hjq
                  getMinPoint?: () => unknown;

                  // 854 obf: g._hjr
                  getMaxPoint?: () => unknown;
                  // 854 obf: g._hjn
                  minPoint?: Float32Array;
                  // 854 obf: g._hjp
                  maxPoint?: Float32Array;
                  // 854 obf: g._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 854 obf: g._hqh
                  field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: g._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 854 obf: g._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 854 obf: g.eqd.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 854 obf: g._hjq
                              getMinPoint?: () => unknown;

                              // 854 obf: g._hjr
                              getMaxPoint?: () => unknown;
                              // 854 obf: g._hjn
                              minPoint?: Float32Array;
                              // 854 obf: g._hjp
                              maxPoint?: Float32Array;
                              // 854 obf: g._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 854 obf: g._hqh
                              field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 854 obf: g._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 854 obf: g._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 854 obf: g.eqd.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 854 obf: g._hjq
                              getMinPoint?: () => unknown;

                              // 854 obf: g._hjr
                              getMaxPoint?: () => unknown;
                              // 854 obf: g._hjn
                              minPoint?: Float32Array;
                              // 854 obf: g._hjp
                              maxPoint?: Float32Array;
                              // 854 obf: g._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 854 obf: g._hqh
                              field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 854 obf: g._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 854 obf: g._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 854 obf: g.eqd.d.prototype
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
                    | 'method_6409'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_6410'
                    | 'method_6411'
                    | 'method_6412'
                    | 'method_6413'
                    | 'method_6414'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 854 mapped synthetic member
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
        } else if ((arg0 as typeof arg0 & { field_8524: unknown }).field_8524 !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { field_8524: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8524.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { field_8524: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8524.maxPoint;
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
            throw new Error('2741 ');
        }
    }

    // 854 obf: g.eqd.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 854 obf: g.eqd.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 854 obf: g.eqd.d._dsf
    serializeToPacket(arg0: {
        // 854 obf: g._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 854 obf: g.eqd.d._yh
    reset(): void {
        this.minPoint![0] = +field_9259;
        this.minPoint![1] = +field_9259;
        this.minPoint![2] = +field_9259;
        this.maxPoint![0] = -field_9259;
        this.maxPoint![1] = -field_9259;
        this.maxPoint![2] = -field_9259;
        this.makeSizeInvalid();
    }

    // 854 obf: g.eqd.d._osu
    setAabb(arg0: {
        // 854 obf: g._hjq
        getMinPoint: () => Float32Array | number[];

        // 854 obf: g._hjr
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

    // 854 obf: g.eqd.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 854 obf: g.eqd.d.scale
    scale(arg0: number): void {
        this.getCenter(field_9247);
        vec3.subtract(this.minPoint!, field_9247, field_9248);
        vec3.subtract(this.maxPoint!, field_9247, field_9249);
        vec3.scale(field_9248, arg0);
        vec3.scale(field_9249, arg0);
        vec3.add(field_9247, field_9248, this.minPoint);
        vec3.add(field_9247, field_9249, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 854 obf: g.eqd.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_9247);
        vec3.set(this.maxPoint!, field_9248);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_9247[var2];
                const var5 = var3 * field_9248[var2];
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

    // 854 obf: g.eqd.d._osw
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

    // 854 obf: g.eqd.d._osy
    addBox(arg0: {
        // 854 obf: g._hjq
        getMinPoint: () => number[];

        // 854 obf: g._hjr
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

    // 854 obf: g.eqd.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 854 obf: g.eqd.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 854 obf: g.eqd.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 854 obf: g.eqd.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 854 obf: g.eqd.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 854 obf: g.eqd.d._ota
    method_6409(): number | undefined {
        if (this.computedSize === undefined) {
            field_9247[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_9247[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_9247[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_9247);
        }
        return this.computedSize;
    }

    // 854 obf: g.eqd.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 854 obf: g.eqd.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 854 obf: g.eqd.d._eup
    intersectsBox(arg0: {
        // 854 obf: g._hjq
        getMinPoint: () => number[];

        // 854 obf: g._hjr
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

    // 854 obf: g.eqd.d._otc
    withinBox(arg0: {
        // 854 obf: g._hjq
        getMinPoint: () => number[];

        // 854 obf: g._hjr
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

    // 854 obf: g.eqd.d._ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_9247);
        const var1 = field_9248;
        vec3.subtract(field_9247, arg0, var1);
        const var2 = field_9249;
        vec3.subtract(field_9247, arg1, var2);
        const var3 = field_9250;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_9251;
        vec3.subtract(var1, var3, var4);
        const var5 = field_9252;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_9253;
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

    // 854 obf: g.eqd.d._hjw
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

    // 854 obf: g.eqd.d._ote
    method_6410(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9247);
            vec3.subtract(arg0, field_9247, field_9248);
            return vec3.length(field_9248);
        }
    }

    // 854 obf: g.eqd.d._otf
    method_6411(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9247);
            vec3.subtract(arg0, field_9247, field_9248);
            field_9248[1] = 0;
            return vec3.length(field_9248);
        }
    }

    // 854 obf: g.eqd.d._oth
    method_6412(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9247);
            vec3.subtract(arg0, field_9247, field_9248);
            field_9248[1] = 0;
            return vec3.dot(field_9248, field_9248);
        }
    }

    // 854 obf: g.eqd.d._oti
    method_6413(
        arg0: number[],
        arg1: number[]
    ): {
        // 854 obf: g.point
        point: Float32Array;
        // 854 obf: g._oso
        field_8525: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_9248;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_9249;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_7074(arg0, arg1, var1, var2, var3, field_9257);
    }

    // 854 obf: g.eqd.d._otj
    method_6414(
        arg0: number[],
        arg1: number[]
    ): {
        // 854 obf: g.point
        point: Float32Array;
        // 854 obf: g._oso
        field_8525: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_9248;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_9249;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_7074(arg0, arg1, var1, var2, var3, field_9258);
    }

    // 854 obf: g.eqd.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 854 obf: g._lhk
            method_6407: () => number[];

            // 854 obf: g._lhm
            method_6408: () => number[];

            // 854 obf: g._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_9247);
        field_9254[0] = var1[0];
        field_9254[1] = this.minPoint![1];
        field_9254[2] = var1[2];
        field_9254[3] = 1;
        field_9255[0] = var1[0];
        field_9255[1] = this.maxPoint![1];
        field_9255[2] = var1[2];
        field_9255[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_9256);
        mat4_.multiplyVec4(field_9256, field_9254);
        mat4_.multiplyVec4(field_9256, field_9255);
        if (field_9254[2] < -field_9254[3] || field_9255[2] < -field_9255[3]) {
            return false;
        }
        if (field_9254[2] / field_9254[3] > field_9255[2] / field_9255[3]) {
            const var4 = field_9254[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_9254[3] + arg0[3] * var2 + arg0[15];
            field_9254[0] = Math.floor(((field_9254[0] / field_9254[3] + 1) / 2) * arg2);
            field_9254[1] = Math.floor(((field_9254[1] / field_9254[3] + 1) / 2) * arg3);
            field_9255[0] = Math.floor(((field_9255[0] / field_9255[3] + 1) / 2) * arg2);
            field_9255[1] = Math.floor(((field_9255[1] / field_9255[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_9254[0];
        } else {
            const var6 = field_9255[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_9255[3] + arg0[3] * var2 + arg0[15];
            field_9254[0] = Math.floor(((field_9254[0] / field_9254[3] + 1) / 2) * arg2);
            field_9254[1] = Math.floor(((field_9254[1] / field_9254[3] + 1) / 2) * arg3);
            field_9255[0] = Math.floor(((field_9255[0] / field_9255[3] + 1) / 2) * arg2);
            field_9255[1] = Math.floor(((field_9255[1] / field_9255[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_9255[0];
        }
        const var8 = arg4.method_6407();
        var8[0] = field_9254[0];
        var8[1] = field_9254[1];
        var8[2] = field_9254[2];
        const var9 = arg4.method_6408();
        var9[0] = field_9255[0];
        var9[1] = field_9255[1];
        var9[2] = field_9255[2];
        arg4.setRadius(var2);
        return true;
    }

    // 854 obf: g.eqd.d._eja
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

    // 854 obf: g.eqd.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_9246.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: g.eqd.m
const method_7073 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_9247;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_9248;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_9249;
    vec3.cross(var1, var2, var3);
    field_9254[0] = var3[0];
    field_9254[1] = var3[1];
    field_9254[2] = var3[2];
    field_9254[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_9254;
};

// 854 obf: g.eqd.o
const method_7074 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 854 obf: g.point
        point: Float32Array;
        // 854 obf: g._oso
        field_8525: number;
    }
) => {
    const var1 = method_7073(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_9247;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_8525 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 854 obf: g.eqd.a
field_9246 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 854 obf: g._hjq
                      getMinPoint?: () => unknown;

                      // 854 obf: g._hjr
                      getMaxPoint?: () => unknown;
                      // 854 obf: g._hjn
                      minPoint?: Float32Array;
                      // 854 obf: g._hjp
                      maxPoint?: Float32Array;
                      // 854 obf: g._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 854 obf: g._hqh
                      field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 854 obf: g._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 854 obf: g._mlv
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
                      // 854 obf: g._hjq
                      getMinPoint?: () => unknown;

                      // 854 obf: g._hjr
                      getMaxPoint?: () => unknown;
                      // 854 obf: g._hjn
                      minPoint?: Float32Array;
                      // 854 obf: g._hjp
                      maxPoint?: Float32Array;
                      // 854 obf: g._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 854 obf: g._hqh
                      field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 854 obf: g._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 854 obf: g._mlv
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
                  // 854 obf: g._hjq
                  getMinPoint?: () => unknown;

                  // 854 obf: g._hjr
                  getMaxPoint?: () => unknown;
                  // 854 obf: g._hjn
                  minPoint?: Float32Array;
                  // 854 obf: g._hjp
                  maxPoint?: Float32Array;
                  // 854 obf: g._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 854 obf: g._hqh
                  field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 854 obf: g._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 854 obf: g._mlv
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

// 854 obf: g.eqd
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 854 obf: g._hjq
              getMinPoint?: () => unknown;

              // 854 obf: g._hjr
              getMaxPoint?: () => unknown;
              // 854 obf: g._hjn
              minPoint?: Float32Array;
              // 854 obf: g._hjp
              maxPoint?: Float32Array;
              // 854 obf: g._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 854 obf: g._hqh
              field_8524?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 854 obf: g._dax
              serialisedPacket?: { gFloat: () => number };
              // 854 obf: g._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_9246.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_9246.get>) & typeof field_9246.get)(
        arg0,
        arg1
    );
};
