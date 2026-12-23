// 858 bootstrap.bav (module 292)
import { CameraBase } from './CameraBase';
import { vec3 } from '../../glMatrix/vec3';
import { quat4 } from '../../glMatrix/quat4';
import { mat4 } from '../../glMatrix/mat4';

export class ViewCamera extends CameraBase {
    private readonly position = vec3.create();
    private readonly orientation = quat4.create();
    private readonly inverse = quat4.create();
    private readonly translation = mat4.identity();
    private readonly flipZ = new Float32Array([1, 1, -1]);
    private readonly forward = new Float32Array([0, 0, 1]);

    private near: number | undefined;
    private distanceForLOD: number | undefined;

    constructor() {
        super();
        quat4.calculateW(this.orientation);
    }

    translate(offset: ArrayLike<number>) {
        vec3.add(this.position, offset);
    }

    setPosition(value: ArrayLike<number>) {
        vec3.set(value, this.position);
    }

    getPosition(out: Float32Array) {
        vec3.set(this.position, out);
    }

    rotate(rotation: ArrayLike<number>) {
        quat4.multiply(rotation, this.orientation, this.orientation);
        quat4.normalize(this.orientation);
    }

    setOrientation(value: ArrayLike<number>) {
        quat4.set(value, this.orientation);
    }

    member3625(out: Float32Array) {
        quat4.set(this.orientation, out);
    }

    getViewDirection(out: Float32Array) {
        quat4.multiplyVec3(quat4.conjugate(this.orientation, this.inverse), this.forward, out);
    }

    getCameraPosition(out: Float32Array) {
        vec3.set(this.position, out);
    }

    getViewMatrix(out: Float32Array) {
        quat4.toMat4(quat4.conjugate(this.orientation, this.inverse), out);
        mat4.identity(this.translation);
        mat4.translate(this.translation, this.position);
        mat4.multiply(this.translation, out, out);
        mat4.scale(out, this.flipZ);
        mat4.inverse(out);
    }

    getFieldOfView() {
        return 90;
    }

    getAspectRatio(width: number, height: number) {
        return width / height;
    }

    getNear() {
        return this.near;
    }

    setNear(value: number) {
        this.near = value;
    }

    getDistanceForLOD() {
        return this.distanceForLOD;
    }

    setDistanceForLOD(value: number) {
        this.distanceForLOD = value;
    }
}
