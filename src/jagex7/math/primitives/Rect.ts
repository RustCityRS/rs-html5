// 858 bootstrap.vx (module 432)
import { vec2 } from '../../glMatrix/vec2';

type Vector2 = number[] | Float32Array;
interface Bounds {
    minPoint: Vector2;
    maxPoint: Vector2;
}

export class Rect {
    private readonly m: Vector2;
    private readonly j: Vector2;

    constructor(bounds: Partial<Bounds> & { rectangle?: Rect; member680?: Bounds }) {
        if (bounds.minPoint !== undefined && bounds.maxPoint !== undefined) {
            this.m = bounds.minPoint;
            this.j = bounds.maxPoint;
        } else if (bounds.rectangle !== undefined) {
            this.m = vec2.create(bounds.rectangle.getMinPoint());
            this.j = vec2.create(bounds.rectangle.getMaxPoint());
        } else if (bounds.member680 !== undefined) {
            this.m = bounds.member680.minPoint;
            this.j = bounds.member680.maxPoint;
        } else {
            throw new Error('1592 ');
        }
    }

    serialize() {
        return {
            minPoint: this.m,
            maxPoint: this.j
        };
    }

    translate(r: Vector2) {
        this.m[0] += r[0];
        this.m[1] += r[1];
        this.j[0] += r[0];
        this.j[1] += r[1];
    }

    getMinPoint() {
        return this.m;
    }

    getMaxPoint() {
        return this.j;
    }

    getWidth() {
        return this.j[0] - this.m[0];
    }

    getHeight() {
        return this.j[1] - this.m[1];
    }

    getCenter() {
        return new Array([this.m[0] + (this.j[0] - this.m[0]) / 2, this.m[1] + (this.j[1] - this.m[1]) / 2]);
    }

    member6986(r: Vector2) {
        if (r[0] >= this.m[0] && r[0] <= this.j[0] && r[1] >= this.m[1] && r[1] <= this.j[1]) {
            return true;
        } else {
            return false;
        }
    }

    member6987(r: Rect) {
        return !(
            r.getMinPoint()[0] > this.j[0] ||
            r.getMaxPoint()[0] < this.m[0] ||
            r.getMinPoint()[1] > this.j[1] ||
            r.getMaxPoint()[1] < this.m[1]
        );
    }

    constrainPoint(t: Vector2, s: Vector2) {
        let r = t[0];
        if (r < this.m[0]) {
            r = this.m[0];
        } else if (r > this.j[0]) {
            r = this.j[0];
        }
        s[0] = r;
        let u = t[1];
        if (u < this.m[1]) {
            u = this.m[1];
        } else if (u > this.j[1]) {
            u = this.j[1];
        }
        s[1] = u;
    }
}
