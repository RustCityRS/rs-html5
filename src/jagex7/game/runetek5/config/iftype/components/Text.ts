// 858 bootstrap.bvw (module 459)
import { Component } from '../Component';
export class Text extends Component {
    declare member7460: number;
    declare member7461: boolean;
    declare member7462: string;
    declare member7463: number;
    declare member7464: number;
    declare member7465: number;
    declare member7466: boolean;
    declare member7467: number;
    declare member7468: boolean;
    declare member6896: number;
    declare member6897: number;
    declare member6899: boolean;
    declare member7484: any;
    constructor(e, d, m, n, g, h, i, b, k, c, j) {
        super();
        this.member6885();
        this.initComponent(e, d, m, n, g, h, i, b, k, c, j);
    }
    member6886(b, d, g, e, c) {
        this.bindComponent(b, d, g, e, c);
    }
    member6885() {
        this.member7460 = -1;
        this.member7461 = true;
        this.member7462 = '';
        this.member7463 = 0;
        this.member7464 = 0;
        this.member7465 = 0;
        this.member7466 = false;
        this.member7467 = 0;
        this.member7468 = false;
        this.member6896 = -1;
        this.member6897 = 0;
        this.member6899 = false;
    }
    member6909() {
        this.member6885();
        this.clearComponent();
    }
    decodeSpecific(packet, c, e, b) {
        this.member7460 = packet.gSmart2or4null();
        if (c >= 2) {
            this.member7461 = packet.g1() === 1;
        }
        this.member7462 = packet.gjstr();
        this.member7463 = packet.g1();
        this.member7464 = packet.g1();
        this.member7465 = packet.g1();
        this.member7466 = packet.g1() === 1;
        const d = packet.g4();
        const h = 255 - packet.g1();
        if (c >= 0) {
            this.member7467 = packet.g1();
        }
        return {
            colour$1: d,
            alpha: h
        };
    }
    member7469() {
        return this.member7460;
    }
    member7470(b) {
        this.member7460 = b;
    }
    member7471() {
        return this.member7461;
    }
    member7472(b) {
        this.member7461 = b;
    }
    getText() {
        return this.member7462;
    }
    setText(b) {
        this.member7462 = b;
    }
    member7473() {
        return this.member7463;
    }
    member7474(b) {
        this.member7463 = b;
    }
    member7475() {
        return this.member7464;
    }
    member7476(b) {
        this.member7464 = b;
    }
    member7477() {
        return this.member7465;
    }
    member7478(b) {
        this.member7465 = b;
    }
    member7479() {
        return this.member7466;
    }
    member7480(b) {
        this.member7466 = b;
    }
    member7481() {
        return this.member7467;
    }
    member7482(b) {
        this.member7467 = b;
    }
    member7483(b) {
        this.member7484 = b;
    }
    member7485() {
        return this.member7484;
    }
    getObjId() {
        return this.member6896;
    }
    member6926(b) {
        this.member6896 = b;
    }
    member6927() {
        return this.member6897;
    }
    member6928(b) {
        this.member6897 = b;
    }
    member3610(b) {
        return b.member3610(this.member7460);
    }
}
