// 858 bootstrap.rk (module 554)
import type { Vector } from './Camera';
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { AngleConversion } from '../../../math/conversion/AngleConversion';

export class LegacyCameraMovement {
    static movePosition(delta: number, position: Vector, target: Vector, step: number, acceleration: number) {
        if (acceleration >= 100) {
            vec3.set(target, position);
            return;
        }
        for (let axis = 0; axis < 3; axis++) {
            const remaining = target[axis] - position[axis];
            if (remaining > 0) {
                position[axis] += step + (remaining * acceleration) / 1000;
                if (position[axis] > target[axis]) {
                    position[axis] = target[axis];
                }
            } else {
                position[axis] -= step - (remaining * acceleration) / 1000;
                if (position[axis] < target[axis]) {
                    position[axis] = target[axis];
                }
            }
        }
    }

    static moveLookat(delta: number, eye: Vector, lookat: Vector, target: Vector, angularStep: number, acceleration: number) {
        if (acceleration >= 100) {
            vec3.set(target, lookat);
            return;
        }
        if (lookat[0] === target[0] && lookat[1] === target[1] && lookat[2] === target[2]) {
            return;
        }
        angularStep = AngleConversion.member4656(angularStep);
        vec3.subtract(lookat, eye, direction);
        vec3.subtract(target, eye, targetDirection);
        vec3.normalize(direction);
        vec3.normalize(targetDirection);
        const angle = Math.acos(vec3.dot(direction, targetDirection));
        const step = angularStep + (angle * acceleration) / 1000;
        if (step > angle || isNaN(step)) {
            vec3.set(target, lookat);
            return;
        }
        vec3.member328(lookat, target, offset);
        vec3.cross(direction, targetDirection, targetDirection);
        vec3.normalize(targetDirection);
        quat4.fromAngleAxis(targetDirection, step, rotation);
        quat4.multiplyVec3(rotation, direction);
        let firstAxis: number, secondAxis: number;
        if (eye[0] === lookat[0]) {
            firstAxis = 1;
            secondAxis = 2;
        } else {
            firstAxis = 0;
            if (eye[1] === lookat[1]) {
                secondAxis = 2;
            } else {
                secondAxis = 1;
            }
        }
        let scale =
            direction[secondAxis] * lookat[firstAxis] -
            direction[firstAxis] * lookat[secondAxis] +
            direction[firstAxis] * eye[secondAxis] -
            direction[secondAxis] * eye[firstAxis];
        const determinant = offset[secondAxis] * direction[firstAxis] - direction[secondAxis] * offset[firstAxis];
        if (determinant === 0) {
            vec3.set(target, lookat);
        } else {
            scale = scale / determinant;
            vec3.scale(offset, scale);
            vec3.add(lookat, offset);
        }
    }
}
const direction = vec3.create();
const targetDirection = vec3.create();
const offset = vec3.create();
const rotation = quat4.create();
