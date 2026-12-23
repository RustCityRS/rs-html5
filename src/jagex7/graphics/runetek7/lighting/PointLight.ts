// 858 bootstrap.ccg (module 388)
import { ColourUtils } from '../../../math/colour/ColourUtils';

export class PointLight {
    readonly radius: number;

    colour$1: number;
    member4524: number;
    member4525: number;
    member4526: number;

    readonly member4527: number;

    member4528: number = 0;
    member4529: number = 0;
    member4530: number = 0;

    constructor(radius: number, colour: number, intensity: number) {
        this.radius = radius;
        this.colour$1 = colour;
        this.member4524 = colour;
        this.member4525 = colour;
        this.member4526 = colour;
        this.member4527 = intensity;
    }

    getWorldPosition() {
        throw new Error('1793 ');
    }

    getRadius() {
        return this.radius;
    }

    getRGB() {
        return this.member4524;
    }

    member4531() {
        return this.member4527;
    }

    member4532(b: number) {
        this.colour$1 = b;
    }

    member4533(d: number, b: number, c: number) {
        this.member4525 = d !== -1 ? d : this.colour$1;
        this.member4526 = this.member4524;
        this.member4529 = b;
        this.member4528 = c;
        this.member4530 = b;
    }

    member4534(d: number) {
        if (this.member4524 === this.member4525 || this.member4529 === d) {
            return;
        }
        if (d >= this.member4528) {
            this.member4524 = this.member4525;
        } else {
            const c = this.member4528 - this.member4530;
            const b = d - this.member4530;
            this.member4524 = ColourUtils.member1446(this.member4526, this.member4525, b / c);
        }
        this.member4529 = d;
    }
}
