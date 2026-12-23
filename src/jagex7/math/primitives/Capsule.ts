// 858 bootstrap.fb (module 358)
interface CapsuleOptions {
    empty?: boolean;
    p1?: Float32Array;
    p2?: Float32Array;
    radius?: number;
}

export class Capsule {
    readonly p1: Float32Array;
    readonly p2: Float32Array;

    radius: number;

    constructor(options: CapsuleOptions) {
        if (options.p1 !== undefined && options.p2 !== undefined && options.radius !== undefined) {
            this.p1 = options.p1;
            this.p2 = options.p2;
            this.radius = options.radius;
        } else if (options.empty !== undefined) {
            this.p1 = new Float32Array(3);
            this.p2 = new Float32Array(3);
            this.radius = 0;
        } else {
            throw new Error('1083 ');
        }
    }

    member1813() {
        return this.p1;
    }

    member1814() {
        return this.p2;
    }

    getRadius() {
        return this.radius;
    }

    setRadius(radius: number) {
        this.radius = radius;
    }

    member4101(j: number, i: number) {
        let c: number;
        let b: number;

        const h = this.p2[0] - this.p1[0],
            g = this.p2[1] - this.p1[1];
        const e = h * h + g * g;
        let d = j * h + i * g - (this.p1[0] * h + this.p1[1] * g);
        if (d <= 0) {
            ((c = this.p1[0] - j), (b = this.p1[1] - i));
            return c * c + b * b < this.radius * this.radius;
        }
        if (d > e) {
            ((c = this.p2[0] - j), (b = this.p2[1] - i));
            return c * c + b * b < this.radius * this.radius;
        }
        d = d / e;
        ((c = this.p1[0] + h * d - j), (b = this.p1[1] + g * d - i));
        return c * c + b * b < this.radius * this.radius;
    }

    member4102(b: number[] | Float32Array) {
        if (this.p2[0] < this.p1[0]) {
            b[0] = this.p2[0] - this.radius;
            b[2] = this.p1[0] + this.radius;
        } else {
            b[0] = this.p1[0] - this.radius;
            b[2] = this.p2[0] + this.radius;
        }
        if (this.p2[1] < this.p1[1]) {
            b[1] = this.p2[1] - this.radius;
            b[3] = this.p1[1] + this.radius;
        } else {
            b[1] = this.p1[1] - this.radius;
            b[3] = this.p2[1] + this.radius;
        }
    }
}
