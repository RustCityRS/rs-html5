import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 855 obf: h.eqd.d
export type AABB = AABBDInstanceImpl;

// 855 obf: h.eqd.d

// 855 obf: h.eqd.a
let field_9240: FastPool<AABB>;

// 855 obf: h.eqd.i
const field_9241 = new Float32Array(3);
// 855 obf: h.eqd.r
const field_9242 = new Float32Array(3);
// 855 obf: h.eqd.p
const field_9243 = new Float32Array(3);
// 855 obf: h.eqd.n
const field_9244 = new Float32Array(3);
// 855 obf: h.eqd.l
const field_9245 = new Float32Array(3);
// 855 obf: h.eqd.j
const field_9246 = new Float32Array(3);
// 855 obf: h.eqd.g
const field_9247 = new Float32Array(3);
// 855 obf: h.eqd.h
const field_9248 = new Float32Array(4);
// 855 obf: h.eqd.q
const field_9249 = new Float32Array(4);
// 855 obf: h.eqd.b
const field_9250 = new Float32Array(16);
// 855 obf: h.eqd.e
const field_9251 = {
    // 855 obf: h.eqd.point
    point: new Float32Array(3),
    // 855 obf: h.eqd._oso
    field_8517: 0
};
// 855 obf: h.eqd.c
const field_9252 = {
    // 855 obf: h.eqd.point
    point: new Float32Array(3),
    // 855 obf: h.eqd._oso
    field_8517: 0
};
// 855 obf: h.eqd.k
const field_9253 = Math.pow(2, 32) - 1;
// 855 obf: h.eqd.d
class AABBDInstanceImpl {
    // 855 obf: h.eqd.d._hjn
    minPoint: Float32Array | undefined;
    // 855 obf: h.eqd.d._hjp
    maxPoint: Float32Array | undefined;
    // 855 obf: h.eqd.d._osq
    private computedSize: number | undefined;

    // 855 obf: h.eqd.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 855 obf: h._hjq
                  getMinPoint?: () => unknown;

                  // 855 obf: h._hjr
                  getMaxPoint?: () => unknown;
                  // 855 obf: h._hjn
                  minPoint?: Float32Array;
                  // 855 obf: h._hjp
                  maxPoint?: Float32Array;
                  // 855 obf: h._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 855 obf: h._hqh
                  field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: h._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 855 obf: h._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 855 obf: h.eqd.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 855 obf: h._hjq
                  getMinPoint?: () => unknown;

                  // 855 obf: h._hjr
                  getMaxPoint?: () => unknown;
                  // 855 obf: h._hjn
                  minPoint?: Float32Array;
                  // 855 obf: h._hjp
                  maxPoint?: Float32Array;
                  // 855 obf: h._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 855 obf: h._hqh
                  field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: h._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 855 obf: h._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 855 obf: h.eqd.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 855 obf: h._hjq
                              getMinPoint?: () => unknown;

                              // 855 obf: h._hjr
                              getMaxPoint?: () => unknown;
                              // 855 obf: h._hjn
                              minPoint?: Float32Array;
                              // 855 obf: h._hjp
                              maxPoint?: Float32Array;
                              // 855 obf: h._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 855 obf: h._hqh
                              field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 855 obf: h._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 855 obf: h._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 855 obf: h.eqd.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 855 obf: h._hjq
                              getMinPoint?: () => unknown;

                              // 855 obf: h._hjr
                              getMaxPoint?: () => unknown;
                              // 855 obf: h._hjn
                              minPoint?: Float32Array;
                              // 855 obf: h._hjp
                              maxPoint?: Float32Array;
                              // 855 obf: h._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 855 obf: h._hqh
                              field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 855 obf: h._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 855 obf: h._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 855 obf: h.eqd.d.prototype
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
                    | 'method_6414'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_6415'
                    | 'method_6416'
                    | 'method_6417'
                    | 'method_6418'
                    | 'method_6419'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 855 mapped synthetic member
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
        } else if ((arg0 as typeof arg0 & { field_8516: unknown }).field_8516 !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { field_8516: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8516.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { field_8516: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8516.maxPoint;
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

    // 855 obf: h.eqd.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 855 obf: h.eqd.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 855 obf: h.eqd.d._dsf
    serializeToPacket(arg0: {
        // 855 obf: h._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 855 obf: h.eqd.d._yh
    reset(): void {
        this.minPoint![0] = +field_9253;
        this.minPoint![1] = +field_9253;
        this.minPoint![2] = +field_9253;
        this.maxPoint![0] = -field_9253;
        this.maxPoint![1] = -field_9253;
        this.maxPoint![2] = -field_9253;
        this.makeSizeInvalid();
    }

    // 855 obf: h.eqd.d._osu
    setAabb(arg0: {
        // 855 obf: h._hjq
        getMinPoint: () => Float32Array | number[];

        // 855 obf: h._hjr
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

    // 855 obf: h.eqd.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 855 obf: h.eqd.d.scale
    scale(arg0: number): void {
        this.getCenter(field_9241);
        vec3.subtract(this.minPoint!, field_9241, field_9242);
        vec3.subtract(this.maxPoint!, field_9241, field_9243);
        vec3.scale(field_9242, arg0);
        vec3.scale(field_9243, arg0);
        vec3.add(field_9241, field_9242, this.minPoint);
        vec3.add(field_9241, field_9243, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 855 obf: h.eqd.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_9241);
        vec3.set(this.maxPoint!, field_9242);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_9241[var2];
                const var5 = var3 * field_9242[var2];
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

    // 855 obf: h.eqd.d._osw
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

    // 855 obf: h.eqd.d._osy
    addBox(arg0: {
        // 855 obf: h._hjq
        getMinPoint: () => number[];

        // 855 obf: h._hjr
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

    // 855 obf: h.eqd.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 855 obf: h.eqd.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 855 obf: h.eqd.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 855 obf: h.eqd.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 855 obf: h.eqd.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 855 obf: h.eqd.d._ota
    method_6414(): number | undefined {
        if (this.computedSize === undefined) {
            field_9241[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_9241[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_9241[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_9241);
        }
        return this.computedSize;
    }

    // 855 obf: h.eqd.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 855 obf: h.eqd.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 855 obf: h.eqd.d._eup
    intersectsBox(arg0: {
        // 855 obf: h._hjq
        getMinPoint: () => number[];

        // 855 obf: h._hjr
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

    // 855 obf: h.eqd.d._otc
    withinBox(arg0: {
        // 855 obf: h._hjq
        getMinPoint: () => number[];

        // 855 obf: h._hjr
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

    // 855 obf: h.eqd.d._ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_9241);
        const var1 = field_9242;
        vec3.subtract(field_9241, arg0, var1);
        const var2 = field_9243;
        vec3.subtract(field_9241, arg1, var2);
        const var3 = field_9244;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_9245;
        vec3.subtract(var1, var3, var4);
        const var5 = field_9246;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_9247;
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

    // 855 obf: h.eqd.d._hjw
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

    // 855 obf: h.eqd.d._ote
    method_6415(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9241);
            vec3.subtract(arg0, field_9241, field_9242);
            return vec3.length(field_9242);
        }
    }

    // 855 obf: h.eqd.d._otf
    method_6416(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9241);
            vec3.subtract(arg0, field_9241, field_9242);
            field_9242[1] = 0;
            return vec3.length(field_9242);
        }
    }

    // 855 obf: h.eqd.d._oth
    method_6417(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9241);
            vec3.subtract(arg0, field_9241, field_9242);
            field_9242[1] = 0;
            return vec3.dot(field_9242, field_9242);
        }
    }

    // 855 obf: h.eqd.d._oti
    method_6418(
        arg0: number[],
        arg1: number[]
    ): {
        // 855 obf: h.point
        point: Float32Array;
        // 855 obf: h._oso
        field_8517: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_9242;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_9243;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_7077(arg0, arg1, var1, var2, var3, field_9251);
    }

    // 855 obf: h.eqd.d._otj
    method_6419(
        arg0: number[],
        arg1: number[]
    ): {
        // 855 obf: h.point
        point: Float32Array;
        // 855 obf: h._oso
        field_8517: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_9242;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_9243;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_7077(arg0, arg1, var1, var2, var3, field_9252);
    }

    // 855 obf: h.eqd.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 855 obf: h._lhk
            method_6412: () => number[];

            // 855 obf: h._lhm
            method_6413: () => number[];

            // 855 obf: h._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_9241);
        field_9248[0] = var1[0];
        field_9248[1] = this.minPoint![1];
        field_9248[2] = var1[2];
        field_9248[3] = 1;
        field_9249[0] = var1[0];
        field_9249[1] = this.maxPoint![1];
        field_9249[2] = var1[2];
        field_9249[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_9250);
        mat4_.multiplyVec4(field_9250, field_9248);
        mat4_.multiplyVec4(field_9250, field_9249);
        if (field_9248[2] < -field_9248[3] || field_9249[2] < -field_9249[3]) {
            return false;
        }
        if (field_9248[2] / field_9248[3] > field_9249[2] / field_9249[3]) {
            const var4 = field_9248[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_9248[3] + arg0[3] * var2 + arg0[15];
            field_9248[0] = Math.floor(((field_9248[0] / field_9248[3] + 1) / 2) * arg2);
            field_9248[1] = Math.floor(((field_9248[1] / field_9248[3] + 1) / 2) * arg3);
            field_9249[0] = Math.floor(((field_9249[0] / field_9249[3] + 1) / 2) * arg2);
            field_9249[1] = Math.floor(((field_9249[1] / field_9249[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_9248[0];
        } else {
            const var6 = field_9249[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_9249[3] + arg0[3] * var2 + arg0[15];
            field_9248[0] = Math.floor(((field_9248[0] / field_9248[3] + 1) / 2) * arg2);
            field_9248[1] = Math.floor(((field_9248[1] / field_9248[3] + 1) / 2) * arg3);
            field_9249[0] = Math.floor(((field_9249[0] / field_9249[3] + 1) / 2) * arg2);
            field_9249[1] = Math.floor(((field_9249[1] / field_9249[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_9249[0];
        }
        const var8 = arg4.method_6412();
        var8[0] = field_9248[0];
        var8[1] = field_9248[1];
        var8[2] = field_9248[2];
        const var9 = arg4.method_6413();
        var9[0] = field_9249[0];
        var9[1] = field_9249[1];
        var9[2] = field_9249[2];
        arg4.setRadius(var2);
        return true;
    }

    // 855 obf: h.eqd.d._eja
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

    // 855 obf: h.eqd.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_9240.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.eqd.m
const method_7076 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_9241;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_9242;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_9243;
    vec3.cross(var1, var2, var3);
    field_9248[0] = var3[0];
    field_9248[1] = var3[1];
    field_9248[2] = var3[2];
    field_9248[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_9248;
};

// 855 obf: h.eqd.o
const method_7077 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 855 obf: h.point
        point: Float32Array;
        // 855 obf: h._oso
        field_8517: number;
    }
) => {
    const var1 = method_7076(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_9241;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_8517 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 855 obf: h.eqd.a
field_9240 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 855 obf: h._hjq
                      getMinPoint?: () => unknown;

                      // 855 obf: h._hjr
                      getMaxPoint?: () => unknown;
                      // 855 obf: h._hjn
                      minPoint?: Float32Array;
                      // 855 obf: h._hjp
                      maxPoint?: Float32Array;
                      // 855 obf: h._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 855 obf: h._hqh
                      field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 855 obf: h._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 855 obf: h._mlv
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
                      // 855 obf: h._hjq
                      getMinPoint?: () => unknown;

                      // 855 obf: h._hjr
                      getMaxPoint?: () => unknown;
                      // 855 obf: h._hjn
                      minPoint?: Float32Array;
                      // 855 obf: h._hjp
                      maxPoint?: Float32Array;
                      // 855 obf: h._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 855 obf: h._hqh
                      field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 855 obf: h._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 855 obf: h._mlv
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
                  // 855 obf: h._hjq
                  getMinPoint?: () => unknown;

                  // 855 obf: h._hjr
                  getMaxPoint?: () => unknown;
                  // 855 obf: h._hjn
                  minPoint?: Float32Array;
                  // 855 obf: h._hjp
                  maxPoint?: Float32Array;
                  // 855 obf: h._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 855 obf: h._hqh
                  field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 855 obf: h._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 855 obf: h._mlv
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

// 855 obf: h.eqd
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 855 obf: h._hjq
              getMinPoint?: () => unknown;

              // 855 obf: h._hjr
              getMaxPoint?: () => unknown;
              // 855 obf: h._hjn
              minPoint?: Float32Array;
              // 855 obf: h._hjp
              maxPoint?: Float32Array;
              // 855 obf: h._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 855 obf: h._hqh
              field_8516?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 855 obf: h._dax
              serialisedPacket?: { gFloat: () => number };
              // 855 obf: h._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_9240.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_9240.get>) & typeof field_9240.get)(
        arg0,
        arg1
    );
};
