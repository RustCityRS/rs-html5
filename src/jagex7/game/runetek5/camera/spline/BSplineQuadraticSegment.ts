// 858 bootstrap.pk (module 560)
import type { Vector } from '../Camera';
import { vec3 } from '../../../../glMatrix/vec3';

export class BSplineQuadraticSegment {
    private readonly controlPoints: Float32Array[];

    constructor() {
        this.controlPoints = new Array(3);
        for (let d = 0; d < 3; d++) {
            this.controlPoints[d] = vec3.create();
        }
    }

    getControlPoint(e: number, g: Vector) {
        vec3.set(this.controlPoints[e], g);
    }

    setControlPoint(e: number, g: Float64Array) {
        vec3.set(g, this.controlPoints[e]);
    }

    getWorldPosition(k: number, j: Vector) {
        const i = (1 - k) * (1 - k);
        const h = 2 * k * (1 - k);
        const g = k * k;
        for (let e = 0; e < 3; e++) {
            j[e] = this.controlPoints[0][e] * i + this.controlPoints[1][e] * h + this.controlPoints[2][e] * g;
        }
    }
}
