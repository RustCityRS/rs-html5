// 858 bootstrap.ccg (module 388)
import { ColourUtils } from '../../../math/colour/ColourUtils';
export class PointLight {
    declare radius: any;
    declare colour$1: any;
    declare member4524: any;
    declare member4525: any;
    declare member4526: any;
    declare member4527: any;
    declare member4528: number;
    declare member4529: number;
    declare member4530: number;
    constructor(radius, c, b) {
        this.radius = radius;
        this.colour$1 = c;
        this.member4524 = c;
        this.member4525 = c;
        this.member4526 = c;
        this.member4527 = b;
        this.member4528 = 0;
        this.member4529 = 0;
        this.member4530 = 0;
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
    member4532(b) {
        this.colour$1 = b;
    }
    member4533(d, b, c) {
        this.member4525 = d !== -1 ? d : this.colour$1;
        this.member4526 = this.member4524;
        this.member4529 = b;
        this.member4528 = c;
        this.member4530 = b;
    }
    member4534(d) {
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
