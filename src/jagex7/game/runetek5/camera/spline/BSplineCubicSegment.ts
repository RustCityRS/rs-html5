// 858 bootstrap.bxi (module 561)
import type { Packet } from '../../../../bytepacking/Packet';
import type { Vector } from '../Camera';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineQuadraticSegment } from './BSplineQuadraticSegment';

const c = new Float64Array(3);
const b = new Float64Array(3);

export interface SplineSegmentOptions {
    controlPoints?: ArrayLike<ArrayLike<number>>;
    packet?: Packet;
}

export class BSplineCubicSegment {
    private readonly controlPoints: Float32Array[];

    private arcLengths: number[] | null = null;
    private worldLength: number = -1;
    private derivative: BSplineQuadraticSegment | null = null;

    constructor(options: SplineSegmentOptions) {
        this.controlPoints = new Array(4);
        if (options.controlPoints !== undefined) {
            if (options.controlPoints.length !== 4) {
                throw new Error('1527 ' + options.controlPoints.length + '1527 ');
            }
            for (let m = 0; m < 4; m++) {
                this.controlPoints[m] = vec3.create(options.controlPoints[m]);
            }
        } else if (options.packet !== undefined) {
            for (let m = 0; m < 4; m++) {
                this.controlPoints[m] = vec3.member321(options.packet);
            }
        } else {
            throw new Error('1528 ');
        }
    }

    setControlPoint(r: number, s: ArrayLike<number>) {
        vec3.set(s, this.controlPoints[r]);
        this.invalidate();
    }

    getControlPoint(r: number, s: Vector) {
        return vec3.set(this.controlPoints[r], s);
    }

    getControlPoints() {
        return this.controlPoints;
    }

    getTangent(s: number, r: Vector) {
        if (this.derivative === null) {
            this.buildDerivative();
        }
        return this.derivative.getWorldPosition(s, r);
    }

    getWorldPosition(param: number, out: Vector) {
        const tSquared = param * param;
        const tCubed = param * tSquared;
        for (let s = 0; s < 3; s++) {
            const tan1 = 3 * (this.controlPoints[1][s] - this.controlPoints[0][s]);
            const tan2 = 3 * (this.controlPoints[2][s] - this.controlPoints[1][s]) - tan1;
            const tan3 = this.controlPoints[3][s] - this.controlPoints[0][s] - tan1 - tan2;
            out[s] = tan3 * tCubed + tan2 * tSquared + tan1 * param + this.controlPoints[0][s];
        }
    }

    getWorldDistance() {
        if (this.worldLength === -1) {
            this.calculateWorldLength();
        }
        return this.worldLength;
    }

    getDistanceUpTo(progress: number) {
        if (this.worldLength === -1) {
            this.calculateWorldLength();
        }
        if (progress <= 0) {
            return 0;
        }
        if (progress >= 1) {
            return this.worldLength;
        }
        const cappedProgress = progress * this.arcLengths.length;
        const currentSegment = Math.floor(cappedProgress);
        const currentSegmentProgress = cappedProgress - currentSegment;
        let t = 0;
        for (let r = 0; r < currentSegment; r++) {
            t += this.arcLengths[r];
        }
        t += this.arcLengths[currentSegment] * currentSegmentProgress;
        return t;
    }

    getParameterFromWorldDistance(distance: number) {
        let u: number;
        let y: number;

        if (this.worldLength === -1) {
            this.calculateWorldLength();
        }
        if (distance <= 0) {
            return 0;
        } else if (distance >= this.worldLength) {
            return 1;
        }
        let s = 0;
        let t = this.arcLengths[0];
        for (let r = 1; r < this.arcLengths.length; r++) {
            if (distance < t) {
                u = (distance - s) / (t - s);
                y = (r - 1) / this.arcLengths.length;
                const x = r / this.arcLengths.length;
                return y + (x - y) * u;
            }
            s = t;
            t += this.arcLengths[r];
        }
        u = (distance - s) / (t - s);
        y = (this.arcLengths.length - 1) / this.arcLengths.length;
        return y + (1 - y) * u;
    }

    private invalidate() {
        this.worldLength = -1;
        this.arcLengths = null;
        this.derivative = null;
    }

    private calculateWorldLength() {
        const s = 20;
        let x = 0;
        this.getWorldPosition(0, c);
        for (let r = 1; r <= s; r++) {
            this.getWorldPosition(r / s, b);
            x += vec3.distance(c, b);
            vec3.set(b, c);
        }
        let t = Math.floor(x / s);
        if (t < s) {
            t = s;
        }
        this.arcLengths = new Array(t);
        this.getWorldPosition(0, c);
        let v = 0;
        for (let r = 1; r <= t; r++) {
            this.getWorldPosition(r / t, b);
            const u = vec3.distance(c, b);
            v += u;
            this.arcLengths[r - 1] = u;
            vec3.set(b, c);
        }
        this.worldLength = v;
    }

    private buildDerivative() {
        this.derivative = new BSplineQuadraticSegment();
        for (let r = 0; r < 3; r++) {
            for (let s = 0; s < 3; s++) {
                c[s] = 3 * (this.controlPoints[r + 1][s] - this.controlPoints[r][s]);
            }
            this.derivative.setControlPoint(r, c);
        }
    }
}
