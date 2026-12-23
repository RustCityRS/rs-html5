// 858 bootstrap.rm (module 378)
import type { AABB } from './AABB';
import { mat3 } from '../../glMatrix/mat3';
import { vec3 } from '../../glMatrix/vec3';
import { mat4 } from '../../glMatrix/mat4';

const temp1Mat3 = mat3.create();
const temp2Mat3 = mat3.create();
const temp3Mat3 = mat3.create();
const temp4Mat3 = mat3.create();
const temp1Vec3 = vec3.create();
const temp2Vec3 = vec3.create();

export class Frustum {
    private readonly planes: number[][];
    private readonly distances: number[];
    private readonly viewProjMatrix: Float32Array<ArrayBuffer>;

    constructor(other?: { viewMatrix: Float32Array; projectionMatrix: Float32Array }) {
        this.planes = new Array(6);
        this.distances = new Array(6);
        for (let planeIndex = 0; planeIndex < 6; planeIndex++) {
            this.planes[planeIndex] = new Array(4);
            this.distances[planeIndex] = 0;
        }
        this.viewProjMatrix = mat4.create();
        if (other !== undefined) {
            this.update(other.viewMatrix, other.projectionMatrix);
        }
    }

    update(viewMatrix: Float32Array, projMatrix: Float32Array) {
        mat4.multiply(projMatrix, viewMatrix, this.viewProjMatrix);
        let plane: number[];
        plane = this.planes[0];
        plane[0] = this.viewProjMatrix[3] - this.viewProjMatrix[0];
        plane[1] = this.viewProjMatrix[7] - this.viewProjMatrix[4];
        plane[2] = this.viewProjMatrix[11] - this.viewProjMatrix[8];
        plane[3] = this.viewProjMatrix[15] - this.viewProjMatrix[12];
        this.normalizeVec3(plane);
        plane = this.planes[1];
        plane[0] = this.viewProjMatrix[3] + this.viewProjMatrix[0];
        plane[1] = this.viewProjMatrix[7] + this.viewProjMatrix[4];
        plane[2] = this.viewProjMatrix[11] + this.viewProjMatrix[8];
        plane[3] = this.viewProjMatrix[15] + this.viewProjMatrix[12];
        this.normalizeVec3(plane);
        plane = this.planes[2];
        plane[0] = this.viewProjMatrix[3] + this.viewProjMatrix[1];
        plane[1] = this.viewProjMatrix[7] + this.viewProjMatrix[5];
        plane[2] = this.viewProjMatrix[11] + this.viewProjMatrix[9];
        plane[3] = this.viewProjMatrix[15] + this.viewProjMatrix[13];
        this.normalizeVec3(plane);
        plane = this.planes[3];
        plane[0] = this.viewProjMatrix[3] - this.viewProjMatrix[1];
        plane[1] = this.viewProjMatrix[7] - this.viewProjMatrix[5];
        plane[2] = this.viewProjMatrix[11] - this.viewProjMatrix[9];
        plane[3] = this.viewProjMatrix[15] - this.viewProjMatrix[13];
        this.normalizeVec3(plane);
        plane = this.planes[4];
        plane[0] = this.viewProjMatrix[3] - this.viewProjMatrix[2];
        plane[1] = this.viewProjMatrix[7] - this.viewProjMatrix[6];
        plane[2] = this.viewProjMatrix[11] - this.viewProjMatrix[10];
        plane[3] = this.viewProjMatrix[15] - this.viewProjMatrix[14];
        this.normalizeVec3(plane);
        plane = this.planes[5];
        plane[0] = this.viewProjMatrix[3] + this.viewProjMatrix[2];
        plane[1] = this.viewProjMatrix[7] + this.viewProjMatrix[6];
        plane[2] = this.viewProjMatrix[11] + this.viewProjMatrix[10];
        plane[3] = this.viewProjMatrix[15] + this.viewProjMatrix[14];
        this.normalizeVec3(plane);
    }

    member4427(p1: number, p2: Float32Array) {
        for (let planeIndex = 0; planeIndex < this.distances.length - 2; planeIndex++) {
            let distance = p1;
            if (distance >= 0) {
                temp2Vec3[0] = this.planes[planeIndex][0];
                temp2Vec3[1] = this.planes[planeIndex][1];
                temp2Vec3[2] = this.planes[planeIndex][2];
                const theta = vec3.dot(temp2Vec3, p2);
                distance *= Math.abs(theta);
            }
            this.distances[planeIndex] = distance;
        }
    }

    intersectsBox(box: AABB) {
        const minPoint = box.getMinPoint();
        const minX = minPoint[0],
            minY = minPoint[1],
            minZ = minPoint[2];
        const maxPoint = box.getMaxPoint();
        const maxX = maxPoint[0],
            maxY = maxPoint[1],
            maxZ = maxPoint[2];
        for (let side = 0; side < 6; side++) {
            const plane = this.planes[side];
            const planeX = plane[0],
                planeY = plane[1],
                planeZ = plane[2],
                planeW = plane[3];
            if (planeX * minX + planeY * minY + planeZ * minZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * minY + planeZ * minZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * maxY + planeZ * minZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * maxY + planeZ * minZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * minY + planeZ * maxZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * minY + planeZ * maxZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * maxY + planeZ * maxZ + planeW + this.distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * maxY + planeZ * maxZ + planeW + this.distances[side] > 0) {
                continue;
            }
            return false;
        }
        return true;
    }

    getAABB(box: AABB) {
        box.reset();
        this.getNearTopRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getNearTopLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getNearBottomRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getNearBottomLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getFarTopRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getFarTopLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getFarBottomRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        this.getFarBottomLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
    }

    private normalizeVec3(vec: number[]) {
        const len = Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1] + vec[2] * vec[2]);
        vec[0] /= len;
        vec[1] /= len;
        vec[2] /= len;
        vec[3] /= len;
    }

    private getFrustumCorner(p1: number[], p2: number[], p3: number[], dest: Float32Array) {
        temp1Mat3[0] = p1[0];
        temp1Mat3[1] = p1[1];
        temp1Mat3[2] = p1[2];
        temp1Mat3[3] = p2[0];
        temp1Mat3[4] = p2[1];
        temp1Mat3[5] = p2[2];
        temp1Mat3[6] = p3[0];
        temp1Mat3[7] = p3[1];
        temp1Mat3[8] = p3[2];
        const denom = mat3.determinant(temp1Mat3);
        temp1Vec3[0] = -p1[3];
        temp1Vec3[1] = -p2[3];
        temp1Vec3[2] = -p3[3];
        temp2Mat3[0] = temp1Vec3[0];
        temp2Mat3[1] = temp1Mat3[1];
        temp2Mat3[2] = temp1Mat3[2];
        temp2Mat3[3] = temp1Vec3[1];
        temp2Mat3[4] = temp1Mat3[4];
        temp2Mat3[5] = temp1Mat3[5];
        temp2Mat3[6] = temp1Vec3[2];
        temp2Mat3[7] = temp1Mat3[7];
        temp2Mat3[8] = temp1Mat3[8];
        const xnum = mat3.determinant(temp2Mat3);
        const x = xnum / denom;
        temp3Mat3[0] = temp1Mat3[0];
        temp3Mat3[1] = temp1Vec3[0];
        temp3Mat3[2] = temp1Mat3[2];
        temp3Mat3[3] = temp1Mat3[3];
        temp3Mat3[4] = temp1Vec3[1];
        temp3Mat3[5] = temp1Mat3[5];
        temp3Mat3[6] = temp1Mat3[6];
        temp3Mat3[7] = temp1Vec3[2];
        temp3Mat3[8] = temp1Mat3[8];
        const ynum = mat3.determinant(temp3Mat3);
        const y = ynum / denom;
        temp4Mat3[0] = temp1Mat3[0];
        temp4Mat3[1] = temp1Mat3[1];
        temp4Mat3[2] = temp1Vec3[0];
        temp4Mat3[3] = temp1Mat3[3];
        temp4Mat3[4] = temp1Mat3[4];
        temp4Mat3[5] = temp1Vec3[1];
        temp4Mat3[6] = temp1Mat3[6];
        temp4Mat3[7] = temp1Mat3[7];
        temp4Mat3[8] = temp1Vec3[2];
        const znum = mat3.determinant(temp4Mat3);
        const z = znum / denom;
        dest[0] = x;
        dest[1] = y;
        dest[2] = z;
    }

    getNearTopRightCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[5], this.planes[3], this.planes[1], dest);
    }

    getNearTopLeftCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[5], this.planes[3], this.planes[0], dest);
    }

    getNearBottomRightCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[5], this.planes[2], this.planes[1], dest);
    }

    getNearBottomLeftCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[5], this.planes[2], this.planes[0], dest);
    }

    getFarTopRightCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[4], this.planes[3], this.planes[1], dest);
    }

    getFarTopLeftCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[4], this.planes[3], this.planes[0], dest);
    }

    getFarBottomRightCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[4], this.planes[2], this.planes[1], dest);
    }

    getFarBottomLeftCorner(dest: Float32Array) {
        this.getFrustumCorner(this.planes[4], this.planes[2], this.planes[0], dest);
    }
}
