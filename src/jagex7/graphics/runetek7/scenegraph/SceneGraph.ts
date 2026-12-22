// 858 bootstrap.bi (module 493)
import { GraphNode } from './GraphNode';
import { AABB } from '../../../math/primitives/AABB';
export function SceneGraph(c) {
    const SceneGraph = {} as {
        getRootNode: () => any;
        reset: () => void;
        visibilityTest2: (cycle?: any, frustum?: any, targetIndex?: any, j?: any) => void;
        visibilityTestFrustums: (cycle?: any, frustums?: any, additionalAabb?: any, frustumCount?: any, targetIndex?: any) => void;
        intersectLine: (p1?: any, p2?: any, cycle?: any, targetIndex?: any, m?: any) => any;
    };
    let rootNode = undefined;
    SceneGraph.getRootNode = function () {
        return rootNode;
    };
    SceneGraph.reset = function () {
        if (rootNode !== undefined) {
            rootNode.reset();
        }
        rootNode = new GraphNode();
    };
    const resetFunc = SceneGraph.reset;
    const totalFrustumBox = AABB(new Float32Array(3), new Float32Array(3));
    const frustumBoundingBox = AABB(new Float32Array(3), new Float32Array(3));
    SceneGraph.visibilityTest2 = function (cycle, frustum, targetIndex, j) {
        rootNode.visibilityTest2(cycle, frustum, targetIndex, j);
    };
    SceneGraph.visibilityTestFrustums = function (cycle, frustums, additionalAabb, frustumCount, targetIndex) {
        totalFrustumBox.reset();
        for (let frustumIndex = 0; frustumIndex < frustumCount; frustumIndex++) {
            frustums[frustumIndex].getAABB(frustumBoundingBox);
            totalFrustumBox.addBox(frustumBoundingBox);
        }
        if (additionalAabb !== undefined) {
            totalFrustumBox.addBox(additionalAabb);
        }
        rootNode.visibilityTest(cycle, totalFrustumBox, targetIndex);
    };
    SceneGraph.intersectLine = function (p1, p2, cycle, targetIndex, m) {
        return rootNode.intersectLine(p1, p2, cycle, targetIndex, m);
    };
    resetFunc();
    c = undefined;
    return SceneGraph;
}
