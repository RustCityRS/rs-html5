// 858 bootstrap.cac (module 362)
import type { ViewTransforms } from '../../view/ViewTransforms';
import type { DrawableQueueManager } from '../renderer/DrawableQueueManager';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { mat4 } from '../../../glMatrix/mat4';
import { AABB } from '../../../math/primitives/AABB';
import type { NumericArray } from '../../../glMatrix/NumericArray';
import type { Entity } from '../../../game/runetek5/scene/Entity';

export interface BoundingVolume {
    intersectsBox(box: AABB): boolean;
}
export interface IntersectionOptions {
    member4197?: number;
}
interface GraphEntity extends Entity {
    gatherDrawCommands?(
        queue: DrawableQueueManager,
        transforms: ViewTransforms,
        worldTransform: Float32Array,
        level: number,
        alphaMode?: number
    ): void;
    mainDraw?(transforms: ViewTransforms, worldTransform: Float32Array, level: number, alphaMode?: number): void;
    intersectLine?(start: ArrayLike<number>, end: ArrayLike<number>, options?: IntersectionOptions): boolean;
}

const tempVector = vec3.create();
const UP = new Float32Array([0, 1, 0]);
const RIGHT = new Float32Array([1, 0, 0]);

export class GraphNode {
    parent?: GraphNode;
    children?: GraphNode[];

    readonly rotation: Float32Array;
    readonly position: Float32Array;

    worldPosition: Float32Array;
    worldPositionDirty: boolean;
    worldTransform: Float32Array | undefined;
    worldTransformDirty: boolean;
    aabbUpdated: boolean;
    aabb?: AABB;
    worldAABB?: AABB;
    entity?: GraphEntity;
    eyeDepth: number;

    readonly visibilityTestCycles: Int32Array;

    constructor() {
        this.rotation = quat4.create();
        quat4.calculateW(this.rotation);
        this.position = vec3.create();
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

    destroy() {
        this.worldTransform = undefined;
        if (this.aabb !== undefined) {
            this.aabb.recycle();
        }
        if (this.worldAABB !== undefined) {
            this.worldAABB.recycle();
        }
    }

    getChildren() {
        return this.children;
    }

    isBoundingBoxUpdated() {
        this.aabbUpdated = false;
    }

    getAABB() {
        return this.aabb;
    }

    setAABB(aabb: AABB | undefined) {
        if (this.aabb !== undefined) {
            this.aabb.recycle();
        }
        this.aabb = aabb;
        this.makeTreeInvalid();
    }

    getWorldBoundingBox() {
        this.calculateBounds();
        return this.worldAABB;
    }

    setEntity(entity: GraphEntity | undefined) {
        this.entity = entity;
        this.aabbUpdated = false;
    }

    getEntity() {
        return this.entity;
    }

    getEyeDepth() {
        return this.eyeDepth;
    }

    reset() {
        if (this.children !== undefined) {
            for (let childIndex = 0; childIndex < this.children.length; childIndex++) {
                this.children[childIndex].reset();
            }
        }
        this.parent = undefined;
        this.children = undefined;
    }

    hasParent() {
        return this.parent !== undefined;
    }

    addChild(node: GraphNode) {
        node.setParent(this);
        if (this.children === undefined) {
            this.children = new Array(0);
        }
        this.children[this.children.length] = node;
        this.aabbUpdated = false;
    }

    removeChild(node: GraphNode) {
        if (this.children !== undefined) {
            for (let childIndex = 0; childIndex < this.children.length; childIndex++) {
                if (this.children[childIndex] === node) {
                    if (this.children.length === 1) {
                        this.children = undefined;
                    } else {
                        this.children.splice(childIndex, 1);
                    }
                    this.aabbUpdated = false;
                    break;
                }
            }
        }
        node.setParent(undefined);
    }

    removeFromParent() {
        if (this.parent !== undefined) {
            this.parent.removeChild(this);
        }
    }

    setParent(parent: GraphNode | undefined) {
        this.parent = parent;
        this.makeTreeInvalid();
    }

    visibilityTest2(cycle: number, frustum: BoundingVolume, targetIndex: number, secondary?: BoundingVolume): void {
        if (targetIndex === 0 || this.visibilityTestCycles[targetIndex - 1] === cycle) {
            const aabb = this.getWorldBoundingBox();
            if (aabb === undefined || frustum.intersectsBox(aabb) || (secondary !== undefined && secondary.intersectsBox(aabb))) {
                this.visibilityTestCycles[targetIndex] = cycle;
                if (this.children !== undefined) {
                    for (let childIndex = 0; childIndex < this.children.length; childIndex++) {
                        this.children[childIndex].visibilityTest2(cycle, frustum, targetIndex, secondary);
                    }
                }
            }
        }
    }

    visibilityTest(cycle: number, frustumBox: BoundingVolume, targetIndex: number): void {
        if (targetIndex === 0 || this.visibilityTestCycles[targetIndex - 1] === cycle) {
            const worldAABB = this.getWorldBoundingBox();
            if (worldAABB === undefined || frustumBox.intersectsBox(worldAABB)) {
                this.visibilityTestCycles[targetIndex] = cycle;
                if (this.children !== undefined) {
                    for (let childIndex = 0; childIndex < this.children.length; childIndex++) {
                        this.children[childIndex].visibilityTest(cycle, frustumBox, targetIndex);
                    }
                }
            }
        }
    }

    intersectLine(
        p1: ArrayLike<number>,
        p2: ArrayLike<number>,
        cycle: number,
        targetIndex: number,
        options?: IntersectionOptions
    ): boolean {
        if (targetIndex !== -1 && this.visibilityTestCycles[targetIndex] !== cycle) {
            return false;
        }
        if (this.entity !== undefined && this.entity.member3630()) {
            if (this.entity.intersectLine !== undefined) {
                if (this.entity.intersectLine(p1, p2, options)) {
                    return true;
                }
            } else {
                const worldAABB = this.getWorldBoundingBox();
                if (worldAABB !== undefined) {
                    if (worldAABB.intersectLine(p1, p2)) {
                        return true;
                    }
                }
            }
        }
        if (this.children !== undefined) {
            for (let j = 0; j < this.children.length; j++) {
                if (this.children[j].intersectLine(p1, p2, cycle, targetIndex, options)) {
                    return true;
                }
            }
        }
        return false;
    }

    makeTreeInvalid() {
        if (this.children !== undefined) {
            for (let e = 0; e < this.children.length; e++) {
                this.children[e].makeTreeInvalid();
            }
        }
        this.worldPositionDirty = true;
        this.worldTransformDirty = true;
        this.aabbUpdated = false;
    }

    getVisibilityTestCycle(targetIndex?: number) {
        return this.visibilityTestCycles[targetIndex];
    }

    translate(vec: ArrayLike<number>) {
        vec3.add(this.position, vec);
        this.makeTreeInvalid();
    }

    setPosition(vec: ArrayLike<number>) {
        vec3.set(vec, this.position);
        this.makeTreeInvalid();
    }

    setPositionXYZ(x: number, y: number, z: number) {
        this.position[0] = x;
        this.position[1] = y;
        this.position[2] = z;
        this.makeTreeInvalid();
    }

    setPositionY(y: number) {
        this.position[1] = y;
        this.makeTreeInvalid();
    }

    getPositionY() {
        return this.position[1];
    }

    getTranslation(dest: NumericArray) {
        vec3.set(this.position, dest);
    }

    getWorldTranslation(): Float32Array {
        if (!this.worldPositionDirty) {
            return this.worldPosition;
        } else {
            if (this.parent === undefined) {
                this.worldPosition = this.position;
            } else {
                vec3.add(this.parent.getWorldTranslation(), this.position, this.worldPosition);
            }
            this.worldPositionDirty = false;
            return this.worldPosition;
        }
    }

    rotate(quat: ArrayLike<number>) {
        quat4.multiply(this.rotation, quat);
        this.makeTreeInvalid();
    }

    setRotationQuat(quat: ArrayLike<number>) {
        quat4.set(quat, this.rotation);
        this.makeTreeInvalid();
    }

    setRotationAngle(angle: number) {
        quat4.fromAngleAxis(UP, angle, this.rotation);
        this.makeTreeInvalid();
    }

    getRotationQuat<T extends NumericArray>(quat: T): T {
        return quat4.set(this.rotation, quat);
    }

    getYaw() {
        const worldTransform = this.getWorldTransform();
        const tx = worldTransform[12];
        worldTransform[12] = 0;
        const ty = worldTransform[13];
        worldTransform[13] = 0;
        const tz = worldTransform[14];
        worldTransform[14] = 0;
        mat4.multiplyVec3(worldTransform, RIGHT, tempVector);
        const yawAngle = Math.atan2(tempVector[2], tempVector[0]);
        worldTransform[12] = tx;
        worldTransform[13] = ty;
        worldTransform[14] = tz;
        return yawAngle;
    }

    getWorldTransform(): Float32Array {
        if (!this.worldTransformDirty) {
            return this.worldTransform;
        }
        mat4.fromRotationTranslation(this.rotation, this.position, this.worldTransform);
        if (this.parent !== undefined) {
            mat4.multiply(this.parent.getWorldTransform(), this.worldTransform, this.worldTransform);
        }
        this.worldTransformDirty = false;
        return this.worldTransform;
    }

    computeEyeDepth(viewMatrix: ArrayLike<number>) {
        const worldAABB = this.getWorldBoundingBox();
        if (worldAABB !== undefined) {
            worldAABB.getCenter(tempVector);
            this.eyeDepth = viewMatrix[2] * tempVector[0] + viewMatrix[6] * tempVector[1] + viewMatrix[10] * tempVector[2] + viewMatrix[14];
        } else {
            vec3.set(this.getWorldTranslation(), tempVector);
            this.eyeDepth = viewMatrix[2] * tempVector[0] + viewMatrix[6] * tempVector[1] + viewMatrix[10] * tempVector[2] + viewMatrix[14];
        }
    }

    calculateBounds() {
        if (this.aabbUpdated === true) {
            return;
        }
        if (this.aabb !== undefined) {
            if (this.worldAABB === undefined) {
                this.worldAABB = AABB.acquire(this.aabb);
            } else {
                this.worldAABB.setAabb(this.aabb);
            }
            this.worldAABB.transform(this.getWorldTransform());
        }
        this.aabbUpdated = true;
    }

    unionAABBWithChildren(recursively?: boolean): void {
        if (this.aabb === undefined) {
            return;
        }
        if (this.children !== undefined) {
            for (let childIndex = 0; childIndex < this.children.length; childIndex++) {
                const child = this.children[childIndex];
                if (recursively) {
                    child.unionAABBWithChildren(true);
                }
                const childBoundingBox = child.getAABB();
                if (childBoundingBox !== undefined) {
                    child.getTranslation(tempVector);
                    childBoundingBox.translate(tempVector);
                    this.aabb.addBox(childBoundingBox);
                    childBoundingBox.translate(vec3.negate(tempVector));
                }
            }
            this.aabbUpdated = false;
        }
    }
}
