// 858 bootstrap.rm (module 378)
import { mat3 } from '../../glMatrix/mat3';
import { vec3 } from '../../glMatrix/vec3';
import { mat4 } from '../../glMatrix/mat4';
const temp1Mat3 = mat3.create();
const temp2Mat3 = mat3.create();
const temp3Mat3 = mat3.create();
const temp4Mat3 = mat3.create();
const temp1Vec3 = vec3.create();
const temp2Vec3 = vec3.create();
export const Frustum = function (other?: any) {
    const Frustum = {} as {
        update: (viewMatrix?: any, projMatrix?: any) => void;
        member4427: (p1?: any, p2?: any) => void;
        intersectsBox: typeof intersectsBox;
        getAABB: typeof getAABB;
        getNearTopRightCorner: typeof getNearTopRightCorner;
        getNearTopLeftCorner: typeof getNearTopLeftCorner;
        getNearBottomRightCorner: typeof getNearBottomRightCorner;
        getNearBottomLeftCorner: typeof getNearBottomLeftCorner;
        getFarTopRightCorner: typeof getFarTopRightCorner;
        getFarTopLeftCorner: typeof getFarTopLeftCorner;
        getFarBottomRightCorner: typeof getFarBottomRightCorner;
        getFarBottomLeftCorner: typeof getFarBottomLeftCorner;
    };
    const planes = new Array(6);
    const distances = new Array(6);
    for (let planeIndex = 0; planeIndex < 6; planeIndex++) {
        planes[planeIndex] = new Array(4);
        distances[planeIndex] = 0;
    }
    const viewProjMatrix = mat4.create();
    Frustum.update = function (viewMatrix, projMatrix) {
        mat4.multiply(projMatrix, viewMatrix, viewProjMatrix);
        let plane;
        plane = planes[0];
        plane[0] = viewProjMatrix[3] - viewProjMatrix[0];
        plane[1] = viewProjMatrix[7] - viewProjMatrix[4];
        plane[2] = viewProjMatrix[11] - viewProjMatrix[8];
        plane[3] = viewProjMatrix[15] - viewProjMatrix[12];
        normalizeVec3(plane);
        plane = planes[1];
        plane[0] = viewProjMatrix[3] + viewProjMatrix[0];
        plane[1] = viewProjMatrix[7] + viewProjMatrix[4];
        plane[2] = viewProjMatrix[11] + viewProjMatrix[8];
        plane[3] = viewProjMatrix[15] + viewProjMatrix[12];
        normalizeVec3(plane);
        plane = planes[2];
        plane[0] = viewProjMatrix[3] + viewProjMatrix[1];
        plane[1] = viewProjMatrix[7] + viewProjMatrix[5];
        plane[2] = viewProjMatrix[11] + viewProjMatrix[9];
        plane[3] = viewProjMatrix[15] + viewProjMatrix[13];
        normalizeVec3(plane);
        plane = planes[3];
        plane[0] = viewProjMatrix[3] - viewProjMatrix[1];
        plane[1] = viewProjMatrix[7] - viewProjMatrix[5];
        plane[2] = viewProjMatrix[11] - viewProjMatrix[9];
        plane[3] = viewProjMatrix[15] - viewProjMatrix[13];
        normalizeVec3(plane);
        plane = planes[4];
        plane[0] = viewProjMatrix[3] - viewProjMatrix[2];
        plane[1] = viewProjMatrix[7] - viewProjMatrix[6];
        plane[2] = viewProjMatrix[11] - viewProjMatrix[10];
        plane[3] = viewProjMatrix[15] - viewProjMatrix[14];
        normalizeVec3(plane);
        plane = planes[5];
        plane[0] = viewProjMatrix[3] + viewProjMatrix[2];
        plane[1] = viewProjMatrix[7] + viewProjMatrix[6];
        plane[2] = viewProjMatrix[11] + viewProjMatrix[10];
        plane[3] = viewProjMatrix[15] + viewProjMatrix[14];
        normalizeVec3(plane);
    };
    var normalizeVec3 = function (vec) {
        const len = Math.sqrt(vec[0] * vec[0] + vec[1] * vec[1] + vec[2] * vec[2]);
        vec[0] /= len;
        vec[1] /= len;
        vec[2] /= len;
        vec[3] /= len;
    };
    Frustum.member4427 = function (p1, p2) {
        for (let planeIndex = 0; planeIndex < distances.length - 2; planeIndex++) {
            let distance = p1;
            if (distance >= 0) {
                temp2Vec3[0] = planes[planeIndex][0];
                temp2Vec3[1] = planes[planeIndex][1];
                temp2Vec3[2] = planes[planeIndex][2];
                const theta = vec3.dot(temp2Vec3, p2);
                distance *= Math.abs(theta);
            }
            distances[planeIndex] = distance;
        }
    };
    const intersectsBox = function (box) {
        const minPoint = box.getMinPoint();
        const minX = minPoint[0],
            minY = minPoint[1],
            minZ = minPoint[2];
        const maxPoint = box.getMaxPoint();
        const maxX = maxPoint[0],
            maxY = maxPoint[1],
            maxZ = maxPoint[2];
        for (let side = 0; side < 6; side++) {
            const plane = planes[side];
            const planeX = plane[0],
                planeY = plane[1],
                planeZ = plane[2],
                planeW = plane[3];
            if (planeX * minX + planeY * minY + planeZ * minZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * minY + planeZ * minZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * maxY + planeZ * minZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * maxY + planeZ * minZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * minY + planeZ * maxZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * minY + planeZ * maxZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * minX + planeY * maxY + planeZ * maxZ + planeW + distances[side] > 0) {
                continue;
            }
            if (planeX * maxX + planeY * maxY + planeZ * maxZ + planeW + distances[side] > 0) {
                continue;
            }
            return false;
        }
        return true;
    };
    Frustum.intersectsBox = intersectsBox;
    const getAABB = function (box) {
        box.reset();
        getNearTopRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getNearTopLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getNearBottomRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getNearBottomLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getFarTopRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getFarTopLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getFarBottomRightCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
        getFarBottomLeftCorner(temp2Vec3);
        box.addPoint(temp2Vec3);
    };
    Frustum.getAABB = getAABB;
    const getFrustumCorner = function (p1, p2, p3, dest) {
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
    };
    var getNearTopRightCorner = function (dest) {
        getFrustumCorner(planes[5], planes[3], planes[1], dest);
    };
    Frustum.getNearTopRightCorner = getNearTopRightCorner;
    var getNearTopLeftCorner = function (dest) {
        getFrustumCorner(planes[5], planes[3], planes[0], dest);
    };
    Frustum.getNearTopLeftCorner = getNearTopLeftCorner;
    var getNearBottomRightCorner = function (dest) {
        getFrustumCorner(planes[5], planes[2], planes[1], dest);
    };
    Frustum.getNearBottomRightCorner = getNearBottomRightCorner;
    var getNearBottomLeftCorner = function (dest) {
        getFrustumCorner(planes[5], planes[2], planes[0], dest);
    };
    Frustum.getNearBottomLeftCorner = getNearBottomLeftCorner;
    var getFarTopRightCorner = function (dest) {
        getFrustumCorner(planes[4], planes[3], planes[1], dest);
    };
    Frustum.getFarTopRightCorner = getFarTopRightCorner;
    var getFarTopLeftCorner = function (dest) {
        getFrustumCorner(planes[4], planes[3], planes[0], dest);
    };
    Frustum.getFarTopLeftCorner = getFarTopLeftCorner;
    var getFarBottomRightCorner = function (dest) {
        getFrustumCorner(planes[4], planes[2], planes[1], dest);
    };
    Frustum.getFarBottomRightCorner = getFarBottomRightCorner;
    var getFarBottomLeftCorner = function (dest) {
        getFrustumCorner(planes[4], planes[2], planes[0], dest);
    };
    Frustum.getFarBottomLeftCorner = getFarBottomLeftCorner;
    if (other !== undefined && other.viewMatrix !== undefined && other.projectionMatrix !== undefined) {
        Frustum.update(other.viewMatrix, other.projectionMatrix);
    }
    other = undefined;
    return Frustum;
};
