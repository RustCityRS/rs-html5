// 858 bootstrap.bi (module 493)
import type { Frustum } from '../../../math/primitives/Frustum';
import { GraphNode, type BoundingVolume, type IntersectionOptions } from './GraphNode';
import { AABB } from '../../../math/primitives/AABB';

export class SceneGraph {
    private rootNode: GraphNode | undefined;

    private readonly totalFrustumBox = AABB.acquire(new Float32Array(3), new Float32Array(3));
    private readonly frustumBoundingBox = AABB.acquire(new Float32Array(3), new Float32Array(3));

    constructor(_options?: object) {
        this.reset();
    }

    getRootNode() {
        return this.rootNode;
    }

    reset() {
        if (this.rootNode !== undefined) {
            this.rootNode.reset();
        }
        this.rootNode = new GraphNode();
    }

    visibilityTest2(cycle: number, frustum: BoundingVolume, targetIndex: number, j?: BoundingVolume) {
        this.rootNode.visibilityTest2(cycle, frustum, targetIndex, j);
    }

    visibilityTestFrustums(
        cycle: number,
        frustums: Frustum[],
        additionalAabb: AABB | undefined,
        frustumCount: number,
        targetIndex: number
    ) {
        this.totalFrustumBox.reset();
        for (let frustumIndex = 0; frustumIndex < frustumCount; frustumIndex++) {
            frustums[frustumIndex].getAABB(this.frustumBoundingBox);
            this.totalFrustumBox.addBox(this.frustumBoundingBox);
        }
        if (additionalAabb !== undefined) {
            this.totalFrustumBox.addBox(additionalAabb);
        }
        this.rootNode.visibilityTest(cycle, this.totalFrustumBox, targetIndex);
    }

    intersectLine(p1: ArrayLike<number>, p2: ArrayLike<number>, cycle: number, targetIndex: number, m?: IntersectionOptions) {
        return this.rootNode.intersectLine(p1, p2, cycle, targetIndex, m);
    }
}
