// 858 bootstrap.blp (module 574)
import type { Packet } from '../../../../bytepacking/Packet';
import type { CoordFine } from '../../../shared/movement/CoordFine';
import type { Vector } from '../Camera';
import { vec3 } from '../../../../glMatrix/vec3';

export class LookatPoint {
    private initialized: boolean = false;

    private readonly position: Float32Array<ArrayBuffer>;
    private readonly targetPosition: Float32Array<ArrayBuffer>;

    private level: number = -1;

    private readonly velocity: Float32Array<ArrayBuffer>;

    constructor() {
        this.position = vec3.create();
        this.targetPosition = vec3.create();
        this.velocity = vec3.create();
    }

    getLookatAnchor(j: Vector) {
        vec3.set(this.position, j);
    }

    getLookatTarget(j: Vector) {
        vec3.set(this.targetPosition, j);
    }

    getLookatMotion() {
        if (!this.ready()) {
            return undefined;
        }
        return {
            lookatPosition: this.position,
            lookatTarget: this.targetPosition,
            velocity: this.velocity
        };
    }

    setLookatPoint(j: CoordFine) {
        this.initialized = true;
        this.targetPosition.set(j.position);
        if (this.level === -1) {
            vec3.set(j.position, this.position);
            vec3.identity(this.velocity);
        }
        this.level = j.level;
    }

    getLookatPosition(j: Vector) {
        vec3.set(this.position, j);
    }

    getLookatCoord(j: CoordFine) {
        j.level = this.level;
        this.getLookatAnchor(j.position);
    }

    getRoll() {
        return 0;
    }

    stop() {
        vec3.set(this.position, this.targetPosition);
        vec3.identity(this.velocity);
    }

    ready() {
        return this.initialized;
    }

    decode(j: Packet) {
        this.initialized = true;
        j.gFloatArray(this.targetPosition);
    }
}
