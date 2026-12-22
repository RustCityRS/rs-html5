// 858 bootstrap.bsq (module 717)
import { RGBAImage } from '../../../../image/RGBAImage';
import { Mouse } from '../../../shared/framework/input/Mouse';
export class EntityIcon {
    declare member10003: any;
    declare member10004: any;
    declare position: any;
    declare graphic: any;
    declare member3586: any;
    constructor(d) {
        if (d.position !== undefined && d.graphic !== undefined) {
            this.position = d.position;
            this.graphic = d.graphic;
        } else {
            throw new Error('1565 ');
        }
    }
    setPosition(d, e) {
        this.position.x = d;
        this.position.y = e;
    }
    getPosition() {
        return this.position;
    }
    member10001() {
        this.member3586 = RGBAImage.member1491(this.graphic);
        return this.member3586.isLoaded();
    }
    member10002() {
        return this.member3586;
    }
    member10005() {
        let position;
        const d = Mouse.member3530();
        if (d !== undefined) {
            position = d.position;
        } else {
            position = Mouse.member3529();
        }
        return (
            position.x >= this.position.x &&
            position.x <= this.position.x + c &&
            position.y >= this.position.y &&
            position.y <= this.position.y + c
        );
    }
}
var c = 18;
EntityIcon.prototype.member10003 = c;
const b = 2;
EntityIcon.prototype.member10004 = b;
