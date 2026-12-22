// 858 bootstrap.fb (module 358)
export class Capsule {
    declare p1: Float32Array;
    declare p2: Float32Array;
    declare radius: number;
    constructor(packet) {
        if (packet.p1 !== undefined && packet.p2 !== undefined && packet.radius !== undefined) {
            this.p1 = packet.p1;
            this.p2 = packet.p2;
            this.radius = packet.radius;
        } else if (packet.empty !== undefined) {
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
    setRadius(radius) {
        this.radius = radius;
    }
    member4101(j, i) {
        const h = this.p2[0] - this.p1[0],
            g = this.p2[1] - this.p1[1];
        const e = h * h + g * g;
        let d = j * h + i * g - (this.p1[0] * h + this.p1[1] * g);
        if (d <= 0) {
            var c = this.p1[0] - j,
                b = this.p1[1] - i;
            return c * c + b * b < this.radius * this.radius;
        }
        if (d > e) {
            var c = this.p2[0] - j,
                b = this.p2[1] - i;
            return c * c + b * b < this.radius * this.radius;
        }
        d = d / e;
        var c = this.p1[0] + h * d - j,
            b = this.p1[1] + g * d - i;
        return c * c + b * b < this.radius * this.radius;
    }
    member4102(b) {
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
