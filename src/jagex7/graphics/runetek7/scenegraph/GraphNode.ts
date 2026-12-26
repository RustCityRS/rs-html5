import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// Candidate method: _beq = reset
// Candidate method: _dov = visibilityTest2
// Candidate method: _doz = intersectLine
// Candidate method: _fvd = setAABB
// Candidate method: _gyg = addChild
// Candidate method: _gyi = visibilityTest
// Candidate method: _gyj = makeTreeInvalid
// Candidate method: _gyn = setPositionXYZ
// Candidate method: _gyu = getWorldTranslation
// Candidate method: _gyz = getYaw
// Candidate method: _gza = getWorldTransform
// Candidate method: _gzc = computeEyeDepth
// Candidate method: _gzd = calculateBounds
// Candidate method: _gze = unionAABBWithChildren
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bgm.b
const field_5432 = vec3.create();
// 854 obf: bootstrap.bgm.a
const field_5433 = new Float32Array([0, 1, 0]);
// 854 obf: bootstrap.bgm.d
const field_5434 = new Float32Array([1, 0, 0]);

// 854 obf: bootstrap.bgm
export class GraphNode {
    // 854 obf: bootstrap.bgm.parent
    parent: { removeChild: (arg0: GraphNode) => void; method_1488: () => unknown; method_1758: () => Float32Array | number[] } | undefined;
    // 854 obf: bootstrap.bgm._gxh
    private children:
        | {
              method_64: () => void;
              method_1754: (
                  arg0: number,
                  arg1: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1755: (
                  arg0: number,
                  arg1: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_74: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1756: () => void;
              method_1757: (arg0: boolean) => void;
              method_89: () => { translate: (arg0: unknown) => void };
              method_48: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 854 obf: bootstrap.bgm._fde
    rotation: Float32Array;
    // 854 obf: bootstrap.bgm._gxi
    readonly field_1468: Float32Array;
    // 854 obf: bootstrap.bgm._gxk
    private worldPosition: Float32Array;
    // 854 obf: bootstrap.bgm._gxl
    private worldPositionDirty: boolean;
    // 854 obf: bootstrap.bgm._gxn
    private readonly worldTransform: Float32Array;
    // 854 obf: bootstrap.bgm._gxp
    private worldTransformDirty: boolean;
    // 854 obf: bootstrap.bgm._gxr
    aabbUpdated: boolean;
    // 854 obf: bootstrap.bgm._gxs
    field_48: { method_82: () => void; method_67: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 854 obf: bootstrap.bgm._gxu
    private worldAABB: AABB | undefined;
    // 854 obf: bootstrap.bgm._fau
    entity: { method_989: () => boolean; method_74: unknown } | undefined;
    // 854 obf: bootstrap.bgm._gxv
    private field_1738: number;
    // 854 obf: bootstrap.bgm._gxw
    private readonly visibilityTestCycles: Int32Array;

    // 854 obf: bootstrap.bgm.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.method_706(this.rotation);
        this.field_1468 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.field_48 = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.field_1738 = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 854 obf: bootstrap.bgm._jl
    method_302(): void {
        (mat4 as typeof mat4 & { method_82: (arg0: Float32Array<ArrayBufferLike>) => void }).method_82(this.worldTransform);
        if (this.field_48 !== undefined) {
            this.field_48.method_82();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.method_82();
        }
    }

    // 854 obf: bootstrap.bgm._gxx
    method_853():
        | {
              method_64: () => void;
              method_1754: (
                  arg0: number,
                  arg1: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: undefined) => boolean;
                  }
              ) => void;
              method_1755: (
                  arg0: number,
                  arg1: {
                      // 854 obf: bootstrap._oox
                      method_72: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              method_74: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              method_1756: () => void;
              method_1757: (arg0: boolean) => void;
              method_89: () => { translate: (arg0: unknown) => void };
              method_48: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 854 obf: bootstrap.bgm._gxz
    method_1759(): void {
        this.aabbUpdated = false;
    }

    // 854 obf: bootstrap.bgm._fvc
    method_89(): { method_82: () => void; method_67: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.field_48;
    }

    // 854 obf: bootstrap.bgm._fvd
    method_1458(arg0: Float32Array): void {
        if (this.field_48 !== undefined) {
            this.field_48.method_82();
        }
        (this.field_48 as
            | { method_82: () => void; method_67: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyb
    method_1561(): AABB | undefined {
        this.method_1760();
        return this.worldAABB;
    }

    // 854 obf: bootstrap.bgm._gyc
    method_1761(arg0: unknown): void {
        this.entity = arg0 as { method_989: () => boolean; method_74: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 854 obf: bootstrap.bgm._gyd
    method_1762(): unknown {
        return this.entity;
    }

    // 854 obf: bootstrap.bgm._gye
    method_1763(): number {
        return this.field_1738;
    }

    // 854 obf: bootstrap.bgm._beq
    method_64(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_64();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 854 obf: bootstrap.bgm._gyf
    method_1708(): boolean {
        return this.parent !== undefined;
    }

    // 854 obf: bootstrap.bgm._gyg
    method_854(arg0: {
        method_1445: (arg0: GraphNode) => void;
        method_64: () => void;
        method_1754: (
            arg0: number,
            arg1: { method_72: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { method_72: (arg0: undefined) => boolean }
        ) => void;
        method_1755: (arg0: number, arg1: { method_72: (arg0: Rect) => boolean }, arg2: number) => void;
        method_74: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        method_1756: () => void;
        method_1757: (arg0: boolean) => void;
        method_89: () => { translate: (arg0: unknown) => void };
        method_48: (arg0: Float32Array) => void;
    }): void {
        arg0.method_1445(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 854 obf: bootstrap._beq
                method_64: () => void;

                // 854 obf: bootstrap._dov
                method_1754: (
                    arg0: number,
                    arg1: {
                        // 854 obf: bootstrap._oox
                        method_72: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 854 obf: bootstrap._oox
                        method_72: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 854 obf: bootstrap._gyi
                method_1755: (
                    arg0: number,
                    arg1: {
                        // 854 obf: bootstrap._oox
                        method_72: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 854 obf: bootstrap._doz
                method_74: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 854 obf: bootstrap._gyj
                method_1756: () => void;

                // 854 obf: bootstrap._gze
                method_1757: (arg0: boolean) => void;

                // 854 obf: bootstrap._fvc
                method_89: () => { translate: (arg0: unknown) => void };

                // 854 obf: bootstrap._gys
                method_48: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 854 obf: bootstrap.bgm.removeChild
    removeChild(arg0: { method_1445: (arg0: undefined) => void }): void {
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
        arg0.method_1445(undefined);
    }

    // 854 obf: bootstrap.bgm._gyh
    method_1764(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 854 obf: bootstrap.bgm._fuh
    method_1445(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._dov
    method_1754(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._oox
            method_72: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 854 obf: bootstrap._oox
            method_72: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1561();
            if (var1 === undefined || (arg1.method_72 as ((arg0: typeof var1) => boolean) & typeof arg1.method_72)(var1) || (arg3 !== undefined && (arg3.method_72 as ((arg0: typeof var1) => boolean) & typeof arg3.method_72)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1754(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.bgm._gyi
    method_1755(
        arg0: number,
        arg1: {
            // 854 obf: bootstrap._oox
            method_72: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.method_1561();
            if (var1 === undefined || (arg1.method_72 as ((arg0: typeof var1) => boolean) & typeof arg1.method_72)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].method_1755(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 854 obf: bootstrap.bgm._doz
    method_74(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_989()) {
            if (this.entity.method_74 !== undefined) {
                if ((this.entity.method_74 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.method_74)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.method_1561();
                if (var1 !== undefined) {
                    if (var1.method_74(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].method_74(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 854 obf: bootstrap.bgm._gyj
    method_1756(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].method_1756();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 854 obf: bootstrap.bgm._gyk
    method_1765(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 854 obf: bootstrap.bgm.translate
    translate(arg0: unknown): void {
        (vec3.add as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.add)(this.field_1468, arg0);
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyl
    method_1766(arg0: unknown): void {
        vec3.set(arg0 as unknown[], this.field_1468);
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyn
    method_1706(arg0: number, arg1: number, arg2: number): void {
        this.field_1468[0] = arg0;
        this.field_1468[1] = arg1;
        this.field_1468[2] = arg2;
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyp
    method_1767(arg0: number): void {
        this.field_1468[1] = arg0;
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyr
    method_1768(): number {
        return this.field_1468[1];
    }

    // 854 obf: bootstrap.bgm._gys
    method_48(arg0: unknown): void {
        (vec3.set as ((arg0_2: Float32Array<ArrayBufferLike>, arg1: typeof arg0) => unknown[]) & typeof vec3.set)(this.field_1468, arg0);
    }

    // 854 obf: bootstrap.bgm._gyu
    method_1488(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_1468;
            } else {
                (
                    vec3.add as ((arg0: unknown[], arg1: Float32Array<ArrayBufferLike>, arg2: Float32Array<ArrayBufferLike>) => unknown[]) &
                        typeof vec3.add
                )(this.parent.method_1488() as unknown[], this.field_1468, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 854 obf: bootstrap.bgm.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.method_24(this.rotation, arg0);
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyv
    method_1769(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyw
    method_1705(arg0: number): void {
        quat4.method_705(field_5433, arg0, this.rotation);
        this.method_1756();
    }

    // 854 obf: bootstrap.bgm._gyy
    method_831(arg0: number[] | Float32Array<ArrayBufferLike>): number[] | Float32Array<ArrayBufferLike> {
        return quat4.set(this.rotation, arg0);
    }

    // 854 obf: bootstrap.bgm._gyz
    method_1770(): number {
        const var1 = this.method_1758();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.method_40(var1, field_5434, field_5432);
        const var5 = Math.atan2(field_5432[2], field_5432[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 854 obf: bootstrap.bgm._gza
    method_1758(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.method_55(this.rotation, this.field_1468, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.method_24(this.parent.method_1758(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 854 obf: bootstrap.bgm._gzc
    method_1771(arg0: number[]): void {
        const var1 = this.method_1561();
        if (var1 !== undefined) {
            var1.method_70(field_5432);
            this.field_1738 = arg0[2] * field_5432[0] + arg0[6] * field_5432[1] + arg0[10] * field_5432[2] + arg0[14];
        } else {
            vec3.set(this.method_1488(), field_5432);
            this.field_1738 = arg0[2] * field_5432[0] + arg0[6] * field_5432[1] + arg0[10] * field_5432[2] + arg0[14];
        }
    }

    // 854 obf: bootstrap.bgm._gzd
    method_1760(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.field_48 !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        method_82: () => void;
                        method_67: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.field_48);
            } else {
                (
                    this.worldAABB.method_65 as ((arg0: {
                        method_82: () => void;
                        method_67: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.method_65
                )(this.field_48);
            }
            this.worldAABB.transform(this.method_1758());
        }
        this.aabbUpdated = true;
    }

    // 854 obf: bootstrap.bgm._gze
    method_1757(arg0: unknown): undefined {
        if (this.field_48 === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.method_1757(true);
                }
                const var3 = var2.method_89();
                if (var3 !== undefined) {
                    var2.method_48(field_5432);
                    var3.translate(field_5432);
                    this.field_48.method_67(var3);
                    var3.translate((vec3.method_25 as ((arg0: typeof field_5432) => number[]) & typeof vec3.method_25)(field_5432));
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
