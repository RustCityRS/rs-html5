// 858 bootstrap.cam (module 457)
import { Component } from '../Component';
export class Line extends Component {
    declare member7438: number;
    declare member7439: boolean;
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super();
        this.member7438 = 1;
        this.member7439 = false;
        this.initComponent(e, d, m, n, g, h, i, b, k, c, j);
    }
    decodeSpecific(packet, c, e, b) {
        this.member7438 = packet.g1();
        const d = packet.g4();
        this.member7439 = packet.g1() === 1;
        return {
            colour$1: d,
            alpha: 255
        };
    }
    member6886(b, d, g, e, c) {
        this.bindComponent(b, d, g, e, c);
    }
    member6909() {
        this.member7438 = 1;
        this.member7439 = false;
        this.clearComponent();
    }
    member7440() {
        return this.member7438;
    }
    member7441(b) {
        this.member7438 = b;
    }
    member7442() {
        return this.member7439;
    }
    member7443(b) {
        this.member7439 = b;
    }
}
