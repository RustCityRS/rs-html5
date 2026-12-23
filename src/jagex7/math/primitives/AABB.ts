// 858 f.deb, g.eqd, bootstrap.bcl (module 166)
import type { AssetTransferBuffer } from '../../game/runetek5/assetbuilder/AssetTransferBuffer';
import type { Packet } from '../../bytepacking/Packet';
import type { Capsule } from './Capsule';
import { vec3 } from '../../glMatrix/vec3';
import { mat4 } from '../../glMatrix/mat4';
import { FastPool } from '../../datastructure/FastPool';

const tempVec3 = new Float32Array(3);
const temp2Vec3 = new Float32Array(3);
const temp3Vec3 = new Float32Array(3);
const temp4Vec3 = new Float32Array(3);
const temp5Vec3 = new Float32Array(3);
const temp6Vec3 = new Float32Array(3);
const temp7Vec3 = new Float32Array(3);
const temp1Vec4 = new Float32Array(4);
const temp2Vec4 = new Float32Array(4);
const tempMatrix = new Float32Array(16);
const e = {
    point: new Float32Array(3),
    member1788: 0
};
const c = {
    point: new Float32Array(3),
    member1788: 0
};
const MAX_VALUE = Math.pow(2, 32) - 1;
interface Bounds {
    minPoint: Float32Array;
    maxPoint: Float32Array;
}
interface BoundsOptions {
    minPoint?: Float32Array;
    maxPoint?: Float32Array;
    aabb?: AABB;
    member680?: Bounds;
    serialisedPacket?: Packet | AssetTransferBuffer;
    clickboxPacket?: Packet;
}
type BoundsSource = Float32Array | AABB | BoundsOptions;

export class AABB {
    static acquire(source: BoundsSource, max?: Float32Array): AABB {
        return pool.get(source, max);
    }

    minPoint: Float32Array | undefined;
    maxPoint: Float32Array | undefined;
    computedSize: number | undefined;

    constructor(bounds: BoundsSource, maxPoint?: Float32Array) {
        this.init(bounds, maxPoint);
    }

    init(param1: BoundsSource, param2?: Float32Array) {
        this.makeSizeInvalid();
        if (param1 instanceof AABB) {
            this.minPoint = vec3.create(param1.getMinPoint());
            this.maxPoint = vec3.create(param1.getMaxPoint());
        } else if (param1 instanceof Float32Array) {
            if (!(param2 instanceof Float32Array)) {
                throw new Error('1719 ');
            }
            this.minPoint = param1;
            this.maxPoint = param2;
        } else if (param1.minPoint !== undefined && param1.maxPoint !== undefined) {
            this.minPoint = param1.minPoint;
            this.maxPoint = param1.maxPoint;
        } else if (param1.aabb !== undefined) {
            this.minPoint = vec3.create(param1.aabb.getMinPoint());
            this.maxPoint = vec3.create(param1.aabb.getMaxPoint());
        } else if (param1.member680 !== undefined) {
            this.minPoint = param1.member680.minPoint;
            this.maxPoint = param1.member680.maxPoint;
        } else if (param1.serialisedPacket !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = param1.serialisedPacket.gFloat();
            this.minPoint[1] = param1.serialisedPacket.gFloat();
            this.minPoint[2] = param1.serialisedPacket.gFloat();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = param1.serialisedPacket.gFloat();
            this.maxPoint[1] = param1.serialisedPacket.gFloat();
            this.maxPoint[2] = param1.serialisedPacket.gFloat();
        } else if (param1.clickboxPacket !== undefined) {
            this.minPoint = new Float32Array(3);
            this.minPoint[0] = param1.clickboxPacket.gSmart1or2s();
            this.minPoint[1] = -param1.clickboxPacket.gSmart1or2s();
            this.minPoint[2] = param1.clickboxPacket.gSmart1or2s();
            this.maxPoint = new Float32Array(3);
            this.maxPoint[0] = param1.clickboxPacket.gSmart1or2s();
            this.maxPoint[1] = -param1.clickboxPacket.gSmart1or2s();
            this.maxPoint[2] = param1.clickboxPacket.gSmart1or2s();
        } else {
            throw new Error('1719 ');
        }
    }

    makeSizeInvalid() {
        this.computedSize = undefined;
    }

    serialize() {
        return this;
    }

    serializeToPacket(packet: Packet | AssetTransferBuffer) {
        packet.pFloat(this.minPoint[0]);
        packet.pFloat(this.minPoint[1]);
        packet.pFloat(this.minPoint[2]);
        packet.pFloat(this.maxPoint[0]);
        packet.pFloat(this.maxPoint[1]);
        packet.pFloat(this.maxPoint[2]);
    }

    reset() {
        this.minPoint[0] = +MAX_VALUE;
        this.minPoint[1] = +MAX_VALUE;
        this.minPoint[2] = +MAX_VALUE;
        this.maxPoint[0] = -MAX_VALUE;
        this.maxPoint[1] = -MAX_VALUE;
        this.maxPoint[2] = -MAX_VALUE;
        this.makeSizeInvalid();
    }

    setAabb(other: AABB) {
        vec3.set(other.getMinPoint(), this.minPoint);
        vec3.set(other.getMaxPoint(), this.maxPoint);
        this.makeSizeInvalid();
    }

    translate(u: ArrayLike<number>) {
        vec3.add(this.minPoint, u);
        vec3.add(this.maxPoint, u);
        this.makeSizeInvalid();
    }

    scale(u: number) {
        this.getCenter(tempVec3);
        vec3.subtract(this.minPoint, tempVec3, temp2Vec3);
        vec3.subtract(this.maxPoint, tempVec3, temp3Vec3);
        vec3.scale(temp2Vec3, u);
        vec3.scale(temp3Vec3, u);
        vec3.add(tempVec3, temp2Vec3, this.minPoint);
        vec3.add(tempVec3, temp3Vec3, this.maxPoint);
        this.makeSizeInvalid();
    }

    transform(A: ArrayLike<number>) {
        vec3.set(this.minPoint, tempVec3);
        vec3.set(this.maxPoint, temp2Vec3);
        this.minPoint[0] = this.maxPoint[0] = A[12];
        this.minPoint[1] = this.maxPoint[1] = A[13];
        this.minPoint[2] = this.maxPoint[2] = A[14];
        for (let z = 0; z < 3; z++) {
            for (let v = 0; v < 3; v++) {
                const y = A[z + v * 4];
                const x = y * tempVec3[v];
                const u = y * temp2Vec3[v];
                if (x < u) {
                    this.minPoint[z] += x;
                    this.maxPoint[z] += u;
                } else {
                    this.minPoint[z] += u;
                    this.maxPoint[z] += x;
                }
            }
        }
        this.makeSizeInvalid();
    }

    addPoint(point: ArrayLike<number>) {
        for (let axis = 0; axis < 3; axis++) {
            if (point[axis] < this.minPoint[axis]) {
                this.minPoint[axis] = point[axis];
            }
            if (point[axis] > this.maxPoint[axis]) {
                this.maxPoint[axis] = point[axis];
            }
        }
        this.makeSizeInvalid();
    }

    addBox(box: AABB) {
        const minPoint = box.getMinPoint();
        const maxPoint = box.getMaxPoint();
        for (let axis = 0; axis < 3; axis++) {
            if (minPoint[axis] < this.minPoint[axis]) {
                this.minPoint[axis] = minPoint[axis];
            }
            if (maxPoint[axis] > this.maxPoint[axis]) {
                this.maxPoint[axis] = maxPoint[axis];
            }
        }
        this.makeSizeInvalid();
    }

    getMinPoint() {
        return this.minPoint;
    }

    getMaxPoint() {
        return this.maxPoint;
    }

    getWidth() {
        return this.maxPoint[0] - this.minPoint[0];
    }

    getHeight() {
        return this.maxPoint[1] - this.minPoint[1];
    }

    getLength() {
        return this.maxPoint[2] - this.minPoint[2];
    }

    member1801() {
        if (this.computedSize === undefined) {
            tempVec3[0] = Math.max(Math.abs(this.minPoint[0]), Math.abs(this.maxPoint[0]));
            tempVec3[1] = Math.max(Math.abs(this.minPoint[1]), Math.abs(this.maxPoint[1]));
            tempVec3[2] = Math.max(Math.abs(this.minPoint[2]), Math.abs(this.maxPoint[2]));
            this.computedSize = vec3.length(tempVec3);
        }
        return this.computedSize;
    }

    getCenter(out: Float32Array) {
        if (out === undefined) {
            out = new Float32Array(3);
        }
        ((out[0] = this.minPoint[0] + (this.maxPoint[0] - this.minPoint[0]) / 2),
            (out[1] = this.minPoint[1] + (this.maxPoint[1] - this.minPoint[1]) / 2),
            (out[2] = this.minPoint[2] + (this.maxPoint[2] - this.minPoint[2]) / 2));
        return out;
    }

    intersectsPoint(point: ArrayLike<number>) {
        if (
            point[0] >= this.minPoint[0] &&
            point[0] <= this.maxPoint[0] &&
            point[1] >= this.minPoint[1] &&
            point[1] <= this.maxPoint[1] &&
            point[2] >= this.minPoint[2] &&
            point[2] <= this.maxPoint[2]
        ) {
            return true;
        } else {
            return false;
        }
    }

    intersectsBox(box: AABB) {
        const boxMin = box.getMinPoint();
        const boxMax = box.getMaxPoint();
        if (this.minPoint[0] > boxMax[0] || this.maxPoint[0] < boxMin[0]) {
            return false;
        }
        if (this.minPoint[2] > boxMax[2] || this.maxPoint[2] < boxMin[2]) {
            return false;
        }
        if (this.minPoint[1] > boxMax[1] || this.maxPoint[1] < boxMin[1]) {
            return false;
        }
        return true;
    }

    withinBox(box: AABB) {
        const boxMin = box.getMinPoint();
        const boxMax = box.getMaxPoint();
        if (this.minPoint[0] < boxMin[0] || this.maxPoint[0] > boxMax[0]) {
            return false;
        }
        if (this.minPoint[1] < boxMin[1] || this.maxPoint[1] > boxMax[1]) {
            return false;
        }
        if (this.minPoint[2] < boxMin[2] || this.maxPoint[2] > boxMax[2]) {
            return false;
        }
        return true;
    }

    intersectLine(p1: ArrayLike<number>, p2: ArrayLike<number>) {
        this.getCenter(tempVec3);
        const v1 = temp2Vec3;
        vec3.subtract(tempVec3, p1, v1);
        const v2 = temp3Vec3;
        vec3.subtract(tempVec3, p2, v2);
        const lMid = temp4Vec3;
        vec3.add(v1, v2, lMid);
        vec3.scale(lMid, 0.5);
        const l = temp5Vec3;
        vec3.subtract(v1, lMid, l);
        const lExt = temp6Vec3;
        lExt[0] = Math.abs(l[0]);
        lExt[1] = Math.abs(l[1]);
        lExt[2] = Math.abs(l[2]);
        const extents = temp7Vec3;
        vec3.subtract(this.maxPoint, this.minPoint, extents);
        vec3.scale(extents, 0.5);
        if (Math.abs(lMid[0]) > extents[0] + lExt[0]) {
            return false;
        }
        if (Math.abs(lMid[1]) > extents[1] + lExt[1]) {
            return false;
        }
        if (Math.abs(lMid[2]) > extents[2] + lExt[2]) {
            return false;
        }
        if (Math.abs(lMid[1] * l[2] - lMid[2] * l[1]) > extents[1] * lExt[2] + extents[2] * lExt[1]) {
            return false;
        }
        if (Math.abs(lMid[0] * l[2] - lMid[2] * l[0]) > extents[0] * lExt[2] + extents[2] * lExt[0]) {
            return false;
        }
        if (Math.abs(lMid[0] * l[1] - lMid[1] * l[0]) > extents[0] * lExt[1] + extents[1] * lExt[0]) {
            return false;
        }
        return true;
    }

    constrainPoint(point: ArrayLike<number>, dest: Float32Array) {
        let x = point[0];
        if (x < this.minPoint[0]) {
            x = this.minPoint[0];
        } else if (x > this.maxPoint[0]) {
            x = this.maxPoint[0];
        }
        dest[0] = x;
        let y = point[1];
        if (y < this.minPoint[1]) {
            y = this.minPoint[1];
        } else if (y > this.maxPoint[1]) {
            y = this.maxPoint[1];
        }
        dest[1] = y;
        let z = point[2];
        if (z < this.minPoint[2]) {
            z = this.minPoint[2];
        } else if (z > this.maxPoint[2]) {
            z = this.maxPoint[2];
        }
        dest[2] = z;
    }

    member1807(point: ArrayLike<number>) {
        if (this.intersectsPoint(point)) {
            return 0;
        } else {
            this.constrainPoint(point, tempVec3);
            vec3.subtract(point, tempVec3, temp2Vec3);
            return vec3.length(temp2Vec3);
        }
    }

    member1808(u: ArrayLike<number>) {
        if (this.intersectsPoint(u)) {
            return 0;
        } else {
            this.constrainPoint(u, tempVec3);
            vec3.subtract(u, tempVec3, temp2Vec3);
            temp2Vec3[1] = 0;
            return vec3.length(temp2Vec3);
        }
    }

    member1809(u: ArrayLike<number>) {
        if (this.intersectsPoint(u)) {
            return 0;
        } else {
            this.constrainPoint(u, tempVec3);
            vec3.subtract(u, tempVec3, temp2Vec3);
            temp2Vec3[1] = 0;
            return vec3.dot(temp2Vec3, temp2Vec3);
        }
    }

    member1810(u: ArrayLike<number>, y: ArrayLike<number>) {
        const z = this.maxPoint;
        const x = temp2Vec3;
        x[0] = this.maxPoint[0] - this.getWidth();
        x[1] = this.maxPoint[1];
        x[2] = this.maxPoint[2];
        const v = temp3Vec3;
        v[0] = this.maxPoint[0];
        v[1] = this.maxPoint[1];
        v[2] = this.maxPoint[2] - this.getLength();
        return q(u, y, z, x, v, e);
    }

    member1811(u: ArrayLike<number>, y: ArrayLike<number>) {
        const z = this.minPoint;
        const x = temp2Vec3;
        x[0] = this.minPoint[0] + this.getWidth();
        x[1] = this.minPoint[1];
        x[2] = this.minPoint[2];
        const v = temp3Vec3;
        v[0] = this.minPoint[0];
        v[1] = this.minPoint[1];
        v[2] = this.minPoint[2] + this.getLength();
        return q(u, y, z, x, v, c);
    }

    testVisibility(projectionMatrix: ArrayLike<number>, viewMatrix: ArrayLike<number>, width: number, height: number, z: Capsule) {
        const center = this.getCenter(tempVec3);
        temp1Vec4[0] = center[0];
        temp1Vec4[1] = this.minPoint[1];
        temp1Vec4[2] = center[2];
        temp1Vec4[3] = 1;
        temp2Vec4[0] = center[0];
        temp2Vec4[1] = this.maxPoint[1];
        temp2Vec4[2] = center[2];
        temp2Vec4[3] = 1;
        let radius = this.getWidth() / 2;
        const halfLength = this.getLength() / 2;
        if (halfLength > radius) {
            radius = halfLength;
        }
        mat4.multiply(projectionMatrix, viewMatrix, tempMatrix);
        mat4.multiplyVec4(tempMatrix, temp1Vec4);
        mat4.multiplyVec4(tempMatrix, temp2Vec4);
        if (temp1Vec4[2] < -temp1Vec4[3] || temp2Vec4[2] < -temp2Vec4[3]) {
            return false;
        }
        if (temp1Vec4[2] / temp1Vec4[3] > temp2Vec4[2] / temp2Vec4[3]) {
            const B = temp1Vec4[0] + projectionMatrix[0] * radius + projectionMatrix[12];
            const C = temp1Vec4[3] + projectionMatrix[3] * radius + projectionMatrix[15];
            temp1Vec4[0] = Math.floor(((temp1Vec4[0] / temp1Vec4[3] + 1) / 2) * width);
            temp1Vec4[1] = Math.floor(((temp1Vec4[1] / temp1Vec4[3] + 1) / 2) * height);
            temp2Vec4[0] = Math.floor(((temp2Vec4[0] / temp2Vec4[3] + 1) / 2) * width);
            temp2Vec4[1] = Math.floor(((temp2Vec4[1] / temp2Vec4[3] + 1) / 2) * height);
            radius = Math.floor(((B / C + 1) / 2) * width) - temp1Vec4[0];
        } else {
            const B = temp2Vec4[0] + projectionMatrix[0] * radius + projectionMatrix[12];
            const C = temp2Vec4[3] + projectionMatrix[3] * radius + projectionMatrix[15];
            temp1Vec4[0] = Math.floor(((temp1Vec4[0] / temp1Vec4[3] + 1) / 2) * width);
            temp1Vec4[1] = Math.floor(((temp1Vec4[1] / temp1Vec4[3] + 1) / 2) * height);
            temp2Vec4[0] = Math.floor(((temp2Vec4[0] / temp2Vec4[3] + 1) / 2) * width);
            temp2Vec4[1] = Math.floor(((temp2Vec4[1] / temp2Vec4[3] + 1) / 2) * height);
            radius = Math.floor(((B / C + 1) / 2) * width) - temp2Vec4[0];
        }
        const G = z.member1813();
        G[0] = temp1Vec4[0];
        G[1] = temp1Vec4[1];
        G[2] = temp1Vec4[2];
        const F = z.member1814();
        F[0] = temp2Vec4[0];
        F[1] = temp2Vec4[1];
        F[2] = temp2Vec4[2];
        z.setRadius(radius);
        return true;
    }

    str() {
        return (
            '([' +
            this.minPoint[0] +
            ', ' +
            this.minPoint[1] +
            ', ' +
            this.minPoint[2] +
            '] -> [' +
            this.maxPoint[0] +
            ', ' +
            this.maxPoint[1] +
            ', ' +
            this.maxPoint[2] +
            '])'
        );
    }

    recycle() {
        pool.destruct(this);
    }
}
function n(A: Float32Array, y: Float32Array, x: Float32Array) {
    const v = tempVec3;
    vec3.subtract(A, y, v);
    const u = temp2Vec3;
    vec3.subtract(A, x, u);
    const z = temp3Vec3;
    vec3.cross(v, u, z);
    temp1Vec4[0] = z[0];
    temp1Vec4[1] = z[1];
    temp1Vec4[2] = z[2];
    temp1Vec4[3] = z[0] * -A[0] + z[1] * -A[1] + z[2] * -A[2];
    return temp1Vec4;
}
function q(v: ArrayLike<number>, u: ArrayLike<number>, C: Float32Array, A: Float32Array, B: Float32Array, x: typeof e) {
    const y = n(C, A, B);
    const D = -(y[0] * v[0] + y[1] * v[1] + y[2] * v[2] + y[3]) / (y[0] * u[0] + y[1] * u[1] + y[2] * u[2]);
    const z = tempVec3;
    vec3.scale(u, D, z);
    vec3.add(v, z, x.point);
    x.member1788 = Math.asin(
        Math.abs(y[0] * u[0] + y[1] * u[1] + y[2] * u[2]) /
            (Math.sqrt(y[0] * y[0] + y[1] * y[1] + y[2] * y[2]) * Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]))
    );
    return x;
}
const pool = new FastPool<AABB, [BoundsSource, Float32Array?]>(
    (source, max) => new AABB(source, max),
    undefined,
    function reset(source, max) {
        this.init(source, max);
    },
    50
);
