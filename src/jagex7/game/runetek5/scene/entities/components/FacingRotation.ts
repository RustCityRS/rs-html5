// 858 bootstrap.cd (module 468)
import { quat4 } from '../../../../../glMatrix/quat4';
import { AngleUtils } from '../../../../../math/AngleUtils';
import { vec3 } from '../../../../../glMatrix/vec3';

interface FacingTarget {
    member7580: Float32Array;
    member7581: number;
    member7582?: ArrayLike<number>;
    member7583?: ArrayLike<number>;
    member7584?: number;
}

export class FacingRotation {
    private readonly startRotation = quat4.create();
    private readonly targetRotation = quat4.create();

    private duration = 0;
    private elapsed = 0;
    private speed = 0;
    private turningLeft = true;

    private readonly origin = vec3.create();
    private readonly target = vec3.create();
    private readonly interpolated = quat4.create();
    private readonly up = vec3.create([0, 1, 0]);
    private readonly forward = vec3.create([0, 0, -1]);
    private readonly direction = vec3.create();

    constructor(target: FacingTarget) {
        this.member7579(target);
    }

    member7574(y: Float32Array) {
        quat4.set(this.targetRotation, y);
    }

    member7575() {
        quat4.multiplyVec3(this.targetRotation, this.forward, this.direction);
        return AngleUtils.member4432(this.direction[0], this.direction[2]);
    }

    getElapsed() {
        return this.elapsed;
    }

    getTurningLeft() {
        return this.turningLeft;
    }

    member7578(y: Float32Array | undefined, A: Float32Array, z: Float32Array) {
        if (this.speed > 0) {
            let C = false;
            if (y !== undefined) {
                if (this.target[0] - this.origin[0] !== y[0] - A[0] || this.target[2] - this.origin[2] !== y[2] - A[2]) {
                    vec3.set(y, this.target);
                    vec3.set(A, this.origin);
                    C = true;
                }
            } else if (this.origin[0] !== A[0] || this.origin[2] !== A[2]) {
                vec3.set(A, this.origin);
                C = true;
            }
            if (C) {
                if (this.target[0] !== this.origin[0] || this.target[2] !== this.origin[2]) {
                    quat4.set(z, this.startRotation);
                    const B = AngleUtils.member4432(this.target[0] - this.origin[0], this.target[2] - this.origin[2]);
                    this.turnTo(B);
                }
            }
        }
        return this.rotate();
    }

    rotate() {
        if (this.member1999()) {
            return this.targetRotation;
        }
        this.elapsed++;
        const y = this.elapsed / this.duration;
        if (y > 1) {
            return this.targetRotation;
        }
        quat4.slerp(this.startRotation, this.targetRotation, y, this.interpolated);
        return this.interpolated;
    }

    member1999() {
        return this.elapsed >= this.duration;
    }

    member7579(y: FacingTarget) {
        quat4.set(y.member7580, this.startRotation);
        this.speed = y.member7581;
        if (this.speed <= 0) {
            quat4.set(y.member7580, this.targetRotation);
            this.speed = 0;
            return this;
        }
        if (y.member7582 !== undefined && y.member7583 !== undefined) {
            vec3.set(y.member7583, this.target);
            vec3.set(y.member7582, this.origin);
            if (this.target[0] === this.origin[0] && this.target[2] === this.origin[2]) {
                quat4.set(y.member7580, this.targetRotation);
                return;
            }
            y.member7584 = AngleUtils.member4432(this.target[0] - this.origin[0], this.target[2] - this.origin[2]);
        }
        if (y.member7584 !== undefined) {
            this.turnTo(y.member7584, this.speed);
        } else {
            throw new Error('1714 ');
        }
    }

    private turnTo(A: number, _speed?: number) {
        quat4.multiplyVec3(this.startRotation, this.forward, this.direction);
        const y = AngleUtils.member4432(this.direction[0], this.direction[2]);
        let z = A - y;
        while (z > Math.PI) {
            z -= Math.PI * 2;
        }
        while (z <= -Math.PI) {
            z += Math.PI * 2;
        }
        quat4.fromAngleAxis(this.up, z, this.targetRotation);
        quat4.multiply(this.targetRotation, this.startRotation);
        this.turningLeft = z < 0;
        this.duration = Math.abs(z / this.speed);
        this.elapsed = 0;
    }
}
