// 858 bootstrap.bsn (module 413)
import type { Vector } from './Camera';
import { vec3 } from '../../../glMatrix/vec3';

export class DeceleratingMovement {
    static interpolate(elapsed: number, duration: number, start: Vector, destination: Float64Array, position: Float64Array) {
        if (elapsed >= duration) {
            vec3.set(destination, position);
            return true;
        }
        const remaining = duration - elapsed;
        const fraction = 1 - (remaining * remaining * remaining) / (duration * duration * duration);
        vec3.lerp(start, position, fraction, destination);
        return false;
    }
}
