// 858 bootstrap.bvm (module 455)
import { Component } from '../Component';
export class Rectangle extends Component {
    declare member7350: boolean;
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super();
        this.member7350 = false;
        this.initComponent(e, d, m, n, g, h, i, b, k, c, j);
    }
    member6886(b, d, g, e, c) {
        this.bindComponent(b, d, g, e, c);
    }
    member6909() {
        this.member7350 = false;
        this.clearComponent();
    }
    decodeSpecific(packet, c, e, b) {
        const d = packet.g4();
        this.member7350 = packet.g1() === 1;
        const h = 255 - packet.g1();
        return {
            colour$1: d,
            alpha: h
        };
    }
    member7351(b) {
        this.member7350 = b;
    }
    member7352() {
        return this.member7350;
    }
}
