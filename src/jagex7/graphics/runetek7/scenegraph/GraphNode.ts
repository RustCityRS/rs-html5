import type { Rect } from '../../../math/primitives/Rect';
import { mat4 } from '../../../glMatrix/mat4';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { AABB } from '../../../math/primitives/AABB';

// 858 obf: bootstrap.cac.b
const field_3631 = vec3.create();
// 858 obf: bootstrap.cac.a
const field_3632 = new Float32Array([0, 1, 0]);
// 858 obf: bootstrap.cac.d
const field_3633 = new Float32Array([1, 0, 0]);

// 858 obf: bootstrap.cac
export class GraphNode {
    // 858 obf: bootstrap.cac.parent
    parent: GraphNode | undefined;
    // 858 obf: bootstrap.cac._gwd
    private children:
        | {
              reset: () => void;
              visibilityTest2: (
                  arg0: number,
                  arg1: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: undefined) => boolean;
                  }
              ) => void;
              visibilityTest: (
                  arg0: number,
                  arg1: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              makeTreeInvalid: () => void;
              unionAABBWithChildren: (arg0: boolean) => void;
              getAABB: () => { translate: (arg0: unknown) => void };
              getTranslation: (arg0: Float32Array) => void;
          }[]
        | undefined;
    // 858 obf: bootstrap.cac._fcf
    rotation: Float32Array;
    // 858 obf: bootstrap.cac._gwe
    readonly field_851: Float32Array;
    // 858 obf: bootstrap.cac._gwg
    private worldPosition: Float32Array;
    // 858 obf: bootstrap.cac._gwi
    private worldPositionDirty: boolean;
    // 858 obf: bootstrap.cac._gwj
    private readonly worldTransform: Float32Array;
    // 858 obf: bootstrap.cac._gwl
    private worldTransformDirty: boolean;
    // 858 obf: bootstrap.cac._gwn
    aabbUpdated: boolean;
    // 858 obf: bootstrap.cac._gwp
    aabb: { recycle: () => void; addBox: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined;
    // 858 obf: bootstrap.cac._gwq
    private worldAABB: AABB | undefined;
    // 858 obf: bootstrap.cac._ezz
    entity: { method_920: () => boolean; intersectLine: unknown } | undefined;
    // 858 obf: bootstrap.cac._gws
    private eyeDepth: number;
    // 858 obf: bootstrap.cac._gwt
    private readonly visibilityTestCycles: Int32Array;

    // 858 obf: bootstrap.cac.<init>
    constructor() {
        this.parent = undefined;
        this.children = undefined;
        this.rotation = quat4.create();
        quat4.calculateW(this.rotation);
        this.field_851 = vec3.create();
        this.worldPosition = vec3.create();
        this.worldPositionDirty = true;
        this.worldTransform = mat4.create();
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
        this.aabb = undefined;
        this.worldAABB = undefined;
        this.entity = undefined;
        this.eyeDepth = 0;
        this.visibilityTestCycles = new Int32Array(3);
        this.visibilityTestCycles[0] = this.visibilityTestCycles[1] = this.visibilityTestCycles[2] = -1;
    }

    // 858 obf: bootstrap.cac._iv
    destroy(): void {
        (mat4 as typeof mat4 & { recycle: (arg0: Float32Array<ArrayBufferLike>) => void }).recycle(this.worldTransform);
        if (this.aabb !== undefined) {
            this.aabb.recycle();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.recycle();
        }
    }

    // 858 obf: bootstrap.cac._gwu
    getChildren():
        | {
              reset: () => void;
              visibilityTest2: (
                  arg0: number,
                  arg1: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: undefined) => boolean;
                  },
                  arg2: number,
                  arg3: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: undefined) => boolean;
                  }
              ) => void;
              visibilityTest: (
                  arg0: number,
                  arg1: {
                      // 858 obf: bootstrap._oov
                      intersectsBox: (arg0: Rect) => boolean;
                  },
                  arg2: number
              ) => void;
              intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
              makeTreeInvalid: () => void;
              unionAABBWithChildren: (arg0: boolean) => void;
              getAABB: () => { translate: (arg0: unknown) => void };
              getTranslation: (arg0: Float32Array) => void;
          }[]
        | undefined {
        return this.children;
    }

    // 858 obf: bootstrap.cac._gww
    isBoundingBoxUpdated(): void {
        this.aabbUpdated = false;
    }

    // 858 obf: bootstrap.cac._fup
    getAABB(): { recycle: () => void; addBox: (arg0: { translate: (arg0: unknown) => void }) => void } | undefined {
        return this.aabb;
    }

    // 858 obf: bootstrap.cac._fuq
    setAABB(arg0: Float32Array): void {
        if (this.aabb !== undefined) {
            this.aabb.recycle();
        }
        (this.aabb as
            | { recycle: () => void; addBox: (arg0: { translate: (arg0: unknown) => void }) => void }
            | Float32Array<ArrayBufferLike>
            | undefined) = arg0;
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gwy
    getWorldBoundingBox(): AABB | undefined {
        this.calculateBounds();
        return this.worldAABB;
    }

    // 858 obf: bootstrap.cac._gxa
    setEntity(arg0: unknown): void {
        this.entity = arg0 as { method_920: () => boolean; intersectLine: unknown } | undefined;
        this.aabbUpdated = false;
    }

    // 858 obf: bootstrap.cac._gxc
    getEntity(): unknown {
        return this.entity;
    }

    // 858 obf: bootstrap.cac._gxe
    getEyeDepth(): number {
        return this.eyeDepth;
    }

    // 858 obf: bootstrap.cac._bff
    reset(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].reset();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    // 858 obf: bootstrap.cac._gxg
    hasParent(): boolean {
        return this.parent !== undefined;
    }

    // 858 obf: bootstrap.cac._gxh
    addChild(arg0: {
        setParent: (arg0: GraphNode) => void;
        reset: () => void;
        visibilityTest2: (
            arg0: number,
            arg1: { intersectsBox: (arg0: undefined) => boolean },
            arg2: number,
            arg3: { intersectsBox: (arg0: undefined) => boolean }
        ) => void;
        visibilityTest: (arg0: number, arg1: { intersectsBox: (arg0: Rect) => boolean }, arg2: number) => void;
        intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;
        makeTreeInvalid: () => void;
        unionAABBWithChildren: (arg0: boolean) => void;
        getAABB: () => { translate: (arg0: unknown) => void };
        getTranslation: (arg0: Float32Array) => void;
    }): void {
        arg0.setParent(this);
        if (this.children === undefined) {
            this.children = new Array<{
                // 858 obf: bootstrap._bff
                reset: () => void;

                // 858 obf: bootstrap._doy
                visibilityTest2: (
                    arg0: number,
                    arg1: {
                        // 858 obf: bootstrap._oov
                        intersectsBox: (arg0: undefined) => boolean;
                    },
                    arg2: number,
                    arg3: {
                        // 858 obf: bootstrap._oov
                        intersectsBox: (arg0: undefined) => boolean;
                    }
                ) => void;

                // 858 obf: bootstrap._gxk
                visibilityTest: (
                    arg0: number,
                    arg1: {
                        // 858 obf: bootstrap._oov
                        intersectsBox: (arg0: Rect) => boolean;
                    },
                    arg2: number
                ) => void;

                // 858 obf: bootstrap._dpb
                intersectLine: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown) => boolean;

                // 858 obf: bootstrap._gxl
                makeTreeInvalid: () => void;

                // 858 obf: bootstrap._gyh
                unionAABBWithChildren: (arg0: boolean) => void;

                // 858 obf: bootstrap._fup
                getAABB: () => { translate: (arg0: unknown) => void };

                // 858 obf: bootstrap._gxu
                getTranslation: (arg0: Float32Array) => void;
            }>(0);
        }
        this.children[this.children.length] = arg0;
        this.aabbUpdated = false;
    }

    // 858 obf: bootstrap.cac.removeChild
    removeChild(arg0: { setParent: (arg0: undefined) => void }): void {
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
        arg0.setParent(undefined);
    }

    // 858 obf: bootstrap.cac._gxj
    removeFromParent(): void {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    // 858 obf: bootstrap.cac._ftv
    setParent(arg0: GraphNode | undefined): void {
        this.parent = arg0;
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._doy
    visibilityTest2(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._oov
            intersectsBox: (arg0: undefined) => boolean;
        },
        arg2: number,
        arg3?: {
            // 858 obf: bootstrap._oov
            intersectsBox: (arg0: undefined) => boolean;
        }
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.getWorldBoundingBox();
            if (var1 === undefined || (arg1.intersectsBox as ((arg0: typeof var1) => boolean) & typeof arg1.intersectsBox)(var1) || (arg3 !== undefined && (arg3.intersectsBox as ((arg0: typeof var1) => boolean) & typeof arg3.intersectsBox)(var1))) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].visibilityTest2(arg0, arg1, arg2, arg3!);
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.cac._gxk
    visibilityTest(
        arg0: number,
        arg1: {
            // 858 obf: bootstrap._oov
            intersectsBox: (arg0: Rect) => boolean;
        },
        arg2: number
    ): void {
        if (arg2 === 0 || this.visibilityTestCycles[arg2 - 1] === arg0) {
            const var1 = this.getWorldBoundingBox();
            if (var1 === undefined || (arg1.intersectsBox as ((arg0: typeof var1) => boolean) & typeof arg1.intersectsBox)(var1)) {
                this.visibilityTestCycles[arg2] = arg0;
                if (this.children !== undefined) {
                    for (let var2 = 0; var2 < this.children.length; var2++) {
                        this.children[var2].visibilityTest(arg0, arg1, arg2);
                    }
                }
            }
        }
    }

    // 858 obf: bootstrap.cac._dpb
    intersectLine(arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: unknown): boolean {
        if (arg3 !== -1 && this.visibilityTestCycles[arg3] !== arg2) {
            return false;
        }
        if (this.entity !== undefined && this.entity.method_920()) {
            if (this.entity.intersectLine !== undefined) {
                if ((this.entity.intersectLine as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2: typeof arg4) => unknown) & typeof this.entity.intersectLine)(arg0, arg1, arg4)) {
                    return true;
                }
            } else {
                const var1 = this.getWorldBoundingBox();
                if (var1 !== undefined) {
                    if ((var1 as typeof var1 & { intersectLine: (arg0: unknown, arg1: unknown) => unknown }).intersectLine(arg0, arg1)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let var2 = 0; var2 < this.children.length; var2++) {
                if (this.children[var2].intersectLine(arg0, arg1, arg2, arg3, arg4)) {
                    return true;
                }
            }
        }
        return false;
    }

    // 858 obf: bootstrap.cac._gxl
    makeTreeInvalid(): void {
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                this.children[var1].makeTreeInvalid();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    // 858 obf: bootstrap.cac._gxn
    getVisibilityTestCycle(arg0: number): number {
        return this.visibilityTestCycles[arg0];
    }

    // 858 obf: bootstrap.cac.translate
    translate(arg0: Float32Array | Float64Array | number[]): void {
        vec3.add(this.field_851, arg0);
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxp
    method_1139(arg0: Float32Array | Float64Array | number[]): void {
        vec3.set(arg0, this.field_851);
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxq
    setPositionXYZ(arg0: number, arg1: number, arg2: number): void {
        this.field_851[0] = arg0;
        this.field_851[1] = arg1;
        this.field_851[2] = arg2;
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxs
    setPositionY(arg0: number): void {
        this.field_851[1] = arg0;
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxt
    getPositionY(): number {
        return this.field_851[1];
    }

    // 858 obf: bootstrap.cac._gxu
    getTranslation(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        vec3.set(this.field_851, arg0);
    }

    // 858 obf: bootstrap.cac._gxv
    getWorldTranslation(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.field_851;
            } else {
                vec3.add(this.parent.getWorldTranslation(), this.field_851, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    // 858 obf: bootstrap.cac.rotate
    rotate(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.multiply(this.rotation, arg0);
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxx
    setRotationQuat(arg0: number[] | Float32Array<ArrayBufferLike>): void {
        quat4.set(arg0, this.rotation);
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gxz
    setRotationAngle(arg0: number): void {
        quat4.fromAngleAxis(field_3632, arg0, this.rotation);
        this.makeTreeInvalid();
    }

    // 858 obf: bootstrap.cac._gya
    getRotationQuat(arg0: number[] | Float32Array<ArrayBufferLike>): number[] | Float32Array<ArrayBufferLike> {
        return quat4.set(this.rotation, arg0);
    }

    // 858 obf: bootstrap.cac._gyb
    getYaw(): number {
        const var1 = this.getWorldTransform();
        const var2 = var1[12];
        var1[12] = 0;
        const var3 = var1[13];
        var1[13] = 0;
        const var4 = var1[14];
        var1[14] = 0;
        mat4.multiplyVec3(var1, field_3633, field_3631);
        const var5 = Math.atan2(field_3631[2], field_3631[0]);
        var1[12] = var2;
        var1[13] = var3;
        var1[14] = var4;
        return var5;
    }

    // 858 obf: bootstrap.cac._gyc
    getWorldTransform(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.fromRotationTranslation(this.rotation, this.field_851, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.multiply(this.parent.getWorldTransform(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    // 858 obf: bootstrap.cac._gye
    computeEyeDepth(arg0: number[]): void {
        const var1 = this.getWorldBoundingBox();
        if (var1 !== undefined) {
            var1.getCenter(field_3631);
            this.eyeDepth = arg0[2] * field_3631[0] + arg0[6] * field_3631[1] + arg0[10] * field_3631[2] + arg0[14];
        } else {
            vec3.set(this.getWorldTranslation(), field_3631);
            this.eyeDepth = arg0[2] * field_3631[0] + arg0[6] * field_3631[1] + arg0[10] * field_3631[2] + arg0[14];
        }
    }

    // 858 obf: bootstrap.cac._gyg
    calculateBounds(): undefined {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.aabb !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = (
                    AABB as ((arg0: {
                        recycle: () => void;
                        addBox: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => ReturnType<typeof AABB>) &
                        typeof AABB
                )(this.aabb);
            } else {
                (
                    this.worldAABB.setAabb as ((arg0: {
                        recycle: () => void;
                        addBox: (arg0: { translate: (arg0: unknown) => void }) => void;
                    }) => void) &
                        typeof this.worldAABB.setAabb
                )(this.aabb);
            }
            this.worldAABB.transform(this.getWorldTransform());
        }
        this.aabbUpdated = true;
    }

    // 858 obf: bootstrap.cac._gyh
    unionAABBWithChildren(arg0: unknown): undefined {
        if (this.aabb === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let var1 = 0; var1 < this.children.length; var1++) {
                const var2 = this.children[var1];
                if (arg0) {
                    var2.unionAABBWithChildren(true);
                }
                const var3 = var2.getAABB();
                if (var3 !== undefined) {
                    var2.getTranslation(field_3631);
                    var3.translate(field_3631);
                    this.aabb.addBox(var3);
                    var3.translate(vec3.negate(field_3631));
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
