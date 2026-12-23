// 858 bootstrap.box (module 562)
import type { Vector } from '../Camera';
import { vec3 } from '../../../../glMatrix/vec3';
import { BSplineCubicSegment, type SplineSegmentOptions } from './BSplineCubicSegment';

export class BSplineCubic {
    private readonly startPoint: Float32Array<ArrayBuffer>;
    private readonly startControl: Float32Array<ArrayBuffer>;
    private readonly endPoint: Float32Array<ArrayBuffer>;
    private readonly endControl: Float32Array<ArrayBuffer>;
    private readonly segments: BSplineCubicSegment[];
    private readonly angles: number[];

    constructor(options: SplineSegmentOptions & { startAngle?: number; endAngle?: number }) {
        this.startPoint = vec3.create();
        this.startControl = vec3.create();
        this.endPoint = vec3.create();
        this.endControl = vec3.create();
        this.segments = new Array();
        this.angles = new Array();
        if (options.controlPoints !== undefined) {
            this.segments[0] = new BSplineCubicSegment(options);
            this.angles[0] = options.startAngle !== undefined ? options.startAngle : 0;
            this.angles[1] = options.endAngle !== undefined ? options.endAngle : 0;
        } else if (options.packet !== undefined) {
            const packet = options.packet;
            const c = packet.gSmart1or2();
            packet.gFloatArray(this.startPoint);
            packet.gFloatArray(this.startControl);
            this.angles[0] = packet.gFloat();
            packet.gFloatArray(this.endPoint);
            packet.gFloatArray(this.endControl);
            vec3.subtract(this.endPoint, this.endControl, this.endControl);
            vec3.add(this.endPoint, this.endControl, this.endControl);
            this.angles[1] = packet.gFloat();
            this.segments[0] = new BSplineCubicSegment({
                controlPoints: [this.startPoint, this.startControl, this.endControl, this.endPoint]
            });
            for (let h = 2; h < c; h++) {
                packet.gFloatArray(this.endPoint);
                packet.gFloatArray(this.endControl);
                vec3.subtract(this.endPoint, this.endControl, this.endControl);
                vec3.add(this.endPoint, this.endControl, this.endControl);
                this.appendSegment(this.endPoint, this.endControl, packet.gFloat());
            }
        } else {
            throw new Error('1376 ');
        }
    }

    appendSegment(u: Vector, y: Vector, x: number) {
        const v = this.segments[this.segments.length - 1];
        v.getControlPoint(3, this.startPoint);
        v.getControlPoint(2, this.startControl);
        vec3.subtract(this.startPoint, this.startControl, this.startControl);
        vec3.add(this.startPoint, this.startControl, this.startControl);
        this.segments[this.segments.length] = new BSplineCubicSegment({
            controlPoints: [this.startPoint, this.startControl, y, u]
        });
        this.angles[this.angles.length] = x;
    }

    setControlPoint(x: number, u: boolean, v: Vector) {
        if (u) {
            if (x === this.segments.length) {
                vec3.subtract(v, this.segments[x - 1].getControlPoint(3, this.startPoint), this.startPoint);
                this.segments[x - 1].setControlPoint(3, v);
                this.segments[x - 1].setControlPoint(
                    2,
                    vec3.add(this.startPoint, this.segments[x - 1].getControlPoint(2, this.startControl), this.startControl)
                );
            } else {
                vec3.subtract(v, this.segments[x].getControlPoint(0, this.startPoint), this.startPoint);
                this.segments[x].setControlPoint(0, v);
                this.segments[x].setControlPoint(
                    1,
                    vec3.add(this.startPoint, this.segments[x].getControlPoint(1, this.startControl), this.startControl)
                );
                if (x > 0) {
                    this.segments[x - 1].setControlPoint(3, v);
                    this.segments[x - 1].setControlPoint(
                        2,
                        vec3.add(this.startPoint, this.segments[x - 1].getControlPoint(2, this.startControl), this.startControl)
                    );
                }
            }
        } else if (x === this.segments.length) {
            this.segments[x - 1].setControlPoint(2, v);
        } else {
            vec3.subtract(v, this.segments[x].getControlPoint(1, this.startPoint), this.startPoint);
            this.segments[x].setControlPoint(1, v);
            if (x > 0) {
                this.segments[x - 1].setControlPoint(
                    2,
                    vec3.subtract(this.segments[x - 1].getControlPoint(2, this.startControl), this.startPoint)
                );
            }
        }
    }

    setAngle(v: number, u: number) {
        if (v > this.segments.length) {
            throw new Error('1372 ');
        }
        this.angles[v] = u;
    }

    getControlPoint(x: number, u: boolean, v: Vector) {
        if (x === this.segments.length) {
            if (u) {
                this.segments[x - 1].getControlPoint(3, v);
            } else {
                this.segments[x - 1].getControlPoint(2, v);
            }
        } else if (u) {
            this.segments[x].getControlPoint(0, v);
        } else {
            this.segments[x].getControlPoint(1, v);
        }
    }

    getAngle(u: number) {
        return this.angles[u];
    }

    getSegmentCount() {
        return this.segments.length;
    }

    getWorldDistance() {
        let v = 0;
        for (let u = 0; u < this.segments.length; u++) {
            v += this.segments[u].getWorldDistance();
        }
        return v;
    }

    getDistanceBeforeSegment(x: number) {
        if (x > this.segments.length) {
            throw new Error('1373 ');
        }
        let v = 0;
        for (let u = 0; u < x; u++) {
            v += this.segments[u].getWorldDistance();
        }
        return v;
    }

    getWorldPosition(v: number, y: Vector) {
        const x = this.getParameterAtDistance(v);
        const u = Math.floor(x);
        if (x < this.segments.length) {
            this.segments[u].getWorldPosition(x - u, y);
            return;
        }
        this.segments[this.segments.length - 1].getWorldPosition(1, y);
    }

    getParameterAtDistance(y: number) {
        let v = 0;
        let x = 0;
        for (let u = 0; u < this.segments.length; u++) {
            x += this.segments[u].getWorldDistance();
            if (y < x) {
                return u + this.segments[u].getParameterFromWorldDistance(y - v);
            }
            v = x;
        }
        return this.segments.length;
    }

    getDistanceAtParameter(v: number) {
        if (v <= 0) {
            return 0;
        }
        if (v >= this.segments.length) {
            return this.getWorldDistance();
        }
        const u = Math.floor(v);
        let x = this.getDistanceBeforeSegment(u);
        x += this.segments[u].getDistanceUpTo(v - u);
        return x;
    }

    getPositionAtParameter(x: number, v: Vector) {
        const u = Math.floor(x);
        if (u < this.segments.length) {
            this.segments[u].getWorldPosition(x - u, v);
            return;
        }
        this.segments[this.segments.length - 1].getWorldPosition(1, v);
    }

    getAngleAtDistance(u: number) {
        return this.getAngleAtParameter(this.getParameterAtDistance(u));
    }

    getAngleAtParameter(y: number) {
        const x = Math.floor(y);
        if (x < this.segments.length) {
            const z = this.angles[x];
            const u = this.angles[x + 1];
            const v = y - x;
            return (1 - v) * z + v * u;
        }
        return this.angles[this.segments.length];
    }

    getTangent(v: number, y: Vector) {
        const x = this.getParameterAtDistance(v);
        const u = Math.floor(x);
        if (u < this.segments.length) {
            this.segments[u].getTangent(x - u, y);
            return;
        }
        this.segments[this.segments.length - 1].getTangent(1, y);
    }

    slice(x: number, v: number) {
        if (v === undefined) {
            v = this.segments.length;
        }
        if (v < x) {
            const z = v;
            v = x;
            x = z;
        }
        if (x === this.segments.length) {
            throw new Error('1374 ');
        }
        if (x === v) {
            throw new Error('1375 ');
        }
        const y = new BSplineCubic({
            controlPoints: this.segments[x].getControlPoints(),
            startAngle: this.angles[x],
            endAngle: this.angles[x + 1]
        });
        for (let u = x + 1; u < v; u++) {
            this.segments[u].getControlPoint(3, this.endPoint);
            this.segments[u].getControlPoint(2, this.endControl);
            y.appendSegment(this.endPoint, this.endControl, this.angles[u + 1]);
        }
        return y;
    }
}
