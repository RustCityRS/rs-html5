import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 789 obf: f.eqd.d
export type AABB = AABBDInstanceImpl;

// 789 obf: f.eqd.d

// 789 obf: f.eqd.a
let field_9038: FastPool<AABB>;

// 789 obf: f.eqd.i
const field_9039 = new Float32Array(3);
// 789 obf: f.eqd.r
const field_9040 = new Float32Array(3);
// 789 obf: f.eqd.p
const field_9041 = new Float32Array(3);
// 789 obf: f.eqd.n
const field_9042 = new Float32Array(3);
// 789 obf: f.eqd.l
const field_9043 = new Float32Array(3);
// 789 obf: f.eqd.j
const field_9044 = new Float32Array(3);
// 789 obf: f.eqd.g
const field_9045 = new Float32Array(3);
// 789 obf: f.eqd.h
const field_9046 = new Float32Array(4);
// 789 obf: f.eqd.q
const field_9047 = new Float32Array(4);
// 789 obf: f.eqd.b
const field_9048 = new Float32Array(16);
// 789 obf: f.eqd.e
const field_9049 = {
    // 789 obf: f.eqd.point
    point: new Float32Array(3),
    // 789 obf: f.eqd._oso
    field_8318: 0
};
// 789 obf: f.eqd.c
const field_9050 = {
    // 789 obf: f.eqd.point
    point: new Float32Array(3),
    // 789 obf: f.eqd._oso
    field_8318: 0
};
// 789 obf: f.eqd.k
const field_9051 = Math.pow(2, 32) - 1;
// 789 obf: f.eqd.d
class AABBDInstanceImpl {
    // 789 obf: f.eqd.d._hjn
    minPoint: Float32Array | undefined;
    // 789 obf: f.eqd.d._hjp
    maxPoint: Float32Array | undefined;
    // 789 obf: f.eqd.d._osq
    private computedSize: number | undefined;

    // 789 obf: f.eqd.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 789 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 789 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 789 obf: f._hjn
                  minPoint?: Float32Array;
                  // 789 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 789 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 789 obf: f._hqh
                  field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 789 obf: f._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 789 obf: f.eqd.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 789 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 789 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 789 obf: f._hjn
                  minPoint?: Float32Array;
                  // 789 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 789 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 789 obf: f._hqh
                  field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 789 obf: f._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 789 obf: f.eqd.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 789 obf: f._hjq
                              getMinPoint?: () => unknown;

                              // 789 obf: f._hjr
                              getMaxPoint?: () => unknown;
                              // 789 obf: f._hjn
                              minPoint?: Float32Array;
                              // 789 obf: f._hjp
                              maxPoint?: Float32Array;
                              // 789 obf: f._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 789 obf: f._hqh
                              field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 789 obf: f._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 789 obf: f._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 789 obf: f.eqd.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 789 obf: f._hjq
                              getMinPoint?: () => unknown;

                              // 789 obf: f._hjr
                              getMaxPoint?: () => unknown;
                              // 789 obf: f._hjn
                              minPoint?: Float32Array;
                              // 789 obf: f._hjp
                              maxPoint?: Float32Array;
                              // 789 obf: f._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 789 obf: f._hqh
                              field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 789 obf: f._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 789 obf: f._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 789 obf: f.eqd.d.prototype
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
                    | 'method_6270'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_6271'
                    | 'method_6272'
                    | 'method_6273'
                    | 'method_6274'
                    | 'method_6275'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 789 mapped synthetic member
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
        } else if ((arg0 as typeof arg0 & { field_8317: unknown }).field_8317 !== undefined) {
            this.minPoint = (
                arg0 as typeof arg0 & { field_8317: { minPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8317.minPoint;
            this.maxPoint = (
                arg0 as typeof arg0 & { field_8317: { maxPoint: Float32Array<ArrayBufferLike> | undefined } }
            ).field_8317.maxPoint;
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

    // 789 obf: f.eqd.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 789 obf: f.eqd.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 789 obf: f.eqd.d._dsf
    serializeToPacket(arg0: {
        // 789 obf: f._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 789 obf: f.eqd.d._yh
    reset(): void {
        this.minPoint![0] = +field_9051;
        this.minPoint![1] = +field_9051;
        this.minPoint![2] = +field_9051;
        this.maxPoint![0] = -field_9051;
        this.maxPoint![1] = -field_9051;
        this.maxPoint![2] = -field_9051;
        this.makeSizeInvalid();
    }

    // 789 obf: f.eqd.d._osu
    setAabb(arg0: {
        // 789 obf: f._hjq
        getMinPoint: () => Float32Array | number[];

        // 789 obf: f._hjr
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

    // 789 obf: f.eqd.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 789 obf: f.eqd.d.scale
    scale(arg0: number): void {
        this.getCenter(field_9039);
        vec3.subtract(this.minPoint!, field_9039, field_9040);
        vec3.subtract(this.maxPoint!, field_9039, field_9041);
        vec3.scale(field_9040, arg0);
        vec3.scale(field_9041, arg0);
        vec3.add(field_9039, field_9040, this.minPoint);
        vec3.add(field_9039, field_9041, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 789 obf: f.eqd.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_9039);
        vec3.set(this.maxPoint!, field_9040);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_9039[var2];
                const var5 = var3 * field_9040[var2];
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

    // 789 obf: f.eqd.d._osw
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

    // 789 obf: f.eqd.d._osy
    addBox(arg0: {
        // 789 obf: f._hjq
        getMinPoint: () => number[];

        // 789 obf: f._hjr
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

    // 789 obf: f.eqd.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 789 obf: f.eqd.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 789 obf: f.eqd.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 789 obf: f.eqd.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 789 obf: f.eqd.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 789 obf: f.eqd.d._ota
    method_6270(): number | undefined {
        if (this.computedSize === undefined) {
            field_9039[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_9039[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_9039[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_9039);
        }
        return this.computedSize;
    }

    // 789 obf: f.eqd.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 789 obf: f.eqd.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 789 obf: f.eqd.d._eup
    intersectsBox(arg0: {
        // 789 obf: f._hjq
        getMinPoint: () => number[];

        // 789 obf: f._hjr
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

    // 789 obf: f.eqd.d._otc
    withinBox(arg0: {
        // 789 obf: f._hjq
        getMinPoint: () => number[];

        // 789 obf: f._hjr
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

    // 789 obf: f.eqd.d._ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_9039);
        const var1 = field_9040;
        vec3.subtract(field_9039, arg0, var1);
        const var2 = field_9041;
        vec3.subtract(field_9039, arg1, var2);
        const var3 = field_9042;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_9043;
        vec3.subtract(var1, var3, var4);
        const var5 = field_9044;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_9045;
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

    // 789 obf: f.eqd.d._hjw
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

    // 789 obf: f.eqd.d._ote
    method_6271(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9039);
            vec3.subtract(arg0, field_9039, field_9040);
            return vec3.length(field_9040);
        }
    }

    // 789 obf: f.eqd.d._otf
    method_6272(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9039);
            vec3.subtract(arg0, field_9039, field_9040);
            field_9040[1] = 0;
            return vec3.length(field_9040);
        }
    }

    // 789 obf: f.eqd.d._oth
    method_6273(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_9039);
            vec3.subtract(arg0, field_9039, field_9040);
            field_9040[1] = 0;
            return vec3.dot(field_9040, field_9040);
        }
    }

    // 789 obf: f.eqd.d._oti
    method_6274(
        arg0: number[],
        arg1: number[]
    ): {
        // 789 obf: f.point
        point: Float32Array;
        // 789 obf: f._oso
        field_8318: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_9040;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_9041;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_6935(arg0, arg1, var1, var2, var3, field_9049);
    }

    // 789 obf: f.eqd.d._otj
    method_6275(
        arg0: number[],
        arg1: number[]
    ): {
        // 789 obf: f.point
        point: Float32Array;
        // 789 obf: f._oso
        field_8318: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_9040;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_9041;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_6935(arg0, arg1, var1, var2, var3, field_9050);
    }

    // 789 obf: f.eqd.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 789 obf: f._lhk
            method_6268: () => number[];

            // 789 obf: f._lhm
            method_6269: () => number[];

            // 789 obf: f._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_9039);
        field_9046[0] = var1[0];
        field_9046[1] = this.minPoint![1];
        field_9046[2] = var1[2];
        field_9046[3] = 1;
        field_9047[0] = var1[0];
        field_9047[1] = this.maxPoint![1];
        field_9047[2] = var1[2];
        field_9047[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_9048);
        mat4_.multiplyVec4(field_9048, field_9046);
        mat4_.multiplyVec4(field_9048, field_9047);
        if (field_9046[2] < -field_9046[3] || field_9047[2] < -field_9047[3]) {
            return false;
        }
        if (field_9046[2] / field_9046[3] > field_9047[2] / field_9047[3]) {
            const var4 = field_9046[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_9046[3] + arg0[3] * var2 + arg0[15];
            field_9046[0] = Math.floor(((field_9046[0] / field_9046[3] + 1) / 2) * arg2);
            field_9046[1] = Math.floor(((field_9046[1] / field_9046[3] + 1) / 2) * arg3);
            field_9047[0] = Math.floor(((field_9047[0] / field_9047[3] + 1) / 2) * arg2);
            field_9047[1] = Math.floor(((field_9047[1] / field_9047[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_9046[0];
        } else {
            const var6 = field_9047[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_9047[3] + arg0[3] * var2 + arg0[15];
            field_9046[0] = Math.floor(((field_9046[0] / field_9046[3] + 1) / 2) * arg2);
            field_9046[1] = Math.floor(((field_9046[1] / field_9046[3] + 1) / 2) * arg3);
            field_9047[0] = Math.floor(((field_9047[0] / field_9047[3] + 1) / 2) * arg2);
            field_9047[1] = Math.floor(((field_9047[1] / field_9047[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_9047[0];
        }
        const var8 = arg4.method_6268();
        var8[0] = field_9046[0];
        var8[1] = field_9046[1];
        var8[2] = field_9046[2];
        const var9 = arg4.method_6269();
        var9[0] = field_9047[0];
        var9[1] = field_9047[1];
        var9[2] = field_9047[2];
        arg4.setRadius(var2);
        return true;
    }

    // 789 obf: f.eqd.d._eja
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

    // 789 obf: f.eqd.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_9038.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: f.eqd.m
const method_6934 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_9039;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_9040;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_9041;
    vec3.cross(var1, var2, var3);
    field_9046[0] = var3[0];
    field_9046[1] = var3[1];
    field_9046[2] = var3[2];
    field_9046[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_9046;
};

// 789 obf: f.eqd.o
const method_6935 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 789 obf: f.point
        point: Float32Array;
        // 789 obf: f._oso
        field_8318: number;
    }
) => {
    const var1 = method_6934(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_9039;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_8318 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 789 obf: f.eqd.a
field_9038 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 789 obf: f._hjq
                      getMinPoint?: () => unknown;

                      // 789 obf: f._hjr
                      getMaxPoint?: () => unknown;
                      // 789 obf: f._hjn
                      minPoint?: Float32Array;
                      // 789 obf: f._hjp
                      maxPoint?: Float32Array;
                      // 789 obf: f._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 789 obf: f._hqh
                      field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 789 obf: f._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 789 obf: f._mlv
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
                      // 789 obf: f._hjq
                      getMinPoint?: () => unknown;

                      // 789 obf: f._hjr
                      getMaxPoint?: () => unknown;
                      // 789 obf: f._hjn
                      minPoint?: Float32Array;
                      // 789 obf: f._hjp
                      maxPoint?: Float32Array;
                      // 789 obf: f._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 789 obf: f._hqh
                      field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 789 obf: f._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 789 obf: f._mlv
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
                  // 789 obf: f._hjq
                  getMinPoint?: () => unknown;

                  // 789 obf: f._hjr
                  getMaxPoint?: () => unknown;
                  // 789 obf: f._hjn
                  minPoint?: Float32Array;
                  // 789 obf: f._hjp
                  maxPoint?: Float32Array;
                  // 789 obf: f._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 789 obf: f._hqh
                  field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 789 obf: f._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 789 obf: f._mlv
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

// 789 obf: f.eqd
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 789 obf: f._hjq
              getMinPoint?: () => unknown;

              // 789 obf: f._hjr
              getMaxPoint?: () => unknown;
              // 789 obf: f._hjn
              minPoint?: Float32Array;
              // 789 obf: f._hjp
              maxPoint?: Float32Array;
              // 789 obf: f._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 789 obf: f._hqh
              field_8317?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 789 obf: f._dax
              serialisedPacket?: { gFloat: () => number };
              // 789 obf: f._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_9038.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_9038.get>) & typeof field_9038.get)(
        arg0,
        arg1
    );
};
