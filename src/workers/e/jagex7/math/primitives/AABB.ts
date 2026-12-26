import { FastPool } from '../../datastructure/FastPool';
import { mat4_ } from '../../glMatrix/mat4';
import { vec3 } from '../../glMatrix/vec3';

// 822 obf: e.deb.d
export type AABB = AABBDInstanceImpl;

// 822 obf: e.deb.d

// 822 obf: e.deb.a
let field_8304: FastPool<AABB>;

// 822 obf: e.deb.i
const field_8305 = new Float32Array(3);
// 822 obf: e.deb.r
const field_8306 = new Float32Array(3);
// 822 obf: e.deb.p
const field_8307 = new Float32Array(3);
// 822 obf: e.deb.n
const field_8308 = new Float32Array(3);
// 822 obf: e.deb.l
const field_8309 = new Float32Array(3);
// 822 obf: e.deb.j
const field_8310 = new Float32Array(3);
// 822 obf: e.deb.g
const field_8311 = new Float32Array(3);
// 822 obf: e.deb.h
const field_8312 = new Float32Array(4);
// 822 obf: e.deb.q
const field_8313 = new Float32Array(4);
// 822 obf: e.deb.b
const field_8314 = new Float32Array(16);
// 822 obf: e.deb.e
const field_8315 = {
    // 822 obf: e.deb.point
    point: new Float32Array(3),
    // 822 obf: e.deb._oso
    field_7679: 0
};
// 822 obf: e.deb.c
const field_8316 = {
    // 822 obf: e.deb.point
    point: new Float32Array(3),
    // 822 obf: e.deb._oso
    field_7679: 0
};
// 822 obf: e.deb.k
const field_8317 = Math.pow(2, 32) - 1;
// 822 obf: e.deb.d
class AABBDInstanceImpl {
    // 822 obf: e.deb.d._bzo
    minPoint: Float32Array | undefined;
    // 822 obf: e.deb.d._bzp
    maxPoint: Float32Array | undefined;
    // 822 obf: e.deb.d._uyr
    private computedSize: number | undefined;

    // 822 obf: e.deb.d.<init>
    constructor(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 822 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 822 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 822 obf: e._bzo
                  minPoint?: Float32Array;
                  // 822 obf: e._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 822 obf: e._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 822 obf: e._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ) {
        this.minPoint = undefined;
        this.maxPoint = undefined;
        this.init(arg0, arg1);
    }

    // 822 obf: e.deb.d._bg
    init(
        arg0:
            | AABB
            | Float32Array
            | {
                  // 822 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 822 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 822 obf: e._bzo
                  minPoint?: Float32Array;
                  // 822 obf: e._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 822 obf: e._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 822 obf: e._mlv
                  clickboxPacket?: { gSmart1or2s: () => number };
              },
        arg1: Float32Array
    ): void {
        this.computedSize = undefined;
        if (
            arg0 instanceof
            (AABBDInstanceImpl as {
                // 822 obf: e.deb.d.<init>
                new (
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 822 obf: e._hjq
                              getMinPoint?: () => unknown;

                              // 822 obf: e._hjr
                              getMaxPoint?: () => unknown;
                              // 822 obf: e._bzo
                              minPoint?: Float32Array;
                              // 822 obf: e._bzp
                              maxPoint?: Float32Array;
                              // 822 obf: e._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 822 obf: e._jvb
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 822 obf: e._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 822 obf: e._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): AABB;

                // 822 obf: e.deb.d.<init>
                (
                    this: AABB,
                    arg0:
                        | AABB
                        | Float32Array
                        | {
                              // 822 obf: e._hjq
                              getMinPoint?: () => unknown;

                              // 822 obf: e._hjr
                              getMaxPoint?: () => unknown;
                              // 822 obf: e._bzo
                              minPoint?: Float32Array;
                              // 822 obf: e._bzp
                              maxPoint?: Float32Array;
                              // 822 obf: e._daw
                              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                              // 822 obf: e._jvb
                              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                              // 822 obf: e._dax
                              serialisedPacket?: { gFloat: () => number };
                              // 822 obf: e._mlv
                              clickboxPacket?: { gSmart1or2s: () => number };
                          },
                    arg1: Float32Array
                ): void;
                // 822 obf: e.deb.d.prototype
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
                    | 'method_5889'
                    | 'getCenter'
                    | 'intersectsPoint'
                    | 'intersectsBox'
                    | 'withinBox'
                    | 'intersectLine'
                    | 'constrainPoint'
                    | 'method_5890'
                    | 'method_5891'
                    | 'method_5892'
                    | 'method_5893'
                    | 'method_5894'
                    | 'testVisibility'
                    | 'str'
                    | 'recycle'
                >;

                // 822 mapped synthetic member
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

    // 822 obf: e.deb.d._oss
    makeSizeInvalid(): void {
        this.computedSize = undefined;
    }

    // 822 obf: e.deb.d._rv
    serialize(): AABB;
    serialize(this: AABB): AABB {
        return this;
    }

    // 822 obf: e.deb.d._dsf
    serializeToPacket(arg0: {
        // 822 obf: e._lpb
        pFloat: (arg0: number) => void;
    }): void {
        arg0.pFloat(this.minPoint![0]);
        arg0.pFloat(this.minPoint![1]);
        arg0.pFloat(this.minPoint![2]);
        arg0.pFloat(this.maxPoint![0]);
        arg0.pFloat(this.maxPoint![1]);
        arg0.pFloat(this.maxPoint![2]);
    }

    // 822 obf: e.deb.d._yh
    reset(): void {
        this.minPoint![0] = +field_8317;
        this.minPoint![1] = +field_8317;
        this.minPoint![2] = +field_8317;
        this.maxPoint![0] = -field_8317;
        this.maxPoint![1] = -field_8317;
        this.maxPoint![2] = -field_8317;
        this.makeSizeInvalid();
    }

    // 822 obf: e.deb.d._osu
    setAabb(arg0: {
        // 822 obf: e._hjq
        getMinPoint: () => Float32Array | number[];

        // 822 obf: e._hjr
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

    // 822 obf: e.deb.d.translate
    translate(arg0: Float32Array | number[]): void {
        vec3.add(this.minPoint!, arg0);
        vec3.add(this.maxPoint!, arg0);
        this.makeSizeInvalid();
    }

    // 822 obf: e.deb.d.scale
    scale(arg0: number): void {
        this.getCenter(field_8305);
        vec3.subtract(this.minPoint!, field_8305, field_8306);
        vec3.subtract(this.maxPoint!, field_8305, field_8307);
        vec3.scale(field_8306, arg0);
        vec3.scale(field_8307, arg0);
        vec3.add(field_8305, field_8306, this.minPoint);
        vec3.add(field_8305, field_8307, this.maxPoint);
        this.makeSizeInvalid();
    }

    // 822 obf: e.deb.d.transform
    transform(arg0: number[]): void {
        vec3.set(this.minPoint!, field_8305);
        vec3.set(this.maxPoint!, field_8306);
        this.minPoint![0] = this.maxPoint![0] = arg0[12];
        this.minPoint![1] = this.maxPoint![1] = arg0[13];
        this.minPoint![2] = this.maxPoint![2] = arg0[14];
        for (let var1 = 0; var1 < 3; var1++) {
            for (let var2 = 0; var2 < 3; var2++) {
                const var3 = arg0[var1 + var2 * 4];
                const var4 = var3 * field_8305[var2];
                const var5 = var3 * field_8306[var2];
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

    // 822 obf: e.deb.d._osw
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

    // 822 obf: e.deb.d._osy
    addBox(arg0: {
        // 822 obf: e._hjq
        getMinPoint: () => number[];

        // 822 obf: e._hjr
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

    // 822 obf: e.deb.d._hjq
    getMinPoint(): Float32Array | undefined {
        return this.minPoint;
    }

    // 822 obf: e.deb.d._hjr
    getMaxPoint(): Float32Array | undefined {
        return this.maxPoint;
    }

    // 822 obf: e.deb.d._ke
    getWidth(): number {
        return this.maxPoint![0] - this.minPoint![0];
    }

    // 822 obf: e.deb.d._kg
    getHeight(): number {
        return this.maxPoint![1] - this.minPoint![1];
    }

    // 822 obf: e.deb.d._bum
    getLength(): number {
        return this.maxPoint![2] - this.minPoint![2];
    }

    // 822 obf: e.deb.d._ota
    method_5889(): number | undefined {
        if (this.computedSize === undefined) {
            field_8305[0] = Math.max(Math.abs(this.minPoint![0]), Math.abs(this.maxPoint![0]));
            field_8305[1] = Math.max(Math.abs(this.minPoint![1]), Math.abs(this.maxPoint![1]));
            field_8305[2] = Math.max(Math.abs(this.minPoint![2]), Math.abs(this.maxPoint![2]));
            this.computedSize = vec3.length(field_8305);
        }
        return this.computedSize;
    }

    // 822 obf: e.deb.d._hjs
    getCenter(arg0?: Float32Array): Float32Array {
        if (arg0 === undefined) {
            arg0 = new Float32Array(3);
        }
        arg0[0] = this.minPoint![0] + (this.maxPoint![0] - this.minPoint![0]) / 2;
        arg0[1] = this.minPoint![1] + (this.maxPoint![1] - this.minPoint![1]) / 2;
        arg0[2] = this.minPoint![2] + (this.maxPoint![2] - this.minPoint![2]) / 2;
        return arg0;
    }

    // 822 obf: e.deb.d._otb
    intersectsPoint(arg0: number[]): boolean {
        if (arg0[0] >= this.minPoint![0] && arg0[0] <= this.maxPoint![0] && arg0[1] >= this.minPoint![1] && arg0[1] <= this.maxPoint![1] && arg0[2] >= this.minPoint![2] && arg0[2] <= this.maxPoint![2]) {
            return true;
        } else {
            return false;
        }
    }

    // 822 obf: e.deb.d._eup
    intersectsBox(arg0: {
        // 822 obf: e._hjq
        getMinPoint: () => number[];

        // 822 obf: e._hjr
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

    // 822 obf: e.deb.d._otc
    withinBox(arg0: {
        // 822 obf: e._hjq
        getMinPoint: () => number[];

        // 822 obf: e._hjr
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

    // 822 obf: e.deb.d._ela
    intersectLine(arg0: number[] | Float32Array<ArrayBufferLike>, arg1: number[] | Float32Array<ArrayBufferLike>): boolean {
        this.getCenter(field_8305);
        const var1 = field_8306;
        vec3.subtract(field_8305, arg0, var1);
        const var2 = field_8307;
        vec3.subtract(field_8305, arg1, var2);
        const var3 = field_8308;
        vec3.add(var1, var2, var3);
        vec3.scale(var3, 0.5);
        const var4 = field_8309;
        vec3.subtract(var1, var3, var4);
        const var5 = field_8310;
        var5[0] = Math.abs(var4[0]);
        var5[1] = Math.abs(var4[1]);
        var5[2] = Math.abs(var4[2]);
        const var6 = field_8311;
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

    // 822 obf: e.deb.d._hjw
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

    // 822 obf: e.deb.d._ote
    method_5890(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_8305);
            vec3.subtract(arg0, field_8305, field_8306);
            return vec3.length(field_8306);
        }
    }

    // 822 obf: e.deb.d._otf
    method_5891(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_8305);
            vec3.subtract(arg0, field_8305, field_8306);
            field_8306[1] = 0;
            return vec3.length(field_8306);
        }
    }

    // 822 obf: e.deb.d._oth
    method_5892(arg0: number[]): number {
        if (this.intersectsPoint(arg0)) {
            return 0;
        } else {
            this.constrainPoint(arg0, field_8305);
            vec3.subtract(arg0, field_8305, field_8306);
            field_8306[1] = 0;
            return vec3.dot(field_8306, field_8306);
        }
    }

    // 822 obf: e.deb.d._oti
    method_5893(
        arg0: number[],
        arg1: number[]
    ): {
        // 822 obf: e.point
        point: Float32Array;
        // 822 obf: e._oso
        field_7679: number;
    } {
        const var1 = this.maxPoint;
        const var2 = field_8306;
        var2[0] = this.maxPoint![0] - this.getWidth();
        var2[1] = this.maxPoint![1];
        var2[2] = this.maxPoint![2];
        const var3 = field_8307;
        var3[0] = this.maxPoint![0];
        var3[1] = this.maxPoint![1];
        var3[2] = this.maxPoint![2] - this.getLength();
        return method_6353(arg0, arg1, var1, var2, var3, field_8315);
    }

    // 822 obf: e.deb.d._otj
    method_5894(
        arg0: number[],
        arg1: number[]
    ): {
        // 822 obf: e.point
        point: Float32Array;
        // 822 obf: e._oso
        field_7679: number;
    } {
        const var1 = this.minPoint;
        const var2 = field_8306;
        var2[0] = this.minPoint![0] + this.getWidth();
        var2[1] = this.minPoint![1];
        var2[2] = this.minPoint![2];
        const var3 = field_8307;
        var3[0] = this.minPoint![0];
        var3[1] = this.minPoint![1];
        var3[2] = this.minPoint![2] + this.getLength();
        return method_6353(arg0, arg1, var1, var2, var3, field_8316);
    }

    // 822 obf: e.deb.d._otk
    testVisibility(
        arg0: number[],
        arg1: number[] | Float32Array<ArrayBufferLike>,
        arg2: number,
        arg3: number,
        arg4: {
            // 822 obf: e._lhk
            method_5887: () => number[];

            // 822 obf: e._lhm
            method_5888: () => number[];

            // 822 obf: e._lhp
            setRadius: (arg0: number) => void;
        }
    ): boolean {
        const var1 = this.getCenter(field_8305);
        field_8312[0] = var1[0];
        field_8312[1] = this.minPoint![1];
        field_8312[2] = var1[2];
        field_8312[3] = 1;
        field_8313[0] = var1[0];
        field_8313[1] = this.maxPoint![1];
        field_8313[2] = var1[2];
        field_8313[3] = 1;
        let var2 = this.getWidth() / 2;
        const var3 = this.getLength() / 2;
        if (var3 > var2) {
            var2 = var3;
        }
        mat4_.multiply(arg0, arg1, field_8314);
        mat4_.multiplyVec4(field_8314, field_8312);
        mat4_.multiplyVec4(field_8314, field_8313);
        if (field_8312[2] < -field_8312[3] || field_8313[2] < -field_8313[3]) {
            return false;
        }
        if (field_8312[2] / field_8312[3] > field_8313[2] / field_8313[3]) {
            const var4 = field_8312[0] + arg0[0] * var2 + arg0[12];
            const var5 = field_8312[3] + arg0[3] * var2 + arg0[15];
            field_8312[0] = Math.floor(((field_8312[0] / field_8312[3] + 1) / 2) * arg2);
            field_8312[1] = Math.floor(((field_8312[1] / field_8312[3] + 1) / 2) * arg3);
            field_8313[0] = Math.floor(((field_8313[0] / field_8313[3] + 1) / 2) * arg2);
            field_8313[1] = Math.floor(((field_8313[1] / field_8313[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var4 / var5 + 1) / 2) * arg2) - field_8312[0];
        } else {
            const var6 = field_8313[0] + arg0[0] * var2 + arg0[12];
            const var7 = field_8313[3] + arg0[3] * var2 + arg0[15];
            field_8312[0] = Math.floor(((field_8312[0] / field_8312[3] + 1) / 2) * arg2);
            field_8312[1] = Math.floor(((field_8312[1] / field_8312[3] + 1) / 2) * arg3);
            field_8313[0] = Math.floor(((field_8313[0] / field_8313[3] + 1) / 2) * arg2);
            field_8313[1] = Math.floor(((field_8313[1] / field_8313[3] + 1) / 2) * arg3);
            var2 = Math.floor(((var6 / var7 + 1) / 2) * arg2) - field_8313[0];
        }
        const var8 = arg4.method_5887();
        var8[0] = field_8312[0];
        var8[1] = field_8312[1];
        var8[2] = field_8312[2];
        const var9 = arg4.method_5888();
        var9[0] = field_8313[0];
        var9[1] = field_8313[1];
        var9[2] = field_8313[2];
        arg4.setRadius(var2);
        return true;
    }

    // 822 obf: e.deb.d._eja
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

    // 822 obf: e.deb.d._hs
    recycle(): void;
    recycle(this: AABB): void {
        field_8304.destruct(this);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: e.deb.m
const method_6352 = (arg0: Float32Array | undefined, arg1: Float32Array, arg2: Float32Array) => {
    const var1 = field_8305;
    vec3.subtract(arg0!, arg1, var1);
    const var2 = field_8306;
    vec3.subtract(arg0!, arg2, var2);
    const var3 = field_8307;
    vec3.cross(var1, var2, var3);
    field_8312[0] = var3[0];
    field_8312[1] = var3[1];
    field_8312[2] = var3[2];
    field_8312[3] = var3[0] * -arg0![0] + var3[1] * -arg0![1] + var3[2] * -arg0![2];
    return field_8312;
};

// 822 obf: e.deb.o
const method_6353 = (
    arg0: number[],
    arg1: number[],
    arg2: Float32Array | undefined,
    arg3: Float32Array,
    arg4: Float32Array,
    arg5: {
        // 822 obf: e.point
        point: Float32Array;
        // 822 obf: e._oso
        field_7679: number;
    }
) => {
    const var1 = method_6352(arg2, arg3, arg4);
    const var2 =
        -(var1[0] * arg0[0] + var1[1] * arg0[1] + var1[2] * arg0[2] + var1[3]) /
        (var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]);
    const var3 = field_8305;
    vec3.scale(arg1, var2, var3);
    vec3.add(arg0, var3, arg5.point);
    arg5.field_7679 = Math.asin(
        Math.abs(var1[0] * arg1[0] + var1[1] * arg1[1] + var1[2] * arg1[2]) /
            (Math.sqrt(var1[0] * var1[0] + var1[1] * var1[1] + var1[2] * var1[2]) *
                Math.sqrt(arg1[0] * arg1[0] + arg1[1] * arg1[1] + arg1[2] * arg1[2]))
    );
    return arg5;
};

// 822 obf: e.deb.a
field_8304 = new (
    FastPool as (new (
        arg0: (
            arg0:
                | AABB
                | Float32Array
                | {
                      // 822 obf: e._hjq
                      getMinPoint?: () => unknown;

                      // 822 obf: e._hjr
                      getMaxPoint?: () => unknown;
                      // 822 obf: e._bzo
                      minPoint?: Float32Array;
                      // 822 obf: e._bzp
                      maxPoint?: Float32Array;
                      // 822 obf: e._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 822 obf: e._jvb
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 822 obf: e._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 822 obf: e._mlv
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
                      // 822 obf: e._hjq
                      getMinPoint?: () => unknown;

                      // 822 obf: e._hjr
                      getMaxPoint?: () => unknown;
                      // 822 obf: e._bzo
                      minPoint?: Float32Array;
                      // 822 obf: e._bzp
                      maxPoint?: Float32Array;
                      // 822 obf: e._daw
                      aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                      // 822 obf: e._jvb
                      serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                      // 822 obf: e._dax
                      serialisedPacket?: { gFloat: () => number };
                      // 822 obf: e._mlv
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
                  // 822 obf: e._hjq
                  getMinPoint?: () => unknown;

                  // 822 obf: e._hjr
                  getMaxPoint?: () => unknown;
                  // 822 obf: e._bzo
                  minPoint?: Float32Array;
                  // 822 obf: e._bzp
                  maxPoint?: Float32Array;
                  // 822 obf: e._daw
                  aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
                  // 822 obf: e._jvb
                  serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
                  // 822 obf: e._dax
                  serialisedPacket?: { gFloat: () => number };
                  // 822 obf: e._mlv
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

// 822 obf: e.deb
export const AABB = (
    arg0:
        | AABB
        | Float32Array
        | {
              // 822 obf: e._hjq
              getMinPoint?: () => unknown;

              // 822 obf: e._hjr
              getMaxPoint?: () => unknown;
              // 822 obf: e._bzo
              minPoint?: Float32Array;
              // 822 obf: e._bzp
              maxPoint?: Float32Array;
              // 822 obf: e._daw
              aabb?: { getMinPoint: () => unknown; getMaxPoint: () => unknown };
              // 822 obf: e._jvb
              serializedModel?: { minPoint: Float32Array; maxPoint: Float32Array };
              // 822 obf: e._dax
              serialisedPacket?: { gFloat: () => number };
              // 822 obf: e._mlv
              clickboxPacket?: { gSmart1or2s: () => number };
          },
    arg1?: Float32Array
) => {
    return (field_8304.get as ((arg0_2: typeof arg0, arg1_2: typeof arg1) => ReturnType<typeof field_8304.get>) & typeof field_8304.get)(
        arg0,
        arg1
    );
};
