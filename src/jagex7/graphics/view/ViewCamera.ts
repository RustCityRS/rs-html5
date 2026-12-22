// 858 bootstrap.bav (module 292)
import { CameraBase } from './CameraBase';
import { vec3 } from '../../glMatrix/vec3';
import { quat4 } from '../../glMatrix/quat4';
import { mat4 } from '../../glMatrix/mat4';
export function ViewCamera(d?: any) {
    const o = CameraBase();
    let v = vec3.create();
    let c = quat4.create();
    const k = quat4.create();
    const e = mat4.identity();
    const i = new Float32Array([1, 1, -1]);
    const s = new Float32Array([0, 0, 1]);
    quat4.calculateW(c);
    const translate = function (x) {
        vec3.add(v, x);
    };
    o.translate = translate;
    const setPosition = function (x) {
        v = vec3.set(x, v);
    };
    o.setPosition = setPosition;
    const getPosition = function (x) {
        vec3.set(v, x);
    };
    o.getPosition = getPosition;
    const rotate = function (x) {
        quat4.multiply(x, c, c);
        quat4.normalize(c);
    };
    o.rotate = rotate;
    const setOrientation = function (x) {
        c = quat4.set(x, c);
    };
    o.setOrientation = setOrientation;
    const u = function (x) {
        quat4.set(c, x);
    };
    o.member3625 = u;
    const n = function (x) {
        quat4.multiplyVec3(quat4.conjugate(c, k), s, x);
    };
    o.member3620 = n;
    const m = function (x) {
        vec3.set(v, x);
    };
    o.member3621 = m;
    const getViewMatrix = function (x) {
        quat4.toMat4(quat4.conjugate(c, k), x);
        mat4.identity(e);
        mat4.translate(e, v);
        mat4.multiply(e, x, x);
        mat4.scale(x, i);
        mat4.inverse(x);
        x;
    };
    o.getViewMatrix = getViewMatrix;
    o.getFieldOfView = function () {
        return 90;
    };
    o.getAspectRatio = function (x, y) {
        return x / y;
    };
    let t;
    o.getNear = function () {
        return t;
    };
    o.member3627 = function (x) {
        t = x;
    };
    let j;
    o.getDistanceForLOD = function () {
        return j;
    };
    o.member3629 = function (x) {
        j = x;
    };
    d = undefined;
    return o;
}
