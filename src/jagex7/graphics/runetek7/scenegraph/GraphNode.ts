import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _bkh = reset
// Candidate method: _dpl = visibilityTest2
// Candidate method: _dpn = intersectLine
// Candidate method: _fts = setAABB
// Candidate method: _gtv = addChild
// Candidate method: _gtx = visibilityTest
// Candidate method: _gtz = makeTreeInvalid
// Candidate method: _gud = setPositionXYZ
// Candidate method: _guj = getWorldTranslation
// Candidate method: _gur = getYaw
// Candidate method: _gus = getWorldTransform
// Candidate method: _guu = computeEyeDepth
// Candidate method: _guw = calculateBounds
// Candidate method: _guy = unionAABBWithChildren
// Candidate method: _jc = destroy

// 789 obf: bootstrap.caf.b
const field_5385 = vec3.create();
// 789 obf: bootstrap.caf.a
const field_5386 = new Float32Array([0, 1, 0]);
// 789 obf: bootstrap.caf.d
const field_5387 = new Float32Array([1, 0, 0]);

// 789 obf: bootstrap.caf
export class GraphNode {
    // 789 obf: bootstrap.caf.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1435: () => unknown; method_1949: () => Float32Array | number[] } | undefined;
    // 789 obf: bootstrap.caf._gsy
    private children:
        | {
              method_444: () => void;
              method_1945: (
                  arg0: number,
                  arg1: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1946: (
                  arg0: number,
                  arg1: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_533: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1947: () => void;
              method_1948: (arg0: boolean) => void;
              method_1005: () => { translate: (arg0: unknown) => void };
              method_422: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 789 obf: bootstrap.caf._fck
    rotation: Float32Array;
    // 789 obf: bootstrap.caf._gsz
    readonly field_117: Float32Array;
    // 789 obf: bootstrap.caf._gta
    private worldPosition: Float32Array;
    // 789 obf: bootstrap.caf._gtb
    private worldPositionDirty: boolean;
    // 789 obf: bootstrap.caf._gtc
    private readonly worldTransform: Float32Array;
    // 789 obf: bootstrap.caf._gte
    private worldTransformDirty: boolean;
    // 789 obf: bootstrap.caf._gtf
    aabbUpdated: boolean;
    // 789 obf: bootstrap.caf._gtg
    field_714: { method_541: () => void; method_526: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 789 obf: bootstrap.caf._gti
    private worldAABB: AABB | undefined;
    // 789 obf: bootstrap.caf._ezs
    entity: { method_1391: () => boolean; method_533: unknown } | undefined;
    // 789 obf: bootstrap.caf._gtk
    private field_2157: number;
    // 789 obf: bootstrap.caf._gtm
    private readonly visibilityTestCycles: Int32Array;

    // 789 obf: bootstrap.caf.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_568(this.rotation);
        this.field_117 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_714 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_2157 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 789 obf: bootstrap.caf._jc
    method_135(): void {
        (mat4 as typeof mat4 & { method_541: (arg0: Float32Array<ArrayBufferLike>) => void }).method_541(this.worldTransform);
        if (this.field_714 !== undefined) {
            this.field_714.method_541();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_541();
        }
    }

    // 789 obf: bootstrap.caf._gtn
    method_436():
        | {
              method_444: () => void;
              method_1945: (
                  arg0: number,
                  arg1: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1946: (
                  arg0: number,
                  arg1: {
                      // 789 obf: bootstrap._obs
                      method_531: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_533: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1947: () => void;
              method_1948: (arg0: boolean) => void;
              method_1005: () => { translate: (arg0: unknown) => void };
              method_422: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 789 obf: bootstrap.caf._gto
    method_1950(): void {
        this.aabbUpdated = false;
    }

    // 789 obf: bootstrap.caf._ftq
    method_1005(): { method_541: () => void; method_526: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_714;
    }

    // 789 obf: bootstrap.caf._fts
    method_1405(arg0: Float32Array): void {
        if (this.field_714 !== undefined) {
            this.field_714.method_541();
        }
        (this.field_714 as
            | { method_541: () => void; method_526: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gtp
    method_1795(): AABB | undefined {
        this.method_1850();
        return this.worldAABB;
    }

    // 789 obf: bootstrap.caf._gtr
    method_1951(arg0: unknown): void {
        this.entity = arg0 as { method_1391: () => boolean; method_533: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 789 obf: bootstrap.caf._gts
    method_1952(): unknown {
        return this.entity;
    }

    // 789 obf: bootstrap.caf._gtt
    method_1953(): number {
        return this.field_2157;
    }

    // 789 obf: bootstrap.caf._bkh
    method_444(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_444();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 789 obf: bootstrap.caf._gtu
    method_1798(): boolean {
        return this.parent !== undefined;
    }

    // 789 obf: bootstrap.caf._gtv
    method_437(arg0: {
        method_1392: (arg0: GraphNode) => void;
        method_444: () => void;
        method_1945: (
            arg0: number,
            arg1: { method_531: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_531: (arg0: undefined) => boolean }
        ) => void;
        method_1946: (arg0: number, arg1: { method_531: (arg0: Rect) => boolean }, arg2: number) => void;
        method_533: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1947: () => void;
        method_1948: (arg0: boolean) => void;
        method_1005: () => { translate: (arg0: unknown) => void };
        method_422: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1392(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 789 obf: bootstrap._bkh
                method_444: () => void;

                // 789 obf: bootstrap._dpl
                method_1945: (
                    arg0: number,
                    arg1: {
                        // 789 obf: bootstrap._obs
                        method_531: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 789 obf: bootstrap._obs
                        method_531: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 789 obf: bootstrap._gtx
                method_1946: (
                    arg0: number,
                    arg1: {
                        // 789 obf: bootstrap._obs
                        method_531: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 789 obf: bootstrap._dpn
                method_533: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 789 obf: bootstrap._gtz
                method_1947: () => void;

                // 789 obf: bootstrap._guy
                method_1948: (arg0: boolean) => void;

                // 789 obf: bootstrap._ftq
                method_1005: () => { translate: (arg0: unknown) => void };

                // 789 obf: bootstrap._guh
                method_422: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 789 obf: bootstrap.caf.removeChild
    removeChild(arg0: { method_1392: (arg0: undefined) => void }): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                if ((this.children[var1] as NonNullable<typeof this.children>[number] | typeof arg0) === arg0) {
                    if (this.children.length === 1) {
                        this.children = undefined;
                    } else {
                        this.children.splice(var1, 1);
                    }
                    this.aabbUpdated = false;
                    break;
                }
            }
        }
        arg0.method_1392(undefined);
    }

    // 789 obf: bootstrap.caf._gtw
    method_1791(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 789 obf: bootstrap.caf._fss
    method_1392(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._dpl
    method_1945(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._obs
            method_531: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 789 obf: bootstrap._obs
            method_531: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1795();
            if (var1 === undefined || (arg1.method_531 as ((arg0: typeof var1) => boolean) & typeof arg1.method_531)(var1) || (arg3 !== undefined && (arg3.method_531 as ((arg0: typeof var1) => boolean) & typeof arg3.method_531)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1945(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.caf._gtx
    method_1946(
        arg0: number,
        arg1: {
            // 789 obf: bootstrap._obs
            method_531: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1795();
            if (var1 === undefined || (arg1.method_531 as ((arg0: typeof var1) => boolean) & typeof arg1.method_531)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1946(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 789 obf: bootstrap.caf._dpn
    method_533(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_1391()) {
            if (this.entity.method_533 !== undefined) {
                if ((this.entity.method_533 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_533)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1795();
                if (var1 !== undefined) {
                    if (var1.method_533(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_533(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 789 obf: bootstrap.caf._gtz
    method_1947(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1947();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 789 obf: bootstrap.caf._gua
    method_1934(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 789 obf: bootstrap.caf.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_117, arg0);
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gub
    method_1797(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_117);
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gud
    method_1954(arg0: number, arg1: number, arg2: number): void {
        this.field_117[0] = arg0;
        this.field_117[1] = arg1;
        this.field_117[2] = arg2;
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gue
    method_1801(arg0: number): void {
        this.field_117[1] = arg0;
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gug
    method_1955(): number {
        return this.field_117[1];
    }

    // 789 obf: bootstrap.caf._guh
    method_422(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_117, arg0);
    }

    // 789 obf: bootstrap.caf._guj
    method_1435(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_117;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1435() as unknown[], this.field_117, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 789 obf: bootstrap.caf.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_371(this.rotation, arg0);
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gul
    method_1804(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gun
    method_1956(arg0: number): void {
        quat4.method_567(field_5386, arg0, this.rotation);
        this.method_1947();
    }

    // 789 obf: bootstrap.caf._gup
    method_780(arg0: number[] | Float32Array<ArrayBufferLike>): number[] | Float32Array<ArrayBufferLike> {
        return quat4.set(this.rotation, arg0);
    }

    // 789 obf: bootstrap.caf._gur
    method_1957(): number {
        const var1 = this.method_1949();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_414(var1, field_5387, field_5385);
        const var5 = Math.atan2(field_5385[2], field_5385[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 789 obf: bootstrap.caf._gus
    method_1949(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_429(this.rotation, this.field_117, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_371(this.parent.method_1949(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 789 obf: bootstrap.caf._guu
    method_1958(arg0: number[]): void {
        const var1 = this.method_1795();
        if (var1 !== undefined) {
            var1.method_529(field_5385);
            this.field_2157 = arg0[2] * field_5385[0] + arg0[6] * field_5385[1] + arg0[10] * field_5385[2] + arg0[14];
        } else {
            vec3.set(this.method_1435(), field_5385);
            this.field_2157 = arg0[2] * field_5385[0] + arg0[6] * field_5385[1] + arg0[10] * field_5385[2] + arg0[14];
        }
    }

    // 789 obf: bootstrap.caf._guw
    method_1850(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_714 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_541: () => void;
                        method_526: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_714);
            } else {
                (
                    this.worldAABB.method_524 as ((arg0: {
                        method_541: () => void;
                        method_526: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_524
                )(this.field_714);
            }
            this.worldAABB.transform(this.method_1949());
        }
        this.aabbUpdated = true;
    }

    // 789 obf: bootstrap.caf._guy
    method_1948(arg0: unknown): undefined {
        if (this.field_714 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1948(true);
                }
                const var3 = var2.method_1005();
                if (var3 !== undefined) {
                    var2.method_422(field_5385);
                    var3.translate(field_5385);
                    this.field_714.method_526(var3);
                    var3.translate((vec3.method_372 as ((arg0: typeof field_5385) => number[]) & typeof vec3.method_372)(field_5385));
                }
            }
            this.aabbUpdated = false;
        }
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
