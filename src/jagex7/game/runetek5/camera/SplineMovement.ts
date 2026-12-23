// 858 bootstrap.hz (module 563)
import { CameraMovement } from './CameraMovement';
import { vec3 } from '../../../glMatrix/vec3';

type Vector = Float32Array | Float64Array | number[];

export const SplineMovement = {
    TIMED: 0,
    ACCELERATED: 1,
    PARAMETRIC: 2,
    interpolateSpeed(distance: number, length: number, startSpeed: number, endSpeed: number, duration?: number): number {
        let progress = distance / length;
        if (progress < 0) {
            progress = 0;
        }
        if (progress > 1) {
            progress = 1;
        }
        let speed = startSpeed + (endSpeed - startSpeed) * progress;
        if (duration !== undefined) {
            speed = (speed * length) / duration;
        }
        return speed;
    },
    accelerate(distance: number, length: number, seconds: number, speed: number, maxSpeed: Vector, acceleration: Vector): number {
        if (acceleration[0] === CameraMovement.INSTANT) {
            return vec3.length(maxSpeed);
        }
        const speedLimit = vec3.length(maxSpeed);
        const accel = vec3.length(acceleration);
        const remaining = length - distance;
        const stoppingTime = speed / accel;
        const threshold = speed / (2 * stoppingTime);
        let nextSpeed = speed;
        if (threshold > remaining) {
            nextSpeed -= accel * seconds;
            if (nextSpeed < 0) {
                nextSpeed = 0;
            }
        } else if (speed < speedLimit) {
            nextSpeed += accel * seconds;
            if (nextSpeed > speedLimit) {
                nextSpeed = speedLimit;
            }
        }
        return nextSpeed;
    }
} as const;
