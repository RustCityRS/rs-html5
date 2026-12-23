// 858 bootstrap.bqu (module 404)
import { vec3 } from '../../../glMatrix/vec3';
import { quat4 } from '../../../glMatrix/quat4';
import { GameShell } from '../../../framework/baseapp/GameShell';

type Vector = Float32Array | Float64Array | number[];

const displacement = vec3.create();
const scaledAcceleration = vec3.create();
const stoppingDistance = vec3.create();
let nextVelocity = vec3.create();

const localVelocity = vec3.create();
const doubleAcceleration = vec3.create();

const inverseRotation = quat4.create();
export const CameraMovement = {
    WORLD_ACCELERATION: 0,
    LOCAL_ACCELERATION: 1,
    SPRING: 2,
    usesAcceleration(mode: number): boolean {
        return mode === CameraMovement.WORLD_ACCELERATION || mode === CameraMovement.LOCAL_ACCELERATION;
    },
    isValidMode(mode: number): boolean {
        return mode === CameraMovement.WORLD_ACCELERATION || mode === CameraMovement.LOCAL_ACCELERATION || mode === CameraMovement.SPRING;
    },
    INSTANT: Number.POSITIVE_INFINITY,
    moveInWorldSpace(
        delta: number,
        position: Vector,
        target: Vector,
        velocity: Vector,
        acceleration: Vector,
        maxSpeed: Vector,
        trailDistance: number,
        trailScale: number,
        farSnap: number,
        nearSnap: number
    ): void {
        vec3.subtract(target, position, displacement);
        const distance = vec3.length(displacement);
        if (distance === 0) {
            return;
        }
        if (acceleration[0] === CameraMovement.INSTANT || (farSnap > 0 && distance > farSnap)) {
            vec3.set(target, position);
            vec3.identity(velocity);
            return;
        }
        const seconds = delta / GameShell.member3542;
        vec3.set(acceleration, scaledAcceleration);
        if (trailDistance > 0) {
            vec3.scale(scaledAcceleration, (distance / trailDistance) * trailScale);
        }
        nextVelocity = calculateVelocity(seconds, velocity, acceleration, maxSpeed, displacement);
        vec3.lerp(velocity, nextVelocity, VELOCITY_BLEND);
        if (distance < nearSnap && vec3.length(velocity) < nearSnap) {
            vec3.set(target, position);
            vec3.identity(velocity);
        } else {
            vec3.scale(velocity, seconds, displacement);
            vec3.add(position, displacement);
        }
    },
    moveInCameraSpace(
        delta: number,
        position: Vector,
        rotation: Vector,
        target: Vector,
        velocity: Vector,
        acceleration: Vector,
        maxSpeed: Vector,
        trailDistance: number,
        trailScale: number,
        farSnap: number,
        nearSnap: number
    ): void {
        vec3.subtract(target, position, displacement);
        quat4.multiplyVec3(rotation, displacement);
        const distance = vec3.length(displacement);
        if (distance === 0) {
            return;
        }
        if (acceleration[0] === CameraMovement.INSTANT || (farSnap > 0 && distance > farSnap) || distance < nearSnap) {
            vec3.set(target, position);
            vec3.identity(velocity);
            return;
        }
        const seconds = delta / GameShell.member3542;
        vec3.set(acceleration, scaledAcceleration);
        if (trailDistance > 0) {
            vec3.scale(scaledAcceleration, (distance / trailDistance) * trailScale);
        }
        quat4.multiplyVec3(rotation, velocity, localVelocity);
        nextVelocity = calculateVelocity(seconds, localVelocity, scaledAcceleration, maxSpeed, displacement);
        quat4.conjugate(rotation, inverseRotation);
        quat4.multiplyVec3(inverseRotation, nextVelocity);
        vec3.lerp(velocity, nextVelocity, VELOCITY_BLEND);
        vec3.scale(velocity, seconds, displacement);
        vec3.add(position, displacement);
    },
    moveWithSpring(
        delta: number,
        position: Vector,
        rotation: Vector,
        target: Vector,
        velocity: Vector,
        stiffness: Vector,
        damping: number,
        farSnap: number,
        springSnap: number
    ): void {
        vec3.subtract(target, position, displacement);
        quat4.multiplyVec3(rotation, displacement);
        const distance = vec3.length(displacement);
        if (distance === 0) {
            return;
        }
        if (stiffness[0] === CameraMovement.INSTANT || (farSnap > 0 && distance > farSnap) || distance < springSnap) {
            vec3.set(target, position);
            vec3.identity(velocity);
            return;
        }
        const seconds = delta / GameShell.member3542;
        quat4.multiplyVec3(rotation, velocity, localVelocity);
        for (let axis = 0; axis < 3; axis++) {
            scaledAcceleration[axis] = stiffness[axis] * displacement[axis];
        }
        vec3.set(localVelocity, nextVelocity);
        vec3.add(nextVelocity, vec3.scale(scaledAcceleration, seconds));
        vec3.scale(nextVelocity, 1 / damping);
        quat4.conjugate(rotation, inverseRotation);
        quat4.multiplyVec3(inverseRotation, nextVelocity);
        vec3.set(nextVelocity, velocity);
        vec3.scale(velocity, seconds, displacement);
        vec3.add(position, displacement);
    }
} as const;

const VELOCITY_BLEND = 0.8;

function calculateVelocity(seconds: number, velocity: Vector, acceleration: Vector, maxSpeed: Vector, remaining: Float32Array) {
    vec3.set(velocity, nextVelocity);
    vec3.multiply(velocity, velocity, stoppingDistance);
    vec3.scale(acceleration, 2, doubleAcceleration);
    vec3.member333(stoppingDistance, doubleAcceleration);
    for (let axis = 0; axis < 3; axis++) {
        if (stoppingDistance[axis] > Math.abs(remaining[axis])) {
            if (remaining[axis] < 0) {
                nextVelocity[axis] += acceleration[axis] * seconds;
                if (nextVelocity[axis] > 0) {
                    nextVelocity[axis] = 0;
                }
            } else {
                nextVelocity[axis] -= acceleration[axis] * seconds;
                if (nextVelocity[axis] < 0) {
                    nextVelocity[axis] = 0;
                }
            }
        } else if (Math.abs(velocity[axis]) < maxSpeed[axis]) {
            if (remaining[axis] < 0) {
                nextVelocity[axis] -= acceleration[axis] * seconds;
                if (nextVelocity[axis] < -maxSpeed[axis]) {
                    nextVelocity[axis] = -maxSpeed[axis];
                }
            } else {
                nextVelocity[axis] += acceleration[axis] * seconds;
                if (nextVelocity[axis] > maxSpeed[axis]) {
                    nextVelocity[axis] = maxSpeed[axis];
                }
            }
        }
    }
    return nextVelocity;
}
