// 858 bootstrap.bcx (module 401)
import type { World } from '../scene/World';
import { quat4 } from '../../../glMatrix/quat4';
import { vec3 } from '../../../glMatrix/vec3';
import { vec2 } from '../../../glMatrix/vec2';
import { MapConstants } from '../../../constants/MapConstants';
import { AngleConversion } from '../../../math/conversion/AngleConversion';
import { AngleUtils } from '../../../math/AngleUtils';
import { GraphNode } from '../../../graphics/runetek7/scenegraph/GraphNode';
import { Entity } from '../scene/Entity';

export class CameraHelpers {
    static MIN_PITCH: number;
    static MAX_PITCH: number;
    static MIN_PITCH_RADIANS: number;
    static MAX_PITCH_RADIANS: number;
    static REFERENCE_HEIGHT: number;
    static REFERENCE_ASPECT: number;
    static DEFAULT_VERTICAL_FOV: number;
    static DEFAULT_HORIZONTAL_FOV: number;
    static member4668: number;
    static INSTANT_ACCELERATION: number;
    static DEFAULT_NEAR: number;
    static LOD_SCALE: number;

    static buildRotation(pitch: number, yaw: number, roll: number, out: Float32Array) {
        pitch = AngleConversion.member4656(pitch);
        yaw = AngleConversion.member4656(yaw);
        roll = AngleConversion.member4656(roll);
        quat4.fromAngleAxis(UP, -yaw, out);
        quat4.multiplyVec3(out, LEFT, direction);
        quat4.fromAngleAxis(direction, pitch, rotationScratch);
        quat4.multiply(rotationScratch, out, out);
        if (roll === 0) {
            return;
        }
        quat4.multiplyVec3(out, FORWARD, direction);
        quat4.fromAngleAxis(direction, roll, rotationScratch);
        quat4.multiply(rotationScratch, out, out);
    }

    static getRotationAngles(rotation: Float32Array) {
        quat4.set(rotation, rotationScratch);
        quat4.multiplyVec3(rotationScratch, FORWARD, direction);
        horizontal[0] = direction[0];
        horizontal[1] = direction[2];
        let pitch = Math.acos(vec2.length(horizontal) / vec3.length(direction));
        if (pitch === null) {
            pitch = 0;
        } else if (direction[1] > 0) {
            pitch = -pitch;
        }
        pitch = (AngleConversion.member4657(pitch) % AngleUtils.member4429) >> AngleUtils.member4430;
        let yaw = Math.acos(direction[2] / vec2.length(horizontal));
        if (yaw === null) {
            yaw = 0;
        } else if (direction[0] > 0) {
            yaw = Math.PI - yaw + Math.PI;
        }
        yaw = (AngleConversion.member4657(yaw) % AngleUtils.member4429) >> AngleUtils.member4430;
        return {
            pitch: pitch,
            yaw: yaw
        };
    }

    static createCameraTarget(x: number, z: number, y: number, world: World) {
        const graphNode = new GraphNode();
        graphNode.setPosition(new Float32Array([x, y, z]));
        const entity = new Entity(graphNode, null, world, -1, 0);
        return entity;
    }
}
const LEFT = [1, 0, 0];
const UP = [0, 1, 0];
const FORWARD = [0, 0, 1];
const rotationScratch = quat4.create();
const direction = vec3.create();
const horizontal = vec2.create();
CameraHelpers.MIN_PITCH = 128;
CameraHelpers.MAX_PITCH = 384;
CameraHelpers.MIN_PITCH_RADIANS = Math.PI / 8;
CameraHelpers.MAX_PITCH_RADIANS = (3 * Math.PI) / 8;
CameraHelpers.REFERENCE_HEIGHT = 334;
CameraHelpers.REFERENCE_ASPECT = 512 / 334;
CameraHelpers.DEFAULT_VERTICAL_FOV = 90;
CameraHelpers.DEFAULT_HORIZONTAL_FOV = CameraHelpers.DEFAULT_VERTICAL_FOV;
CameraHelpers.member4668 = 2400;
CameraHelpers.INSTANT_ACCELERATION = 100;
CameraHelpers.DEFAULT_NEAR = MapConstants.FINE_PER_TILE / 2;
CameraHelpers.LOD_SCALE = 256;
